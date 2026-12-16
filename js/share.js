const FB_ICON =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' +
  '<path fill="currentColor" d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.77l-.44 2.91h-2.33V22c4.78-.76 8.43-4.92 8.43-9.94Z"/>' +
  '</svg>';

const LINK_ICON =
  '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>' +
  '<path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>' +
  '</svg>';

export function getShareUrl() {
  return document.querySelector('link[rel="canonical"]')?.href || window.location.href;
}

export function shareBarHtml(label = 'ชวนเพื่อนมาเล่นด้วยกัน') {
  const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getShareUrl())}`;
  return (
    '<section class="share-bar" aria-label="แชร์หน้านี้">' +
    `<span class="share-text">${label}</span>` +
    '<div class="share-buttons">' +
    `<a class="share-btn share-fb" href="${fbUrl}" target="_blank" rel="noopener noreferrer" data-share-fb>` +
    `${FB_ICON}<span>แชร์บน Facebook</span></a>` +
    `<button type="button" class="share-btn share-copy" data-share-copy>` +
    `${LINK_ICON}<span>คัดลอกลิงก์</span></button>` +
    '</div>' +
    '</section>'
  );
}

export function bindShareBar(root = document) {
  const fbBtn = root.querySelector('[data-share-fb]');
  if (fbBtn) {
    fbBtn.addEventListener('click', e => {
      const width = 600;
      const height = 560;
      const left = Math.max(0, Math.round((window.screen.width - width) / 2));
      const top = Math.max(0, Math.round((window.screen.height - height) / 2));
      const popup = window.open(
        fbBtn.href,
        'fb-share',
        `width=${width},height=${height},left=${left},top=${top},noopener,noreferrer`
      );
      if (popup) e.preventDefault();
    });
  }

  const copyBtn = root.querySelector('[data-share-copy]');
  if (copyBtn) {
    let resetTimer = null;
    copyBtn.addEventListener('click', async () => {
      const url = getShareUrl();
      let copied = false;
      try {
        await navigator.clipboard.writeText(url);
        copied = true;
      } catch {
        const input = document.createElement('input');
        input.value = url;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        copied = document.execCommand('copy');
        input.remove();
      }
      if (copied) {
        const span = copyBtn.querySelector('span');
        if (span) span.textContent = 'คัดลอกลิงก์แล้ว!';
        copyBtn.classList.add('copied');
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          if (span) span.textContent = 'คัดลอกลิงก์';
          copyBtn.classList.remove('copied');
        }, 2000);
      }
    });
  }
}

export function mountLessonShareBar(appEl, lessonName) {
  if (!appEl || document.querySelector('.share-mount')) return;
  const wrap = document.createElement('div');
  wrap.className = 'wrap share-mount';
  wrap.innerHTML = `<div class="game">${shareBarHtml(`แชร์เกม ${lessonName} ให้เพื่อนเล่น`)}</div>`;
  appEl.insertAdjacentElement('afterend', wrap);
  bindShareBar(wrap);
}
