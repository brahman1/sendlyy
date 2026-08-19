const fs = require('fs');
const file = 'D:/.gemini/antigravity/scratch/droplocal/public/i18n.js';
let lines = fs.readFileSync(file, 'utf8').split('\n');

const updates = {
  'fr': {
    title: "'Documents, Archives & Textes'",
    desc: "'Envoyez des dossiers ZIP, ou partagez instantanément du texte (liens, mots de passe) avec copie en 1 clic.'"
  },
  'en': {
    title: "'Documents, Archives & Text'",
    desc: "'Send ZIP folders, or instantly share text (links, passwords) with 1-click copy.'"
  },
  'es': {
    title: "'Documentos, Archivos y Texto'",
    desc: "'Envía carpetas ZIP, o comparte texto al instante (enlaces, contraseñas) con copia en 1 clic.'"
  },
  'de': {
    title: "'Dokumente, Archive & Text'",
    desc: "'Senden Sie ZIP-Ordner oder teilen Sie Text (Links, Passwörter) sofort mit 1-Klick-Kopie.'"
  },
  'pt': {
    title: "'Documentos, Arquivos e Texto'",
    desc: "'Envie pastas ZIP ou compartilhe texto instantaneamente (links, senhas) com cópia em 1 clique.'"
  },
  'it': {
    title: "'Documenti, Archivi e Testo'",
    desc: "'Invia cartelle ZIP o condividi testo istantaneamente (link, password) con copia in 1 clic.'"
  },
  'zh': {
    title: "'文档、档案和文本'",
    desc: "'发送ZIP文件夹，或通过一键复制即时分享文本（链接、密码）。'"
  },
  'ja': {
    title: "'ドキュメント、アーカイブ、テキスト'",
    desc: "'ZIPフォルダを送信したり、テキスト（リンク、パスワード）を1クリックで即座に共有できます。'"
  },
  'ar': {
    title: "'المستندات والأرشيفات والنصوص'",
    desc: "'أرسل مجلدات ZIP، أو شارك النصوص (روابط، كلمات مرور) على الفور مع نسخ بنقرة واحدة.'"
  }
};

let currentLang = null;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const langMatch = line.match(/^\s*([a-z]{2,5})\s*:\s*\{\s*$/);
  if (langMatch) {
    currentLang = langMatch[1];
  }
  
  if (currentLang && updates[currentLang]) {
    if (line.match(/^\s*secSpeedCard3Title\s*:/)) {
      lines[i] = `    secSpeedCard3Title: ${updates[currentLang].title},`;
    }
    if (line.match(/^\s*secSpeedCard3Desc\s*:/)) {
      lines[i] = `    secSpeedCard3Desc: ${updates[currentLang].desc},`;
    }
  }
}

fs.writeFileSync(file, lines.join('\n'), 'utf8');
console.log('Done');
