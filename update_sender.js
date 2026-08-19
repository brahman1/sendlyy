const fs = require('fs');
const file = 'D:/.gemini/antigravity/scratch/droplocal/public/sender.html';
let content = fs.readFileSync(file, 'utf8');

// 1. Make Send Button always visible
content = content.replace('style="display:none; flex: 1.5;', 'style="display:block; flex: 1.5;');
content = content.replace(
  "  if (isDesktop) {\n    sendBtn.style.display = 'block';\n  }", 
  ""
);

// 2. Add Text sharing box
const textShareHtml = `
      <div id="text-share-box" style="margin-top: 20px; text-align: center; max-width: 400px; width: 100%; align-self: center;">
        <textarea id="text-input" placeholder="Ou tapez / collez un texte (mot de passe, lien...)" rows="2" style="width: 100%; border-radius: 12px; padding: 12px; border: 1px solid var(--border); background: var(--surface2); color: var(--text); resize: none; font-family: inherit; font-size: 0.85rem;"></textarea>
        <button class="btn-secondary" id="add-text-btn" style="margin-top: 8px; width: 100%;">+ Ajouter le texte</button>
      </div>
`;
// Insert right after the choose-btn-wrap
content = content.replace(/(<div class="choose-btn-wrap">[\s\S]*?<\/div>)/, `$1\n${textShareHtml}`);

// 3. Add JS for Text sharing
const textShareJs = `
  const textInput = document.getElementById('text-input');
  const addTextBtn = document.getElementById('add-text-btn');
  if (addTextBtn && textInput) {
    addTextBtn.addEventListener('click', () => {
      const txt = textInput.value.trim();
      if (!txt) return;
      const file = new File([txt], "Texte_Partage.txt", { type: "text/plain" });
      selectedFiles.push(file);
      updateBatchUI();
      textInput.value = '';
    });
  }
`;
// Insert before updateBatchUI function definition
content = content.replace(/(function updateBatchUI\(\) \{)/, `${textShareJs}\n  $1`);

fs.writeFileSync(file, content, 'utf8');
console.log('Done');
