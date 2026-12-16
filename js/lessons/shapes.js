import { runVocabQuiz } from '../quiz.js';

export const shapes = [
  ['圓形', 'yuán xíng', 'วงกลม', 'circle'],
  ['正方形', 'zhèng fāng xíng', 'สี่เหลี่ยมจัตุรัส', 'square'],
  ['三角形', 'sān jiǎo xíng', 'สามเหลี่ยม', 'triangle'],
  ['長方形', 'cháng fāng xíng', 'สี่เหลี่ยมผืนผ้า', 'rectangle'],
  ['橢圓形', 'tuǒ yuán xíng', 'วงรี', 'oval'],
  ['菱形', 'líng xíng', 'สี่เหลี่ยมขนมเปียกปูน', 'diamond'],
  ['星形', 'xīng xíng', 'รูปดาว', 'star'],
  ['愛心形', 'ài xīn xíng', 'รูปหัวใจ', 'heart'],
  ['月牙形', 'yuè yá xíng', 'รูปจันทร์เสี้ยว', 'crescent'],
  ['五邊形', 'wǔ biān xíng', 'ห้าเหลี่ยม', 'pentagon'],
  ['六邊形', 'liù biān xíng', 'หกเหลี่ยม', 'hexagon'],
  ['梯形', 'tī xíng', 'สี่เหลี่ยมคางหมู', 'trapezoid'],
];

const shapePaths = {
  circle: '<circle cx="50" cy="50" r="34"/>',
  square: '<rect x="18" y="18" width="64" height="64"/>',
  triangle: '<polygon points="50,10 90,84 10,84"/>',
  rectangle: '<rect x="9" y="26" width="82" height="48"/>',
  oval: '<ellipse cx="50" cy="50" rx="43" ry="26"/>',
  diamond: '<polygon points="50,10 79,50 50,90 21,50"/>',
  star: '<polygon points="50,8 62,36 92,39 70,60 77,91 50,75 23,91 30,60 8,39 38,36"/>',
  heart: '<path d="M50 86C39 75 9 57 9 32C9 8 39 5 50 25C61 5 91 8 91 32C91 57 61 75 50 86Z"/>',
  crescent: '<path d="M71 10a41 41 0 1 0 0 80 43 43 0 0 1 0-80Z"/>',
  pentagon: '<polygon points="50,9 90,38 75,86 25,86 10,38"/>',
  hexagon: '<polygon points="50,8 87,29 87,71 50,92 13,71 13,29"/>',
  trapezoid: '<polygon points="30,21 70,21 90,82 10,82"/>',
};

export function shapeIcon(id) {
  return (
    '<svg viewBox="0 0 100 100" class="shape-icon" aria-hidden="true" ' +
    'fill="#89b9d4" stroke="#457b9b" stroke-width="3.5" stroke-linejoin="round">' +
    shapePaths[id] +
    '</svg>'
  );
}

const lesson = {
  id: 'shapes',
  name: 'อาณาจักรรูปทรง',
  icon: '🔺',
  art: '🔵 🔺',
  tag: 'ภาษาจีน • 12 ข้อ',
  desc: 'จับคู่ชื่อภาษาจีนกับรูปทรง 2 มิติ',
  color: '#e1e8fa',
  types: ['Chinese', 'Math'],
  age: [4, 7],
  start(ctx) {
    runVocabQuiz(ctx, lesson, {
      prompt: 'เลือกรูปร่างให้ตรงกับคำศัพท์',
      items: shapes,
      renderOption: opt => shapeIcon(opt[3]),
    });
  },
};

export default lesson;
