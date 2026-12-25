// One receive engine for every page that can receive files over a DataChannel.
// The page supplies the display through callbacks; nothing here touches the DOM.
//
// Small files stay in memory. Large ones are written to the browser's private
// disk storage (OPFS) while they arrive, so a multi-gigabyte video does not
// have to fit in RAM. Nothing leaves this device either way.
(() => {
  const DISK_THRESHOLD = 32 * 1024 * 1024;
  const DISK_FLUSH = 4 * 1024 * 1024;
  const DISK_DIR_PREFIX = 'sendlyy-rx-';
  let diskDir = null;
  let diskFree = 0;
  let diskSeq = 0;
  let diskReady = null;

  function initDiskStorage() {
    if (diskReady) return diskReady;
    diskReady = (async () => {
      try {
        if (!navigator.storage?.getDirectory || !('createWritable' in FileSystemFileHandle.prototype)) return;
        const root = await navigator.storage.getDirectory();
        // Remove what earlier sessions left behind (older than a day).
        for await (const [name] of root.entries()) {
          const created = Number(name.slice(DISK_DIR_PREFIX.length));
          if (name.startsWith(DISK_DIR_PREFIX) && Date.now() - created > 86400000) {
            root.removeEntry(name, { recursive: true }).catch(() => {});
          }
        }
        const dirName = DISK_DIR_PREFIX + Date.now();
        const dir = await root.getDirectoryHandle(dirName, { create: true });
        const { quota = 0, usage = 0 } = await navigator.storage.estimate();
        diskFree = quota - usage;
        diskDir = dir;
        // Received files only live as long as this page.
        window.addEventListener('pagehide', () => { root.removeEntry(dirName, { recursive: true }).catch(() => {}); });
      } catch {
        diskDir = null;
      }
    })();
    return diskReady;
  }

  function memorySink() {
    return {
      chunks: [],
      write(data) { this.chunks.push(data); },
      async finish(mime) { return new Blob(this.chunks, { type: mime }); },
      abort() { this.chunks = []; }
    };
  }

  function diskSink(size) {
    const fileName = `f${diskSeq += 1}`;
    let pending = [];
    let pendingBytes = 0;
    let writable = null;
    let handle = null;
    let chain = (async () => {
      handle = await diskDir.getFileHandle(fileName, { create: true });
      writable = await handle.createWritable();
    })();
    chain.catch(() => {});
    const flush = () => {
      if (!pending.length) return;
      const parts = pending;
      pending = []; pendingBytes = 0;
      chain = chain.then(() => writable.write(new Blob(parts)));
      chain.catch(() => {});
    };
    diskFree -= size;
    return {
      onDisk: true,
      write(data) {
        pending.push(data);
        pendingBytes += data.byteLength;
        if (pendingBytes >= DISK_FLUSH) flush();
      },
      async finish(mime) {
        flush();
        await chain;
        await writable.close();
        const file = await handle.getFile();
        return file.slice(0, file.size, mime);
      },
      abort() {
        pending = [];
        diskFree += size;
        chain.then(() => writable.abort(), () => {}).catch(() => {})
          .then(() => diskDir.removeEntry(fileName)).catch(() => {});
      }
    };
  }

  function createSink(meta) {
    const size = Number(meta.size) || 0;
    if (diskDir && size >= DISK_THRESHOLD && size * 1.1 < diskFree) return diskSink(size);
    return memorySink();
  }

  // handlers:
  //   onStart(meta)            -> returns a token (e.g. the file's card) passed back to the other callbacks
  //   onProgress(token, pct)
  //   onDone(token, blob, meta)
  //   onFail(token, meta)      the file arrived but could not be stored
  //   onDrop(token, meta)      an unfinished file is abandoned (interruption or restart)
  function create(handlers) {
    let file = null;
    let sink = null;
    let token = null;
    let received = 0;
    initDiskStorage();

    function drop() {
      if (sink) sink.abort();
      if (file && handlers.onDrop) handlers.onDrop(token, file);
      file = null; sink = null; token = null; received = 0;
    }

    function begin(meta) {
      drop();
      file = meta;
      sink = createSink(meta);
      token = handlers.onStart(meta);
    }

    // Runs after the last byte: the next file may already be arriving meanwhile.
    async function complete(channel, meta, doneSink, doneToken) {
      let blob;
      try {
        blob = await doneSink.finish(meta.mime || 'application/octet-stream');
      } catch (err) {
        console.error('[receive] Could not store file:', meta.name, err);
        doneSink.abort();
        handlers.onFail(doneToken, meta);
        return;
      }
      handlers.onDone(doneToken, blob, meta);
      // ACK back over the DataChannel: the sender moves on to the next file.
      try { channel.send(JSON.stringify({ type: 'file-ack', id: meta.id })); } catch {}
    }

    function finish(channel) {
      const meta = file, doneSink = sink, doneToken = token;
      file = null; sink = null; token = null; received = 0;
      complete(channel, meta, doneSink, doneToken);
    }

    // Returns true when the message belonged to a file transfer.
    function handle(channel, data) {
      if (typeof data === 'string') {
        let msg;
        try { msg = JSON.parse(data); } catch { return false; }
        if (msg.type === 'file-start') {
          begin(msg);
          return true;
        }
        if (msg.type === 'file-end') {
          if (file && file.id === msg.id) finish(channel);
          return true;
        }
        if (msg.name && msg.size) {
          // Legacy simple header: { name, size, type: <mime> }, no file-end.
          begin({ id: 0, name: msg.name, size: msg.size, mime: msg.type, legacy: true });
          return true;
        }
        return false;
      }
      // Binary chunk
      if (!file) return true;
      sink.write(data);
      received += data.byteLength;
      handlers.onProgress(token, Math.min(100, Math.round(received / file.size * 100)));
      if (file.legacy && received >= file.size) finish(channel);
      return true;
    }

    return { handle, reset: drop, busy: () => !!file };
  }

  window.SendlyyReceive = { create };
})();
