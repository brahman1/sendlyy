import QRCode from 'qrcode';
import { Capacitor, CapacitorHttp } from '@capacitor/core';
import { App } from '@capacitor/app';
import {
  CapacitorBarcodeScanner,
  CapacitorBarcodeScannerAndroidScanningLibrary,
  CapacitorBarcodeScannerCameraDirection,
  CapacitorBarcodeScannerScanOrientation,
  CapacitorBarcodeScannerTypeHint,
} from '@capacitor/barcode-scanner';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Share } from '@capacitor/share';
import { applyStaticTranslations, detectLanguage, setLanguage, translate } from './i18n.js';
// Same connection-failure help as the website (strings, 20 s guard, ICE failure detection).
import '../../public/connection-help.js';

const API_ORIGIN = Capacitor.isNativePlatform() ? 'https://sendlyy.net' : '';
const WS_ORIGIN = Capacitor.isNativePlatform()
  ? 'wss://sendlyy.net'
  : `${location.protocol === 'https:' ? 'wss:' : 'ws:'}//${location.host}`;
const ICE_SERVERS = [{ urls: 'stun:stun.l.google.com:19302' }];
const CHUNK_SIZE = 64 * 1024;
const MAX_BUFFERED_AMOUNT = 512 * 1024;
const ROOM_PATTERN = /^\d{6}$/;
const SITE_ORIGIN = 'https://sendlyy.net';
const connectionHelp = window.SendlyyHelp;

const screens = {
  home: document.querySelector('#screen-home'),
  send: document.querySelector('#screen-send'),
  receive: document.querySelector('#screen-receive'),
};
const backButton = document.querySelector('#back-button');
const toast = document.querySelector('#toast');
const roomInput = document.querySelector('#room-code');
const joinError = document.querySelector('#join-error');
const joinPanel = document.querySelector('#join-panel');
const sendWorkspace = document.querySelector('#send-workspace');
const fileInput = document.querySelector('#file-input');
const selectedFilesList = document.querySelector('#selected-files');
const sendButton = document.querySelector('#send-files');
const sendProgressWrap = document.querySelector('#send-progress-wrap');
const sendProgress = document.querySelector('#send-progress');
const sendProgressLabel = document.querySelector('#send-progress-label');
const receivedFilesList = document.querySelector('#received-files');
const languageSelect = document.querySelector('#language-select');
const textInput = document.querySelector('#text-input');
const sensitiveText = document.querySelector('#sensitive-text');
const addTextButton = document.querySelector('#add-text');
const saveAllButton = document.querySelector('#save-all');

let activeScreen = 'home';
let session = null;
let selectedFiles = [];
let toastTimer = null;
let wakeLock = null;
let receivedCount = 0;
let currentLanguage = detectLanguage();
connectionHelp.configure({
  lang: () => currentLanguage,
  // The troubleshooting guide lives on the website, not inside the app.
  origin: SITE_ORIGIN,
  // Anonymous counters only when the app talks to its own origin (web build):
  // the native app never sends them cross-origin.
  countEvents: API_ORIGIN === '',
});
let receivedItems = [];
const statusSnapshots = { send: null, receive: null };

function t(key, variables = {}) {
  return translate(currentLanguage, key, variables);
}

function applyLanguage(language) {
  currentLanguage = setLanguage(language);
  languageSelect.value = currentLanguage;
  applyStaticTranslations(currentLanguage);
  document.title = currentLanguage === 'fr' ? 'Sendlyy — Transfert direct' : 'Sendlyy — Direct transfer';
  Object.entries(statusSnapshots).forEach(([prefix, snapshot]) => {
    if (snapshot) setStatus(prefix, snapshot.state, snapshot.key, snapshot.variables);
  });
  renderSelectedFiles();
  refreshReceivedTranslations();
}

function showScreen(name) {
  if (!screens[name]) return;
  Object.entries(screens).forEach(([key, element]) => element.classList.toggle('active', key === name));
  activeScreen = name;
  backButton.classList.toggle('hidden', name === 'home');
  window.location.hash = name === 'home' ? 'home' : name;
}

async function goHome() {
  await destroySession();
  clearReceivedItems();
  selectedFiles = [];
  renderSelectedFiles();
  joinPanel.classList.remove('hidden');
  sendWorkspace.classList.add('hidden');
  joinError.textContent = '';
  roomInput.value = '';
  showScreen('home');
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function setStatus(prefix, state, key, variables = {}) {
  const dot = document.querySelector(`#${prefix}-dot`);
  const label = document.querySelector(`#${prefix}-status`);
  statusSnapshots[prefix] = { state, key, variables };
  dot.className = `status-dot ${state}`;
  label.textContent = t(key, variables);
}

async function haptic(kind = 'impact') {
  if (!Capacitor.isNativePlatform()) return;
  try {
    if (kind === 'success') await Haptics.notification({ type: NotificationType.Success });
    else if (kind === 'error') await Haptics.notification({ type: NotificationType.Error });
    else await Haptics.impact({ style: ImpactStyle.Light });
  } catch {}
}

function extractRoomCode(value) {
  if (!value) return null;
  const exact = String(value).trim();
  if (ROOM_PATTERN.test(exact)) return exact;
  const routeMatch = exact.match(/(?:\/s\/|\/join\/)(\d{6})(?:\D|$)/);
  return routeMatch?.[1] || exact.match(/(?:^|\D)(\d{6})(?:\D|$)/)?.[1] || null;
}

async function createRoom() {
  // The room keeps this language so the sender link opens in it (no ?lang= in the link).
  const url = `${API_ORIGIN}/api/room/new?lang=${encodeURIComponent(currentLanguage)}`;
  if (Capacitor.isNativePlatform()) {
    const response = await CapacitorHttp.get({ url, headers: { Accept: 'application/json' } });
    if (response.status < 200 || response.status >= 300) throw new Error(`Room API ${response.status}`);
    return typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
  }
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Room API ${response.status}`);
  return response.json();
}

class DirectPeerSession {
  constructor({ role, roomId, pairKey, onState, onFileStart, onFileProgress, onFileComplete, onRetry }) {
    this.role = role;
    this.roomId = roomId;
    // Key carried by a scanned QR code or a pasted link; without it the web receiver asks for approval.
    this.pairKey = pairKey || null;
    this.paired = role !== 'sender';
    this.onState = onState;
    this.onFileStart = onFileStart;
    this.onFileProgress = onFileProgress;
    this.onFileComplete = onFileComplete;
    this.onRetry = onRetry;
    this.ws = null;
    this.pc = null;
    this.channel = null;
    this.destroyed = false;
    this.reconnectTimer = null;
    this.pingTimer = null;
    this.pendingCandidates = [];
    this.ackWaiters = new Map();
    this.currentSink = null;
    this.currentMeta = null;
    this.currentBytes = 0;
  }

  connect() {
    if (this.destroyed || this.ws?.readyState === WebSocket.OPEN || this.ws?.readyState === WebSocket.CONNECTING) return;
    this.onState?.('waiting', 'statusSecure');
    this.ws = new WebSocket(`${WS_ORIGIN}/api/room/${this.roomId}/websocket`);
    this.ws.addEventListener('open', () => {
      this.ws.send(JSON.stringify({ type: 'register', role: this.role, roomId: this.roomId }));
      this.pingTimer = setInterval(() => this.sendSignal({ type: 'ping' }), 10_000);
      this.onState?.('waiting', this.role === 'receiver' ? 'statusWaitingReceiver' : 'statusWaitingSender');
    });
    this.ws.addEventListener('message', (event) => this.handleSignal(event.data));
    this.ws.addEventListener('error', () => this.onState?.('error', 'statusNetworkError'));
    this.ws.addEventListener('close', () => {
      clearInterval(this.pingTimer);
      if (this.destroyed) return;
      if (!this.isReady()) this.onState?.('error', 'statusRetry');
      this.reconnectTimer = setTimeout(() => this.connect(), 1800);
    });
  }

  sendSignal(message) {
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(message));
  }

  async handleSignal(raw) {
    let message;
    try { message = JSON.parse(raw); } catch { return; }
    if (message.type === 'ping') return this.sendSignal({ type: 'pong' });
    if (message.type === 'pong') return;
    if (message.type === 'error' && message.code === 'room-not-found') {
      this.onState?.('error', 'statusExpired');
      return;
    }
    if (message.type === 'sender-connected' && this.role === 'receiver') {
      this.onState?.('waiting', 'statusDeviceFound');
      await this.prepareReceiver();
      return;
    }
    if (message.type === 'receiver-ready' && this.role === 'sender') {
      if (!this.isReady()) await this.prepareSender();
      return;
    }
    if (message.type === 'offer' && this.role === 'receiver') {
      if (!this.pc) await this.prepareReceiver();
      await this.pc.setRemoteDescription(message.sdp);
      await this.flushCandidates();
      const answer = await this.pc.createAnswer();
      await this.pc.setLocalDescription(answer);
      this.sendSignal({ type: 'answer', sdp: this.pc.localDescription });
      return;
    }
    if (message.type === 'answer' && this.role === 'sender' && this.pc) {
      await this.pc.setRemoteDescription(message.sdp);
      await this.flushCandidates();
      return;
    }
    if (message.type === 'ice-candidate' && message.candidate) {
      if (this.pc?.remoteDescription) {
        try { await this.pc.addIceCandidate(message.candidate); } catch {}
      } else {
        this.pendingCandidates.push(message.candidate);
      }
      return;
    }
    if (message.type === 'peer-disconnected' && !this.isReady()) {
      this.onState?.('waiting', 'statusPeerLeft');
      this.closePeer();
    }
  }

  createPeer() {
    this.closePeer();
    this.pendingCandidates = [];
    this.pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    this.pc.addEventListener('icecandidate', ({ candidate }) => {
      if (candidate) this.sendSignal({ type: 'ice-candidate', candidate });
    });
    this.pc.addEventListener('connectionstatechange', () => {
      if (this.pc?.connectionState === 'failed') this.onState?.('error', 'statusDirectFailed');
    });
    // Direct P2P only: if the local network blocks it, explain how to fix it.
    // Like the website, only the receiving side counts the failure.
    connectionHelp.watch(this.pc, () => this.isReady(), {
      countFailure: this.role === 'receiver',
      onRetry: this.onRetry,
    });
  }

  async prepareReceiver() {
    this.createPeer();
    this.pc.addEventListener('datachannel', ({ channel }) => this.bindChannel(channel));
  }

  async prepareSender() {
    this.createPeer();
    this.bindChannel(this.pc.createDataChannel('file-transfer', { ordered: true }));
    const offer = await this.pc.createOffer();
    await this.pc.setLocalDescription(offer);
    this.sendSignal({ type: 'offer', sdp: this.pc.localDescription });
  }

  bindChannel(channel) {
    this.channel = channel;
    channel.binaryType = 'arraybuffer';
    channel.bufferedAmountLowThreshold = 256 * 1024;
    channel.addEventListener('open', () => {
      connectionHelp.connected();
      if (this.role !== 'sender') {
        this.onState?.('connected', 'statusConnected');
        return;
      }
      // Sending waits until the other device accepts this one (at once when the key matches).
      this.paired = false;
      this.onState?.('waiting', 'statusJoining');
      try { channel.send(JSON.stringify({ type: 'pair', key: this.pairKey })); } catch {}
      // An older receiving page does not answer: carry on as before after a short wait.
      this.pairTimer = setTimeout(() => this.markPaired(channel), 2500);
    });
    channel.addEventListener('close', () => {
      if (this.currentMeta) connectionHelp.report('transfer_failed');
      if (!this.destroyed) this.onState?.('waiting', 'statusClosed');
    });
    channel.addEventListener('message', (event) => this.handleData(event.data));
  }

  async flushCandidates() {
    const candidates = this.pendingCandidates.splice(0);
    for (const candidate of candidates) {
      try { await this.pc.addIceCandidate(candidate); } catch {}
    }
  }

  markPaired(channel) {
    clearTimeout(this.pairTimer);
    if (this.channel !== channel || this.paired) return;
    this.paired = true;
    this.onState?.('connected', 'statusConnected');
  }

  isReady() {
    return this.channel?.readyState === 'open';
  }

  // Connected and accepted by the other device.
  canSend() {
    return this.isReady() && this.paired;
  }

  async handleData(data) {
    if (typeof data === 'string') {
      let message;
      try { message = JSON.parse(data); } catch { return; }
      if (message.type === 'pair') {
        // This app shows no approval prompt: it accepts whoever was given its code, as before.
        try { this.channel.send(JSON.stringify({ type: 'paired' })); } catch {}
        return;
      }
      if (message.type === 'paired' || message.type === 'hello') {
        this.markPaired(this.channel);
        return;
      }
      if (message.type === 'pair-pending') {
        clearTimeout(this.pairTimer);
        return;
      }
      if (message.type === 'file-ack') {
        this.ackWaiters.get(message.id)?.();
        this.ackWaiters.delete(message.id);
        return;
      }
      if (message.type === 'file-start') {
        this.currentMeta = message;
        this.currentBytes = 0;
        this.currentSink = new ReceivedFileSink(message);
        await this.currentSink.start();
        this.onFileStart?.(message);
        return;
      }
      if (message.type === 'file-end' && this.currentMeta?.id === message.id) {
        const result = await this.currentSink.finish();
        const meta = this.currentMeta;
        this.channel?.send(JSON.stringify({ type: 'file-ack', id: message.id }));
        this.currentSink = null;
        this.currentMeta = null;
        this.currentBytes = 0;
        connectionHelp.report('transfer_ok');
        await this.onFileComplete?.(meta, result);
      }
      return;
    }

    if (!this.currentSink || !this.currentMeta) return;
    const bytes = data instanceof ArrayBuffer ? data : await data.arrayBuffer();
    this.currentSink.write(bytes);
    this.currentBytes += bytes.byteLength;
    this.onFileProgress?.(this.currentMeta, Math.min(1, this.currentBytes / this.currentMeta.size));
  }

  async sendFiles(files, onProgress) {
    if (!this.canSend()) throw new Error(t('notReady'));
    const totalBytes = files.reduce((sum, file) => sum + file.size, 0) || 1;
    let completedBytes = 0;
    for (let index = 0; index < files.length; index += 1) {
      const file = files[index];
      const id = `${Date.now()}-${index}`;
      this.channel.send(JSON.stringify({
        type: 'file-start',
        id,
        name: file.name,
        size: file.size,
        mime: file.type || 'application/octet-stream',
        fileType: file.type || '',
        kind: file.sendlyyKind || 'file',
        sensitive: Boolean(file.sendlyySensitive),
      }));
      let offset = 0;
      while (offset < file.size) {
        if (!this.isReady()) throw new Error(t('interrupted'));
        await this.waitForBuffer();
        const end = Math.min(offset + CHUNK_SIZE, file.size);
        const chunk = await file.slice(offset, end).arrayBuffer();
        this.channel.send(chunk);
        offset = end;
        onProgress?.({ file, index, count: files.length, progress: (completedBytes + offset) / totalBytes });
      }
      this.channel.send(JSON.stringify({ type: 'file-end', id }));
      await this.waitForAck(id);
      completedBytes += file.size;
    }
  }

  waitForBuffer() {
    if (this.channel.bufferedAmount <= MAX_BUFFERED_AMOUNT) return Promise.resolve();
    return new Promise((resolve) => {
      const check = () => {
        if (!this.channel || this.channel.readyState !== 'open' || this.channel.bufferedAmount <= MAX_BUFFERED_AMOUNT) resolve();
        else setTimeout(check, 12);
      };
      check();
    });
  }

  waitForAck(id) {
    return new Promise((resolve) => {
      const timeout = setTimeout(() => {
        this.ackWaiters.delete(id);
        resolve();
      }, 7000);
      this.ackWaiters.set(id, () => {
        clearTimeout(timeout);
        resolve();
      });
    });
  }

  closePeer() {
    try { this.channel?.close(); } catch {}
    try { this.pc?.close(); } catch {}
    this.channel = null;
    this.pc = null;
  }

  destroy() {
    this.destroyed = true;
    connectionHelp.connected();
    clearTimeout(this.reconnectTimer);
    clearInterval(this.pingTimer);
    this.closePeer();
    try { this.ws?.close(); } catch {}
    this.ws = null;
  }
}

class ReceivedFileSink {
  constructor(meta) {
    this.meta = meta;
    this.native = Capacitor.isNativePlatform();
    this.path = `received/${Date.now()}-${safeFileName(meta.name)}`;
    this.chunks = [];
    this.writeChain = Promise.resolve();
  }

  async start() {
    if (!this.native) return;
    // Keep creation and all following appends on the same promise chain. Native
    // DataChannel events can arrive before the bridge has finished creating the file.
    this.writeChain = Filesystem.writeFile({ path: this.path, data: '', directory: Directory.Cache, recursive: true });
    await this.writeChain;
  }

  write(arrayBuffer) {
    if (!this.native) {
      this.chunks.push(arrayBuffer);
      return;
    }
    const data = arrayBufferToBase64(arrayBuffer);
    this.writeChain = this.writeChain.then(() => Filesystem.appendFile({ path: this.path, data, directory: Directory.Cache }));
  }

  async finish() {
    if (!this.native) {
      return { blob: new Blob(this.chunks, { type: this.meta.mime || 'application/octet-stream' }) };
    }
    await this.writeChain;
    const { uri } = await Filesystem.getUri({ path: this.path, directory: Directory.Cache });
    return { uri, path: this.path };
  }
}

function safeFileName(name) {
  return String(name || 'fichier').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').slice(-150);
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

function formatBytes(bytes) {
  const units = currentLanguage === 'fr' ? ['o', 'Ko', 'Mo', 'Go'] : ['B', 'KB', 'MB', 'GB'];
  if (bytes < 1024) return `${bytes} ${units[0]}`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} ${units[1]}`;
  if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(1)} ${units[2]}`;
  return `${(bytes / 1024 ** 3).toFixed(2)} ${units[3]}`;
}

function fileEmoji(type = '', name = '') {
  if (type.startsWith('text/') || name === 'Texte_Partage.txt') return '📝';
  if (type.startsWith('image/')) return '🖼️';
  if (type.startsWith('video/')) return '🎬';
  if (type.startsWith('audio/')) return '🎵';
  if (type.includes('pdf') || name.toLowerCase().endsWith('.pdf')) return '📄';
  if (type.includes('zip')) return '📦';
  return '📁';
}

function isTextTransfer(meta) {
  return meta.kind === 'text' || meta.name === 'Texte_Partage.txt';
}

function clearReceivedItems() {
  receivedItems.forEach((item) => {
    if (item.previewUrl?.startsWith('blob:')) URL.revokeObjectURL(item.previewUrl);
  });
  receivedItems = [];
  receivedCount = 0;
  saveAllButton.classList.add('hidden');
}

async function readReceivedText(result) {
  if (result.blob) return result.blob.text();
  const { data } = await Filesystem.readFile({
    path: result.path,
    directory: Directory.Cache,
    encoding: Encoding.UTF8,
  });
  return String(data);
}

function getPreviewUrl(result) {
  if (result.uri) return Capacitor.convertFileSrc(result.uri);
  return URL.createObjectURL(result.blob);
}

function downloadReceivedItem(item) {
  const temporaryUrl = !item.previewUrl;
  const url = item.previewUrl || URL.createObjectURL(item.result.blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = item.meta.name;
  document.body.append(link);
  link.click();
  link.remove();
  if (temporaryUrl) setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

async function addReceivedPreview(item, row) {
  const { meta, result } = item;
  const mime = meta.mime || '';
  if (isTextTransfer(meta)) {
    const text = await readReceivedText(result);
    item.text = text;
    const preview = document.createElement('div');
    preview.className = `file-preview text-preview${meta.sensitive ? ' masked' : ''}`;
    preview.textContent = text;
    row.append(preview);

    const actions = document.createElement('div');
    actions.className = 'preview-actions';
    if (meta.sensitive) {
      const reveal = document.createElement('button');
      reveal.className = 'secondary-button preview-toggle';
      reveal.textContent = t('show');
      reveal.addEventListener('click', () => {
        const masked = preview.classList.toggle('masked');
        reveal.textContent = t(masked ? 'show' : 'hide');
        reveal.dataset.visible = masked ? 'false' : 'true';
      });
      actions.append(reveal);
    }
    const copy = document.createElement('button');
    copy.className = 'secondary-button preview-copy';
    copy.textContent = t('copy');
    copy.addEventListener('click', async () => {
      await navigator.clipboard.writeText(text);
      await haptic();
      showToast(t('textCopied'));
    });
    actions.append(copy);
    row.append(actions);
    return;
  }

  if (!mime.startsWith('image/') && !mime.startsWith('video/') && !mime.startsWith('audio/')) return;
  item.previewUrl = getPreviewUrl(result);
  const preview = document.createElement('div');
  preview.className = 'file-preview';
  let media;
  if (mime.startsWith('image/')) {
    media = document.createElement('img');
    media.alt = meta.name;
  } else if (mime.startsWith('video/')) {
    media = document.createElement('video');
    media.controls = true;
    media.preload = 'metadata';
  } else {
    media = document.createElement('audio');
    media.controls = true;
    media.preload = 'metadata';
  }
  media.src = item.previewUrl;
  preview.append(media);
  row.append(preview);
}

function refreshReceivedTranslations() {
  const empty = document.querySelector('#received-empty');
  if (empty) empty.textContent = t('emptyFiles');
  receivedFilesList.querySelectorAll('.receiving-label').forEach((label) => { label.textContent = t('receiving'); });
  receivedFilesList.querySelectorAll('.incoming-percent.complete').forEach((label) => { label.textContent = t('complete'); });
  receivedFilesList.querySelectorAll('.file-action.save').forEach((button) => {
    button.textContent = Capacitor.isNativePlatform() ? t('save') : t('download');
  });
  receivedFilesList.querySelectorAll('.preview-copy').forEach((button) => { button.textContent = t('copy'); });
  receivedFilesList.querySelectorAll('.preview-toggle').forEach((button) => {
    button.textContent = t(button.dataset.visible === 'true' ? 'hide' : 'show');
  });
  saveAllButton.textContent = Capacitor.isNativePlatform() ? t('saveAll') : t('downloadAll');
}

function renderSelectedFiles() {
  selectedFilesList.replaceChildren();
  selectedFiles.forEach((file, index) => {
    const row = document.createElement('div');
    row.className = 'file-row';
    row.innerHTML = `<span class="file-kind">${fileEmoji(file.type, file.name)}</span><span class="file-info"><strong></strong><small>${formatBytes(file.size)}</small></span><button class="file-action remove"></button>`;
    row.querySelector('strong').textContent = file.name;
    const removeButton = row.querySelector('button');
    removeButton.textContent = t('remove');
    removeButton.setAttribute('aria-label', t('remove'));
    removeButton.addEventListener('click', () => {
      selectedFiles.splice(index, 1);
      renderSelectedFiles();
    });
    selectedFilesList.append(row);
  });
  sendButton.disabled = !selectedFiles.length || !session?.canSend();
  sendButton.textContent = selectedFiles.length
    ? t('sendItems', { count: selectedFiles.length, s: selectedFiles.length > 1 ? 's' : '' })
    : t('sendFiles');
}

async function joinRoom(candidate) {
  const roomId = extractRoomCode(candidate);
  if (!roomId) {
    joinError.textContent = t('invalidCode');
    await haptic('error');
    return;
  }
  await destroySession();
  roomInput.value = roomId;
  joinError.textContent = '';
  joinPanel.classList.add('hidden');
  sendWorkspace.classList.remove('hidden');
  setStatus('send', 'waiting', 'statusJoining');
  session = new DirectPeerSession({
    role: 'sender',
    roomId,
    pairKey: String(candidate || '').match(/#k=([0-9a-f]{8,64})/)?.[1],
    onState: async (state, key) => {
      setStatus('send', state, key);
      renderSelectedFiles();
      if (state === 'connected') {
        await haptic('success');
        showToast(t('peersConnected'));
      }
    },
    // Same as reloading the web sender page: join the same code again.
    onRetry: () => joinRoom(roomId),
  });
  session.connect();
}

async function startReceiver() {
  await destroySession();
  clearReceivedItems();
  document.querySelector('#received-count').textContent = '0';
  receivedFilesList.innerHTML = `<div id="received-empty" class="empty-state">${t('emptyFiles')}</div>`;
  document.querySelector('#receive-code').textContent = '••••••';
  setStatus('receive', 'waiting', 'statusCreating');
  showScreen('receive');
  try {
    const { roomId, senderUrl } = await createRoom();
    document.querySelector('#receive-code').textContent = roomId;
    await QRCode.toCanvas(document.querySelector('#qr-canvas'), senderUrl, { width: 260, margin: 1, errorCorrectionLevel: 'H', color: { dark: '#12121a', light: '#ffffff' } });
    session = new DirectPeerSession({
      role: 'receiver',
      roomId,
      onState: async (state, key) => {
        setStatus('receive', state, key);
        if (state === 'connected') {
          await haptic('success');
          showToast(t('statusConnected'));
        }
      },
      onFileStart: (meta) => addIncomingFile(meta),
      onFileProgress: (meta, progress) => updateIncomingFile(meta.id, progress),
      onFileComplete: async (meta, result) => completeIncomingFile(meta, result),
      // Same as reloading the web receiver page: a fresh temporary code.
      onRetry: () => startReceiver(),
    });
    session.connect();
  } catch (error) {
    console.error(error);
    setStatus('receive', 'error', 'statusCreateFailed');
  }
}

function addIncomingFile(meta) {
  document.querySelector('#received-empty')?.remove();
  const row = document.createElement('div');
  row.className = 'file-row';
  row.dataset.fileId = meta.id;
  row.innerHTML = `<span class="file-kind">${fileEmoji(meta.mime, meta.name)}</span><span class="file-info"><strong></strong><small><span class="incoming-percent">0 %</span> · ${formatBytes(meta.size)}</small></span><span class="file-action receiving-label"></span>`;
  row.querySelector('.receiving-label').textContent = t('receiving');
  row.querySelector('strong').textContent = meta.name;
  receivedFilesList.prepend(row);
}

function updateIncomingFile(id, progress) {
  const percent = Math.round(progress * 100);
  const row = receivedFilesList.querySelector(`[data-file-id="${CSS.escape(String(id))}"]`);
  if (row) row.querySelector('.incoming-percent').textContent = `${percent} %`;
}

async function completeIncomingFile(meta, result) {
  const row = receivedFilesList.querySelector(`[data-file-id="${CSS.escape(String(meta.id))}"]`);
  if (!row) return;
  row.querySelector('.incoming-percent').classList.add('complete');
  row.querySelector('.incoming-percent').textContent = t('complete');
  const action = row.querySelector('.file-action');
  action.textContent = Capacitor.isNativePlatform() ? t('save') : t('download');
  action.classList.add('save');
  action.addEventListener('click', async () => {
    if (result.uri) {
      await Share.share({ title: meta.name, files: [result.uri], dialogTitle: t('shareDialog') });
    } else {
      const url = URL.createObjectURL(result.blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = meta.name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30_000);
    }
  });
  const item = { meta, result, previewUrl: null, text: null };
  receivedItems.push(item);
  try {
    await addReceivedPreview(item, row);
  } catch (error) {
    console.warn('Preview unavailable', error);
  }
  receivedCount += 1;
  document.querySelector('#received-count').textContent = String(receivedCount);
  saveAllButton.classList.toggle('hidden', receivedItems.length === 0);
  await haptic('success');
  showToast(t('fileReceived', { name: meta.name }));
}

async function requestWakeLock() {
  try { wakeLock = await navigator.wakeLock?.request('screen'); } catch {}
}

async function releaseWakeLock() {
  try { await wakeLock?.release(); } catch {}
  wakeLock = null;
}

async function destroySession() {
  session?.destroy();
  session = null;
  await releaseWakeLock();
}

document.querySelector('#start-send').addEventListener('click', () => showScreen('send'));
document.querySelector('#start-receive').addEventListener('click', startReceiver);
languageSelect.addEventListener('change', () => applyLanguage(languageSelect.value));
backButton.addEventListener('click', goHome);
document.querySelector('.brand').addEventListener('click', (event) => { event.preventDefault(); goHome(); });
document.querySelector('#join-button').addEventListener('click', () => joinRoom(roomInput.value));
roomInput.addEventListener('input', () => { roomInput.value = roomInput.value.replace(/\D/g, '').slice(0, 6); joinError.textContent = ''; });
roomInput.addEventListener('keydown', (event) => { if (event.key === 'Enter') joinRoom(roomInput.value); });
document.querySelector('#pick-files').addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', () => {
  for (const file of fileInput.files) {
    if (!selectedFiles.some((item) => item.name === file.name && item.size === file.size && item.lastModified === file.lastModified)) selectedFiles.push(file);
  }
  fileInput.value = '';
  renderSelectedFiles();
});

addTextButton.addEventListener('click', async () => {
  const text = textInput.value.trim();
  if (!text) {
    showToast(t('emptyText'));
    await haptic('error');
    return;
  }
  const sharedText = new File([text], 'Texte_Partage.txt', { type: 'text/plain;charset=utf-8' });
  Object.defineProperties(sharedText, {
    sendlyyKind: { value: 'text' },
    sendlyySensitive: { value: sensitiveText.checked },
  });
  selectedFiles.push(sharedText);
  textInput.value = '';
  renderSelectedFiles();
  await haptic();
  showToast(t('textAdded'));
});

document.querySelector('#scan-button').addEventListener('click', async () => {
  try {
    await haptic();
    const result = await CapacitorBarcodeScanner.scanBarcode({
      hint: CapacitorBarcodeScannerTypeHint.QR_CODE,
      scanInstructions: t('scanInstruction'),
      scanButton: false,
      cameraDirection: CapacitorBarcodeScannerCameraDirection.BACK,
      scanOrientation: CapacitorBarcodeScannerScanOrientation.ADAPTIVE,
      cancelButtonAccessibilityLabel: t('cancelScan'),
      android: { scanningLibrary: CapacitorBarcodeScannerAndroidScanningLibrary.MLKIT },
      web: { showCameraSelection: true, scannerFPS: 12 },
    });
    await joinRoom(result.ScanResult);
  } catch (error) {
    if (!String(error).toLowerCase().includes('cancel')) {
      joinError.textContent = t('scanUnavailable');
    }
  }
});

sendButton.addEventListener('click', async () => {
  if (!selectedFiles.length || !session?.canSend()) return;
  sendButton.disabled = true;
  sendProgressWrap.classList.remove('hidden');
  sendProgress.style.width = '0%';
  await requestWakeLock();
  try {
    await session.sendFiles(selectedFiles, ({ file, index, count, progress }) => {
      sendProgress.style.width = `${Math.round(progress * 100)}%`;
      sendProgressLabel.textContent = `${index + 1}/${count} · ${file.name}`;
    });
    sendProgress.style.width = '100%';
    sendProgressLabel.textContent = t('transferDone');
    selectedFiles = [];
    renderSelectedFiles();
    await haptic('success');
    showToast(t('allSent'));
  } catch (error) {
    console.error(error);
    sendProgressLabel.textContent = error.message || t('transferFailed');
    await haptic('error');
  } finally {
    await releaseWakeLock();
    renderSelectedFiles();
  }
});

document.querySelector('#copy-code').addEventListener('click', async () => {
  const code = document.querySelector('#receive-code').textContent;
  if (!ROOM_PATTERN.test(code)) return;
  await navigator.clipboard.writeText(code);
  await haptic();
  showToast(t('codeCopied'));
});

saveAllButton.addEventListener('click', async () => {
  if (!receivedItems.length) return;
  try {
    if (Capacitor.isNativePlatform()) {
      await Share.share({
        title: t('receivedFiles'),
        files: receivedItems.map((item) => item.result.uri),
        dialogTitle: t('allShareDialog'),
      });
    } else {
      receivedItems.forEach(downloadReceivedItem);
    }
    await haptic();
  } catch (error) {
    console.error(error);
    showToast(t('transferFailed'));
  }
});

App.addListener('appUrlOpen', ({ url }) => {
  const code = extractRoomCode(url);
  if (code) {
    showScreen('send');
    joinRoom(code);
  }
});

window.addEventListener('hashchange', () => {
  if (!window.location.hash || window.location.hash === '#home') goHome();
});

window.addEventListener('beforeunload', () => session?.destroy());
applyLanguage(currentLanguage);
showScreen('home');
