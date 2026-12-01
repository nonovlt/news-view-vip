(function () {
  'use strict';

  const toastEl = document.getElementById('toast');
  const toastTextEl = document.getElementById('toast-text');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl || !toastTextEl) return;
    toastTextEl.textContent = msg || 'Berhasil disalin!';
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const originalHTML = btn.innerHTML;
    let btnTimer = null;

    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      const msg = btn.getAttribute('data-msg');
      if (!text) return;

      const copied = await copyText(text);
      showToast(copied ? msg : 'Salin manual: ' + text);

      if (copied) {
        btn.classList.add('is-copied');
        btn.textContent = '✓ Tersalin';
        if (btnTimer) clearTimeout(btnTimer);
        btnTimer = setTimeout(() => {
          btn.classList.remove('is-copied');
          btn.innerHTML = originalHTML;
        }, 1800);
      }
    });
  });
})();
