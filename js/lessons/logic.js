import { shuffle } from '../utils.js';
import { runQuiz } from '../quiz.js';

export const patterns = [
  { seq: ['🍎', '🍌', '🍎', '🍌', '🍎'], a: '🍌', opts: ['🍇', '🍌', '🍎'] },
  { seq: ['🔴', '🔵', '🔵', '🔴', '🔵'], a: '🔵', opts: ['🔴', '🟡', '🔵'] },
  { seq: ['🦖', '🦕', '🦖', '🦕', '🦖'], a: '🦕', opts: ['🦕', '🦖', '🐊'] },
  { seq: ['⭐', '🌙', '☀️', '⭐', '🌙'], a: '☀️', opts: ['🌙', '☀️', '⭐'] },
  { seq: ['🐱', '🐱', '🐶', '🐱', '🐱'], a: '🐶', opts: ['🐱', '🐹', '🐶'] },
  { seq: ['🍓', '🍋', '🍋', '🍓', '🍋'], a: '🍋', opts: ['🍋', '🍓', '🍉'] },
];

const lesson = {
  id: 'logic',
  name: 'นักสืบตัวจิ๋ว',
  icon: '🔎',
  art: '🔎 🧩',
  tag: 'ตรรกะ',
  desc: 'หาภาพที่หายไปจากลำดับ',
  color: '#dce9f6',
  types: ['Logic'],
  age: [4, 7],
  start(ctx) {
    runQuiz(ctx, lesson, {
      createQuestions: () =>
        shuffle(patterns).map(q => ({
          ...q,
          opts: shuffle(q.opts),
        })),
      renderPrompt: q =>
        '<div class="prompt">สังเกตลำดับ แล้วเลือกภาพถัดไป</div>' +
        '<div class="sequence">' +
        q.seq.map(v => `<span class="seqitem">${v}</span>`).join('') +
        '<span class="seqitem blank">?</span></div>',
      isCorrect: (q, opt) => opt === q.a,
      renderOption: opt => opt,
      getOptionAriaLabel: opt => opt,
      getFeedbackDetail: q => `รูปแบบถัดไปคือ ${q.a}`,
      getHint: () => 'ลองดูว่าภาพช่วงแรกวนซ้ำอย่างไร',
    });
  },
};

export default lesson;
