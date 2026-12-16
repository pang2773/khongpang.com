import { lessonList } from './lessons/index.js';
import { loadScores, updateScoreDisplay } from './utils.js';
import { shareBarHtml, bindShareBar } from './share.js';

const gameTypes = ['All', 'Logic', 'Math', 'Thai', 'Chinese', 'English', 'Memory'];
const ageRanges = [
  { value: 'all', label: 'ทุกช่วงอายุ' },
  { value: '3-4', label: '3–4 ปี' },
  { value: '5-6', label: '5–6 ปี' },
  { value: '7-8', label: '7–8 ปี' },
  { value: '9-12', label: '9–12 ปี' },
];

const app = document.querySelector('#app');

let activeType = 'All';
let activeAge = 'all';
let scores = loadScores();

function filterGames(type = activeType, age = activeAge) {
  const bounds = age === 'all' ? null : age.split('-').map(Number);
  return lessonList.filter(lesson => {
    const matchesType = type === 'All' || lesson.types.includes(type);
    const matchesAge = !bounds || (lesson.age[0] <= bounds[1] && lesson.age[1] >= bounds[0]);
    return matchesType && matchesAge;
  });
}

function home() {
  scores = loadScores();
  const entries = filterGames();
  app.innerHTML =
    '<section class="hero">' +
    '<div class="heroText">' +
    '<div class="eyebrow">Little L’s Learning Land</div>' +
    '<h1>สวัสดี นักผจญภัย!</h1>' +
    '<p>เล่นสนุก เรียนรู้ และสะสมดาวไปด้วยกัน</p>' +
    '</div>' +
    '<div class="heroArt" aria-hidden="true">🦕</div>' +
    '</section>' +
    '<div class="sectionhead"><div>' +
    '<h2>เลือกเกมที่อยากเล่น</h2>' +
    `<div class="sub">เกม ${lessonList.length} แบบ • ไม่จับเวลา • ลองใหม่ได้</div>` +
    '</div></div>' +
    '<section class="filterbox" aria-label="ตัวกรองเกม">' +
    '<div class="filtergroup types">' +
    '<div class="filterlabel">Game Type · ประเภทเกม</div>' +
    '<div class="chips" role="group" aria-label="ประเภทเกม">' +
    gameTypes
      .map(
        type =>
          `<button class="chip${activeType === type ? ' active' : ''}" data-type="${type}" aria-pressed="${activeType === type}">` +
          `${type === 'All' ? 'All · ทั้งหมด' : type}</button>`
      )
      .join('') +
    '</div></div>' +
    '<div class="filtergroup">' +
    '<label class="filterlabel" for="ageFilter">Age Range · ช่วงอายุ</label>' +
    '<select id="ageFilter" class="age-select">' +
    ageRanges
      .map(
        a =>
          `<option value="${a.value}" ${activeAge === a.value ? 'selected' : ''}>${a.label}</option>`
      )
      .join('') +
    '</select></div>' +
    '<button id="resetFilter" class="filter-reset">ล้างตัวกรอง</button>' +
    '</section>' +
    `<div class="resultsbar" role="status"><span>พบ ${entries.length} จาก ${lessonList.length} เกม</span><span>ช่วงอายุแนะนำ</span></div>` +
    (entries.length
      ? '<div class="cards">' +
        entries
          .map(
            l =>
              `<a class="tile" data-game="${l.id}" href="../lessons/${l.id}/">` +
              `<div class="art" style="background:${l.color}">${l.art}</div>` +
              '<div class="tilebody">' +
              `<div class="tilemeta"><span class="tag">${l.tag}</span><span class="age-badge">${l.age.join('–')} ปี</span></div>` +
              `<h3>${l.name}</h3>` +
              `<p>${l.desc}</p>` +
              `<div class="play"><span>เริ่มเล่น</span><span>${scores[l.id] ? '⭐'.repeat(scores[l.id]) : '▶'}</span></div>` +
              '</div></a>'
          )
          .join('') +
        '</div>'
      : '<div class="empty-state">' +
        '<div class="empty-icon">🌱</div>' +
        '<h3>ยังไม่มีเกมในหมวดที่เลือก</h3>' +
        '<p>ลองเปลี่ยนประเภทเกมหรือช่วงอายุเพื่อค้นหาเกมอื่น</p>' +
        '<button id="emptyReset" class="primary">ดูเกมทั้งหมด</button>' +
        '</div>') +
    shareBarHtml('ชอบเว็บนี้ไหม? แชร์ให้เพื่อนมาเล่นด้วยกัน') +
    '<div class="foot">สำหรับการเล่นกับผู้ปกครอง • ไม่มีโฆษณา ไม่มีการสมัครสมาชิก</div>';

  app.querySelectorAll('[data-type]').forEach(btn => {
    btn.onclick = () => {
      activeType = btn.dataset.type;
      home();
      app.querySelector(`[data-type="${activeType}"]`)?.focus?.();
    };
  });

  document.querySelector('#ageFilter').onchange = e => {
    activeAge = e.target.value;
    home();
    document.querySelector('#ageFilter')?.focus?.();
  };

  const reset = () => {
    activeType = 'All';
    activeAge = 'all';
    home();
  };
  document.querySelector('#resetFilter').onclick = reset;
  const emptyBtn = document.querySelector('#emptyReset');
  if (emptyBtn) emptyBtn.onclick = reset;

  bindShareBar(app);
  updateScoreDisplay(scores);
}

window.addEventListener?.('pageshow', e => {
  if (e.persisted) home();
});

home();
