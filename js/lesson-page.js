import { loadScores, saveStars, updateScoreDisplay, speak } from './utils.js';
import { mountLessonShareBar } from './share.js';

export function mountLessonPage(lesson, { homeUrl = '../../learning-land/' } = {}) {
  const app = document.querySelector('#app');
  const scores = loadScores();
  let timer = null;
  let runId = 0;

  updateScoreDisplay(scores);

  function stop() {
    runId++;
    if (timer) clearTimeout(timer);
    timer = null;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }

  function home() {
    stop();
    window.location.href = homeUrl;
  }

  function shell(currentLesson, progress, max, label) {
    return (
      '<section class="game">' +
      `<a class="back" id="back" href="${homeUrl}">‹ กลับไปเลือกเกม</a>` +
      `<div class="gamehead" style="background:${currentLesson.color}">` +
      `<div><h2>${currentLesson.name}</h2><div class="sub">${currentLesson.desc}</div></div>` +
      `<span class="gameicon">${currentLesson.icon}</span>` +
      '</div>' +
      `<div class="progress" role="progressbar" aria-label="ความคืบหน้า" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="${max}">` +
      `<div style="width:${(100 * progress) / max}%"></div>` +
      '</div>' +
      `<div class="status"><span>${label}</span><span>⭐ ${progress} / ${max}</span></div>` +
      '<div id="body" class="panel"></div>' +
      '</section>'
    );
  }

  function finish(currentLesson) {
    saveStars(scores, currentLesson.id, 3);
    app.innerHTML =
      '<section class="game"><div class="panel celebrate">' +
      '<div class="result">🏆</div>' +
      '<h2>恭喜你！</h2>' +
      '<h2>เยี่ยมมาก นักผจญภัย!</h2>' +
      `<p>ผ่านเกม ${currentLesson.name} แล้ว</p>` +
      '<div class="result" style="font-size:48px">⭐⭐⭐</div>' +
      '<p>ได้รับรางวัล 3 ดาว</p>' +
      '<div class="actions">' +
      '<button class="primary" id="again">เล่นอีกครั้ง</button>' +
      `<a class="secondary" id="returnHome" href="${homeUrl}">กลับไปเลือกเกม</a>` +
      '</div></div></section>';
    document.querySelector('#again').onclick = start;
  }

  const ctx = {
    app,
    shell,
    home,
    finish,
    speak,
    getRunId: () => runId,
    setTimer(fn, ms) {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        fn();
      }, ms);
    },
  };

  function start() {
    stop();
    lesson.start(ctx);
  }

  window.addEventListener?.('pagehide', stop);
  mountLessonShareBar(app, lesson.name);
  start();
}
