import { runVocabQuiz } from '../quiz.js';

export const animals = [
  ['恐龍', 'kǒng lóng', 'ไดโนเสาร์', '🦖'],
  ['兔子', 'tù zi', 'กระต่าย', '🐇'],
  ['大象', 'dà xiàng', 'ช้าง', '🐘'],
  ['貓咪', 'māo mī', 'แมว', '🐱'],
  ['熊貓', 'xióng māo', 'แพนด้า', '🐼'],
  ['猴子', 'hóu zi', 'ลิง', '🐒'],
  ['獅子', 'shī zi', 'สิงโต', '🦁'],
  ['企鵝', 'qǐ é', 'เพนกวิน', '🐧'],
];

const lesson = {
  id: 'animals',
  name: 'ภารกิจไดโนเสาร์',
  icon: '🦕',
  art: '🦖 🥚',
  tag: 'ภาษาจีน',
  desc: 'จับคู่คำศัพท์สัตว์กับภาพ',
  color: '#dcebd5',
  types: ['Chinese'],
  age: [3, 6],
  start(ctx) {
    runVocabQuiz(ctx, lesson, {
      prompt: 'เลือกสัตว์ให้ตรงกับคำศัพท์',
      items: animals,
    });
  },
};

export default lesson;
