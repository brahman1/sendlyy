const fs = require('fs');
const file = 'D:/.gemini/antigravity/scratch/droplocal/public/i18n.js';
let lines = fs.readFileSync(file, 'utf8').split('\n');

const updates = {
  'fr': "'<strong>1.</strong> Scannez le QR avec un <strong>téléphone</strong><br><strong>2.</strong> OU ouvrez le lien sur un <strong>autre PC</strong><br><strong>3.</strong> Envoyez et recevez dans les deux sens !'",
  'en': "'<strong>1.</strong> Scan the QR with a <strong>phone</strong><br><strong>2.</strong> OR open the link on <strong>another PC</strong><br><strong>3.</strong> Send and receive in both directions!'",
  'es': "'<strong>1.</strong> Escanea el QR con un <strong>teléfono</strong><br><strong>2.</strong> O abre el enlace en <strong>otro PC</strong><br><strong>3.</strong> ¡Envía y recibe en ambas direcciones!'",
  'de': "'<strong>1.</strong> Scannen Sie den QR mit einem <strong>Handy</strong><br><strong>2.</strong> ODER öffnen Sie den Link auf einem <strong>anderen PC</strong><br><strong>3.</strong> Senden und empfangen in beide Richtungen!'",
  'pt': "'<strong>1.</strong> Escaneie o QR com um <strong>celular</strong><br><strong>2.</strong> OU abra o link em <strong>outro PC</strong><br><strong>3.</strong> Envie e receba em ambas as direções!'",
  'it': "'<strong>1.</strong> Scansiona il QR con un <strong>telefono</strong><br><strong>2.</strong> OPPURE apri il link su un <strong>altro PC</strong><br><strong>3.</strong> Invia e ricevi in entrambe le direzioni!'",
  'zh': "'<strong>1.</strong> 用<strong>手机</strong>扫描二维码<br><strong>2.</strong> 或在<strong>另一台PC</strong>上打开链接<br><strong>3.</strong> 双向发送和接收！'",
  'ja': "'<strong>1.</strong> <strong>スマホ</strong>でQRをスキャン<br><strong>2.</strong> または<strong>別のPC</strong>でリンクを開く<br><strong>3.</strong> 双方向で送受信！'",
  'ar': "'<strong>1.</strong> امسح الرمز بواسطة <strong>هاتف</strong><br><strong>2.</strong> أو افتح الرابط على <strong>كمبيوتر آخر</strong><br><strong>3.</strong> أرسل واستقبل في كلا الاتجاهين!'"
};

let currentLang = null;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const langMatch = line.match(/^\s*([a-z]{2,5})\s*:\s*\{\s*$/);
  if (langMatch) {
    currentLang = langMatch[1];
  }
  
  if (currentLang && updates[currentLang]) {
    if (line.match(/^\s*appInstruction\s*:/)) {
      lines[i] = `    appInstruction: ${updates[currentLang]},`;
    }
  }
}

fs.writeFileSync(file, lines.join('\n'), 'utf8');
console.log('Done');
