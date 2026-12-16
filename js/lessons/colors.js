import { runVocabQuiz } from '../quiz.js';

export const colors = [
  ['紅色', 'hóng sè', 'สีแดง', '#e34e50'],
  ['黃色', 'huáng sè', 'สีเหลือง', '#f9cf47'],
  ['藍色', 'lán sè', 'สีน้ำเงิน', '#3480d9'],
  ['綠色', 'lǜ sè', 'สีเขียว', '#58a967'],
  ['粉紅色', 'fěn hóng sè', 'สีชมพู', '#f3a0c5'],
  ['紫色', 'zǐ sè', 'สีม่วง', '#9872c7'],
  ['橘色', 'jú sè', 'สีส้ม', '#ed963e'],
  ['白色', 'bái sè', 'สีขาว', '#fffefb'],
];

const lesson = {
  id: 'colors',
  name: 'มหัศจรรย์แห่งสี',
  icon: '🎨',
  art: '🎨 🌈',
  tag: 'ภาษาจีน',
  desc: 'ฟังเสียงแล้วเลือกสีที่ถูกต้อง',
  color: '#f7e1eb',
  types: ['Chinese'],
  age: [3, 6],
  start(ctx) {
    runVocabQuiz(ctx, lesson, {
      prompt: 'ฟังเสียง แล้วเลือกสีที่ตรงกับคำศัพท์',
      items: colors,
      renderOption: opt => `<span class="colorball" style="background:${opt[3]}"></span>`,
    });
  },
};

export default lesson;
