const fs = require('fs');
const file = 'D:/.gemini/antigravity/scratch/droplocal/public/i18n.js';
let lines = fs.readFileSync(file, 'utf8').split('\n');

const updates = {
  'fr': "'PC ↔ PC, PC ↔ Téléphone, Téléphone ↔ Téléphone, en quelques secondes via le même réseau Wi-Fi — sans câble, sans cloud, sans compte.'",
  'en': "'PC ↔ PC, PC ↔ Phone, Phone ↔ Phone, in seconds via the same Wi-Fi network — no cable, no cloud, no account.'",
  'es': "'PC ↔ PC, PC ↔ Teléfono, Teléfono ↔ Teléfono, en segundos por la misma red Wi-Fi — sin cable, sin nube, sin cuenta.'",
  'de': "'PC ↔ PC, PC ↔ Handy, Handy ↔ Handy, in Sekunden über dasselbe WLAN — kein Kabel, keine Cloud, kein Konto.'",
  'pt': "'PC ↔ PC, PC ↔ Celular, Celular ↔ Celular, em segundos pelo mesmo Wi-Fi — sem cabo, sem nuvem, sem conta.'",
  'it': "'PC ↔ PC, PC ↔ Telefono, Telefono ↔ Telefono, in pochi secondi tramite lo stesso Wi-Fi — senza cavo, senza cloud, senza account.'",
  'zh': "'PC ↔ PC, PC ↔ 手机, 手机 ↔ 手机, 几秒内通过同一 Wi-Fi 网络完成 — 无需线缆，无需云端，无需账号。'",
  'ja': "'PC ↔ PC, PC ↔ スマホ, スマホ ↔ スマホ、同じWi-Fi経由で数秒で完了 — ケーブル不要、クラウド不要、アカウント不要。'",
  'ar': "'كمبيوتر ↔ كمبيوتر، كمبيوتر ↔ هاتف، هاتف ↔ هاتف، في ثوانٍ عبر نفس شبكة Wi-Fi — بدون كابل، بدون سحابة، بدون حساب.'"
};

let currentLang = null;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const langMatch = line.match(/^\s*([a-z]{2,5})\s*:\s*\{\s*$/);
  if (langMatch) {
    currentLang = langMatch[1];
  }
  
  if (currentLang && updates[currentLang]) {
    if (line.match(/^\s*heroSub\s*:/)) {
      lines[i] = `    heroSub: ${updates[currentLang]},`;
    }
  }
}

fs.writeFileSync(file, lines.join('\n'), 'utf8');
console.log('Done');
