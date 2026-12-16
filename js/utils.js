export const STORAGE_KEY = 'littleL-progress-v1';

export function loadScores() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

export function saveStars(scores, id, n) {
  scores[id] = Math.max(scores[id] || 0, n);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
  } catch {}
  updateScoreDisplay(scores);
}

export function totalStars(scores) {
  return Object.values(scores).reduce((sum, val) => sum + (Number(val) || 0), 0);
}

export function updateScoreDisplay(scores) {
  const el = document.querySelector('#totalScore');
  if (el) el.textContent = `⭐ ${totalStars(scores)} ดาว`;
}

export function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function optionsFrom(data, item) {
  return shuffle([item, ...shuffle(data.filter(x => x !== item)).slice(0, 2)]);
}

export function speak(text) {
  const notice = document.querySelector('#audioNotice');
  if (!('speechSynthesis' in window)) {
    if (notice) notice.textContent = 'อุปกรณ์นี้ไม่รองรับเสียงอ่าน';
    return;
  }
  try {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-TW';
    utterance.rate = 0.75;
    const voices = speechSynthesis.getVoices();
    const voice =
      voices.find(v => v.lang.toLowerCase().replace('_', '-') === 'zh-tw') ||
      voices.find(v => v.lang.toLowerCase().startsWith('zh'));
    if (voice) utterance.voice = voice;
    if (notice) {
      notice.textContent =
        voice && voice.lang.toLowerCase().replace('_', '-') === 'zh-tw'
          ? ''
          : 'เสียงอ่านขึ้นอยู่กับเสียงภาษาจีนที่มีบนอุปกรณ์';
    }
    utterance.onerror = () => {
      if (notice) {
        notice.textContent = 'ยังเล่นเสียงไม่ได้ ลองเปิดเสียงจีนในเครื่องหรือลองอีกครั้ง';
      }
    };
    speechSynthesis.speak(utterance);
  } catch {
    if (notice) notice.textContent = 'อุปกรณ์นี้ยังเล่นเสียงไม่ได้';
  }
}
