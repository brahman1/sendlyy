// Line icons shared by the transfer pages (replaces emoji, which look different on every device).
(function () {
  const svg = (paths, size) => `<svg class="ico" width="${size || 24}" height="${size || 24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const SHEET = '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>';
  const PATHS = {
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-4.5-4.5L7 20"/>',
    video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
    audio: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    pdf: SHEET + '<path d="M9 13h6M9 17h4"/>',
    archive: '<path d="M4 8h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M3 4h18v4H3z"/><path d="M10 12h4"/>',
    text: '<path d="M5 6h14M5 11h14M5 16h9"/>',
    file: SHEET,
    warn: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.01"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
  };
  function kind(mime, name) {
    mime = String(mime || '').toLowerCase();
    name = String(name || '').toLowerCase();
    if (name === 'texte_partage.txt') return 'text';
    if (mime.startsWith('image/') || /\.(jpe?g|png|gif|webp|heic|avif|svg|bmp)$/.test(name)) return 'image';
    if (mime.startsWith('video/') || /\.(mp4|mov|webm|mkv|avi)$/.test(name)) return 'video';
    if (mime.startsWith('audio/') || /\.(mp3|wav|ogg|flac|m4a)$/.test(name)) return 'audio';
    if (mime.includes('pdf') || /\.pdf$/.test(name)) return 'pdf';
    if (mime.includes('zip') || /\.(zip|rar|7z|tar|gz)$/.test(name)) return 'archive';
    return 'file';
  }
  window.SendlyyIcons = {
    get: (name, size) => svg(PATHS[name] || PATHS.file, size),
    forFile: (mime, name, size) => svg(PATHS[kind(mime, name)], size),
  };
})();
