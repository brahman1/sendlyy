# Guide : Amélioration UX pour le transfert PC à PC et PC à Téléphone sur Sendlyy
Voici le résumé et le code nécessaire pour adapter Sendlyy afin qu'il soit aussi fluide sur ordinateur que sur mobile.
## 1. Modifications dans `public/app.html` (Le Récepteur)
**A.** Ajouter le bouton "Copier le lien" sous le QR code (vers la ligne 298) :
```html
<div class="qr-url" id="qr-url">Génération…</div>
<!-- NOUVEAU BOUTON COPIER -->
<button id="copy-link-btn" class="btn-secondary" style="margin-top: 12px; padding: 6px 14px; font-size: 0.75rem; font-weight: 500; border-radius: 8px; cursor: pointer; background: var(--surface2); color: var(--text); border: 1px solid var(--border); transition: border-color .2s;" onclick="copyLink()">
  🔗 <span id="copy-text" data-i18n="appCopyLink">Copier le lien</span>
</button>
```

**B.** Dans la balise `<script>`, ajoutez la fonction pour copier :

```javascript
  // ── Copier le lien ────────────────────────────────────────────────────────────
  function copyLink() {
    const url = qrUrl.textContent;
    if (!url || url.includes('…')) return;
    navigator.clipboard.writeText(url).then(() => {
      showToast(t('appLinkCopied') || 'Lien copié !');
    }).catch(() => {
      showToast('Erreur de copie');
    });
  }
```

## 2. Modifications dans `public/sender.html` (L'Envoyeur)
**A.** Ajouter le bouton `send-btn` dans `<div class="batch-actions">` (vers la ligne 290) :

```html
<div class="batch-actions">
  <button class="btn-secondary" id="add-more-btn">+ Ajouter</button>
  <button class="btn-secondary" id="clear-all-btn">Effacer</button>
  <!-- NOUVEAU BOUTON ENVOYER (masqué par défaut) -->
  <button class="btn-primary" id="send-btn" style="display:none; flex: 1.5; padding: 7px 10px; border-radius: 99px; background: linear-gradient(135deg, var(--accent), var(--accent2)); color: #fff; font-family: inherit; font-size: .74rem; font-weight: 600; cursor: pointer; border: none;" data-i18n="senderSendBtn">Envoyer</button>
</div>
```

**B.** Dans le bloc `<script>`, ajoutez la gestion du clic et le Drag & Drop :

```javascript
  // ── Adaptation UX pour Ordinateur (PC / Mac) ───────────────────────────────────
  const sendBtn = document.getElementById('send-btn');
  const isDesktop = !matchMedia('(pointer: coarse)').matches || window.innerWidth > 768;
  if (isDesktop) {
    sendBtn.style.display = 'block';
  }
  sendBtn.addEventListener('click', triggerSendBatch);
  
  // Drag & Drop
  const dndZone = document.getElementById('stage');
  dndZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    if (isDesktop) dndZone.style.boxShadow = 'inset 0 0 0 2px var(--accent)';
  });
  dndZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dndZone.style.boxShadow = 'none';
  });
  dndZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dndZone.style.boxShadow = 'none';
    const droppedFiles = Array.from(e.dataTransfer.files);
    if (!droppedFiles.length) return;
    
    droppedFiles.forEach(nf => {
      if (!selectedFiles.some(f => f.name === nf.name && f.size === nf.size)) {
        selectedFiles.push(nf);
      }
    });
    updateBatchUI();
  });
```

## 3. Modifications dans `public/i18n.js` (Traductions)
Modifiez/ajoutez ces valeurs dans l'objet `fr` (et adaptez pour les autres langues) :

```javascript
appInstruction: '<strong>1.</strong> Scannez le QR Code avec un téléphone<br><strong>2.</strong> OU copiez le lien sur un autre PC<br><strong>3.</strong> Sélectionnez et envoyez vos fichiers',
senderSwipeBatch: 'Glissez vers le haut ou cliquez sur Envoyer',
appCopyLink: 'Copier le lien',
appLinkCopied: 'Lien copié !',
senderSendBtn: 'Envoyer'
```
