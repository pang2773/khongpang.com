import { runVocabQuiz } from '../quiz.js';

export const bodyParts = [
  ['眼睛', 'yǎn jīng', 'ดวงตา', '👀'],
  ['耳朵', 'ěr duo', 'หู', '👂'],
  ['鼻子', 'bí zi', 'จมูก', '👃'],
  ['嘴巴', 'zuǐ ba', 'ปาก', '👄'],
  ['舌頭', 'shé tou', 'ลิ้น', '👅'],
  ['牙齒', 'yá chǐ', 'ฟัน', '🦷'],
  ['手', 'shǒu', 'มือ', '✋'],
  ['腳', 'jiǎo', 'เท้า', '🦶'],
  ['腿', 'tuǐ', 'ขา', '🦵'],
  ['手臂', 'shǒu bì', 'แขน', '💪'],
  ['頭', 'tóu', 'ศีรษะ', '👤'],
  ['心臟', 'xīn zàng', 'หัวใจ', '🫀'],
];

const lesson = {
  id: 'body',
  name: 'สำรวจร่างกาย',
  icon: '👀',
  art: '👀 ✋',
  tag: 'ภาษาจีน • 12 ข้อ',
  desc: 'เรียนรู้คำศัพท์อวัยวะและร่างกาย',
  color: '#f7e4d5',
  types: ['Chinese'],
  age: [3, 6],
  start(ctx) {
    runVocabQuiz(ctx, lesson, {
      prompt: 'เลือกอวัยวะให้ตรงกับคำศัพท์',
      items: bodyParts,
    });
  },
};

export default lesson;
