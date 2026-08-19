const fs = require('fs');
const file = 'D:/.gemini/antigravity/scratch/droplocal/public/app.html';
let content = fs.readFileSync(file, 'utf8');

const oldFinalize = `function finalizeCard(card, blob, meta) {
    const url   = URL.createObjectURL(blob);
    const isImg = isImage(meta);
    card.innerHTML = \`
      \${isImg ? \`<img class="preview" src="\${url}" alt="\${meta.name}" loading="lazy" />\`
               : \`<div class="file-icon">\${emoji(meta)}</div>\`}
      <div class="meta">
        <div class="name" title="\${meta.name}">\${meta.name}</div>
        <div class="size">\${fmt(meta.size)}</div>
      </div>
      <a class="download-btn" href="\${url}" download="\${meta.name}">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        <span class="download-btn-text">\${t('appDownload')}</span>
      </a>
    \`;
  }`;

const newFinalize = `function finalizeCard(card, blob, meta) {
    if (meta.name === 'Texte_Partage.txt') {
      blob.text().then(text => {
        card.innerHTML = \`
          <div class="file-icon">📝</div>
          <div class="meta" style="flex:1;">
            <div class="name" style="font-size:0.8rem; color:var(--text); white-space:pre-wrap; word-break:break-word; max-height: 80px; overflow-y: auto; line-height: 1.4;">\${text}</div>
            <div class="size">Texte partagé</div>
          </div>
          <button class="download-btn copy-txt-btn" style="background:var(--surface2); color:var(--text); border:1px solid var(--border); padding: 8px 12px; cursor: pointer;">
            📋 Copier
          </button>
        \`;
        card.querySelector('.copy-txt-btn').addEventListener('click', () => {
          navigator.clipboard.writeText(text).then(() => {
            showToast('Texte copié !');
          });
        });
      });
      return;
    }

    const url   = URL.createObjectURL(blob);
    const isImg = isImage(meta);
    card.innerHTML = \`
      \${isImg ? \`<img class="preview" src="\${url}" alt="\${meta.name}" loading="lazy" />\`
               : \`<div class="file-icon">\${emoji(meta)}</div>\`}
      <div class="meta">
        <div class="name" title="\${meta.name}">\${meta.name}</div>
        <div class="size">\${fmt(meta.size)}</div>
      </div>
      <a class="download-btn" href="\${url}" download="\${meta.name}">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        <span class="download-btn-text">\${t('appDownload')}</span>
      </a>
    \`;
  }`;

// Find and replace the function body
const escapedOld = oldFinalize.replace(/[.*+?^\${}()|[\]\\]/g, '\\$&'); // wait, the string might have formatting differences.
// Instead of replacing exact, I'll use regex.
content = content.replace(/function finalizeCard\(card, blob, meta\) \{[\s\S]*?<\/a>\n\s*`;\n\s*\}/, newFinalize);

fs.writeFileSync(file, content, 'utf8');
console.log('Done');
