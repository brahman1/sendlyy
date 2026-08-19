const fs = require('fs');
const file = 'D:/.gemini/antigravity/scratch/droplocal/public/sender.html';
let content = fs.readFileSync(file, 'utf8');

// FIX 1: Move text-share-box OUTSIDE of pick-area and simplify.
const stageContentRegex = /<div id="stage">([\s\S]*?)<!-- ── AdSense Mobile/m;
const match = content.match(stageContentRegex);

if (match) {
  const newStageHtml = `
      <div id="pick-area">
        <button id="pick-btn" aria-label="Choisir des fichiers">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          <span id="pick-btn-label">Choisir</span>
        </button>
        <div id="pick-label">Photos ou fichiers\\ndepuis votre galerie</div>
        <input type="file" id="file-input" multiple accept="*/*" aria-label="Sélectionner des fichiers" />
      </div>

      <div id="text-share-box" style="margin-top: 24px; text-align: center; max-width: 320px; width: 100%; align-self: center; z-index: 50; position: relative;">
        <textarea id="text-input" placeholder="Ou tapez / collez un texte (lien, mot de passe...)" rows="2" style="width: 100%; border-radius: 12px; padding: 12px; border: 1px solid var(--border); background: var(--surface2); color: var(--text); resize: none; font-family: inherit; font-size: 0.85rem; box-sizing: border-box;"></textarea>
        <button class="btn-secondary" id="add-text-btn" style="margin-top: 8px; width: 100%; box-sizing: border-box;">+ Ajouter le texte</button>
      </div>

      <!-- Multi-File Batch Preview Card -->
      <div id="preview-card" style="z-index: 100; position: relative;">
        <div class="batch-header">
          <span class="batch-title" id="batch-title"></span>
          <span class="batch-size" id="batch-size"></span>
        </div>
        <div class="file-list" id="file-list"></div>
        <div class="batch-actions">
          <button class="btn-secondary" id="add-more-btn">+ Ajouter</button>
          <button class="btn-secondary" id="clear-all-btn">Effacer</button>
          <button class="btn-primary" id="send-btn" style="display:block; flex: 1.5; padding: 7px 10px; border-radius: 99px; background: linear-gradient(135deg, var(--accent), var(--accent2)); color: #fff; font-family: inherit; font-size: .74rem; font-weight: 600; cursor: pointer; border: none;" data-i18n="senderSendBtn">Envoyer</button>
        </div>
      </div>

      <div id="swipe-hint" role="note" style="z-index: 100; position: relative;">
        <div class="arrow-up" aria-hidden="true"><span></span><span></span><span></span></div>
        <span id="swipe-hint-text">Glissez vers le haut pour envoyer</span>
      </div>

      `;
  content = content.replace(stageContentRegex, `<div id="stage">\n${newStageHtml}<!-- ── AdSense Mobile`);
}

// FIX 2: Update JS logic
// We need to manage text-share-box visibility in updateBatchUI
const updateBatchUiRegex = /function updateBatchUI\(\) \{([\s\S]*?)\}/;
content = content.replace(updateBatchUiRegex, `function updateBatchUI() {
    const textShareBox = document.getElementById('text-share-box');
    if (!selectedFiles.length) {
      previewCard.style.display = 'none';
      swipeHint.style.display = 'none';
      pickArea.style.display = 'flex';
      if(textShareBox) textShareBox.style.display = 'block';
      return;
    }
    previewCard.style.display = 'flex';
    swipeHint.style.display = 'flex';
    pickArea.style.display = 'none';
    if(textShareBox) textShareBox.style.display = 'none';

    const totalBytes = selectedFiles.reduce((acc, f) => acc + f.size, 0);
    batchTitle.textContent = \`\${selectedFiles.length} \${t('senderFilesSelected')}\`;
    batchSize.textContent = fmt(totalBytes);
    
    fileList.innerHTML = '';
    selectedFiles.forEach((f, i) => {
      const el = document.createElement('div');
      el.className = 'file-item';
      el.innerHTML = \`
        <span class="file-item-icon">\${emoji(f.type || (f.name === 'Texte_Partage.txt' ? 'text/plain' : ''))}</span>
        <div class="file-item-info">
          <div class="file-item-name" title="\${f.name}">\${f.name}</div>
          <div class="file-item-size">\${fmt(f.size)}</div>
        </div>
        <button class="remove-btn" aria-label="Retirer">&times;</button>
      \`;
      el.querySelector('.remove-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        removeFile(i);
      });
      fileList.appendChild(el);
    });
  }`);

// FIX 3: Event handling for gestures. Remove active class logic from swipeZone entirely.
content = content.replace(/swipeZone\.classList\.add\('active'\);/g, '');
content = content.replace(/swipeZone\.classList\.remove\('active'\);/g, '');

// Disable full-screen intercept of gestures on #swipe-zone, attach to document instead.
content = content.replace(/swipeZone\.addEventListener/g, 'document.addEventListener');

// Make sure clicks on buttons don't trigger gestures
content = content.replace(/function onGestureStart\(clientY\) \{/g, `function onGestureStart(clientY, target) {
    if (target && (target.closest('button') || target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')) return;`);
content = content.replace(/onGestureStart\(e\.touches\[0\]\.clientY\)/g, 'onGestureStart(e.touches[0].clientY, e.target)');
content = content.replace(/onGestureStart\(e\.clientY\)/g, 'onGestureStart(e.clientY, e.target)');


fs.writeFileSync(file, content, 'utf8');
console.log('Done');
