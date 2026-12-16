import { shuffle, optionsFrom } from '../utils.js';
import { runQuiz } from '../quiz.js';

export const nums = [
  ['一', 'yī'],
  ['二', 'èr'],
  ['三', 'sān'],
  ['四', 'sì'],
  ['五', 'wǔ'],
  ['六', 'liù'],
  ['七', 'qī'],
  ['八', 'bā'],
  ['九', 'jiǔ'],
  ['十', 'shí'],
];

const countingEmojis = ['🍎', '⭐', '🍓', '🐟', '🥚'];

const lesson = {
  id: 'numbers',
  name: 'นักผจญภัยตัวเลข',
  icon: '🔢',
  art: '🍎 🍎',
  tag: 'ภาษาจีน • คณิต',
  desc: 'นับสิ่งของและเลือกตัวเลขจีน',
  color: '#f9e9bf',
  types: ['Math', 'Chinese'],
  age: [4, 6],
  start(ctx) {
    runQuiz(ctx, lesson, {
      createQuestions: () =>
        shuffle(nums.map((item, i) => ({ item, n: i + 1 })))
          .slice(0, 8)
          .map(q => ({
            ...q,
            opts: optionsFrom(nums, q.item),
            emoji: shuffle(countingEmojis)[0],
          })),
      renderPrompt: q =>
        '<div class="prompt">นับดูสิ มีทั้งหมดกี่ชิ้น?</div>' +
        `<div class="counting" aria-label="${q.n} ชิ้น">` +
        Array.from({ length: q.n }, () => `<span>${q.emoji}</span>`).join('') +
        '</div>',
      isCorrect: (q, opt) => opt === q.item,
      renderOption: opt => `<span class="zh">${opt[0]}</span><span class="small">${opt[1]}</span>`,
      getOptionAriaLabel: opt => opt[0],
      getFeedbackDetail: q => `${q.item[0]} (${q.item[1]}) = ${q.n}`,
      getHint: () => 'ชี้นับทีละชิ้น แล้วเลือกเลขจีนที่ตรงกับจำนวน',
      onCorrect: (q, context) => context.speak(q.item[0]),
    });
  },
};

export default lesson;
