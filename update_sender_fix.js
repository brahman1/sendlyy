const fs = require('fs');
const file = 'D:/.gemini/antigravity/scratch/droplocal/public/sender.html';
let content = fs.readFileSync(file, 'utf8');

// Insert Text Sharing box after pick-area
const textShareHtml = `
      <div id="text-share-box" style="margin-top: 20px; text-align: center; max-width: 400px; width: 100%; align-self: center;">
        <textarea id="text-input" placeholder="Ou tapez / collez un texte (mot de passe, lien...)" rows="2" style="width: 100%; border-radius: 12px; padding: 12px; border: 1px solid var(--border); background: var(--surface2); color: var(--text); resize: none; font-family: inherit; font-size: 0.85rem; box-sizing: border-box;"></textarea>
        <button class="btn-secondary" id="add-text-btn" style="margin-top: 8px; width: 100%; box-sizing: border-box;">+ Ajouter le texte</button>
      </div>
`;
if (!content.includes('id="text-share-box"')) {
  content = content.replace(/(<div id="pick-area">[\s\S]*?<\/div>)/, `$1\n${textShareHtml}`);
}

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
if (!content.includes('addTextBtn.addEventListener')) {
  content = content.replace(/(function updateBatchUI\(\) \{)/, `${textShareJs}\n  $1`);
}

fs.writeFileSync(file, content, 'utf8');
console.log('Done');
