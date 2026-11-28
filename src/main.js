(function () {
  'use strict';

  const CSS = __CSS__;
  const KEY_ENABLED = 'msa.enabled';
  const KEY_QUIET = 'msa.quietConsole';
  const STYLE_ID = 'mathsmart-art';

  let enabled = GM_getValue(KEY_ENABLED, true);
  const quiet = GM_getValue(KEY_QUIET, true);

__NOTICE_FEATURE__

  // 旧版门户是另一个站点，只做它自己那一套，下面 MathSmart 的部分不运行。
  if (location.hostname === 'portal.math.pku.edu.cn') {
    if (enabled) installOldPortal(CSS);
    GM_registerMenuCommand(`${enabled ? '✅' : '⬜'} 启用美化（刷新生效）`, () => {
      GM_setValue(KEY_ENABLED, !enabled);
      location.reload();
    });
    return;
  }

  const store = { get: key => GM_getValue(`msa.${key}`), set: (key, value) => GM_setValue(`msa.${key}`, value) };
  const noticeApi = createSiteNoticeApi(store);
  installCaptureCommands(() => enabled);
  const isHomePage = () => /^\/schedule\/?$/.test(location.pathname);
  const syncPortal = installPortal({
    noticeApi, isHomePage, isEnabled: () => enabled, loadSeminars: fetchMathSeminars, store,
    disable: () => { GM_setValue(KEY_ENABLED, false); setEnabled(false); },
  });
  installNoticeAttachments(noticeApi, () => isHomePage() && !document.querySelector('.msa-home'));

  /* ---------- 样式注入 ---------- */
  const styleEl = document.createElement('style');
  styleEl.id = STYLE_ID;
  styleEl.textContent = CSS;

  function mount() {
    const parent = document.head || document.documentElement;
    // 保证我们的 <style> 永远在 head 最后，同优先级时覆盖站点样式
    if (styleEl.parentNode !== parent || parent.lastElementChild !== styleEl) {
      parent.appendChild(styleEl);
    }
  }

  function setEnabled(on) {
    enabled = on;
    document.documentElement.classList.toggle('msa', on);
    if (on) mount();
    else styleEl.remove();
    syncPortal();
  }

  if (document.documentElement) setEnabled(enabled);
  else document.addEventListener('DOMContentLoaded', () => setEnabled(enabled), { once: true });

  // Vite 懒加载路由时会往 head 里插新的 <link>/<style>，把我们挪回最后
  let pending = false;
  const observer = new MutationObserver(() => {
    if (!enabled || pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      if (enabled) mount();
    });
  });
  const watchHead = () => observer.observe(document.head, { childList: true });
  if (document.head) watchHead();
  else document.addEventListener('DOMContentLoaded', watchHead, { once: true });

  /* ---------- 静音 emoji 调试日志 ---------- */
  if (quiet) {
    const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    const noisy = /^\s*(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]|【)/u;
    for (const level of ['log', 'info', 'debug']) {
      const original = win.console[level];
      if (typeof original !== 'function') continue;
      win.console[level] = function (first, ...rest) {
        if (typeof first === 'string' && noisy.test(first)) return;
        return original.call(this, first, ...rest);
      };
    }
  }

  /* ---------- 油猴菜单 ---------- */
  GM_registerMenuCommand(`${enabled ? '✅' : '⬜'} 启用美化（点击切换）`, () => {
    GM_setValue(KEY_ENABLED, !enabled);
    setEnabled(!enabled);
  });
  GM_registerMenuCommand(`${quiet ? '✅' : '⬜'} 静音调试日志（刷新生效）`, () => {
    GM_setValue(KEY_QUIET, !quiet);
    location.reload();
  });
})();
