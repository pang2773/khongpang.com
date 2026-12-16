import { shuffle, optionsFrom } from './utils.js';

export function runQuiz(ctx, lesson, config) {
  const questions = config.createQuestions();
  let idx = 0;
  let locked = false;
  let answer = null;
  let showHint = false;

  function render() {
    const q = questions[idx];
    ctx.app.innerHTML = ctx.shell(
      lesson,
      idx + (locked ? 1 : 0),
      questions.length,
      `ภารกิจ ${idx + 1} / ${questions.length}`
    );
    const backEl = document.querySelector('#back');
    if (backEl && backEl.tagName !== 'A') backEl.onclick = ctx.home;

    let content = config.renderPrompt(q);

    content +=
      '<div class="options" role="group" aria-label="ตัวเลือก">' +
      q.opts
        .map((opt, i) => {
          const right = config.isCorrect(q, opt);
          const cls = answer === i ? (right ? ' good' : ' bad') : '';
          const label = config.renderOption(opt, q);
          const title = config.getOptionAriaLabel(opt, q);
          return `<button class="option${cls}" data-opt="${i}" aria-label="${title}" ${locked ? 'disabled' : ''}>${label}</button>`;
        })
        .join('') +
      '</div>';

    if (locked) {
      const detail = config.getFeedbackDetail(q);
      const nextLabel = idx === questions.length - 1 ? 'รับรางวัล' : 'ไปภารกิจต่อไป';
      content += `<div class="feedback good" role="status">🎉 太棒了！ เก่งมาก!<br>${detail}</div><button class="primary" id="next">${nextLabel}</button>`;
    } else {
      if (answer !== null) {
        content += '<div class="feedback bad" role="status">ไม่เป็นไร! 加油！ ลองอีกครั้งนะ</div>';
      }
      content += `<button class="hint" id="hint">${showHint ? 'ซ่อนคำใบ้' : '💡 ขอคำใบ้'}</button>`;
      if (showHint) {
        content += `<div class="sub">${config.getHint(q)}</div>`;
      }
    }

    document.querySelector('#body').innerHTML = content;

    ctx.app.querySelectorAll('[data-opt]').forEach(btn => {
      btn.onclick = () => {
        if (locked) return;
        answer = Number(btn.dataset.opt);
        locked = config.isCorrect(q, q.opts[answer]);
        render();
        if (locked && config.onCorrect) {
          config.onCorrect(q, ctx);
        }
      };
    });

    if (config.bindEvents) {
      config.bindEvents(q, ctx);
    }

    const hintBtn = document.querySelector('#hint');
    if (hintBtn) {
      hintBtn.onclick = () => {
        showHint = !showHint;
        render();
      };
    }

    const nextBtn = document.querySelector('#next');
    if (nextBtn) {
      nextBtn.onclick = () => {
        idx++;
        locked = false;
        answer = null;
        showHint = false;
        if (idx >= questions.length) {
          ctx.finish(lesson);
        } else {
          render();
        }
      };
    }
  }

  render();
}

export function runVocabQuiz(ctx, lesson, { prompt, items, renderOption }) {
  runQuiz(ctx, lesson, {
    createQuestions: () =>
      shuffle(items).map(item => ({
        item,
        opts: optionsFrom(items, item),
      })),
    renderPrompt: q => {
      const [word, py] = q.item;
      return (
        `<div class="prompt">${prompt}</div>` +
        `<div class="word" lang="zh-Hant">${word}</div>` +
        `<div class="pinyin">${py}</div>` +
        '<button class="sound" id="speak">🔊 ฟังเสียง</button>' +
        '<div class="audioNotice" id="audioNotice" role="status"></div>'
      );
    },
    isCorrect: (q, opt) => opt === q.item,
    renderOption: renderOption || (opt => opt[3]),
    getOptionAriaLabel: opt => opt[2],
    getFeedbackDetail: q => `${q.item[0]} (${q.item[1]}) = ${q.item[2]}`,
    getHint: q => q.item[2],
    bindEvents: (q, context) => {
      const speakBtn = document.querySelector('#speak');
      if (speakBtn) speakBtn.onclick = () => context.speak(q.item[0]);
    },
  });
}
