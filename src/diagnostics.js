  function installCaptureCommands(isEnabled) {
    const key = 'msa.debug-captures.v1';
    const sessionKey = 'msa.capture-flow.v1';
    const limit = 192;
    let observer;
    let timer;
    let deadline;

    function readFlow() {
      try { return JSON.parse(sessionStorage.getItem(sessionKey)); } catch { return null; }
    }

    function saveFlow(flow) {
      sessionStorage.setItem(sessionKey, JSON.stringify(flow));
    }

    function record(captures, flow, edge) {
      const app = document.querySelector('#app');
      if (!app?.children.length) return;
      const capture = collectPortalCapture(app, isEnabled());
      const last = captures.at(-1);
      if (flow && !edge && last?.flow === flow.id && capture.key === last.key
        && String(capture.scroll) === String(last.scroll)
        && JSON.stringify(capture.roots) === JSON.stringify(last.roots)) return last;
      capture.id = `capture-${Date.now()}-${captures.length}-${Math.random().toString(36).slice(2, 7)}`;
      if (flow) capture.flow = flow.id;
      if (edge) capture.from = edge;
      captures.push(capture);
      GM_setValue(key, captures.slice(-limit));
      return capture;
    }

    function finishStep() {
      observer?.disconnect();
      observer = undefined;
      clearTimeout(timer);
      const flow = readFlow();
      if (!flow?.pending) return;
      const capture = record(GM_getValue(key, []), flow, flow.pending);
      if (capture) flow.current = capture.id;
      delete flow.pending;
      saveFlow(flow);
    }

    function waitForPage() {
      observer?.disconnect();
      deadline = Date.now() + 4000;
      function settle() {
        clearTimeout(timer);
        timer = setTimeout(finishStep, Math.max(0, Math.min(700, deadline - Date.now())));
      }
      if (document.body) {
        observer = new MutationObserver(settle);
        observer.observe(document.body, { childList: true, characterData: true, subtree: true });
      }
      settle();
    }

    function finishLoading() {
      if (readFlow()?.pending) waitForPage();
    }

    function recordClick(event) {
      if (!event.isTrusted || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const flow = readFlow();
      if (!flow) return;
      let control = event.target instanceof Element && event.target.closest(captureControls);
      let label = captureAction(control);
      while (control && !label) {
        control = control.parentElement?.closest(captureControls);
        label = captureAction(control);
      }
      if (!label) return;
      const app = document.querySelector('#app');
      if (!app) return;
      const ref = captureRef(captureRoots(app), control);
      if (!ref) return;
      if (flow.pending) finishStep();
      const current = readFlow();
      const before = record(GM_getValue(key, []), current);
      if (!before) return;
      current.pending = { id: before.id, ref, label };
      saveFlow(current);
      waitForPage();
    }

    GM_registerMenuCommand('开始录制只读页面流程', () => {
      if (readFlow()) { alert('当前标签页正在录制。'); return; }
      const flow = { id: `flow-${Date.now()}` };
      const capture = record(GM_getValue(key, []), flow);
      if (!capture) { alert('页面尚未加载完成。'); return; }
      flow.current = capture.id;
      saveFlow(flow);
      alert('开始录制。可以点击通知、工作台入口和返回按钮。');
    });
    GM_registerMenuCommand('结束页面流程录制', () => {
      if (!readFlow()) { alert('当前标签页没有正在录制的流程。'); return; }
      finishStep();
      sessionStorage.removeItem(sessionKey);
      alert('录制结束。可通过「下载页面调试快照」导出。');
    });
    GM_registerMenuCommand('采集当前页面结构', () => {
      const captures = GM_getValue(key, []);
      if (!record(captures, null)) { alert('页面尚未加载完成。'); return; }
      alert(`已采集当前页面。现有 ${Math.min(captures.length, limit)} 份快照。`);
    });
    GM_registerMenuCommand('下载页面调试快照', () => {
      if (readFlow()?.pending) finishStep();
      const captures = GM_getValue(key, []);
      if (!captures.length) { alert('请先采集页面结构。'); return; }
      const blob = new Blob([JSON.stringify({ format: 'mathsmart-layout/v1', captures }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const download = document.createElement('a');
      download.href = url;
      download.download = 'mathsmart-layout-captures.json';
      document.body.append(download);
      download.click();
      download.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    });
    document.addEventListener('click', recordClick, true);
    window.addEventListener('popstate', () => {
      const flow = readFlow();
      if (!flow?.current || flow.pending) return;
      flow.pending = { id: flow.current, label: '浏览器返回或前进' };
      saveFlow(flow);
      waitForPage();
    });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', finishLoading, { once: true });
    else finishLoading();
  }

  const captureControls = 'a, button, [role="button"], .notice-item-student, .notice-item, .msa-list .msa-row, .el-card, .platform-card, .category-card, .system-card, .quick-entry, .quick-item, .service-item, .action-segment, [class*="more"]';
  const captureModuleNames = new Set('全院通讯录|师生访谈|学生活动室预约|奖励奖学金|综合测评|优秀毕业生|毕业生管理|离校管理|出国交流资助/出访审批|博士生工位管理|博士生资格考试|助教系统|预约谈话|奖学金申请|综测打分|出国交流申请|活动室预约|离校系统'.split('|'));

  function captureAction(node) {
    if (!node) return;
    const text = node.textContent.trim().replace(/\s+/g, '');
    const names = /^(?:MathSmart|首页|通知公告|办事服务|我的待办|工作台|教务信息|学院通知|学生园地|全部通知|通用办公平台|学工事务平台|教学业务平台|搜索|阅读更多|(?:查看(?:全部|所有|更多)|更多|全部)(?:通知|教务信息|学院通知|学生园地|公告)?|返回(?:上一级|上页|首页|工作台|教务信息|学院通知|学生园地|全部通知|办事服务|我的待办))$/i;
    if (names.test(text)) return text;
    if (captureModuleNames.has(text) || /^(?:关闭|返回上级|查看预约|个人中心)$/.test(text)) return text;
    if (node.classList.contains('msa-nav__toggle')) return '展开通知栏目';
    if (node.classList.contains('msa-account__trigger')) return '展开账户菜单';
    if (node.closest('.notice-item-student, .notice-item, .msa-row')) return '打开通知';
    if (node.closest('.platform-card, .category-card, .system-card, .quick-entry, .quick-item, .service-item, .msa-workbench-grid')
      || /^(通用办公平台|学工事务平台|教学业务平台)/.test(text)) return '打开业务入口';
  }

  function captureRoots(app) {
    const selector = '.floating-back-wrap, .el-overlay, [role="dialog"]';
    return [app, ...[...document.querySelectorAll(selector)]
      .filter(node => !app.contains(node) && !node.parentElement?.closest(selector))];
  }

  function captureRef(roots, control) {
    const index = roots.findIndex(root => root.contains(control));
    if (index < 0) return;
    const path = [];
    for (let node = control; node !== roots[index]; node = node.parentElement) {
      path.unshift([...node.parentElement.childNodes].indexOf(node));
    }
    return [index, ...path].join('.');
  }

  function collectPortalCapture(app, enabled) {
    const unsafePage = typeof unsafeWindow === 'undefined' ? window : unsafeWindow;
    const router = unsafePage.document.querySelector('#app')?.__vue_app__?.config?.globalProperties?.$router;
    const current = router?.currentRoute?.value;
    const patterns = (current?.matched || []).map(record => record.path).filter(path => typeof path === 'string');
    const query = new URLSearchParams(location.search);
    const view = query.get('msa-view');
    const category = /^(?:academic-info-student|college-notice-student|student-garden-student)$/.test(query.get('category') || '') ? query.get('category') : undefined;
    const notice = query.has('msa-notice') || query.has('msa-title')
      || Boolean(app.querySelector('.el-dialog .notice-detail')?.getClientRects().length);
    const mode = enabled ? 'art' : 'native';
    const labels = /^(?:MathSmart|首页|通知公告|办事服务|我的待办|工作台|教务信息|学院通知|学生园地|全部通知|学术报告|搜索|查询|检索|旧内网|学院邮箱|学院官网|个人中心|退出登录|登录|通用办公平台|学工事务平台|教学业务平台|快速入口|我的收藏|常用服务|总通知数|本周新增|阅读更多|返回\s*(?:上一级|上页|首页|工作台)|搜索(?:模块名称|通知标题)?[…\.]*|(?:查看(?:全部|所有|更多)|更多|全部)(?:通知|教务信息|学院通知|学生园地|公告)?)$/i;
    const layoutTokens = /header|card|nav|banner|grid|list|layout|search|filter|workbench|workspace|notice|section|wrapper|container|floating|dialog|form|menu|toolbar|sidebar|content|page/;
    const properties = ['display', 'position', 'visibility', 'overflow', 'box-sizing', 'width', 'max-width', 'height', 'min-height', 'padding', 'margin', 'gap', 'grid-template-columns', 'flex-direction', 'flex-wrap', 'align-items', 'justify-content', 'text-align', 'font-size', 'line-height', 'font-weight', 'background-color', 'color', 'border-radius', 'border-width', 'border-style', 'border-color', 'background-image', 'top', 'right', 'bottom', 'left', 'z-index'];
    let remaining = 2600;
    let truncated = false;

    function routePath(path) {
      return path.split('/').map(part => !part || (/^[a-z][a-z0-9_:-]{0,39}$/i.test(part) && !/\d{4}|[a-f0-9]{16}/i.test(part)) ? part : ':id').join('/');
    }

    function label(value) {
      const text = String(value ?? '').trim().replace(/\s+/g, ' ');
      if (/^欢迎(?:回来|您)?[\s，,:：]/.test(text)) return '欢迎回来，示例用户';
      if (/^(?:在(?:首页|工作台|全部通知|教务信息|学院通知|学生园地|办事服务|我的待办)中)?搜索(?:通知、报告与服务)?$/.test(text)) return text;
      return labels.test(text) || captureModuleNames.has(text) || /^(?:关闭|返回上级|查看预约|该模块暂未开放)$/.test(text) ? text : undefined;
    }

    function nodeRecord(node, depth, ref) {
      if (remaining <= 0 || depth > 48) { truncated = true; return; }
      remaining--;
      if (node.nodeType === 3) return node.textContent.trim() ? { text: label(node.textContent) || '〔示例文本〕' } : undefined;
      if (node.nodeType !== 1 || /^(script|style|template|iframe|object|embed|noscript)$/.test(node.localName)) return;
      const classes = [...node.classList].filter(name => /^[a-z][a-z0-9_-]{0,70}$/i.test(name) && !/\d{5}/.test(name));
      const record = { tag: node.localName };
      if (classes.length) record.classes = classes;
      if (node.matches(captureControls)) record.ref = ref;
      if (node.scrollLeft || node.scrollTop) record.scroll = [node.scrollLeft || 0, node.scrollTop || 0].map(Math.round);
      if (node.matches('a, button, label, h1, h2, h3, h4, [role="button"]')) record.label = label(node.textContent);
      const attrs = {};
      for (const name of ['role', 'type', 'aria-expanded', 'aria-hidden']) {
        const value = node.getAttribute(name);
        if (value && /^[a-z-]{1,26}$/.test(value)) attrs[name] = value;
      }
      for (const name of ['placeholder', 'aria-label', 'title']) {
        const value = label(node.getAttribute(name));
        if (value) attrs[name] = value;
      }
      for (const name of node.getAttributeNames()) if (/^data-v-[a-f0-9]{6,12}$/.test(name)) attrs[name] = '';
      if (node.hidden) attrs.hidden = '';
      if (node.localName === 'a') {
        try {
          const target = new URL(node.href, location.href);
          if (target.origin === location.origin) record.target = routePath(target.pathname);
        } catch { /* 非导航链接只保留结构。 */ }
      }
      if (Object.keys(attrs).length) record.attrs = attrs;
      if (depth < 2 || classes.some(name => layoutTokens.test(name)) || node.localName === 'input') {
        const style = getComputedStyle(node);
        record.layout = Object.fromEntries(properties.map(name => [name, style.getPropertyValue(name)])
          .filter(([name, value]) => name !== 'background-image' || /^linear-gradient\([\w\s%.,#()+-]+\)$/.test(value)));
        const bounds = node.getBoundingClientRect();
        record.box = [bounds.x, bounds.y, bounds.width, bounds.height].map(Math.round);
      }
      const text = record.label;
      const children = [...node.childNodes].map((child, index) => nodeRecord(child, depth + 1, `${ref}.${index}`)).filter(Boolean);
      if (text && children.length === 1 && children[0].text) children[0].text = text;
      if (children.length) record.children = children;
      return record;
    }

    const path = routePath(patterns.at(-1) || location.pathname);
    const page = /^(home|academic|college|garden|notices|services|tasks)$/.test(view || '') ? view : '';
    const viewport = [innerWidth, innerHeight];
    const browser = navigator.userAgent.match(/Version\/[\d.]+(?=.*Safari)/)?.[0] || undefined;
    const roots = captureRoots(app).map((root, index) => nodeRecord(root, 0, String(index))).filter(Boolean);
    const scroll = [window.scrollX || 0, window.scrollY || 0].map(Math.round);
    const queryKeys = [...query.keys()].filter(key => /^(?:category|from|categoryId|id|page|size|msa-(?:view|notice|title|time|category))$/.test(key));
    return { key: JSON.stringify([path, page, category, notice, mode, viewport[0]]), path, routes: patterns.map(routePath), queryKeys, category, page, notice, mode, viewport, scroll, browser, truncated, roots };
  }
