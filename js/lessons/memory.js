import { shuffle } from '../utils.js';
import { animals } from './animals.js';

const lesson = {
  id: 'memory',
  name: 'เปิดการ์ดจับคู่',
  icon: '🃏',
  art: '🃏 🐻',
  tag: 'ความจำ',
  desc: 'เปิดการ์ดเพื่อหาสัตว์คู่เหมือน',
  color: '#e8e0f5',
  types: ['Logic', 'Memory'],
  age: [3, 6],
  start(ctx) {
    const deck = shuffle(
      shuffle(animals)
        .slice(0, 4)
        .flatMap((a, i) => [{ id: i, a }, { id: i, a }])
    );
    const matched = new Set();
    let open = [];
    let moves = 0;
    let locked = false;

    function render() {
      ctx.app.innerHTML = ctx.shell(
        lesson,
        matched.size,
        4,
        `จับคู่สัตว์ ${matched.size} / 4`
      );
      const backEl = document.querySelector('#back');
      if (backEl && backEl.tagName !== 'A') backEl.onclick = ctx.home;
      document.querySelector('#body').innerHTML =
        '<div class="prompt">เปิดการ์ด 2 ใบเพื่อจับคู่สัตว์</div>' +
        '<div class="memory">' +
        deck
          .map((c, i) => {
            const isMatched = matched.has(c.id);
            const isOpen = open.includes(i);
            const cls = isMatched ? 'matched' : isOpen ? 'open' : '';
            const label = isMatched || isOpen ? c.a[2] : `เปิดการ์ด ${i + 1}`;
            const disabled = isMatched || isOpen || locked ? 'disabled' : '';
            const content = isMatched || isOpen ? c.a[3] : '?';
            return `<button class="${cls}" data-card="${i}" aria-label="${label}" ${disabled}>${content}</button>`;
          })
          .join('') +
        '</div>' +
        `<div class="sub">เปิดคู่ไปแล้ว ${moves} ครั้ง</div>` +
        '<div class="audioNotice" id="audioNotice"></div>';

      ctx.app.querySelectorAll('[data-card]').forEach(btn => {
        btn.onclick = () => flip(Number(btn.dataset.card));
      });
    }

    function flip(i) {
      if (locked || open.includes(i) || matched.has(deck[i].id)) return;
      open.push(i);
      if (open.length === 1) {
        render();
        return;
      }
      moves++;
      locked = true;
      const match = deck[open[0]].id === deck[open[1]].id;
      render();
      const id = ctx.getRunId();
      if (match) ctx.speak(deck[i].a[0]);
      ctx.setTimer(() => {
        if (id !== ctx.getRunId()) return;
        if (match) matched.add(deck[i].id);
        open = [];
        locked = false;
        if (matched.size === 4) {
          ctx.finish(lesson);
        } else {
          render();
        }
      }, match ? 650 : 950);
    }

    render();
  },
};

export default lesson;
