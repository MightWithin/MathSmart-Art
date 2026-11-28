  // 统一页头、学生首页、通知阅读和业务页外壳。结构与类名按 DESIGN.md 编写。
  function installPortal({ noticeApi, isHomePage, isEnabled, loadSeminars, store, disable }) {
    /* ---------- 原站约定 ---------- */
    const params = ['msa-notice', 'msa-title', 'msa-time', 'msa-category', 'msa-view'];
    const categories = {
      '教务信息': 'academic-info-student',
      '学生园地': 'student-garden-student',
      '学院通知': 'college-notice-student',
      '通知公告': 'announcement-student',
    };
    const sectionKeys = { '教务信息': 'academic', '学生园地': 'garden', '学院通知': 'college', '通知公告': 'announcement' };
    const boards = { academic: '教务信息', garden: '学生园地', college: '学院通知', notices: '全部通知' };
    const views = { home: '首页', ...boards };
    const legacyBoards = { '/schedule/academic-notice': 'academic', '/schedule/student-garden': 'garden', '/schedule/college-notice': 'college' };
    const legacyCategories = Object.fromEntries(Object.entries(boards)
      .map(([view, label]) => [categories[label], view]).filter(([category]) => category));
    const pageHeaders = '.page-header, .page-head, .workbench-header, .workspace-header, .dashboard-header';
    const moduleHeaders = '.top-navbar, .main-layout > .header, .module-shell > .header';
    const nativeHeaders = `${pageHeaders}, ${moduleHeaders}, .welcome-header, .app-header, .site-header, header`;
    const nativeLayers = '.floating-back-wrap, .el-overlay, [role="dialog"], script, style, template';
    const workspaceRoots = '.subsystem-selection, .subsystem-modules, .workbench-container, .workspace-container, .dashboard-container, .workbench-page, .workspace-page, .dashboard-page';
    const workspaceGroups = '.workbench-grid, .workspace-grid, .dashboard-grid, .module-grid, .function-grid, .app-grid, .service-grid, .shortcut-grid, .quick-links, .platform-grid, .platform-cards, .quick-entry-grid';
    const shortcutTypes = 'a, button, .el-card, .module-card, .service-item, .function-card, .shortcut-card, .platform-card, .quick-entry, [role="link"], [role="button"]';
    const accountLabels = new Set(['个人中心', '我的账户', '预约总览', '退出登录', '登录', '旧内网', '学院邮箱', '学院官网', '工作台']);
    const noticeMoreLabel = /^(?:更多|查看(?:全部|所有|更多)|全部)(?:通知|公告|教务信息|学院通知|学生园地)?$/;
    const actionElements = 'a, button, input, select, textarea, [role="button"]';
    const todoItems = '.msa-home > .msa-todos .msa-todo, .todo-section:not(.msa-x-tasks) :is(.todo-list-student li, .todo-item-student, .todo-item)';
    const hiddenClasses = ['msa-x-title', 'msa-x-titlebar', 'msa-x-control', 'msa-x-banner', 'msa-x-search', 'msa-x-sidemenu', 'msa-x-rooms', 'msa-x-dir', 'msa-x-todo'];
    const favoritesTab = '收藏';
    // 重新设计过的业务页。不在这里的页面一律保持原站的样子，脚本不加页头、不改样式；
    // 首页（含通知公告）和工作台另外判断。以后设计了新的页面，把路径前缀加进来。
    const designedPages = ['/activity-room', '/directory', '/schedule/todo-list', '/me'];
    // 通知列表在这个宽度以上分两列，和 50-reading.css 里的断点一致。
    const wideBoard = matchMedia('(min-width: 1200px)');

    /* ---------- 状态 ---------- */
    const searchQueries = new Map();
    const workbenchChildren = new Set();
    const homeOrigins = new Map();
    const saved = store?.get('favorites');
    const favorites = new Set(Array.isArray(saved) ? saved : []);
    let home;
    let shell;
    let article;
    let articleKey;
    let board;
    let boardRequest;
    let boardNotices = [];
    let nativePage;
    let searchScope;
    let homeTitle;
    let homeUrl;
    let noticeIndex = [];
    let accountActions = new Map();
    let accountName = typeof store?.get('name') === 'string' ? store.get('name') : '';
    let workbenchEntry;
    let workbenchPath;
    let workbenchVisit;
    let watchedRouter;
    let legacyRedirect;
    let homeNote;
    let homeLayout;
    let homeCards = new Set();
    let workbenchFilter = '';
    // 只有主动换教室时才允许概览代为打开房间，离开该路线即清除意图。
    // 在下拉里选了一间还不知道编号的活动室时，要先回列表页再替用户点它的「预约」。
    // 这个待办记在会话存储里：中途整页重新加载也不会丢，否则就会停在列表页（按时间查看）。
    let roomHandoff = (() => { try { return JSON.parse(sessionStorage.getItem('msa.roomHandoff')) || undefined; } catch { return undefined; } })();
    const keepRoomHandoff = value => {
      roomHandoff = value;
      try { value ? sessionStorage.setItem('msa.roomHandoff', JSON.stringify(value)) : sessionStorage.removeItem('msa.roomHandoff'); } catch { /* 只是不能跨刷新记住。 */ }
    };
    let openingRoom;
    let roomList = Array.isArray(store?.get('roomList')) ? store.get('roomList') : [];
    let roomIds = store?.get('roomIdsByCode') ?? {};
    let roomsListUrl = '/activity-room/activity-room';
    let boardPage = { view: '', query: '', index: 0 };
    let savedScroll;
    let pending = false;

    /* ---------- 小工具 ---------- */
    const cleanTitle = value => String(value ?? '').trim().replace(/\s+/g, ' ');
    const cleanTime = value => String(value ?? '').match(/\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(?::\d{2})?/)?.[0].replace('T', ' ');
    const actionLabel = node => cleanTitle(node?.textContent).replace(/\s+/g, '');
    const normalizePath = path => path?.replace(/\/+$/, '') || '/';
    const normalClick = event => !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    const part = selector => shell.querySelector(selector);

    function element(tag, className, text) {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text) node.textContent = text;
      return node;
    }

    function button(className, text) {
      const node = element('button', className, text);
      node.type = 'button';
      return node;
    }

    function link(text, href, className) {
      const node = element('a', className, text);
      node.href = href;
      return node;
    }

    function setText(node, text) {
      if (node.textContent !== text) node.textContent = text;
    }

    // 给一组原站节点加上类名，并从不再属于这组的节点上去掉。
    function setNativeClasses(root, className, nodes) {
      const next = new Set(nodes);
      for (const old of root.querySelectorAll(`.${className}`)) {
        if (!next.has(old)) old.classList.remove(className);
      }
      for (const node of next) node.classList.add(className);
    }

    /* ---------- 地址与路由 ---------- */
    function viewQuery(url) {
      return url.protocol === 'file:' ? new URLSearchParams(url.hash.slice(1)) : url.searchParams;
    }

    function pageUrl(picked, view = 'home') {
      const offline = location.protocol === 'file:';
      const url = new URL(isHomePage() || offline ? location.href : '/schedule', location.href);
      const query = viewQuery(url);
      params.forEach(key => query.delete(key));
      if (offline) query.delete('preview-page');
      if (view !== 'home') query.set('msa-view', view);
      if (picked?.id) query.set('msa-notice', picked.id);
      else if (picked) {
        query.set('msa-title', picked.title);
        query.set('msa-time', picked.time);
        query.set('msa-category', picked.category);
      }
      if (url.protocol === 'file:') url.hash = query.toString();
      return url;
    }

    function currentNotice() {
      const query = viewQuery(new URL(location.href));
      const id = query.get('msa-notice');
      const title = query.get('msa-title');
      const time = cleanTime(query.get('msa-time'));
      const category = query.get('msa-category');
      if (id) return { id };
      if (title && time && Object.values(categories).includes(category)) return { title, time, category };
    }

    function currentView() {
      const view = viewQuery(new URL(location.href)).get('msa-view');
      return Object.hasOwn(views, view) && (!currentNotice() || Object.hasOwn(boards, view)) ? view : 'home';
    }

    function originView(origin) {
      const view = viewQuery(new URL(origin)).get('msa-view');
      return Object.hasOwn(views, view) ? view : 'home';
    }

    function siteRouter() {
      const pageWindow = typeof unsafeWindow === 'undefined' ? window : unsafeWindow;
      return pageWindow.document.querySelector('#app')?.__vue_app__?.config?.globalProperties?.$router;
    }

    async function navigate(url) {
      try {
        const router = siteRouter();
        if (router) await router.push(url.pathname + url.search + url.hash);
        else if (url.pathname === location.pathname) history.pushState(history.state, '', url);
        else return false;
        sync();
        return location.href === url.href;
      } catch {
        return false;
      }
    }

    function navigateLink(event, url) {
      if (!normalClick(event)) return;
      workbenchVisit = undefined;
      event.preventDefault();
      return navigate(url).then(opened => {
        if (!opened) location.assign(url);
        return opened;
      });
    }

    function openNativePath(path) {
      const router = siteRouter();
      if (router?.push) router.push(path).catch(() => location.assign(path));
      else location.assign(path);
    }

    function scroller() {
      for (let ancestor = home?.parentElement || nativePage?.root; ancestor && ancestor !== document.body; ancestor = ancestor.parentElement) {
        if (/(auto|scroll)/.test(getComputedStyle(ancestor).overflowY)) return ancestor;
      }
      return document.scrollingElement;
    }

    /* ---------- 工作台识别 ---------- */
    const floatingAction = label => [...document.querySelectorAll('.floating-back-wrap .action-segment')]
      .find(action => actionLabel(action) === label);
    const nativeWorkbench = () => floatingAction('返回工作台');
    const isWorkbenchLabel = value => /^(工作台|(?:student|user)?[-_ ]?(?:workbench|workspace|dashboard))$/i.test(cleanTitle(value));
    const isAuthPath = path => /^\/(?:login|auth|cas|callback)(?:\/|$)/i.test(path);
    const isWorkbenchChild = path => Boolean(workbenchPath && path !== workbenchPath
      && (workbenchChildren.has(path) || (workbenchPath !== '/' && path.startsWith(`${workbenchPath}/`))));

    function findWorkbench(router, route, path) {
      if (workbenchVisit && Date.now() > workbenchVisit.until) workbenchVisit = undefined;
      if (workbenchVisit && location.href !== workbenchVisit.from) {
        if (!workbenchPath && !isHomePage() && !isAuthPath(path) && !legacyBoards[path]) workbenchPath = path;
        workbenchVisit = undefined;
      }
      const known = path.match(/^\/(?:[^/]+\/)?(?:workbench|workspace|dashboard)(?=\/|$)/i)?.[0];
      const records = [...(route?.matched ?? []), ...(router?.getRoutes?.() ?? [])];
      const registered = records.find(record => record.path?.startsWith('/') && !/[:*]/.test(record.path)
        && (isWorkbenchLabel(record.name) || isWorkbenchLabel(record.meta?.title)));
      if (!workbenchPath) {
        if (records.some(record => record.path === '/subsystem-selection')) workbenchPath = '/subsystem-selection';
        else if (registered) workbenchPath = normalizePath(registered.path);
        else if (known) workbenchPath = known;
        else if (!isHomePage() && isWorkbenchLabel(route?.meta?.title)) workbenchPath = path;
      }
    }

    function openWorkbench(action = workbenchEntry) {
      if (action) {
        if (!workbenchPath && isHomePage()) workbenchVisit = { from: location.href, until: Date.now() + 5000 };
        action.click();
      } else if (workbenchPath) {
        openNativePath(workbenchPath);
      }
    }

    function workbenchParent(route, path) {
      if (!workbenchPath || path === workbenchPath) return;
      const platforms = `${workbenchPath}/category/`;
      if (path.startsWith(platforms)) return workbenchPath;
      const platform = route?.query?.categoryId;
      // 工作台把三个平台的模块放在一起，从平台带参进入的业务页也直接回工作台。
      if (route?.query?.from && typeof platform === 'string' && /^[a-z][a-z0-9-]*$/.test(platform)) return workbenchPath;
      if (isWorkbenchChild(path)) return workbenchPath;
    }

    /* ---------- 原站旧通知列表 ---------- */
    function noticeBoardFor(path, title, category) {
      if (path === '/schedule/academic-notice' && Object.hasOwn(legacyCategories, category)) return legacyCategories[category];
      return legacyBoards[path] || (/^\/schedule\/[^/]+$/.test(path)
        && Object.keys(boards).find(view => boards[view] === cleanTitle(title)));
    }

    function redirectLegacyBoard(router, route, path) {
      if (!isEnabled() || isHomePage()) return false;
      const category = route?.query?.category ?? new URLSearchParams(location.search).get('category');
      const view = noticeBoardFor(path, route?.meta?.title, category);
      if (!view) { legacyRedirect = undefined; return false; }
      const from = location.href;
      if (legacyRedirect === from) return true;
      legacyRedirect = from;
      const target = pageUrl(null, view);
      if (!router?.replace) location.replace(target);
      else {
        Promise.resolve().then(() => router.replace(target.pathname + target.search + target.hash))
          .catch(() => {}).then(() => {
            if (location.href === from) location.replace(target);
            else schedule();
          });
      }
      return true;
    }

    /* ---------- 页头 ---------- */
    function buildShell() {
      const root = element('header', 'msa-shell');
      const topbar = element('div', 'msa-topbar');
      const bar = element('div', 'msa-topbar__inner');
      const brand = link('MathSmart', pageUrl(), 'msa-brand');
      brand.addEventListener('click', event => navigateLink(event, pageUrl()));

      const nav = element('nav', 'msa-nav');
      nav.setAttribute('aria-label', 'MathSmart 导航');
      const workbench = button('msa-nav__link', '工作台');
      workbench.dataset.nav = 'workbench';
      workbench.hidden = true;
      workbench.addEventListener('click', () => { closeMenus(); openWorkbench(); });
      nav.append(viewLink('home'), buildNoticeMenu(), workbench, buildLinksMenu());

      const search = element('form', 'msa-search');
      search.setAttribute('role', 'search');
      const input = element('input');
      input.type = 'search';
      const submit = element('button');
      submit.setAttribute('aria-label', '搜索');
      search.append(input, submit);
      search.addEventListener('submit', async event => {
        event.preventDefault();
        searchQueries.set(searchScope, input.value);
        if (nativePage?.search) { updateNativeSearch(input.value, true); return; }
        if (currentNotice()) {
          const url = pageUrl(null, currentView());
          if (!await navigate(url)) { location.assign(url); return; }
        }
        updateSearch();
      });
      input.addEventListener('input', () => {
        searchQueries.set(searchScope, input.value);
        if (nativePage?.search) updateNativeSearch(input.value);
        else if (!currentNotice()) updateSearch();
      });

      bar.append(brand, nav, search, buildAccount());
      topbar.append(bar);
      root.append(topbar);
      return root;
    }

    function viewLink(view, className = 'msa-nav__link') {
      const anchor = link(views[view], pageUrl(null, view), className);
      anchor.dataset.view = view;
      anchor.addEventListener('click', async event => {
        if (!normalClick(event)) return;
        closeMenus();
        if (await navigateLink(event, pageUrl(null, view))) scroller().scrollTop = 0;
      });
      return anchor;
    }

    // 通知公告：鼠标移入或键盘聚焦时展开栏目；触屏第一次点按展开，再点进入全部通知。
    function buildNoticeMenu() {
      const group = element('div', 'msa-nav__group');
      const all = viewLink('notices');
      all.textContent = '通知公告';
      const list = element('div', 'msa-popover');
      list.id = 'msa-notice-menu';
      list.hidden = true;
      all.setAttribute('aria-haspopup', 'true');
      all.setAttribute('aria-controls', list.id);
      all.setAttribute('aria-expanded', 'false');
      list.append(...Object.keys(boards).map(view => viewLink(view, 'msa-popover__item')));
      group.append(all, list);
      let pointer = 'mouse';
      group.addEventListener('pointerdown', event => { pointer = event.pointerType; }, true);
      group.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') setNoticeMenu(true);
      });
      group.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && !list.contains(document.activeElement)) setNoticeMenu(false);
      });
      group.addEventListener('focusin', () => { if (pointer === 'mouse') setNoticeMenu(true); });
      group.addEventListener('focusout', event => {
        if (!group.contains(event.relatedTarget)) setNoticeMenu(false);
      });
      group.addEventListener('keydown', event => {
        if (event.key !== 'ArrowDown') return;
        event.preventDefault();
        setNoticeMenu(true);
        list.querySelector('a')?.focus();
      });
      all.addEventListener('click', event => {
        if (pointer === 'mouse' || !list.hidden) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        setNoticeMenu(true);
      }, true);
      return group;
    }

    // 友情链接：学院的其他站点，在新标签页打开。和通知公告一样移入展开；点一下把它固定住或收起。
    const friendLinks = [['学院邮箱', 'https://mail.math.pku.edu.cn/'], ['学院官网', 'https://math.pku.edu.cn/'], ['旧内网', 'http://portal.math.pku.edu.cn/htdocs/main.php']];
    function buildLinksMenu() {
      const group = element('div', 'msa-nav__group msa-nav__group--links');
      const trigger = button('msa-nav__link', '友情链接');
      const list = element('div', 'msa-popover');
      list.id = 'msa-links-menu';
      list.hidden = true;
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-controls', list.id);
      trigger.setAttribute('aria-expanded', 'false');
      list.append(...friendLinks.map(([label, href]) => {
        const anchor = link(label, href, 'msa-popover__item');
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.addEventListener('click', () => setLinksMenu(false));
        return anchor;
      }));
      group.append(trigger, list);
      group.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'mouse' || !list.hidden) return;
        setLinksMenu(true);
        group.dataset.hover = 'true';
      });
      group.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && group.dataset.hover) setLinksMenu(false);
      });
      trigger.addEventListener('click', () => {
        if (group.dataset.hover && !list.hidden) delete group.dataset.hover;
        else setLinksMenu(list.hidden);
      });
      group.addEventListener('focusout', event => {
        if (event.relatedTarget && !group.contains(event.relatedTarget)) setLinksMenu(false);
      });
      return group;
    }

    function setLinksMenu(open) {
      const list = shell?.querySelector('#msa-links-menu');
      if (!list || list.hidden === !open) return;
      if (open) { closeAccount(); setNoticeMenu(false); closeSwitcher(); }
      list.hidden = !open;
      list.previousElementSibling.setAttribute('aria-expanded', String(open));
      if (!open) delete list.parentElement.dataset.hover;
    }

    function setNoticeMenu(open) {
      const list = shell?.querySelector('#msa-notice-menu');
      if (!list || list.hidden === !open) return;
      if (open) { closeAccount(); closeSwitcher(); }
      list.hidden = !open;
      if (open) setLinksMenu(false);
      part('.msa-nav__group > a').setAttribute('aria-expanded', String(open));
    }

    function buildAccount() {
      const account = element('div', 'msa-account');
      account.hidden = true;
      const trigger = button('msa-account__trigger');
      const menu = element('div', 'msa-popover');
      menu.id = 'msa-account-menu';
      menu.hidden = true;
      trigger.setAttribute('aria-controls', menu.id);
      trigger.setAttribute('aria-expanded', 'false');
      // 姓名前面一个人像图标。
      const avatar = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      avatar.setAttribute('viewBox', '0 0 20 20');
      avatar.setAttribute('aria-hidden', 'true');
      avatar.classList.add('msa-account__icon');
      for (const [tag, attrs] of [['circle', { cx: 10, cy: 7.2, r: 3.2 }], ['path', { d: 'M3.8 16.6c.9-2.9 3.3-4.4 6.2-4.4s5.3 1.5 6.2 4.4' }]]) {
        const shape = document.createElementNS('http://www.w3.org/2000/svg', tag);
        for (const [name, value] of Object.entries(attrs)) shape.setAttribute(name, value);
        avatar.append(shape);
      }
      trigger.append(avatar, element('span', 'msa-account__name'));
      const show = open => {
        menu.hidden = !open;
        trigger.setAttribute('aria-expanded', String(open));
      };
      // 鼠标移入展开，移出收起；点击（含触屏和键盘）把菜单固定住或收起。
      // 展开前稍等一下：账户菜单正下方是目录行右侧的切换，鼠标只是路过时不该弹出来把它盖住。
      let intent;
      account.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'mouse' || accountActions.has('登录') || !menu.hidden) return;
        clearTimeout(intent);
        intent = setTimeout(() => {
          if (!menu.hidden || !account.matches(':hover')) return;
          setNoticeMenu(false);
          closeSwitcher();
          account.dataset.hover = 'true';
          show(true);
        }, 120);
      });
      account.addEventListener('pointerleave', event => {
        clearTimeout(intent);
        if (event.pointerType === 'mouse' && account.dataset.hover) closeAccount();
      });
      trigger.addEventListener('click', () => {
        if (accountActions.has('登录')) { accountActions.get('登录').click(); return; }
        setNoticeMenu(false);
        if (account.dataset.hover && !menu.hidden) delete account.dataset.hover;
        else show(menu.hidden);
      });
      account.append(trigger, menu);
      return account;
    }

    function closeAccount(restoreFocus = false) {
      const menu = shell?.querySelector('#msa-account-menu');
      if (!menu || menu.hidden) return;
      const trigger = part('.msa-account__trigger');
      delete menu.parentElement.dataset.hover;
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) trigger.focus();
    }

    function closeMenus() {
      closeAccount();
      setNoticeMenu(false);
      setLinksMenu(false);
      closeSwitcher();
    }

    // 目录行右侧的切换菜单同一时间只开一个。
    let openSwitcher;
    let switcherQuiet = 0;
    function closeSwitcher(restoreFocus = false) {
      const close = openSwitcher;
      openSwitcher = undefined;
      close?.(restoreFocus);
    }

    // 页面标题区，放在内容卡片里：一行目录（上级可点）接当前标题，右侧是说明、一个可选操作和同级页面的切换。
    // crumbs 为 [{ label, href?, action }]，从远到近，最后一项是直接上级。
    // 切换菜单和页头的通知公告、账户菜单一个逻辑：鼠标移入展开、移出收起，点击把它固定住或收起；它带下箭头。
    function createPageHead(className = '') {
      const node = element('div', `msa-pagehead ${className}`.trim());
      const trail = element('div', 'msa-pagehead__trail');
      const crumbs = element('nav', 'msa-crumbs');
      crumbs.setAttribute('aria-label', '所在位置');
      crumbs.hidden = true;
      const title = element('h1', 'msa-pagehead__title');
      title.tabIndex = -1;
      const info = element('div', 'msa-pagehead__info');
      const meta = element('p', 'msa-pagehead__meta');
      meta.setAttribute('role', 'status');
      meta.hidden = true;
      const actions = element('div', 'msa-pagehead__actions');
      actions.hidden = true;
      const switcher = element('div', 'msa-switch');
      switcher.hidden = true;
      const trigger = button('msa-switch__trigger');
      const menu = element('div', 'msa-popover msa-switch__menu');
      menu.hidden = true;
      menu.setAttribute('role', 'menu');
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.append(element('span', 'msa-switch__label'));
      switcher.append(trigger, menu);
      const show = (open, restoreFocus = false) => {
        if (menu.hidden === !open) return;
        if (open) {
          closeMenus();
          openSwitcher = restore => show(false, restore);
        } else openSwitcher = undefined;
        menu.hidden = !open;
        trigger.setAttribute('aria-expanded', String(open));
        if (!open) {
          delete switcher.dataset.hover;
          if (restoreFocus) trigger.focus();
        }
      };
      // 移出后稍等一下再收起：鼠标从按钮移到菜单要经过一条缝，路径稍微偏一点也不该收起。
      let leaving;
      let inside = false;
      switcher.addEventListener('pointerenter', event => {
        clearTimeout(leaving);
        inside = true;
        // 刚选完一项时菜单所在的区域可能重画，新的按钮正好在鼠标下面，这时不该又弹出来。
        if (event.pointerType !== 'mouse' || !menu.hidden || Date.now() < switcherQuiet) return;
        show(true);
        switcher.dataset.hover = 'true';
      });
      // 选完一项后菜单收起，鼠标可能一直没离开过这个按钮，等不到下一次「移入」。
      // 所以在按钮上移动时，只要菜单是收起的、也不是刚被点击收起的，就展开。
      let dismissed = false;
      switcher.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse' || !menu.hidden || dismissed || Date.now() < switcherQuiet) return;
        show(true);
        switcher.dataset.hover = 'true';
      });
      switcher.addEventListener('pointerleave', event => {
        inside = false;
        dismissed = false;
        if (event.pointerType !== 'mouse' || !switcher.dataset.hover) return;
        clearTimeout(leaving);
        leaving = setTimeout(() => { if (switcher.dataset.hover && !inside) show(false); }, 300);
      });
      trigger.addEventListener('click', () => {
        if (switcher.dataset.hover && !menu.hidden) delete switcher.dataset.hover;
        else {
          // 点按钮把菜单收起后，鼠标不离开就不再自动展开。
          dismissed = !menu.hidden;
          show(menu.hidden);
        }
      });
      switcher.addEventListener('focusout', event => {
        if (event.relatedTarget && !switcher.contains(event.relatedTarget)) show(false);
      });
      switcher.addEventListener('keydown', event => {
        if (event.key !== 'ArrowDown') return;
        event.preventDefault();
        show(true);
        menu.querySelector('.msa-popover__item')?.focus();
      });
      trail.append(crumbs, title);
      info.append(meta, actions, switcher);
      node.append(trail, info);
      let key = '[]';
      let handlers = [];
      let switchKey = '[]';
      let switchHandlers = [];
      return {
        node,
        title,
        set({ title: text, crumbs: list = [] }) {
          setText(title, text);
          handlers = list.map(crumb => crumb.action);
          const next = JSON.stringify(list.map(crumb => [crumb.label, crumb.href ?? null]));
          if (next === key) return;
          key = next;
          crumbs.replaceChildren(...list.map((crumb, index) => {
            const control = crumb.href ? link(crumb.label, crumb.href, 'msa-crumb') : button('msa-crumb', crumb.label);
            if (index === list.length - 1) control.classList.add('msa-pagehead__back');
            control.addEventListener('click', event => handlers[index]?.(event));
            return control;
          }));
          crumbs.hidden = !list.length;
        },
        meta(message) {
          setText(meta, message);
          meta.hidden = !message;
        },
        action(control) {
          if (actions.firstChild !== (control ?? null)) actions.replaceChildren(...(control ? [control] : []));
          actions.hidden = !control;
        },
        // options 为 [{ label, current?, group?, href?, action }]；默认不足两项时不显示，least 可以放宽到一项。
        switcher(options = [], label, least = 2) {
          const list = options.length >= least ? options : [];
          switchHandlers = list.map(option => option.action);
          const next = JSON.stringify([label ?? null, ...list.map(option => [option.label, option.group ?? '', Boolean(option.current), option.href ?? null])]);
          if (next === switchKey) return;
          switchKey = next;
          show(false);
          switcher.hidden = !list.length;
          setText(trigger.firstChild, label ?? list.find(option => option.current)?.label ?? '切换页面');
          const grouped = new Set(list.map(option => option.group ?? '')).size > 1;
          let group = '';
          menu.replaceChildren(...list.flatMap((option, index) => {
            const control = option.href ? link(option.label, option.href, 'msa-popover__item') : button('msa-popover__item', option.label);
            control.setAttribute('role', 'menuitem');
            if (option.current) control.setAttribute('aria-current', 'page');
            control.addEventListener('click', event => {
              switcherQuiet = Date.now() + 300;
              show(false);
              switchHandlers[index]?.(event);
            });
            const label = grouped && option.group && option.group !== group ? [element('p', 'msa-popover__group', option.group)] : [];
            group = option.group ?? '';
            return [...label, control];
          }));
        },
      };
    }

    // 搜索结果等提示：通知列表和业务页写在各自的标题区，首页写在栅格顶部的一行。
    function setStatus(message) {
      if (nativePage) { (nativePage.wb?.head ?? nativePage.head)?.meta(message); return; }
      if (board) { board.head.meta(message); return; }
      if (!home) return;
      if (!homeNote?.isConnected) {
        if (!message) return;
        homeNote = element('p', 'msa-card msa-note');
        homeNote.setAttribute('role', 'status');
        home.prepend(homeNote);
      }
      setText(homeNote, message);
      homeNote.hidden = !message;
    }

    function setSearch(scope, placeholder, available = true, initial = '') {
      const search = part('.msa-search');
      const input = search.querySelector('input');
      if (searchScope !== scope) input.value = searchQueries.get(scope) ?? initial;
      searchScope = scope;
      search.hidden = !available;
      input.placeholder = placeholder;
      input.setAttribute('aria-label', placeholder);
    }

    function syncNavigation(activeView, picked = false) {
      shell.querySelectorAll('[data-view]').forEach(action => {
        if (action.dataset.view === activeView && (!picked || activeView !== 'home')) action.setAttribute('aria-current', 'page');
        else action.removeAttribute('aria-current');
      });
      part('.msa-nav__group').classList.toggle('is-current', Boolean(picked) || Object.hasOwn(boards, activeView));
      const entry = part('[data-nav="workbench"]');
      const inWorkbench = Boolean(nativePage && workbenchPath
        && (nativePage.path === workbenchPath || isWorkbenchChild(nativePage.path) || nativePage.destination));
      entry.hidden = !(workbenchEntry || workbenchPath);
      if (inWorkbench) entry.setAttribute('aria-current', 'page');
      else entry.removeAttribute('aria-current');
    }

    /* ---------- 账户 ---------- */
    function syncAccount() {
      const root = home || nativePage.root;
      const welcomeActions = [...root.querySelectorAll('.welcome-actions a, .welcome-actions button, .welcome-actions .welcome-action-btn')];
      for (const action of nativePage?.welcome?.querySelectorAll(actionElements) ?? []) {
        if (accountLabels.has(actionLabel(action))) welcomeActions.push(action);
      }
      const native = new Map();
      for (const action of welcomeActions) {
        const label = actionLabel(action);
        if (label) native.set(label, action);
      }
      if (nativePage) {
        const controls = welcomeActions.filter(action => actionLabel(action));
        for (const header of nativePage.app.querySelectorAll(nativeHeaders)) {
          if (shell.contains(header)) continue;
          for (const action of header.querySelectorAll('a, button, [role="button"]')) {
            const label = actionLabel(action);
            if (accountLabels.has(label)) { native.set(label, action); controls.push(action); }
            else if (label === '返回首页' || (header.matches(moduleHeaders) && nativePage.previous
              && /^(?:返回上级|返回上一级)$/.test(label))) controls.push(action);
          }
        }
        const names = controls.length ? [...nativePage.app.querySelectorAll('.app-header .user-name, .site-header .user-name, .workbench-header .user-name')] : [];
        setNativeClasses(nativePage.app, 'msa-x-control', [...controls, ...names]);
      }
      // 工作台是导航项，不放进账户菜单。
      workbenchEntry = native.get('工作台') || nativeWorkbench();
      native.delete('工作台');
      home?.classList.toggle('msa-home--account', native.size > 0);
      if (nativePage) {
        // 个人中心自己的侧栏里有退出登录；其他没有账户控件的业务页至少保留个人中心入口。
        const logout = [...nativePage.app.querySelectorAll('.me-menu .el-menu-item')].find(item => actionLabel(item) === '退出登录');
        if (logout && !native.has('退出登录')) native.set('退出登录', logout);
        if (!native.has('个人中心') && !native.has('登录')
          && siteRouter()?.getRoutes?.().some(record => record.path === '/me')) {
          native.set('个人中心', { click: () => openNativePath('/me') });
        }
      }
      if (native.has('退出登录') || native.has('个人中心')) native.delete('登录');

      const account = part('.msa-account');
      const trigger = part('.msa-account__trigger');
      const menu = part('#msa-account-menu');
      const greeting = cleanTitle((nativePage?.greeting || root.querySelector('.welcome-title'))?.textContent);
      const name = greeting.match(/^欢迎(?:回来|您)?[\s，,:：]+(.+?)(?:同学)?[！!]?$/)?.[1].trim()
        || cleanTitle(nativePage?.app.querySelector('.app-header .user-name, .site-header .user-name, .workbench-header .user-name')?.textContent);
      const guest = native.has('登录');
      if (guest) accountName = '';
      else if (name && name !== accountName) {
        accountName = name;
        // 业务页上读不到姓名，记下来供刷新后使用。
        store?.set('name', name);
      }
      setText(part('.msa-account__name'), guest ? '登录' : accountName || '账户');
      account.hidden = !native.size;
      trigger.classList.toggle('msa-account__trigger--login', guest);

      // 账户菜单只有个人中心和退出登录；原站页头里的其他入口（旧内网、学院邮箱等）不放进来。
      const items = ['个人中心', 'Art 设置', '退出登录'].filter(key => key === 'Art 设置' ? !guest : native.has(key));
      const key = JSON.stringify(items);
      accountActions = native;
      if (guest) {
        closeAccount();
        trigger.removeAttribute('aria-expanded');
        trigger.removeAttribute('aria-controls');
      } else if (!trigger.hasAttribute('aria-controls')) {
        trigger.setAttribute('aria-controls', menu.id);
        trigger.setAttribute('aria-expanded', 'false');
      }
      if (menu.dataset.items === key) return;
      closeAccount();
      menu.dataset.items = key;
      menu.replaceChildren(...items.map(item => {
        const action = button(`msa-popover__item${item === '退出登录' ? ' msa-popover__item--danger' : ''}`, item);
        action.addEventListener('click', () => {
          closeAccount(true);
          if (item === 'Art 设置') openSettings();
          else accountActions.get(item)?.click();
        });
        return action;
      }));
    }

    /* ---------- Art 设置 ---------- */
    // 账户菜单里的「Art 设置」：一个弹窗，里面是脚本自己的几个开关，改了马上生效（注明刷新生效的除外）。
    const options = [
      { key: 'seminars', title: '首页显示学术报告', note: '从学院官网读取近期的学术报告，放在首页右列。' },
      { key: 'quietConsole', title: '静音调试日志', note: '不显示原站打在控制台里的调试信息。刷新后生效。' },
    ];
    const optionOn = key => store?.get(key) !== false;
    // 显示区域宽度：内容最宽多少像素（800–2000），默认 1120。
    const pageMax = () => {
      const value = Number(store?.get('pageMax'));
      return value >= 800 && value <= 2000 ? value : 1120;
    };
    function applyPageWidth() {
      const value = pageMax();
      const style = document.documentElement.style;
      if (value !== 1120) style.setProperty('--msa-page-max', `${value}px`);
      else style.removeProperty('--msa-page-max');
    }
    let settings;
    function closeSettings() {
      if (!settings) return;
      settings.wrap.remove();
      settings.restore?.focus?.({ preventScroll: true });
      settings = undefined;
    }
    function openSettings() {
      closeSettings();
      const wrap = element('div', 'msa-dialog-wrap');
      const dialog = element('div', 'msa-dialog');
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      dialog.setAttribute('aria-labelledby', 'msa-settings-title');
      const head = element('header', 'msa-dialog__head');
      const title = element('h2', 'msa-dialog__title', 'Art 设置');
      title.id = 'msa-settings-title';
      const close = button('msa-dialog__close', '×');
      close.setAttribute('aria-label', '关闭');
      close.addEventListener('click', closeSettings);
      head.append(title, close);
      const body = element('div', 'msa-dialog__body');
      // 显示区域宽度：一条滑杆，右边是当前的像素数。
      const width = element('div', 'msa-setting msa-setting--stack');
      const widthText = element('div', 'msa-setting__text');
      const widthName = element('span', 'msa-setting__title', '显示区域宽度');
      widthName.id = 'msa-setting-pageMax';
      widthText.append(widthName, element('span', 'msa-setting__note', '内容最宽多少像素。窗口比它窄时，内容随窗口变窄。'));
      const widthRow = element('div', 'msa-range');
      const slider = element('input');
      slider.type = 'range';
      slider.min = '800';
      slider.max = '2000';
      slider.step = '20';
      slider.setAttribute('aria-labelledby', widthName.id);
      const shown = element('output', 'msa-range__value');
      const showWidth = () => {
        const value = pageMax();
        slider.value = String(value);
        // 滑杆左边已经走过的一段涂成北大红。
        slider.style.setProperty('--msa-fill', `${(value - 800) / 1200 * 100}%`);
        setText(shown, `${value} 像素`);
      };
      slider.addEventListener('input', () => {
        store?.set('pageMax', Number(slider.value));
        applyPageWidth();
        showWidth();
        sync();
      });
      widthRow.append(slider, shown);
      width.append(widthText, widthRow);
      showWidth();
      body.append(width);
      body.append(...options.map(option => {
        const row = element('div', 'msa-setting');
        const text = element('div', 'msa-setting__text');
        const name = element('span', 'msa-setting__title', option.title);
        name.id = `msa-setting-${option.key}`;
        text.append(name, element('span', 'msa-setting__note', option.note));
        const toggle = button('msa-toggle', '');
        toggle.setAttribute('role', 'switch');
        toggle.setAttribute('aria-labelledby', name.id);
        toggle.setAttribute('aria-checked', String(optionOn(option.key)));
        toggle.addEventListener('click', () => {
          const on = !optionOn(option.key);
          store?.set(option.key, on);
          toggle.setAttribute('aria-checked', String(on));
          if (option.key === 'seminars' && !on) home?.querySelector('.msa-seminars')?.remove();
          sync();
        });
        row.append(text, toggle);
        return row;
      }));
      const foot = element('footer', 'msa-dialog__foot');
      const actions = element('span', 'msa-dialog__actions');
      if (disable) {
        const off = button('msa-link msa-link--quiet', '停用美化');
        off.title = '回到原站的样子。之后要重新启用，用油猴菜单里的「启用美化」。';
        off.addEventListener('click', () => {
          if (!confirm('停用后页面回到原站的样子，这个设置入口也会消失。\n要重新启用，请用油猴菜单里的「启用美化」。\n\n确定停用吗？')) return;
          closeSettings();
          disable();
        });
        actions.append(off);
      }
      const done = button('msa-pager__button', '完成');
      done.addEventListener('click', closeSettings);
      actions.append(done);
      foot.append(actions);
      dialog.append(head, body, foot);
      wrap.append(dialog);
      wrap.addEventListener('pointerdown', event => { if (event.target === wrap) closeSettings(); });
      wrap.addEventListener('keydown', event => {
        if (event.key === 'Escape') { event.stopPropagation(); closeSettings(); return; }
        if (event.key !== 'Tab') return;
        // 焦点留在弹窗里。
        const stops = [...dialog.querySelectorAll('button:not([hidden]), input')];
        const first = stops[0], last = stops[stops.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      });
      settings = { wrap, restore: part('.msa-account__trigger') };
      document.body.append(wrap);
      body.querySelector('input, .msa-toggle')?.focus({ preventScroll: true });
    }

    /* ---------- 搜索 ---------- */
    function filterResults(rows, query) {
      let count = 0;
      for (const row of rows) {
        const matches = row.textContent.toLowerCase().includes(query);
        row.classList.toggle('msa-hidden', !matches);
        if (matches) count++;
      }
      return count;
    }

    function updateSearch() {
      if (!shell) return;
      const query = part('.msa-search input').value.trim().toLowerCase();
      const view = currentView();
      if (nativePage) {
        if (nativePage.wb) filterWorkbench(query);
        else if (!nativePage.search) {
          const count = filterResults(nativePage.rows, query);
          setStatus(query ? `找到 ${count} 项结果` : '');
        }
        return;
      }
      if (board) { paginateBoard(query); return; }
      if (!home) return;
      // 搜索时各栏目改为通栏排列，避免一列被筛空后留白。
      home.classList.toggle('msa-home--searching', view === 'home' && Boolean(query));
      const serviceCount = filterResults(home.querySelectorAll('.services-card .service-item'), query);
      home.querySelector('.services-card')?.classList.toggle('msa-hidden', Boolean(query) && !serviceCount);
      const todoCount = filterResults(home.querySelectorAll(todoItems), query);
      home.querySelector(':scope > .msa-todos, .todo-section:not(.msa-x-tasks)')?.classList.toggle('msa-hidden', Boolean(query) && !todoCount);
      let noticeCount = 0;
      let seminarCount = 0;
      for (const section of home.querySelectorAll('.notice-section')) {
        const heading = section.querySelector('.card-header-title')?.textContent ?? '';
        let count = 0;
        if (section.classList.contains('msa-seminars')) {
          for (const item of section.querySelectorAll('.msa-seminar')) {
            const matches = (item.textContent + ' ' + heading).toLowerCase().includes(query);
            item.classList.toggle('msa-hidden', !matches);
            if (matches) count++;
          }
          seminarCount = count;
        } else {
          [...section.querySelectorAll('.notice-item-student')].forEach((card, index) => {
            const title = card.querySelector('.notice-title-text')?.textContent ?? '';
            const matches = (title + ' ' + heading).toLowerCase().includes(query);
            // 没有搜索词时每个栏目只显示最近 6 条。
            card.classList.toggle('msa-hidden', query ? !matches : index >= 6);
            if (matches) count++;
          });
          noticeCount += count;
        }
        section.classList.toggle('msa-hidden', Boolean(query) && !count);
      }
      setStatus(query ? `找到 ${noticeCount} 条通知、${seminarCount} 场报告、${serviceCount} 项服务${todoCount ? `、${todoCount} 项待办` : ''}` : '');
      layoutHome();
    }

    // 每列按实际高度依次摆放。等字体或异步内容改变尺寸时，ResizeObserver 会重新排版。
    function layoutHome() {
      if (!home || !homeLayout) return;
      const cards = new Set(home.querySelectorAll('[data-msa-section], .msa-note, .welcome-banner'));
      for (const card of homeCards) if (!cards.has(card)) homeLayout.unobserve(card);
      for (const card of cards) if (!homeCards.has(card)) homeLayout.observe(card);
      homeCards = cards;
      if (home.matches('.msa-home--board, .msa-home--detail')) return;
      const gap = Math.round(parseFloat(getComputedStyle(home).columnGap)) || 0;
      const rows = [1, 1];
      const visible = [...cards].map(card => {
        const style = getComputedStyle(card);
        // 高度按内容算（各子块的高度相加），不直接量卡片：卡片的高度可能正被上一次排版留给它的行数压着。
        const edge = ['borderTopWidth', 'borderBottomWidth', 'paddingTop', 'paddingBottom'].reduce((sum, key) => sum + parseFloat(style[key]), 0);
        const inner = [...card.children].reduce((sum, child) => {
          const box = getComputedStyle(child);
          if (box.display === 'none' || box.position === 'absolute' || box.position === 'fixed') return sum;
          return sum + child.getBoundingClientRect().height + parseFloat(box.marginTop) + parseFloat(box.marginBottom);
        }, 0);
        const shown = card.getBoundingClientRect().height;
        return { card, height: shown ? Math.ceil(Math.max(edge + inner, card.children.length ? 0 : shown)) : 0, column: style.gridColumnStart, order: Number(style.order) };
      }).filter(card => card.height).sort((first, second) => first.order - second.order);
      for (const { card, height, column } of visible) {
        const index = Number(column) - 1;
        const start = rows[index] ?? Math.max(...rows);
        const end = start + height + gap;
        if (index === 0 || index === 1) rows[index] = end;
        else rows.fill(end);
        const placement = `${start} / span ${height + gap}`;
        if (card.style.getPropertyValue('--msa-rows') !== placement) card.style.setProperty('--msa-rows', placement);
      }
    }

    /* ---------- 首页 ---------- */
    // 左列最上面的「今天」：第几周、星期几，下面一行日期和学期。周次读原站的校历，读不到时只写星期和日期。
    // 1 到 99 的中文数字：12 → 十二。
    function chineseNumber(value) {
      const digits = '零一二三四五六七八九';
      const number = Math.trunc(Number(value));
      if (!(number > 0 && number < 100)) return String(value);
      const tens = Math.floor(number / 10);
      return `${tens > 1 ? digits[tens] : ''}${tens ? '十' : ''}${number % 10 ? digits[number % 10] : ''}`;
    }

    function syncToday() {
      const now = new Date();
      const key = now.toDateString();
      let card = home.querySelector(':scope > .msa-today');
      if (card?.dataset.day === key) return;
      card?.remove();
      card = element('section', 'msa-card msa-today');
      card.dataset.msaSection = 'today';
      card.dataset.day = key;
      card.setAttribute('aria-label', '今天');
      const weekday = `星期${'日一二三四五六'[now.getDay()]}`;
      const main = element('p', 'msa-today__main', weekday);
      const note = element('p', 'msa-today__note', `${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日`);
      card.append(main, note);
      home.prepend(card);
      noticeApi.getTeachingWeek?.().then(info => {
        if (!info || !card.isConnected) return;
        if (info.inTerm && info.week) main.replaceChildren(element('strong', '', `第${chineseNumber(info.week)}周`), weekday);
        setText(note, [note.textContent, info.inTerm ? info.semester : '不在教学周内'].filter(Boolean).join(' · '));
        schedule();
      }).catch(() => {});
    }

    function findNotice(notices, { title, time, category }) {
      const candidates = notices.filter(notice => {
        const published = cleanTime(notice.publishTime || notice.createTime);
        if (!published) return false;
        const precision = Math.min(time.length, published.length);
        return cleanTitle(notice.title) === title && time.slice(0, precision) === published.slice(0, precision)
          && String(notice.category).split(',').some(value => value.trim() === category);
      });
      return candidates.length === 1 ? candidates[0] : undefined;
    }

    // 栅格位置由 data-msa-section 决定，见 40-home.css。
    function tagSections() {
      const tag = (node, key) => { if (node && node.dataset.msaSection !== key) node.dataset.msaSection = key; };
      for (const section of home.querySelectorAll('.notice-section')) {
        const key = section.classList.contains('msa-seminars') ? 'seminars'
          : sectionKeys[cleanTitle(section.querySelector('.card-header-title')?.textContent)];
        if (key) tag(section, key);
      }
      tag(home.querySelector('.services-card'), 'services');
      const tasks = home.querySelector('.todo-section');
      if (tasks?.classList.contains('msa-x-tasks')) tasks.removeAttribute('data-msa-section');
      else tag(tasks, 'tasks');
    }

    function decorateNotices() {
      for (const section of home.querySelectorAll('.notice-section')) {
        const title = section.querySelector('.card-header-title');
        const name = cleanTitle(title?.textContent);
        const category = categories[name];
        if (!category) continue;
        const view = Object.keys(boards).find(key => boards[key] === name) || 'notices';
        const header = title.closest('.el-card__header') || title.parentElement;
        const more = [...header.querySelectorAll('a, button, [role="button"], .el-link, [class*="more"]')]
          .filter(action => !action.classList.contains('msa-more')
            && noticeMoreLabel.test(actionLabel(action) || action.getAttribute('aria-label') || action.getAttribute('title') || ''));
        for (const action of more) action.classList.add('msa-x-more');
        if (!header.querySelector('.msa-more')) {
          const all = viewLink(view, 'msa-more');
          all.textContent = '查看全部';
          if (more.length) more[0].after(all);
          else title.after(all);
        }
        for (const card of section.querySelectorAll('.notice-item-student')) {
          const titleNode = card.querySelector('.notice-title-text');
          const noticeTitle = cleanTitle(titleNode?.textContent);
          const time = cleanTime(card.querySelector('.notice-date')?.textContent);
          // 读不出标题或时间的行保持原站的样子。
          if (!noticeTitle || !time) { card.classList.add('msa-rawrow'); continue; }
          card.classList.remove('msa-rawrow');
          const listed = findNotice(noticeIndex, { title: noticeTitle, time, category });
          const picked = { id: card.dataset.noticeId || card.dataset.id || listed?.id, title: noticeTitle, time, category };
          const url = pageUrl(picked);
          let anchor = titleNode.parentElement.querySelector('.msa-row__link');
          if (!anchor) {
            anchor = link(noticeTitle, url, 'msa-row__link');
            titleNode.after(anchor);
          }
          setText(anchor, noticeTitle);
          if (anchor.href !== url.href) anchor.href = url;
          // 标题只占一行，放不下的用省略号，完整标题放在悬停提示里。
          if (anchor.title !== noticeTitle) anchor.title = noticeTitle;
          // 首页只显示日期，原站带时分秒的时间隐藏。
          let date = anchor.nextElementSibling;
          if (!date?.classList.contains('msa-row__date')) {
            date = element('time', 'msa-row__date');
            anchor.after(date);
          }
          setText(date, time.slice(0, 10));
          card.classList.add('msa-row');
        }
      }
    }

    function openNotice(event, anchor) {
      if (!normalClick(event)) return;
      savedScroll = { from: location.href, detail: anchor.href, top: scroller().scrollTop, anchor };
      navigateLink(event, new URL(anchor.href));
    }

    function restoreNoticePosition(links = []) {
      if (savedScroll?.from !== location.href) return;
      const { anchor, top, detail } = savedScroll;
      savedScroll = undefined;
      scroller().scrollTop = top;
      (anchor.isConnected ? anchor : [...links].find(item => item.href === detail))?.focus({ preventScroll: true });
    }

    /* ---------- 通知列表 ---------- */
    function closeBoard() {
      boardRequest?.abort();
      boardRequest = undefined;
      board?.page.remove();
      board = undefined;
    }

    // 某个栏目里的通知，新的在前。列表和正文的上一条、下一条用同一个顺序。
    function boardList(notices, view) {
      const category = categories[boards[view]];
      const knownCategories = Object.values(categories);
      const list = notices.filter(notice => notice.id != null && cleanTitle(notice.title) && String(notice.category).split(',')
        .some(value => category ? value.trim() === category : knownCategories.includes(value.trim())));
      return list.sort((first, second) => (cleanTime(second.publishTime || second.createTime) || '')
        .localeCompare(cleanTime(first.publishTime || first.createTime) || ''));
    }

    // 翻页最右侧的「跳转到 _」。填页码后按回车或离开输入框就跳；超出范围的收到头尾。
    function pagerJump(go) {
      const jump = element('label', 'msa-pager__jump');
      const input = element('input');
      input.type = 'number';
      input.min = '1';
      input.inputMode = 'numeric';
      input.setAttribute('aria-label', '跳转到第几页');
      jump.append('跳转到', input);
      const apply = () => {
        const wanted = Math.round(Number(input.value));
        const last = Number(input.max) || 1;
        input.value = '';
        if (wanted >= 1) go(Math.min(wanted, last));
      };
      input.addEventListener('change', apply);
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter') { event.preventDefault(); input.blur(); }
      });
      return { node: jump, limit(pages) { input.max = String(pages); } };
    }

    function renderBoard(view) {
      closeBoard();
      const page = element('section', 'msa-card msa-board');
      const status = element('p', 'msa-status');
      const rows = element('ul', 'msa-list');
      status.setAttribute('role', 'status');
      page.setAttribute('aria-label', boards[view]);
      const head = createPageHead();
      // 栏目在页头「通知公告」的下拉里切换，这里的目录只标明当前是哪一个。
      const all = pageUrl(null, 'notices');
      head.set({ title: boards[view], crumbs: [{ label: '通知公告', href: all.href, action: event => navigateLink(event, all) }] });
      const pager = element('nav', 'msa-pager');
      pager.setAttribute('aria-label', '分页');
      pager.hidden = true;
      const turn = (label, step) => {
        const control = button('msa-pager__button', label);
        control.addEventListener('click', () => {
          boardPage.index += step;
          updateSearch();
          scroller().scrollTop = 0;
        });
        return control;
      };
      const jump = pagerJump(number => {
        boardPage.index = number - 1;
        updateSearch();
        scroller().scrollTop = 0;
      });
      pager.append(turn('上一页', -1), element('span', 'msa-pager__label'), turn('下一页', 1), jump.node);
      page.append(head.node, status, rows, pager);
      home.append(page);
      const current = { view, page, head, pager, jump, ready: false };
      board = current;
      head.title.focus({ preventScroll: true });

      async function load() {
        const request = new AbortController();
        boardRequest = request;
        status.textContent = '正在加载通知…';
        status.hidden = false;
        try {
          const notices = await (noticeApi.listBoardNotices?.(request.signal) ?? noticeApi.listNotices());
          if (board !== current || request.signal.aborted) return;
          boardNotices = notices;
          const list = boardList(notices, view);
          for (const notice of list) {
            const row = element('li', 'msa-row');
            const anchor = link(notice.title, pageUrl({ id: notice.id }, view), 'msa-row__link');
            const date = cleanTime(notice.publishTime || notice.createTime);
            anchor.addEventListener('click', event => openNotice(event, anchor));
            anchor.title = notice.title;
            row.append(anchor);
            if (date) {
              const time = element('time', 'msa-row__date', date.slice(0, 10));
              time.dateTime = date.replace(' ', 'T');
              row.append(time);
            }
            rows.append(row);
          }
          status.hidden = true;
          current.ready = true;
          // 一页放得下多少行，用来决定每页条数。标题有长有短，行高取前面若干行的平均值。
          const first = rows.firstElementChild?.getBoundingClientRect();
          const heights = [...rows.children].slice(0, 30).map(row => row.getBoundingClientRect().height).filter(Boolean);
          current.rowHeight = heights.length ? heights.reduce((sum, height) => sum + height, 0) / heights.length : 44;
          current.listTop = first ? first.top + scroller().scrollTop : 0;
          updateSearch();
          restoreNoticePosition(rows.querySelectorAll('.msa-row__link'));
        } catch {
          if (board !== current || request.signal.aborted) return;
          status.textContent = '暂时无法加载通知。';
          const retry = button('msa-link', '重试');
          retry.addEventListener('click', load);
          status.append(retry);
        }
      }
      load();
    }

    // 每页条数取 15 和「一屏能放下的条数」中较大的一个。窗口够宽时列表分两列，先排满左列再排右列。
    function paginateBoard(query) {
      if (!board.ready) { board.head.meta(''); return; }
      const rows = [...board.page.querySelectorAll('.msa-row')];
      const matched = rows.filter(row => row.textContent.toLowerCase().includes(query));
      const columns = wideBoard.matches ? 2 : 1;
      const size = Math.max(15, Math.floor((innerHeight - board.listTop - 72) / board.rowHeight) * columns);
      const pages = Math.max(1, Math.ceil(matched.length / size));
      board.jump.limit(pages);
      // 列表区按一整页的高度留位置：最后一页或条数少的栏目，卡片也和满页时一样大。
      board.page.querySelector('.msa-list').style.minHeight = `${Math.round(Math.ceil(size / columns) * board.rowHeight)}px`;
      if (boardPage.view !== board.view || boardPage.query !== query) boardPage = { view: board.view, query, index: 0 };
      boardPage.index = Math.max(0, Math.min(boardPage.index, pages - 1));
      const visible = matched.slice(boardPage.index * size, (boardPage.index + 1) * size);
      const shown = new Set(visible);
      for (const row of rows) row.classList.toggle('msa-hidden', !shown.has(row));
      // 行在两列里的位置写成变量，只有两列的版式用到。
      const half = Math.ceil(visible.length / 2);
      visible.forEach((row, index) => {
        row.style.setProperty('--msa-list-row', String(index < half ? index + 1 : index - half + 1));
        row.style.setProperty('--msa-list-col', index < half ? '1' : '2');
      });
      const [previous, label, next] = board.pager.children;
      board.pager.hidden = pages < 2;
      previous.disabled = boardPage.index === 0;
      next.disabled = boardPage.index >= pages - 1;
      setText(label, `第 ${boardPage.index + 1} / ${pages} 页`);
      const count = matched.length;
      board.head.meta(query ? (count ? `找到 ${count} 条通知` : '没有匹配的通知') : (count ? `共 ${count} 条通知` : '暂无通知'));
    }

    /* ---------- 公告正文 ---------- */
    function renderArticle(picked, key, view) {
      article?.remove();
      articleKey = key;
      const page = element('article', 'msa-card msa-article');
      article = page;
      const backUrl = pageUrl(null, view);
      // 目录是「通知公告 / 栏目 / 正文」。从列表点进来的，栏目回到原来的列表和位置；从首页点进来的回到公告所在的栏目。
      const parentCrumbs = category => {
        const target = view !== 'home' && boards[view] ? view : legacyCategories[category] || 'notices';
        const url = pageUrl(null, target);
        const all = pageUrl(null, 'notices');
        return [{
          label: '通知公告',
          href: all.href,
          action: event => navigateLink(event, all),
        }, {
          label: boards[target],
          href: url.href,
          action: event => {
            if (view !== 'home' && savedScroll?.detail === location.href && normalClick(event)) {
              event.preventDefault();
              history.back();
            } else navigateLink(event, url);
          },
        }];
      };
      let crumbs = parentCrumbs(picked.category);
      const intro = element('header', 'msa-article__head');
      const heading = element('h2', 'msa-article__title', picked.title || '公告详情');
      const meta = element('p', 'msa-article__meta');
      intro.append(heading, meta);
      const body = element('div', 'msa-article__body');
      const status = element('p', 'msa-status', '正在加载公告…');
      status.setAttribute('role', 'status');
      const head = createPageHead();
      head.set({ title: '正文', crumbs });
      // 公告末尾的操作条：返回列表、上一条、下一条、附件。
      const bar = element('nav', 'msa-article__bar');
      bar.setAttribute('aria-label', '公告操作');
      const back = link('返回列表', crumbs[1].href, 'msa-article__nav');
      back.addEventListener('click', event => crumbs[1].action(event));
      const neighbor = label => {
        const anchor = link(label, location.href, 'msa-article__nav');
        anchor.setAttribute('aria-disabled', 'true');
        anchor.addEventListener('click', event => {
          if (anchor.getAttribute('aria-disabled') === 'true') { event.preventDefault(); return; }
          navigateLink(event, new URL(anchor.href));
        });
        return anchor;
      };
      const older = neighbor('上一条');
      const newer = neighbor('下一条');
      const filesJump = button('msa-article__nav msa-article__files');
      filesJump.hidden = true;
      bar.append(back, older, newer, filesJump);
      const setNeighbor = (anchor, notice, target) => {
        anchor.setAttribute('aria-disabled', String(!notice));
        // 不写对方的标题，悬停时能看到。
        if (!notice) { anchor.title = '没有了'; return; }
        anchor.href = pageUrl({ id: notice.id }, target);
        anchor.title = notice.title;
      };
      page.append(head.node, status, intro, body, bar);
      home.append(page);
      scroller().scrollTop = 0;
      head.title.focus({ preventScroll: true });

      async function load() {
        status.hidden = false;
        status.textContent = '正在加载公告…';
        try {
          const notice = picked.id ? (boardNotices.find(item => String(item.id) === picked.id) ?? await noticeApi.getNotice(picked.id))
            : findNotice(await noticeApi.listNotices(), picked);
          if (!notice) throw new Error('找不到对应的公告');
          if (article !== page) return;
          const title = notice.title || '公告详情';
          const codes = String(notice.category).split(',').map(value => value.trim());
          const code = Object.values(categories).find(value => codes.includes(value));
          crumbs = parentCrumbs(code);
          head.set({ title: '正文', crumbs });
          back.href = crumbs[1].href;
          document.title = `${title} · MathSmart`;
          setText(heading, title);
          const time = cleanTime(notice.publishTime || notice.createTime);
          const category = Object.keys(categories).find(label => categories[label] === code);
          meta.replaceChildren(...[category, time && time.slice(0, 16)].filter(Boolean).map(text => element('span', '', text)));
          appendNoticeBody(body, notice.content);
          const files = getNoticeAttachments(notice.attachments);
          if (files.length) {
            const panel = renderNoticeAttachments(page, files, noticeApi.downloadAttachment);
            page.append(bar);
            setText(filesJump, `附件 ${files.length} 项`);
            filesJump.hidden = false;
            filesJump.addEventListener('click', () => {
              panel.scrollIntoView({ block: 'center' });
              panel.querySelector('button')?.focus({ preventScroll: true });
            });
          }
          status.hidden = true;
          // 上一条、下一条按所在栏目列表的顺序：上一条是列表里排在它前面（更新）的那条。
          const target = view !== 'home' && boards[view] ? view : legacyCategories[code] || 'notices';
          try {
            if (!boardNotices.length) boardNotices = await (noticeApi.listBoardNotices?.() ?? noticeApi.listNotices());
            if (article !== page) return;
            const list = boardList(boardNotices, target);
            const index = list.findIndex(item => String(item.id) === String(notice.id));
            setNeighbor(older, index > 0 ? list[index - 1] : undefined, target);
            setNeighbor(newer, index >= 0 ? list[index + 1] : undefined, target);
          } catch { /* 读不到列表时上一条、下一条保持不可用。 */ }
        } catch {
          if (article !== page) return;
          status.textContent = '暂时无法加载这条公告。';
          const retry = button('msa-link', '重试');
          retry.addEventListener('click', load);
          status.append(retry);
        }
      }
      load();
    }

    function detach() {
      if (!home) return;
      homeLayout.disconnect();
      homeLayout = undefined;
      homeCards.clear();
      for (const card of home.querySelectorAll('[data-msa-section], .msa-note, .welcome-banner')) card.style.removeProperty('--msa-rows');
      home.classList.remove('msa-home', 'msa-home--detail', 'msa-home--board', 'msa-home--services', 'msa-home--tasks', 'msa-home--account', 'msa-home--searching');
      document.documentElement.classList.remove('msa-on-home');
      shell.remove();
      closeBoard();
      home.querySelector('.msa-seminars')?.remove();
      home.querySelector(':scope > .msa-today')?.remove();
      home.querySelector(':scope > .msa-todos')?.remove();
      if (isHomePage()) document.title = homeTitle;
      article?.remove();
      home.querySelectorAll('.msa-row__link, .msa-badge, .msa-row__date, .msa-more').forEach(node => node.remove());
      for (const className of ['msa-hidden', 'msa-row', 'msa-rawrow', 'msa-x-more', 'msa-x-tasks']) {
        home.querySelectorAll(`.${className}`).forEach(node => node.classList.remove(className));
      }
      home.querySelectorAll('[data-msa-section]').forEach(node => node.removeAttribute('data-msa-section'));
      homeNote?.remove();
      home = shell = article = articleKey = searchScope = savedScroll = homeNote = undefined;
      noticeIndex = boardNotices = [];
      accountActions = new Map();
    }

    /* ---------- 工作台 ---------- */
    // 从原站工作台读出全部模块、快速入口和收藏。原站节点留在页面里但不显示，点击时转交给它们。
    function readWorkbench(root) {
      const shortcuts = selector => [...root.querySelectorAll(`${selector} .quick-grid > *`)]
        .map(node => ({ name: cleanTitle(node.querySelector('.quick-label')?.textContent || node.textContent), node }))
        .filter(item => item.name);
      const platforms = [...root.querySelectorAll('.category-card')].map(card => ({
        name: cleanTitle(card.querySelector('h1, h2, h3, h4')?.textContent),
        modules: [...card.querySelectorAll('.module-link')].map(node => ({ name: cleanTitle(node.textContent), node }))
          .filter(module => module.name),
      })).filter(platform => platform.name && platform.modules.length);
      return { platforms, quick: shortcuts('.quick-part'), saved: shortcuts('.favorites-part') };
    }

    function openWorkbenchModule({ name, platform, shortcut }) {
      const model = readWorkbench(nativePage.root);
      const shortcutNode = [...model.saved, ...model.quick].find(item => item.name === name)?.node;
      const moduleNode = model.platforms.filter(item => !platform || item.name === platform)
        .flatMap(item => item.modules).find(module => module.name === name)?.node;
      ((shortcut && shortcutNode) || moduleNode || shortcutNode)?.click();
    }

    // 各应用的图标：原站只在平台页上给每个应用配了图标（Element Plus 的图标，1024 画布），工作台上读不到，所以抄在这里。
    // 认不出的应用用一个四格的通用图标。
    const moduleIcons = {
      "全院通讯录": ["m174.72 855.68 135.296-45.12 23.68 11.84C388.096 849.536 448.576 864 512 864c211.84 0 384-166.784 384-352S723.84 160 512 160 128 326.784 128 512c0 69.12 24.96 139.264 70.848 199.232l22.08 28.8-46.272 115.584zm-45.248 82.56A32 32 0 0 1 89.6 896l58.368-145.92C94.72 680.32 64 596.864 64 512 64 299.904 256 96 512 96s448 203.904 448 416-192 416-448 416a461.06 461.06 0 0 1-206.912-48.384l-175.616 58.56z", "M352 576h320q32 0 32 32t-32 32H352q-32 0-32-32t32-32m32-192h256q32 0 32 32t-32 32H384q-32 0-32-32t32-32"],
      "师生访谈": ["M600.704 64a32 32 0 0 1 30.464 22.208l35.2 109.376c14.784 7.232 28.928 15.36 42.432 24.512l112.384-24.192a32 32 0 0 1 34.432 15.36L944.32 364.8a32 32 0 0 1-4.032 37.504l-77.12 85.12a357 357 0 0 1 0 49.024l77.12 85.248a32 32 0 0 1 4.032 37.504l-88.704 153.6a32 32 0 0 1-34.432 15.296L708.8 803.904c-13.44 9.088-27.648 17.28-42.368 24.512l-35.264 109.376A32 32 0 0 1 600.704 960H423.296a32 32 0 0 1-30.464-22.208L357.696 828.48a352 352 0 0 1-42.56-24.64l-112.32 24.256a32 32 0 0 1-34.432-15.36L79.68 659.2a32 32 0 0 1 4.032-37.504l77.12-85.248a357 357 0 0 1 0-48.896l-77.12-85.248A32 32 0 0 1 79.68 364.8l88.704-153.6a32 32 0 0 1 34.432-15.296l112.32 24.256c13.568-9.152 27.776-17.408 42.56-24.64l35.2-109.312A32 32 0 0 1 423.232 64H600.64zm-23.424 64H446.72l-36.352 113.088-24.512 11.968a294 294 0 0 0-34.816 20.096l-22.656 15.36-116.224-25.088-65.28 113.152 79.68 88.192-1.92 27.136a293 293 0 0 0 0 40.192l1.92 27.136-79.808 88.192 65.344 113.152 116.224-25.024 22.656 15.296a294 294 0 0 0 34.816 20.096l24.512 11.968L446.72 896h130.688l36.48-113.152 24.448-11.904a288 288 0 0 0 34.752-20.096l22.592-15.296 116.288 25.024 65.28-113.152-79.744-88.192 1.92-27.136a293 293 0 0 0 0-40.256l-1.92-27.136 79.808-88.128-65.344-113.152-116.288 24.96-22.592-15.232a288 288 0 0 0-34.752-20.096l-24.448-11.904L577.344 128zM512 320a192 192 0 1 1 0 384 192 192 0 0 1 0-384m0 64a128 128 0 1 0 0 256 128 128 0 0 0 0-256"],
      "学生活动室预约": ["M128 384v512h768V192H768v32a32 32 0 1 1-64 0v-32H320v32a32 32 0 0 1-64 0v-32H128v128h768v64zm192-256h384V96a32 32 0 1 1 64 0v32h160a32 32 0 0 1 32 32v768a32 32 0 0 1-32 32H96a32 32 0 0 1-32-32V160a32 32 0 0 1 32-32h160V96a32 32 0 0 1 64 0zm-32 384h64a32 32 0 0 1 0 64h-64a32 32 0 0 1 0-64m0 192h64a32 32 0 1 1 0 64h-64a32 32 0 1 1 0-64m192-192h64a32 32 0 0 1 0 64h-64a32 32 0 0 1 0-64m0 192h64a32 32 0 1 1 0 64h-64a32 32 0 1 1 0-64m192-192h64a32 32 0 1 1 0 64h-64a32 32 0 1 1 0-64m0 192h64a32 32 0 1 1 0 64h-64a32 32 0 1 1 0-64"],
      "奖励奖学金": ["M480 896V702.08A256.26 256.26 0 0 1 264.064 512h-32.64a96 96 0 0 1-91.968-68.416L93.632 290.88a76.8 76.8 0 0 1 73.6-98.88H256V96a32 32 0 0 1 32-32h448a32 32 0 0 1 32 32v96h88.768a76.8 76.8 0 0 1 73.6 98.88L884.48 443.52A96 96 0 0 1 792.576 512h-32.64A256.26 256.26 0 0 1 544 702.08V896h128a32 32 0 1 1 0 64H352a32 32 0 1 1 0-64zm224-448V128H320v320a192 192 0 1 0 384 0m64 0h24.576a32 32 0 0 0 30.656-22.784l45.824-152.768A12.8 12.8 0 0 0 856.768 256H768zm-512 0V256h-88.768a12.8 12.8 0 0 0-12.288 16.448l45.824 152.768A32 32 0 0 0 231.424 448z"],
      "综合测评": ["m665.216 768 110.848 192h-73.856L591.36 768H433.024L322.176 960H248.32l110.848-192H160a32 32 0 0 1-32-32V192H64a32 32 0 0 1 0-64h896a32 32 0 1 1 0 64h-64v544a32 32 0 0 1-32 32zM832 192H192v512h640zM352 448a32 32 0 0 1 32 32v64a32 32 0 0 1-64 0v-64a32 32 0 0 1 32-32m160-64a32 32 0 0 1 32 32v128a32 32 0 0 1-64 0V416a32 32 0 0 1 32-32m160-64a32 32 0 0 1 32 32v192a32 32 0 1 1-64 0V352a32 32 0 0 1 32-32"],
      "优秀毕业生": ["M480 896V702.08A256.26 256.26 0 0 1 264.064 512h-32.64a96 96 0 0 1-91.968-68.416L93.632 290.88a76.8 76.8 0 0 1 73.6-98.88H256V96a32 32 0 0 1 32-32h448a32 32 0 0 1 32 32v96h88.768a76.8 76.8 0 0 1 73.6 98.88L884.48 443.52A96 96 0 0 1 792.576 512h-32.64A256.26 256.26 0 0 1 544 702.08V896h128a32 32 0 1 1 0 64H352a32 32 0 1 1 0-64zm224-448V128H320v320a192 192 0 1 0 384 0m64 0h24.576a32 32 0 0 0 30.656-22.784l45.824-152.768A12.8 12.8 0 0 0 856.768 256H768zm-512 0V256h-88.768a12.8 12.8 0 0 0-12.288 16.448l45.824 152.768A32 32 0 0 0 231.424 448z"],
      "毕业生管理": ["M832 384H576V128H192v768h640zm-26.496-64L640 154.496V320zM160 64h480l256 256v608a32 32 0 0 1-32 32H160a32 32 0 0 1-32-32V96a32 32 0 0 1 32-32m160 448h384v64H320zm0-192h160v64H320zm0 384h384v64H320z"],
      "离校管理": ["M256 640v192h640V384H768v-64h150.976c14.272 0 19.456 1.472 24.64 4.288a29.06 29.06 0 0 1 12.16 12.096c2.752 5.184 4.224 10.368 4.224 24.64v493.952c0 14.272-1.472 19.456-4.288 24.64a29.06 29.06 0 0 1-12.096 12.16c-5.184 2.752-10.368 4.224-24.64 4.224H233.024c-14.272 0-19.456-1.472-24.64-4.288a29.06 29.06 0 0 1-12.16-12.096c-2.688-5.184-4.224-10.368-4.224-24.576V640z", "M768 192H128v448h640zm64-22.976v493.952c0 14.272-1.472 19.456-4.288 24.64a29.06 29.06 0 0 1-12.096 12.16c-5.184 2.752-10.368 4.224-24.64 4.224H105.024c-14.272 0-19.456-1.472-24.64-4.288a29.06 29.06 0 0 1-12.16-12.096C65.536 682.432 64 677.248 64 663.04V169.024c0-14.272 1.472-19.456 4.288-24.64a29.06 29.06 0 0 1 12.096-12.16C85.568 129.536 90.752 128 104.96 128h685.952c14.272 0 19.456 1.472 24.64 4.288a29.06 29.06 0 0 1 12.16 12.096c2.752 5.184 4.224 10.368 4.224 24.64z", "M448 576a160 160 0 1 1 0-320 160 160 0 0 1 0 320m0-64a96 96 0 1 0 0-192 96 96 0 0 0 0 192"],
      "出国交流资助/出访审批": ["M288 128h608L736 384l160 256H288v320h-96V64h96z"],
      "博士生工位管理": ["M192 128v704h384V128zm-32-64h448a32 32 0 0 1 32 32v768a32 32 0 0 1-32 32H160a32 32 0 0 1-32-32V96a32 32 0 0 1 32-32", "M256 256h256v64H256zm0 192h256v64H256zm0 192h256v64H256zm384-128h128v64H640zm0 128h128v64H640zM64 832h896v64H64z", "M640 384v448h192V384zm-32-64h256a32 32 0 0 1 32 32v512a32 32 0 0 1-32 32H608a32 32 0 0 1-32-32V352a32 32 0 0 1 32-32"],
      "博士生资格考试": ["M704 192h160v736H160V192h160.064v64H704zM311.616 537.28l-45.312 45.248L447.36 763.52l316.8-316.8-45.312-45.184L447.36 673.024zM384 192V96h256v96z"],
      "助教系统": ["M576 128v288l96-96 96 96V128h128v768H320V128zm-448 0h128v768H128z"],
    };
    const fallbackIcon = ['M160 160h288v288H160zm64 64v160h160V224zm352-64h288v288H576zm64 64v160h160V224zM160 576h288v288H160zm64 64v160h160V640zm352-64h288v288H576zm64 64v160h160V640z'];
    function moduleIcon(name) {
      const space = 'http://www.w3.org/2000/svg';
      const drawing = document.createElementNS(space, 'svg');
      drawing.setAttribute('viewBox', '0 0 1024 1024');
      drawing.setAttribute('aria-hidden', 'true');
      for (const shape of moduleIcons[name] ?? fallbackIcon) {
        const path = document.createElementNS(space, 'path');
        path.setAttribute('fill', 'currentColor');
        path.setAttribute('d', shape);
        drawing.append(path);
      }
      const holder = element('span', 'msa-tile__icon');
      holder.append(drawing);
      return holder;
    }

    function workbenchTile(item) {
      const tile = element('div', 'msa-tile');
      tile.dataset.name = item.name;
      tile.dataset.platform = item.platform;
      const open = button('msa-tile__main');
      open.append(moduleIcon(item.name), element('span', 'msa-tile__name', item.name));
      open.addEventListener('click', () => openWorkbenchModule(item));
      const starred = favorites.has(item.name);
      const star = button('msa-tile__star');
      star.setAttribute('aria-pressed', String(starred));
      star.setAttribute('aria-label', `${starred ? '取消收藏' : '收藏'}${item.name}`);
      star.title = starred ? '取消收藏' : '收藏到常用';
      star.addEventListener('click', () => {
        if (starred) favorites.delete(item.name);
        else favorites.add(item.name);
        store?.set('favorites', [...favorites]);
        nativePage.wb.focus = item.name;
        sync();
      });
      tile.append(open, star);
      return tile;
    }

    // 「我的待办」卡片：首页和工作台共用，内容和待办管理页相同。这里只读；新增和勾选在待办管理页里做。
    // alive 返回 false 时（页面已经换了）不再往卡片里写。
    function createTodoCard(alive) {
      const node = element('section', 'msa-card msa-todos');
      node.setAttribute('aria-label', '我的待办');
      const head = createPageHead();
      head.set({ title: '我的待办' });
      if (siteRouter()?.getRoutes?.().some(record => record.path === '/schedule/todo-list')) {
        const manage = button('msa-link', '管理');
        manage.addEventListener('click', () => openNativePath('/schedule/todo-list'));
        head.action(manage);
      }
      const status = element('p', 'msa-status');
      status.setAttribute('role', 'status');
      const list = element('ul', 'msa-list');
      node.append(head.node, status, list);
      const load = async () => {
        status.hidden = false;
        status.textContent = '正在读取待办…';
        const { items, failed } = await noticeApi.listTodos();
        if (!alive()) return;
        list.replaceChildren(...items.map(todo => {
          const row = element('li', 'msa-todo');
          const main = element('div', 'msa-todo__main');
          main.append(element('span', 'msa-todo__title', todo.title));
          if (todo.description) main.append(element('span', 'msa-todo__desc', todo.description));
          row.append(main);
          if (todo.time) row.append(element('time', 'msa-row__date', cleanTime(todo.time) || todo.time));
          if (todo.path) {
            const open = button('msa-link', todo.action);
            open.addEventListener('click', () => openNativePath(todo.path));
            row.append(open);
          }
          return row;
        }));
        head.meta(items.length ? `共 ${items.length} 项` : '');
        status.hidden = items.length > 0 && !failed;
        status.textContent = failed ? '暂时无法读取待办。' : '暂无待办';
        if (failed) {
          const retry = button('msa-link', '重试');
          retry.addEventListener('click', load);
          status.append(retry);
        }
        schedule();
      };
      load();
      return { node };
    }

    function syncTodoCard() {
      if (!noticeApi.listTodos) return;
      if (!nativePage.todo) {
        const page = nativePage;
        nativePage.todo = createTodoCard(() => nativePage === page);
      }
      if (!nativePage.todo.node.isConnected) nativePage.wb.node.before(nativePage.todo.node);
    }

    // 首页左列的待办：和工作台是同一张卡片，原站首页自己的待办卡片藏起来。
    function syncHomeTodos() {
      if (!noticeApi.listTodos) return;
      home.querySelector('.todo-section')?.classList.add('msa-x-tasks');
      if (home.querySelector(':scope > .msa-todos')) return;
      const page = home;
      const { node } = createTodoCard(() => home === page);
      node.dataset.msaSection = 'tasks';
      home.querySelector(':scope > .msa-today')?.after(node) ?? home.prepend(node);
    }

    // 应用导航：标题行右侧的筛选（全部、收藏、各平台）和一组模块方块，选哪个就显示哪些。
    function syncWorkbench(root) {
      const model = readWorkbench(root);
      const modules = model.platforms.flatMap(platform => platform.modules.map(module => ({ name: module.name, platform: platform.name })));
      if (!modules.length) {
        nativePage.wb?.node.remove();
        nativePage.wb = undefined;
        return false;
      }
      const names = model.platforms.map(platform => platform.name);
      if (workbenchFilter && workbenchFilter !== favoritesTab && !names.includes(workbenchFilter)) workbenchFilter = '';
      // 原站「我的收藏」里的入口也算收藏；不属于任何平台的只在「收藏」标签下出现。
      const savedNames = [...new Set(model.saved.map(item => item.name))];
      const extras = savedNames.filter(name => !modules.some(module => module.name === name))
        .map(name => ({ name, platform: '', shortcut: true }));
      let view = nativePage.wb;
      if (!view) {
        const node = element('section', 'msa-card msa-wb');
        node.setAttribute('aria-label', '应用导航');
        const head = createPageHead();
        head.set({ title: '应用导航' });
        const grid = element('div', 'msa-tiles');
        const empty = element('p', 'msa-status');
        empty.hidden = true;
        node.append(head.node, grid, empty);
        view = nativePage.wb = { node, head, grid, empty, tabs: [], key: '' };
      }
      if (!view.node.isConnected) shell.after(view.node);
      const key = JSON.stringify([names, modules, savedNames, [...favorites]]);
      if (view.key === key) return true;
      view.key = key;
      view.tabs = ['', favoritesTab, ...names];
      view.grid.replaceChildren(...[...modules, ...extras].map(item => {
        const tile = workbenchTile(item);
        if (savedNames.includes(item.name)) tile.dataset.saved = 'true';
        return tile;
      }));
      if (view.focus) {
        [...view.grid.children].find(tile => tile.dataset.name === view.focus)?.querySelector('.msa-tile__star').focus({ preventScroll: true });
        view.focus = undefined;
      }
      return true;
    }

    function filterWorkbench(query) {
      const view = nativePage.wb;
      // 筛选（全部、收藏、各平台）在标题行右侧的切换里。
      view.head.switcher(view.tabs.map(name => ({
        label: name || '全部',
        current: name === workbenchFilter,
        action: () => {
          workbenchFilter = name;
          updateSearch();
        },
      })));
      let count = 0;
      for (const tile of view.grid.children) {
        const inTab = workbenchFilter === favoritesTab ? favorites.has(tile.dataset.name) || Boolean(tile.dataset.saved)
          : workbenchFilter ? tile.dataset.platform === workbenchFilter : Boolean(tile.dataset.platform);
        const matches = inTab && tile.dataset.name.toLowerCase().includes(query);
        tile.classList.toggle('msa-hidden', !matches);
        if (matches) count++;
      }
      setText(view.empty, workbenchFilter === favoritesTab && !query ? '还没有收藏。点应用右侧的星标，它就会出现在这里。' : '没有匹配的应用。');
      view.empty.hidden = count > 0;
      view.head.meta(query ? `找到 ${count} 个应用` : '');
    }

    /* ---------- 业务页 ---------- */
    /* ---------- 活动室预约列表 ---------- */
    // 原站的「列表」视图是一张「活动室 × 一周七天」的表。这里把表里的数据读出来重新排版，提供两种看法：
    // 按教室（选一间活动室，看它一周七天的占用）和按时间（选一天，看各活动室全天的占用）。
    // 换周和预约都转交给原站的按钮；智能预约和卡片视图不显示。
    const clock = value => { const [hour, minute] = value.split(':').map(Number); return hour * 60 + minute; };

    function calendarDate(date) {
      return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(part => String(part).padStart(2, '0')).join('-');
    }

    function roomDates(label) {
      const now = new Date();
      return [...label.matchAll(/(?:(\d{4})年)?(\d{1,2})[月\-/](\d{1,2})/g)].map(([, year, month, day]) => {
        const date = new Date(Number(year) || now.getFullYear(), Number(month) - 1, Number(day));
        if (!year && now - date > 180 * 864e5) date.setFullYear(date.getFullYear() + 1);
        if (!year && date - now > 180 * 864e5) date.setFullYear(date.getFullYear() - 1);
        return calendarDate(date);
      });
    }

    function roomDateLabel(date, today) {
      const [year, month, day] = date.split('-').map(Number);
      return [`${month}/${day}`, date === today ? '今天' : `周${'日一二三四五六'[new Date(year, month - 1, day).getDay()]}`];
    }

    function roomPeriods(buttons) {
      return [...buttons].map(node => {
        const label = cleanTitle(node.textContent);
        const [start, end] = roomDates(label);
        return { node, label, start, end, current: node.classList.contains('el-button--primary') };
      });
    }

    function rememberRoomDate(date) {
      if (date && history.state?.msaRoomDate !== date) {
        history.replaceState({ ...history.state, msaRoomDate: date }, '');
      }
      schedule();
    }

    function activeRoomDate(dates, periods, today) {
      const query = new URLSearchParams(location.search);
      const wanted = history.state?.msaRoomDate || query.get('msa-date') || query.get('clickedDate');
      if (dates.includes(wanted)) return { date: wanted };
      if (wanted) {
        const target = periods.find(period => period.start <= wanted && wanted <= period.end);
        if (target) {
          if (!target.current && nativePage.roomsPeriod !== target.node) {
            nativePage.roomsPeriod = target.node;
            target.node.click();
          }
          return {};
        }
      }
      return { date: dates.includes(today) ? today : dates[0], unavailable: wanted };
    }

    function listRoom(first) {
      const code = cleanTitle(first?.querySelector('button')?.textContent);
      const label = cleanTitle(first?.textContent);
      const name = code && label.startsWith(code) ? label.slice(code.length).trim() : label;
      return { code: code || name, name: !code || name === code ? '' : name };
    }

    function readRooms(list) {
      const table = list.querySelector('.list-view-table');
      if (!table) return;
      const days = [...table.querySelectorAll('.el-table__header-wrapper th')].slice(1)
        .map(cell => roomDates(cleanTitle(cell.textContent))[0]);
      const rooms = [...table.querySelectorAll('.el-table__body-wrapper tbody tr')].map(row => {
        const [first, ...cells] = row.children;
        return {
          ...listRoom(first),
          days: cells.map(cell => ({
            open: Boolean(cell.querySelector('.list-cell-btn:not(:disabled)')),
            slots: [...cell.querySelectorAll('.list-reservation-item')].flatMap(item => {
              const match = cleanTitle(item.textContent).match(/^(\d{1,2}:\d{2})\s*[-–~至]\s*(\d{1,2}:\d{2})\s*(.*?)\s*(?:[（(]([^（）()]*)[）)])?$/);
              return match ? [{ start: match[1], end: match[2], title: match[3], status: match[4] || '' }] : [];
            }),
          })),
        };
      }).filter(room => room.code);
      return { days, rooms };
    }

    const roomName = item => `${item.code}${item.name && item.name !== item.code ? ` ${item.name}` : ''}`;

    // 两页共用一行工具：左边两个下拉，「按教室查看」选一间活动室，「按时间查看」选这一周的某一天；右边换周。
    // 下拉就是目录行右侧的那种切换（带下箭头、移入展开），当前用的那个带底色并写出选的是哪一项。
    // 工具行只建一次，重画表格时不动它，下拉和焦点不会被打断。
    function roomsToolbar(host) {
      let view = nativePage.rooms;
      if (!view) {
        view = nativePage.rooms = { node: element('section', 'msa-rooms'), key: '' };
        view.bar = element('div', 'msa-rooms__bar');
        const modes = element('div', 'msa-rooms__modes');
        view.choices = Object.fromEntries(['room', 'time'].map(mode => {
          const head = createPageHead();
          const node = head.node.querySelector('.msa-switch');
          modes.append(node);
          return [mode, { head, node }];
        }));
        view.weeks = element('div', 'msa-rooms__weeks');
        const step = (text, name, offset) => {
          const control = button('msa-rooms__step', text);
          control.setAttribute('aria-label', name);
          control.addEventListener('click', () => rememberRoomDate(view.periods[view.week + offset]?.start));
          return control;
        };
        view.previousWeek = step('‹', '上一周', -1);
        view.nextWeek = step('›', '下一周', 1);
        view.weekLabel = element('span', 'msa-rooms__week');
        view.weeks.append(view.previousWeek, view.weekLabel, view.nextWeek);
        view.status = element('p', 'msa-status');
        view.status.setAttribute('role', 'status');
        view.status.hidden = true;
        view.body = element('div', 'msa-rooms__body');
        view.scroll = element('div', 'msa-rooms__scroll');
        view.legend = element('div', 'msa-rooms__legend');
        view.body.append(view.scroll, view.legend);
        view.bar.append(modes, view.weeks);
        view.node.append(view.bar, view.status, view.body);
      }
      if (view.node.parentElement !== host) host.prepend(view.node);
      return view;
    }

    // mode 是当前这一页的看法：'room'（快速预约页）或 'time'（列表页）。
    function fillRoomsToolbar(view, { mode, date, today, roomCode = '', rooms, dates, periods, openRoom, openDate }) {
      Object.assign(view, { date, periods });
      const choose = (name, title, options) => {
        const { head, node } = view.choices[name];
        const active = mode === name;
        const current = options.find(option => option.current)?.label;
        // 活动室清单还没读到时只有当前这一间，也照常显示。
        head.switcher(options, active && current ? `${title}：${current}` : title, 1);
        node.classList.toggle('is-active', active);
      };
      choose('room', '按教室查看', rooms.map(room => ({
        label: roomName(room),
        current: mode === 'room' && room.code === roomCode,
        action: () => openRoom(room),
      })));
      // 日期从今天开始列，过去的几天不列；这一周已经整个过去时照常全列。
      const days = dates.filter(Boolean);
      const upcoming = days.filter(value => value >= today || (mode === 'time' && value === date));
      choose('time', '按时间查看', (upcoming.length ? upcoming : days).map(value => ({
        label: roomDateLabel(value, today).join(' '),
        current: mode === 'time' && value === date,
        action: () => openDate(value),
      })));
      view.week = periods.findIndex(period => period.current);
      view.weeks.hidden = view.week < 0;
      setText(view.weekLabel, periods[view.week]?.label ?? '');
      view.previousWeek.disabled = !periods[view.week - 1];
      view.nextWeek.disabled = !periods[view.week + 1];
    }

    function roomStatus(view, message) {
      setText(view.status, message);
      view.status.hidden = !message;
    }

    function createRoomGrid(columns, rows) {
      const grid = element('div', 'msa-daygrid');
      grid.style.setProperty('--msa-cols', String(columns));
      grid.style.setProperty('--msa-rows', String(rows));
      grid.classList.toggle('msa-daygrid--wide', columns > 7);
      return grid;
    }

    function placeRoomCell(node, row, span, column) {
      node.style.gridRow = `${row} / span ${span}`;
      node.style.gridColumn = String(column);
      return node;
    }

    function showRoomGrid(view, grid, statuses, hint) {
      view.body.hidden = !grid;
      if (!grid) return;
      const { scroll, legend } = view;
      const left = scroll.scrollLeft, top = scroll.scrollTop;
      const focus = scroll.contains(document.activeElement) ? document.activeElement.dataset.slot : undefined;
      scroll.replaceChildren(grid);
      scroll.scrollTo(left, top);
      if (focus) [...grid.querySelectorAll('[data-slot]')].find(node => node.dataset.slot === focus)?.focus({ preventScroll: true });
      legend.replaceChildren(...statuses.map(([style, label]) => element('span', `msa-rooms__legend-${style}`, label)),
        ...(hint ? [element('p', 'msa-rooms__hint', hint)] : []));
    }

    function roomsListAddress(date) {
      const url = new URL(roomsListUrl, location.href);
      if (date) url.searchParams.set('msa-date', date);
      return url;
    }

    function openRoom(item, date) {
      const id = roomIds[item.code];
      if (id) {
        const query = new URLSearchParams({ roomId: id, clickedDate: date });
        openNativePath(`/activity-room/quick-book?${query}`);
        return;
      }
      const url = roomsListAddress(date);
      const request = { code: item.code, date, href: url.href };
      keepRoomHandoff(request);
      navigate(url).then(opened => {
        if (!opened && roomHandoff === request) keepRoomHandoff();
      });
    }

    function bookRoom(list, room, date, replaceOverview = false) {
      const table = list.querySelector('.list-view-table');
      if (!table) return false;
      const headers = [...table.querySelectorAll('.el-table__header-wrapper th')];
      const day = headers.findIndex(cell => roomDates(cleanTitle(cell.textContent))[0] === date);
      if (day < 1) return false;
      const row = [...table.querySelectorAll('.el-table__body-wrapper tbody tr')]
        .find(node => listRoom(node.firstElementChild).code === room.code);
      const action = row?.children[day]?.querySelector('.list-cell-btn:not(:disabled)');
      if (!action) return false;
      const router = siteRouter();
      const from = router?.currentRoute?.value?.fullPath;
      openingRoom = { code: room.code, date, from };
      if (replaceOverview && router?.beforeEach) {
        // 原站的按钮会 push。换教室时用这次跳转替换临时打开的概览。
        const stop = router.beforeEach((to, previous) => {
          stop();
          if (previous.fullPath === from && to.path === '/activity-room/quick-book' && to.query.clickedDate === date) {
            return { path: to.path, query: to.query, hash: to.hash, replace: true };
          }
        });
      }
      rememberRoomDate(date);
      action.click();
      return true;
    }

    // 按时间查看（列表页）：从原站列表读取房间和已有预约，选一天，行是时段、列是活动室。
    function syncRooms(app) {
      const quick = app.querySelector('.quick-book-page');
      if (quick) { syncRoomBooking(app, quick); return; }
      const list = app.querySelector('.activity-room-list.booking-room-list');
      const model = list && readRooms(list);
      if (list && !model) {
        // 原站默认是卡片视图：替用户切到列表视图，同一个按钮只点一次。
        const toggle = [...list.querySelectorAll('.filter-card .el-button-group button')].find(node => actionLabel(node) === '列表');
        if (toggle && nativePage.roomsToggle !== toggle) {
          nativePage.roomsToggle = toggle;
          toggle.click();
        }
      }
      setNativeClasses(app, 'msa-x-rooms', !list ? [] : [...list.querySelectorAll(model
        ? ':scope > .smart-booking-card, :scope > .filter-card, :scope > .view-switch, :scope > .list-view-container, :scope > .card-view-layout'
        : ':scope > .smart-booking-card')]);
      if (!model) {
        nativePage.rooms?.node.remove();
        nativePage.rooms = undefined;
        return;
      }
      const currentUrl = new URL(location.href);
      currentUrl.searchParams.delete('msa-date');
      roomsListUrl = currentUrl.pathname + currentUrl.search;
      const names = model.rooms.map(({ code, name }) => ({ code, name }));
      if (names.length && !nativeSearchInput(list)?.value && JSON.stringify(names) !== JSON.stringify(roomList)) {
        roomList = names;
        store?.set('roomList', names);
      }
      const view = roomsToolbar(list);
      const periods = roomPeriods(list.querySelectorAll('.date-buttons-scroll button'));
      const now = new Date();
      const today = calendarDate(now);
      const { date, unavailable } = activeRoomDate(model.days, periods, today);
      if (!date) {
        view.key = '';
        roomStatus(view, '正在加载所选日期…');
        showRoomGrid(view);
        return;
      }
      const day = model.days.indexOf(date);
      const roomUnavailable = room => !room.days[day]?.open;
      const open = item => {
        if (!bookRoom(list, item, date)) {
          view.roomMessage = `${roomName(item)} 在这一天不可预约。`;
          roomStatus(view, view.roomMessage);
        }
      };
      if (roomHandoff?.href === location.href) {
        const { code, date: requested } = roomHandoff;
        keepRoomHandoff();
        if (date === requested && bookRoom(list, { code }, date, true)) return;
        view.roomMessage = `${code} 在所选日期不可预约。`;
      }
      const elapsed = date === today ? now.getHours() * 60 + now.getMinutes() : date < today ? 24 * 60 : -1;
      const key = JSON.stringify([date, today, Math.floor(elapsed / 30), periods.find(item => item.current)?.label, model]);
      if (view.key === key) return;
      if (view.date && view.date !== date) view.roomMessage = '';
      view.key = key;
      fillRoomsToolbar(view, { mode: 'time', date, today, rooms: names, dates: model.days, periods, openRoom: open, openDate: rememberRoomDate });
      const message = view.roomMessage || (unavailable ? '所选日期不在原站开放范围内，现显示最早可查看的一天。' : '');
      roomStatus(view, message);
      if (!model.rooms.length) {
        roomStatus(view, message || '没有匹配的活动室。');
        showRoomGrid(view);
        return;
      }
      const slotText = slot => `${slot.start ? `${slot.start}–${slot.end} ` : ''}${slot.title}${slot.status && slot.status !== '已批准' ? `（${slot.status}）` : ''}`;
      const taken = room => room.days[day]?.slots ?? [];
      const slots = model.rooms.flatMap(taken);
      const from = Math.min(8, ...slots.map(slot => Math.floor(clock(slot.start) / 60)));
      const to = Math.max(22, ...slots.map(slot => Math.ceil(clock(slot.end) / 60)));
      const grid = createRoomGrid(model.rooms.length, (to - from) * 2);
      const time = minutes => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
      const line = minutes => 2 + (minutes - from * 60) / 30;
      const dateLabel = roomDateLabel(date, today).join(' ');
      grid.append(placeRoomCell(element('span', 'msa-daygrid__corner', '时段'), 1, 1, 1));
      model.rooms.forEach((room, index) => {
        const column = index + 2;
        const head = placeRoomCell(element('span', 'msa-daygrid__head'), 1, 1, column);
        head.append(element('span', 'msa-rooms__code', room.code));
        if (room.name) head.append(element('span', 'msa-daygrid__heading-note', room.name));
        head.title = roomName(room);
        grid.append(head);
        const reserved = taken(room);
        const free = start => start > elapsed && !roomUnavailable(room)
          && !reserved.some(slot => start < clock(slot.end) && start + 30 > clock(slot.start));
        for (let start = from * 60; start < to * 60; start += 60) {
          const first = free(start), second = free(start + 30);
          const add = (minutes, span, available) => {
            const label = `${time(minutes)}–${time(minutes + span * 30)}`;
            const cell = available ? button('msa-daygrid__free') : element('span', 'msa-daygrid__off');
            if (available) {
              cell.title = `查看 ${roomName(room)} · ${dateLabel} ${label}`;
              cell.setAttribute('aria-label', cell.title);
              cell.addEventListener('click', () => open(room));
            }
            grid.append(placeRoomCell(cell, line(minutes), span, column));
          };
          if (first === second) add(start, 2, first);
          else { add(start, 1, first); add(start + 30, 1, second); }
        }
        for (const slot of reserved) {
          const start = Math.floor(line(clock(slot.start))), end = Math.ceil(line(clock(slot.end)));
          const block = placeRoomCell(element('span', 'msa-daygrid__busy', '已占用'), start, Math.max(1, end - start), column);
          block.title = slotText(slot);
          block.setAttribute('aria-label', `${roomName(room)} ${block.title}`);
          grid.append(block);
        }
      });
      for (let hour = from; hour < to; hour++) {
        grid.append(placeRoomCell(element('span', 'msa-daygrid__hour', `${time(hour * 60)}–${time((hour + 1) * 60)}`), line(hour * 60), 2, 1));
      }
      showRoomGrid(view, grid, [['free', '可预约'], ['busy', '已占用'], ['off', '不可选']], '');
    }

    // 选人弹窗里脚本要做的两件事：标题去掉表情符号、候选一栏的翻页换成统一的样子。
    // 单独成一个函数：只有弹窗里面在变时（勾选人、翻页、搜索）只跑这一段，不必把整页重新对一遍。
    function syncPickers(scope) {
      // 选人弹窗的标题去掉开头的表情符号。
      for (const heading of scope.querySelectorAll('.el-dialog__title')) {
        const plain = heading.textContent.replace(/^[^\p{L}\p{N}]+/u, '');
        if (plain && plain !== heading.textContent) heading.textContent = plain;
      }
      // 选人弹窗候选一栏的翻页换成和其他页面一样的「上一页 第 x / y 页 下一页」，点击转给原来的翻页。
      for (const native of scope.querySelectorAll('.el-overlay-dialog .el-pagination')) {
        const host = native.parentElement;
        let pager = host.querySelector(':scope > .msa-pager');
        if (!pager) {
          pager = element('nav', 'msa-pager msa-pager--plain');
          const turn = (label, selector) => {
            const control = button('msa-pager__button', label);
            control.addEventListener('click', () => host.querySelector(`.el-pagination ${selector}`)?.click());
            return control;
          };
          pager.append(turn('上一页', '.btn-prev'), element('span', 'msa-pager__label'), turn('下一页', '.btn-next'));
          host.append(pager);
        }
        const numbers = [...native.querySelectorAll('.el-pager li.number')].map(item => Number(item.textContent));
        const page = Number(native.querySelector('.el-pager li.is-active')?.textContent) || 1;
        const last = Math.max(page, ...numbers, 1);
        const [prev, label, next] = pager.children;
        const text = `第 ${page} / ${last} 页`;
        if (label.textContent !== text) label.textContent = text;
        prev.disabled = !!native.querySelector('.btn-prev')?.disabled;
        next.disabled = !!native.querySelector('.btn-next')?.disabled;
      }
    }

    // 按教室查看（快速预约页）：一间活动室一周的时段，行是时段、列是日期；点格子转去勾原站的时段控件，预约表单仍由原站处理。
    function syncRoomBooking(app, quick) {
      const current = {
        code: cleanTitle(quick.querySelector('.room-no-tag')?.textContent),
        name: cleanTitle(quick.querySelector('.room-name-text')?.textContent),
      };
      if (!current.code) current.code = current.name;
      if (current.name === current.code) current.name = '';
      const weekRow = [...quick.querySelectorAll('p')].find(node => /^选择周期/.test(cleanTitle(node.textContent)))?.parentElement;
      const periods = roomPeriods(weekRow?.querySelectorAll('button') ?? []);
      const headers = () => [...quick.querySelectorAll('.el-table__header-wrapper .date-header-title')]
        .map(node => roomDates(cleanTitle(node.textContent))[0]);
      const dates = headers();
      // 原站表里带时段的行；每行最后几格对应各天。
      const slotRows = () => [...quick.querySelectorAll('.quick-book-left-panel .el-table__body-wrapper tbody tr')]
        .filter(row => row.querySelector('.time-slot-cell'));
      const dayCells = (row, count) => [...(row?.children ?? [])].slice(-count);
      const slots = dates.length && dates.every(Boolean) ? slotRows().map(row => ({
        label: cleanTitle(row.querySelector('.time-slot-cell').textContent),
        cells: dayCells(row, dates.length).map(cell => {
          const input = cell.querySelector('input[type="checkbox"]');
          return {
            text: cleanTitle(cell.textContent),
            // 已被占用的格子里原站分行写了预约人和事由。
            lines: input ? [] : [...new Set([...cell.querySelectorAll('.cell *')].filter(node => !node.children.length)
              .map(node => cleanTitle(node.textContent)).filter(Boolean))],
            open: Boolean(input && !input.disabled),
            picked: Boolean(input?.checked || cell.querySelector('.el-checkbox.is-checked')),
          };
        }),
      })) : [];
      // 表单里不显示活动时间和预定人：时段在表里看得到，预定人就是自己。
      const formItems = [...quick.querySelectorAll('.quick-book-form .el-form-item')];
      const labelled = pattern => formItems.filter(item => pattern.test(cleanTitle(item.querySelector('.el-form-item__label')?.textContent)));
      setNativeClasses(app, 'msa-x-rooms', [
        quick.querySelector('.room-info-bar'),
        weekRow?.parentElement,
        slots.length ? quick.querySelector('.booking-schedule-column') : null,
        ...labelled(/^活动时间/),
        ...labelled(/^预定人/).map(item => item.closest('.el-col') || item),
      ].filter(Boolean));
      syncPickers(quick);
      // 「选择共同预定人」的小按钮只留加号，文字放进提示里。
      // 有的活动室这一项叫「参与人员」，按钮是「选择参与人员」，做法一样。
      const picker = [...quick.querySelectorAll('.quick-book-form .el-button--small')].find(node => /选择(?:共同预定人|参与人员)/.test(actionLabel(node)));
      const pickerLabel = picker && actionLabel(picker).match(/选择(?:共同预定人|参与人员)/)[0];
      if (picker && picker.title !== pickerLabel) {
        picker.title = pickerLabel;
        picker.setAttribute('aria-label', pickerLabel);
        picker.classList.add('msa-plus');
      }
      const view = roomsToolbar(quick);
      const today = calendarDate(new Date());
      const { date, unavailable } = activeRoomDate(dates, periods, today);
      const rooms = roomList.some(item => item.code === current.code) || !current.code ? roomList : [current, ...roomList];
      fillRoomsToolbar(view, {
        mode: 'room', date, today, roomCode: current.code, rooms, dates, periods,
        openRoom: item => openRoom(item, date),
        openDate: value => {
          const url = roomsListAddress(value);
          openNativePath(url.pathname + url.search);
        },
      });
      if (!date || !slots.length) {
        view.key = '';
        roomStatus(view, dates.length && !date ? '正在加载所选日期…' : '');
        showRoomGrid(view);
        return;
      }
      const key = JSON.stringify([current, date, today, dates, slots]);
      if (view.key === key) return;
      view.key = key;
      roomStatus(view, unavailable ? '所选日期不在该教室的开放范围内。' : '');
      const grid = createRoomGrid(dates.length, slots.length * 2);
      grid.append(placeRoomCell(element('span', 'msa-daygrid__corner', '时段'), 1, 1, 1));
      dates.forEach((value, index) => {
        const [label, weekday] = roomDateLabel(value, today);
        const head = placeRoomCell(element('span', 'msa-daygrid__head'), 1, 1, index + 2);
        head.classList.toggle('is-current', value === date);
        head.append(element('span', 'msa-rooms__code', label), element('span', 'msa-daygrid__heading-note', weekday));
        grid.append(head);
      });
      slots.forEach((slot, rowIndex) => {
        // 时段写法和按时间查看一致：08:00–09:00。
        grid.append(placeRoomCell(element('span', 'msa-daygrid__hour', slot.label.replace(/\s*[-–~]\s*/, '–')), 2 + rowIndex * 2, 2, 1));
      });
      // 一列一列地画。每格先放底格（可选的是按钮）；已占用和已选的再盖一个圆角色块，
      // 上下相邻、内容相同的并成一块：同一个人连订两小时是一块，连选的时段也是一块。
      dates.forEach((value, index) => {
        const column = index + 2;
        let run;
        const flush = () => {
          if (!run) return;
          const block = placeRoomCell(element('span', `msa-daygrid__busy${run.picked ? ' msa-daygrid__busy--picked' : ''}`), run.row, run.span, column);
          if (run.picked) block.textContent = '已选';
          else {
            const [who, ...rest] = run.lines.length ? run.lines : ['已占用'];
            block.append(element('strong', '', who));
            if (rest.length) block.append(element('span', '', rest.join(' ')));
            block.title = run.lines.join(' · ');
          }
          grid.append(block);
          run = undefined;
        };
        slots.forEach((slot, rowIndex) => {
          const cell = slot.cells[index];
          const row = 2 + rowIndex * 2;
          const past = !cell.open && /已过期/.test(cell.text);
          const busy = !cell.open && !past && Boolean(cell.text) && !/^(预约|可预约|不可预约)$/.test(cell.text);
          if (cell.open) {
            const pick = placeRoomCell(button(`msa-daygrid__free${cell.picked ? ' is-picked' : ''}`, cell.picked ? '' : '可选'), row, 2, column);
            pick.dataset.slot = `${value} ${slot.label}`;
            pick.setAttribute('aria-pressed', String(cell.picked));
            pick.setAttribute('aria-label', `${roomDateLabel(value, today).join(' ')} ${slot.label}${cell.picked ? '，已选' : ''}`);
            pick.addEventListener('click', () => {
              const liveDates = headers();
              const liveRow = slotRows().find(node => cleanTitle(node.querySelector('.time-slot-cell').textContent) === slot.label);
              const liveCell = dayCells(liveRow, liveDates.length)[liveDates.indexOf(value)];
              liveCell?.querySelector('input[type="checkbox"]:not(:disabled)')?.click();
              rememberRoomDate(value);
            });
            grid.append(pick);
          } else {
            grid.append(placeRoomCell(element('span', busy ? 'msa-daygrid__cell' : 'msa-daygrid__off', busy ? '' : past ? '已过期' : '不可选'), row, 2, column));
          }
          const key = busy ? `busy ${cell.lines.join('|')}` : cell.open && cell.picked ? 'picked' : '';
          if (key && run?.key === key) run.span += 2;
          else {
            flush();
            if (key) run = { key, row, span: 2, picked: key === 'picked', lines: cell.lines };
          }
        });
        flush();
      });
      const selected = slots.reduce((total, slot) => total + slot.cells.filter(cell => cell.picked).length, 0);
      showRoomGrid(view, grid, [['free', '可选'], ['busy', '已占用'], ['off', '不可选'], ['picked', '已选']],
        selected ? `已选 ${selected} 个时段` : '');
    }

    /* ---------- 全院通讯录 ---------- */
    // 原站的表格（固定列宽、可拖列、自带滚动区）和翻页换成脚本画的一张表：读原站表里当前这一页的数据，
    // 排序和翻页转去点原站的表头和翻页按钮。上面的搜索、人员类型和查询仍是原站的控件。
    function syncDirectory(app) {
      const table = app.querySelector('.directory-system .directory-table');
      const card = table?.closest('.data-card');
      setNativeClasses(app, 'msa-x-dir', card ? [card] : []);
      if (!card) {
        nativePage.dir?.node.remove();
        nativePage.dir = undefined;
        return;
      }
      // 筛选行不放查询按钮：在搜索框里按回车，或者换了人员类型，就替用户点原站的「查询」。
      const filters = app.querySelector('.directory-system .search-card');
      const query = () => [...document.querySelectorAll('.directory-system .search-card button')]
        .find(action => actionLabel(action) === '查询')?.click();
      const name = filters?.querySelector('input.el-input__inner');
      if (name && !name.dataset.msaQuery) {
        name.dataset.msaQuery = 'true';
        name.placeholder = '搜索姓名，按回车查询';
        name.addEventListener('keydown', event => {
          if (event.key === 'Enter' && !event.isComposing) setTimeout(query, 0);
        });
      }
      const kind = cleanTitle(filters?.querySelector('.el-select__selected-item:not(.el-select__input-wrapper)')?.textContent);
      if (nativePage.dirKind !== undefined && kind !== nativePage.dirKind) setTimeout(query, 0);
      nativePage.dirKind = kind;
      const heads = [...table.querySelectorAll('.el-table__header-wrapper th')].map(cell => ({
        label: cleanTitle(cell.textContent),
        sortable: cell.classList.contains('is-sortable'),
        order: cell.classList.contains('ascending') ? '↑' : cell.classList.contains('descending') ? '↓' : '',
      }));
      const rows = [...table.querySelectorAll('.el-table__body-wrapper tbody tr')].map(row => [...row.children].map(cell => cleanTitle(cell.textContent)));
      const pager = card.querySelector('.el-pagination');
      const total = cleanTitle(pager?.querySelector('.el-pagination__total')?.textContent).match(/\d+/)?.[0] ?? '';
      const numbers = [...(pager?.querySelectorAll('.el-pager li') ?? [])].map(item => Number(cleanTitle(item.textContent))).filter(Boolean);
      const page = Number(cleanTitle(pager?.querySelector('.el-pager li.is-active')?.textContent)) || 1;
      const last = Math.max(page, ...numbers);
      const view = nativePage.dir ??= { node: element('section', 'msa-dir'), key: '' };
      if (!view.node.isConnected) card.before(view.node);
      const key = JSON.stringify([heads, rows, total, page, last]);
      if (view.key === key) return;
      view.key = key;
      const live = selector => document.querySelector(`.directory-system .data-card ${selector}`);
      // 序号一列不要：翻页、排序后它没有意义。
      const columns = heads.map((head, index) => index).filter(index => !/^序号$/.test(heads[index].label));
      // 列宽按列名给固定的比例，不随这一页的内容变。
      const weights = heads.map(head => /mail|邮箱/i.test(head.label) ? 6 : /类型|单位|部门/.test(head.label) ? 5 : 3);
      const weightSum = columns.reduce((sum, index) => sum + weights[index], 0) || 1;
      const grid = element('table', 'msa-table');
      const headRow = element('tr');
      headRow.append(...columns.map(index => {
        const head = heads[index];
        const cell = element('th', '', head.label.replace(/地址$/, ''));
        cell.scope = 'col';
        cell.style.width = `${weights[index] / weightSum * 100}%`;
        if (head.sortable) {
          const sort = button('msa-table__sort', `${cell.textContent}${head.order ? ` ${head.order}` : ''}`);
          sort.title = '点击排序';
          sort.addEventListener('click', () => document.querySelectorAll('.directory-system .directory-table .el-table__header-wrapper th')[index]?.click());
          cell.replaceChildren(sort);
        }
        return cell;
      }));
      const head = element('thead');
      head.append(headRow);
      const body = element('tbody');
      body.append(...rows.map(cells => {
        const row = element('tr');
        row.append(...columns.map(index => {
          const value = cells[index] ?? '';
          const cell = element('td');
          if (/^[^\s@]+@[^\s@]+$/.test(value)) cell.append(link(value, `mailto:${value}`, 'msa-table__mail'));
          else cell.textContent = value && value !== '-' ? value : '—';
          return cell;
        }));
        return row;
      }));
      grid.append(head, body);
      const wrap = element('div', 'msa-table-wrap');
      wrap.append(grid);
      const parts = [wrap];
      if (!rows.length) parts.push(element('p', 'msa-status', '没有符合条件的人员。'));
      const turner = element('nav', 'msa-pager');
      turner.setAttribute('aria-label', '分页');
      const turn = (label, selector, disabled) => {
        const control = button('msa-pager__button', label);
        control.disabled = disabled;
        control.addEventListener('click', () => live(selector)?.click());
        return control;
      };
      // 跳页：原站翻页里有这一页的页码就点它，没有就用原站的跳页输入框。
      const jump = pagerJump(number => {
        const numbered = [...document.querySelectorAll('.directory-system .data-card .el-pager li')]
          .find(item => Number(cleanTitle(item.textContent)) === number);
        if (numbered) { numbered.click(); return; }
        const field = live('.el-pagination__jump input');
        if (!field) return;
        field.value = String(number);
        field.dispatchEvent(new Event('input', { bubbles: true }));
        field.dispatchEvent(new Event('change', { bubbles: true }));
        field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      });
      jump.limit(last);
      turner.append(turn('上一页', '.el-pagination .btn-prev', page <= 1),
        element('span', 'msa-pager__label', `第 ${page} / ${last} 页${total ? ` · 共 ${total} 人` : ''}`),
        turn('下一页', '.el-pagination .btn-next', page >= last), jump.node);
      if (rows.length) parts.push(turner);
      view.node.replaceChildren(...parts);
    }

    // 待办事项管理：筛选和「添加事项」用原站的控件，列表由脚本读原站表里这一页的数据重画成一行一条。
    // 勾选完成、行上的操作、翻页都转去点原站对应的控件。
    function syncTodoPage(app) {
      const page = app.querySelector('.todo-list-page');
      const card = page?.querySelector('.todo-list-card');
      setNativeClasses(app, 'msa-x-todo', card ? [card, page.querySelector('.page-header')].filter(Boolean) : []);
      if (!card) {
        nativePage.todoPage?.node.remove();
        nativePage.todoPage = undefined;
        return;
      }
      const bar = page.querySelector('.action-bar');
      const search = () => [...page.querySelectorAll('.action-bar .left-actions button')].find(action => actionLabel(action) === '搜索')?.click();
      const field = bar?.querySelector('.left-actions input.el-input__inner');
      if (field && !field.dataset.msaQuery) {
        field.dataset.msaQuery = 'true';
        field.placeholder = '搜索事项，按回车查询';
        field.addEventListener('keydown', event => {
          if (event.key === 'Enter' && !event.isComposing) setTimeout(search, 0);
        });
      }
      const kind = cleanTitle(bar?.querySelector('.el-select__selected-item:not(.el-select__input-wrapper)')?.textContent);
      if (nativePage.todoKind !== undefined && kind !== nativePage.todoKind) setTimeout(search, 0);
      nativePage.todoKind = kind;

      const liveRows = () => [...document.querySelectorAll('.todo-list-page .todo-list-card .el-table__body-wrapper tbody tr.el-table__row')];
      const heads = [...card.querySelectorAll('.el-table__header-wrapper th')].map(cell => cleanTitle(cell.textContent));
      const column = label => heads.indexOf(label);
      const rows = liveRows().map(row => {
        const cells = [...row.children];
        const text = cells[column('事项名称')];
        const tick = text?.querySelector('input[type="checkbox"]');
        const status = cleanTitle(cells[column('状态')]?.textContent);
        return {
          title: cleanTitle(text?.querySelector('.todo-text-cell > span, .todo-text-cell span:not([class*="el-checkbox"])')?.textContent || text?.textContent),
          done: Boolean(tick?.checked) || /已完成/.test(status) || /completed|done/.test(row.className),
          canTick: Boolean(tick) && !tick.disabled,
          overdue: row.classList.contains('overdue-row'),
          tags: [...(cells[column('标签')]?.querySelectorAll('.el-tag') ?? [])].map(tag => cleanTitle(tag.textContent)).filter(Boolean),
          time: cleanTitle(cells[column('计划时间')]?.textContent),
          status,
          actions: [...(cells[column('操作')]?.querySelectorAll('button') ?? [])].map(action => ({ label: actionLabel(action), disabled: action.disabled })),
        };
      });
      const stats = [...card.querySelectorAll('.pagination-stats .stat-pill')]
        .map(pill => `${cleanTitle(pill.querySelector('.stat-pill__label')?.textContent)} ${cleanTitle(pill.querySelector('.stat-pill__value')?.textContent)}`);
      const pager = card.querySelector('.el-pagination');
      const numbers = [...(pager?.querySelectorAll('.el-pager li') ?? [])].map(item => Number(cleanTitle(item.textContent))).filter(Boolean);
      const current = Number(cleanTitle(pager?.querySelector('.el-pager li.is-active')?.textContent)) || 1;
      const last = Math.max(current, ...numbers);
      const view = nativePage.todoPage ??= { node: element('section', 'msa-todopage'), key: '' };
      if (!view.node.isConnected) card.before(view.node);
      const key = JSON.stringify([rows, stats, current, last]);
      if (view.key === key) return;
      view.key = key;

      const list = element('ul', 'msa-list');
      list.append(...rows.map((todo, index) => {
        const row = element('li', `msa-todo${todo.done ? ' is-done' : ''}`);
        // 左边的圆圈：勾上表示完成，转去点原站这一行的勾选框。
        const tick = button(`msa-todo__tick${todo.done ? ' is-on' : ''}`, '');
        tick.setAttribute('role', 'checkbox');
        tick.setAttribute('aria-checked', String(todo.done));
        tick.setAttribute('aria-label', `${todo.done ? '标为未完成' : '标为已完成'}：${todo.title}`);
        tick.title = todo.done ? '标为未完成' : '标为已完成';
        tick.disabled = !todo.canTick;
        tick.addEventListener('click', () => {
          const name = liveRows()[index]?.children[column('事项名称')];
          (name?.querySelector('label.el-checkbox') ?? name?.querySelector('input[type="checkbox"]'))?.click();
        });
        const main = element('div', 'msa-todo__main');
        main.append(element('span', 'msa-todo__title', todo.title || '（无标题）'));
        const note = element('span', 'msa-todo__desc');
        // 「待办」「已完成」左边的圆圈已经表达了，不再写一遍。
        const marks = [...new Set([...todo.tags, todo.status].filter(mark => mark && !/^(待办|已完成)$/.test(mark)))];
        if (todo.time && todo.time !== '-') note.append(element('time', '', todo.time));
        for (const mark of marks) note.append(element('span', `msa-todo__mark${/逾期/.test(mark) ? ' is-late' : ''}`, mark));
        if (note.childNodes.length) main.append(note);
        row.append(tick, main);
        const actions = element('span', 'msa-todo__actions');
        actions.append(...todo.actions.map((action, order) => {
          const control = button(`msa-link${/删除/.test(action.label) ? ' msa-link--quiet' : ''}`, action.label);
          control.disabled = action.disabled;
          control.addEventListener('click', () => liveRows()[index]?.children[column('操作')]?.querySelectorAll('button')[order]?.click());
          return control;
        }));
        if (todo.actions.length) row.append(actions);
        return row;
      }));
      const parts = rows.length ? [list] : [element('p', 'msa-status', '没有符合条件的待办事项。')];
      const live = selector => document.querySelector(`.todo-list-page .todo-list-card ${selector}`);
      const turn = (label, selector, disabled) => {
        const control = button('msa-pager__button', label);
        control.disabled = disabled;
        control.addEventListener('click', () => live(selector)?.click());
        return control;
      };
      if (last > 1) {
        const turner = element('nav', 'msa-pager');
        turner.setAttribute('aria-label', '分页');
        const jump = pagerJump(number => {
          const numbered = [...document.querySelectorAll('.todo-list-page .todo-list-card .el-pager li')]
            .find(item => Number(cleanTitle(item.textContent)) === number);
          if (numbered) { numbered.click(); return; }
          const input = live('.el-pagination__jump input');
          if (!input) return;
          input.value = String(number);
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.dispatchEvent(new Event('change', { bubbles: true }));
          input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        });
        jump.limit(last);
        turner.append(turn('上一页', '.el-pagination .btn-prev', current <= 1),
          element('span', 'msa-pager__label', `第 ${current} / ${last} 页`),
          turn('下一页', '.el-pagination .btn-next', current >= last), jump.node);
        parts.push(turner);
      }
      if (stats.length) parts.push(element('p', 'msa-todopage__stats', stats.join(' · ')));
      view.node.replaceChildren(...parts);
    }

    function detachNativePage() {
      if (!nativePage) return;
      nativePage.root.classList.remove('msa-native', 'msa-workbench', 'msa-workbench-child', 'msa-x-workbench');
      nativePage.head?.node.remove();
      nativePage.todo?.node.remove();
      nativePage.todoPage?.node.remove();
      nativePage.wb?.node.remove();
      nativePage.rooms?.node.remove();
      nativePage.dir?.node.remove();
      nativePage.root.querySelectorAll('.msa-hidden').forEach(row => row.classList.remove('msa-hidden'));
      for (const className of [...hiddenClasses, 'msa-native-body']) setNativeClasses(nativePage.app, className, []);
      setNativeClasses(nativePage.root, 'msa-workbench-grid', []);
      setNativeClasses(document, 'msa-x-float', []);
      document.documentElement.classList.remove('msa-on-native');
      shell.remove();
      shell = nativePage = searchScope = undefined;
      accountActions = new Map();
    }

    // 原站页头里与统一页头重复的标题，以及因此变空的标题栏。
    function syncNativeTitles(app, title, heading, current = '') {
      const headers = [...app.querySelectorAll(nativeHeaders)].filter(node => !shell.contains(node));
      const titleNodes = new Set(heading && !heading.querySelector('a, button, input, [role="button"]') ? [heading] : []);
      // 内容里和页头标题同名的第一个小标题也是重复的。
      const repeated = [...app.querySelectorAll('h2, h3')].find(node => !node.closest('.msa-shell, .msa-pagehead, .el-overlay, .el-card__header, table')
        && !node.querySelector('a, button, input, [role="button"]'));
      if (repeated && [title, current].includes(cleanTitle(repeated.textContent))) titleNodes.add(repeated);
      for (const header of headers) {
        for (const node of header.querySelectorAll('h1, h2, .page-title, .app-title, .logo-text, .brand-title')) {
          const text = cleanTitle(node.textContent);
          const brand = /^Math\s*Smart$/i.test(text);
          if (!brand && text !== title) continue;
          const control = node.closest('a, button, [role="button"]') || node.querySelector('a, button, [role="button"]');
          if (!control) titleNodes.add(node);
          else if (brand && control.localName === 'a') {
            try {
              const destination = new URL(control.href || location.href, location.href);
              if (destination.origin === location.origin && normalizePath(destination.pathname) === '/schedule') titleNodes.add(control);
            } catch { /* 保留脚本不能识别的原站入口。 */ }
          }
        }
      }
      const unusable = headers.filter(header => {
        const controls = [...header.querySelectorAll('a, button, input, textarea, select, [role="button"]')];
        if (controls.some(control => !titleNodes.has(control) && !control.classList.contains('msa-x-control'))) return false;
        let text = cleanTitle(header.textContent);
        const replaced = [...new Set([...titleNodes, ...header.querySelectorAll('.msa-x-control')])].filter(node => header.contains(node));
        for (const node of replaced) text = text.replace(cleanTitle(node.textContent), '').trim();
        return Boolean(!text && replaced.length) || text === title || /^Math\s*Smart$/i.test(text);
      });
      setNativeClasses(app, 'msa-x-title', titleNodes);
      setNativeClasses(app, 'msa-x-titlebar', unusable);
    }

    function nativeParentAction(app) {
      return [...app.querySelectorAll(moduleHeaders)].flatMap(header => [...header.querySelectorAll('button')])
        .find(action => /^(?:返回上级|返回上一级)$/.test(actionLabel(action))) || floatingAction('返回上一级');
    }

    function shortcutItems(group) {
      return [...group.children].filter(item => item.matches(shortcutTypes) || item.querySelector('a, button, [role="link"], [role="button"]'));
    }

    function sharedContainer(app, first, second) {
      for (let node = first?.parentElement; node && node !== app; node = node.parentElement) {
        if (node.contains(second)) return node;
      }
    }

    function nativeSearchInput(root, moduleSearch = false) {
      return [...root.querySelectorAll('input')].find(input => !shell?.contains(input) && !input.disabled && !input.readOnly
        && (moduleSearch ? /(?:搜索|检索).*模块/.test(input.placeholder || '')
          : input.type === 'search' || (input.type === 'text' && /搜索|检索/.test(input.placeholder || ''))));
    }

    // 只有独占一块区域的原站搜索框才移交给页头；混在多条件筛选里的保留原位。
    function dedicatedSearch(root, search, submit) {
      if (!search) return;
      const filterControls = 'select, textarea, .el-select, .el-date-editor, .el-cascader';
      let source = search.closest('.el-input') || search;
      for (let parent = source.parentElement; parent && parent !== root; parent = parent.parentElement) {
        const others = [...parent.querySelectorAll(`${actionElements}, ${filterControls}`)]
          .filter(action => action !== search && action !== submit && !source.contains(action));
        // 和下拉、日期等筛选条件排在同一行的搜索框属于那一行筛选，留在原位。
        if (others.some(node => node.matches(`${filterControls}, input:not([type="radio"], [type="checkbox"], [type="hidden"])`)
          && (node.closest(`${filterControls}, .el-input, .el-form-item`) || node).parentElement === parent)) return;
        if (others.length) break;
        if (!/^(?:搜索|查询|检索|)$/.test(cleanTitle(parent.textContent)) || parent.querySelector('h1, h2, h3, table, ul')) break;
        source = parent;
      }
      return source;
    }

    function updateNativeSearch(value, submit = false) {
      const input = nativePage.search;
      if (input.value !== value) {
        input.value = value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (submit) {
        input.dispatchEvent(new Event('change', { bubbles: true }));
        nativePage.submit?.click();
      }
    }

    function nativeWelcomeBanner(root, greeting, search) {
      const banner = greeting?.closest('.welcome-banner, .welcome-header');
      if (banner && !banner.contains(search)) return banner;
      for (let node = greeting?.parentElement; node && node !== root && !node.contains(search); node = node.parentElement) {
        if (node.querySelector('.welcome-actions')) return node;
      }
    }

    function syncFloatingBack(workbench, parent) {
      const wraps = [...document.querySelectorAll('.floating-back-wrap')].filter(wrap => {
        const actions = [...wrap.querySelectorAll('.action-segment')];
        return actions.length && actions.every(action => {
          const label = actionLabel(action);
          return label === '返回首页' || label === '返回工作台' || ((workbench || parent) && label === '返回上一级');
        });
      });
      setNativeClasses(document, 'msa-x-float', wraps);
    }

    function syncNativePage(route, path, router) {
      if (!isEnabled() || isAuthPath(path)) { detachNativePage(); return; }
      const app = document.querySelector('#app');
      if (!app) { detachNativePage(); return; }
      const withinSchedule = /^\/schedule\/.+/.test(path);
      const original = app.querySelector(pageHeaders);
      const heading = original?.querySelector('h1, h2, .page-title, .title')
        || [...app.querySelectorAll('.page-title, main h1, h1')].find(node => !node.closest('.msa-shell, .msa-pagehead')
          && !/^Math\s*Smart$/i.test(cleanTitle(node.textContent)));
      const workspaceRoot = app.querySelector(workspaceRoots);
      const routeTitle = typeof route?.meta?.title === 'string' ? cleanTitle(route.meta.title) : '';
      const greeting = /^欢迎(?:回来|您)?[\s，,:：]|[，,]\s*欢迎/.test(cleanTitle(heading?.textContent)) ? heading
        : [...app.querySelectorAll('.welcome-title')].find(node => !node.closest('.student-container'));
      const moduleSearch = nativeSearchInput(app, true);
      const workbenchLanding = greeting && moduleSearch && !app.querySelector('.student-container');
      if (workbenchLanding || (!workbenchPath && isWorkbenchLabel(heading?.textContent))) workbenchPath = path;
      const workbench = Boolean(workbenchPath && path === workbenchPath);
      const child = isWorkbenchChild(path);
      const returnToWorkbench = nativeWorkbench();
      const cameFromHome = !workbench && !child && homeOrigins.get(path);
      // 直接打开或刷新业务页时没有来源记录，凭原站的业务页头识别。
      const moduleShell = app.querySelector(moduleHeaders);
      if (!withinSchedule && !workbench && !child && !returnToWorkbench && !cameFromHome && !moduleShell) { detachNativePage(); return; }
      // 标题取页面自己的大标题；大标题是问候语（里面有姓名）时改用路由里的标题。开头的表情符号去掉。
      const pageHeading = heading !== greeting ? heading : undefined;
      // 页面没有大标题时用业务菜单里选中的那一项，再没有才用路由标题。
      const sideMenu = app.querySelector('.main-layout > .main-content > .sidebar, .module-shell > .shell-body > .side-menu, .me-sidebar .me-menu');
      const menuItems = sideMenu ? sideMenu.querySelectorAll('.el-menu-item').length : 0;
      const menuTitle = menuItems >= 2 ? cleanTitle(sideMenu.querySelector('.el-menu-item.is-active')?.textContent) : '';
      // 标题是业务名（原站面包屑「平台 / 业务 / 页面」的中间一项）；业务有多个页面时，当前页面显示在右侧的切换里。
      const trail = [...(moduleShell?.querySelectorAll('.el-breadcrumb__inner') ?? [])].map(node => cleanTitle(node.textContent)).filter(Boolean);
      const moduleName = trail.length >= 3 ? trail[trail.length - 2] : '';
      const title = (workbench ? '工作台' : moduleName || cleanTitle(pageHeading?.textContent) || menuTitle || routeTitle)
        .replace(/^[^\p{L}\p{N}（(《【「]+/u, '');
      if (!title) { detachNativePage(); return; }
      // 平台页不再单独出现：工作台用标签筛选平台，进到平台页就回工作台并选中对应标签。
      if (workbenchPath && path.startsWith(`${workbenchPath}/category/`) && router?.replace) {
        detachNativePage();
        workbenchFilter = title;
        router.replace(workbenchPath).catch(() => {});
        return;
      }
      // 业务页一律以 #app 为根，由顶层区块承担版式；否则内容里有没有标题会让同一种页面排成两个样子。
      const root = (workbenchLanding && sharedContainer(app, greeting, moduleSearch)) || workspaceRoot
        || (moduleShell ? app : heading?.closest('main, .page-container, .main-content, .el-main')) || original?.parentElement || app;
      if (nativePage?.root !== root || nativePage.path !== path) {
        detachNativePage();
        nativePage = { root, path, app, rows: [] };
        shell = buildShell();
        shell.classList.add('msa-shell--native');
        root.classList.add('msa-native');
        document.documentElement.classList.add('msa-on-native');
      }
      if (shell.parentElement !== app) app.prepend(shell);
      // 没有专属容器的业务页直接挂在 #app 下，逐个约束这些顶层区块的宽度。
      setNativeClasses(app, 'msa-native-body', root === app
        ? [...app.children].filter(node => node !== shell && !node.matches(`${nativeLayers}, .msa-pagehead, .msa-wb`)) : []);

      // 直接打开或刷新的业务页没有来源记录，带原站业务页头的都归在工作台下。
      const destination = workbenchParent(route, path)
        || (!cameFromHome && moduleShell && !workbench && path !== '/me' ? workbenchPath : undefined);
      const origin = (!destination && cameFromHome) || undefined;
      const parent = !workbench && Boolean(destination || child || returnToWorkbench || origin || nativeParentAction(app));
      const previous = Boolean(parent && (destination || nativeParentAction(app)));
      nativePage.destination = destination;
      nativePage.previous = previous;
      // 工作台由脚本重新排版；读不出模块时退回原站的版面。
      const replaced = workbench && syncWorkbench(root);
      root.classList.toggle('msa-x-workbench', replaced);
      if (replaced) {
        nativePage.head?.node.remove();
        nativePage.head = undefined;
        syncTodoCard();
      } else {
        nativePage.head ??= createPageHead('msa-card msa-pagehead--bar');
        if (nativePage.head.node.previousElementSibling !== shell) shell.after(nativePage.head.node);
        const toWorkbench = {
          label: '工作台',
          action: () => {
            if (workbenchPath) openNativePath(workbenchPath);
            else openWorkbench(nativeWorkbench());
          },
        };
        // 个人中心是账户菜单下的顶层页面，没有上级。
        const crumbs = !parent || path === '/me' ? []
          : origin ? [{ label: views[originView(origin)], action: async () => { if (!await navigate(new URL(origin))) location.assign(origin); } }]
          : destination ? [toWorkbench]
          : withinSchedule ? [{ label: '首页', action: () => openNativePath('/schedule') }]
          : previous ? [{ label: '上一级', action: () => nativeParentAction(app)?.click() }]
          : [toWorkbench];
        nativePage.head.set({ title, crumbs });
        nativePage.head.switcher(menuItems >= 2 ? [...sideMenu.querySelectorAll('.el-menu-item')].map(node => ({
          label: cleanTitle(node.textContent),
          group: cleanTitle(node.closest('.el-sub-menu')?.querySelector('.el-sub-menu__title')?.textContent),
          current: node.classList.contains('is-active'),
          action: () => node.click(),
        })).filter(option => option.label && option.label !== '退出登录') : []);
      }
      root.classList.toggle('msa-workbench', workbench);
      root.classList.toggle('msa-workbench-child', parent);
      nativePage.greeting = greeting;
      const search = workbench && moduleSearch ? moduleSearch : nativeSearchInput(root);
      const banner = workbench ? nativeWelcomeBanner(root, greeting, search) : undefined;
      nativePage.welcome = banner;
      syncAccount();
      // 标题换成业务名以后，页面自己的大标题只有和标题或当前页面同名时才算重复。
      const repeatsHead = [title, menuTitle].includes(cleanTitle(pageHeading?.textContent));
      syncNativeTitles(app, title, workbench ? heading : !moduleName || repeatsHead ? pageHeading : undefined, menuTitle);
      // 业务页自己的侧栏不显示：它的菜单在目录行右侧的切换里。
      setNativeClasses(app, 'msa-x-sidemenu', sideMenu ? [sideMenu] : []);

      if (!workbench) { syncRooms(app); syncDirectory(app); syncTodoPage(app); }

      const controls = search?.closest('.search-bar, .search-form, .search-card, [role="search"], .filter-bar, form') || search?.parentElement;
      const submit = [...(controls?.querySelectorAll('button') ?? [])]
        .find(action => /^(搜索|查询|检索)$/.test(cleanTitle(action.textContent)));
      const searchSource = dedicatedSearch(root, search, submit);
      const searchGroup = controls && controls !== root ? controls : null;
      const relocatedSearch = searchSource && (!searchGroup || searchSource.contains(searchGroup));
      nativePage.search = relocatedSearch ? search : undefined;
      nativePage.submit = relocatedSearch ? submit : undefined;
      setNativeClasses(app, 'msa-x-search', relocatedSearch ? [searchSource] : []);
      const hideBanner = banner && [...banner.querySelectorAll(actionElements)].every(control => control.classList.contains('msa-x-control'));
      setNativeClasses(app, 'msa-x-banner', hideBanner ? [banner] : []);
      syncFloatingBack(workbench, parent);

      let groups = workbench && !replaced ? [...root.querySelectorAll(workspaceGroups)] : [];
      if (workbench && !replaced && !groups.length) {
        groups = [...root.querySelectorAll('[class$="-grid"], [class$="-cards"]')].filter(group => shortcutItems(group).length >= 2);
      }
      setNativeClasses(root, 'msa-workbench-grid', groups);
      const shortcuts = groups.flatMap(shortcutItems);
      const tables = [...root.querySelectorAll('table tbody tr')];
      nativePage.rows = [...new Set(workbench && shortcuts.length ? shortcuts : tables)];
      if (replaced) {
        nativePage.search = nativePage.submit = undefined;
        setSearch(path, '搜索应用');
      } else {
        // 业务页只有在原站有独立的搜索框时才显示页头搜索，否则各页有的有、有的没有。
        setSearch(path, `在${title}中搜索`, Boolean(search ? relocatedSearch : workbench && nativePage.rows.length), search?.value);
        if (nativePage.search) {
          updateNativeSearch(part('.msa-search input').value);
          setStatus('');
        }
      }
      syncNavigation(null);
      updateSearch();
    }

    /* ---------- 同步 ---------- */
    // 换页时先盖住页面、显示「加载中」，等脚本把这一页排好再露出来，免得先闪一下原站的样子。
    // 只在路径变化时盖；同一页里的操作（换周、开弹窗、翻页）不盖。最多盖 0.8 秒，认不出的页面也会露出来。
    let waitPath, waitReveal, waitLimit;
    function endWait() {
      clearTimeout(waitReveal);
      clearTimeout(waitLimit);
      waitReveal = undefined;
      document.documentElement.classList.remove('msa-wait');
    }
    function beginWait() {
      clearTimeout(waitLimit);
      clearTimeout(waitReveal);
      waitReveal = undefined;
      document.documentElement.classList.add('msa-wait');
      waitLimit = setTimeout(endWait, 800);
    }
    function sync() {
      const root = document.documentElement;
      const path = normalizePath(location.pathname);
      if (path !== waitPath) {
        waitPath = path;
        if (isEnabled()) beginWait();
      }
      syncPage();
      if (!root.classList.contains('msa-wait')) return;
      const drawn = home ? true
        : nativePage ? (path.startsWith('/activity-room') ? Boolean(document.querySelector('.msa-rooms'))
          : path.startsWith('/directory') ? Boolean(document.querySelector('.msa-dir'))
          : path === '/schedule/todo-list' ? Boolean(document.querySelector('.msa-todopage')) : true)
        : isAuthPath(path);
      if (!root.classList.contains('msa')) endWait();
      // 排好后稍等一下就露出。不等页面安静下来：有的页面一直在变，那样会一直等到上限。
      else if (drawn && !waitReveal) waitReveal = setTimeout(endWait, 50);
    }

    function syncPage() {
      const router = siteRouter();
      if (router?.afterEach && router !== watchedRouter) {
        router.afterEach((to, from, failure) => {
          const source = normalizePath(from.path);
          const target = normalizePath(to.path);
          if (!failure) {
            if (roomHandoff && new URL(to.fullPath, location.origin).href !== roomHandoff.href) keepRoomHandoff();
            if (openingRoom) {
              const { code, date, from: roomSource } = openingRoom;
              openingRoom = undefined;
              if (from.fullPath === roomSource && target === '/activity-room/quick-book'
                && to.query?.clickedDate === date && typeof to.query.roomId === 'string') {
                roomIds = { ...roomIds, [code]: to.query.roomId };
                store?.set('roomIdsByCode', roomIds);
              }
            }
          }
          if (!failure && (source === workbenchPath || isWorkbenchChild(source)) && target !== '/schedule' && !isAuthPath(target)) {
            workbenchChildren.add(target);
            homeOrigins.delete(target);
          } else if (!failure && source === '/schedule' && target !== source && target !== workbenchPath
            && !isAuthPath(target) && homeUrl) {
            // 从首页的常用服务或待办点进去的业务页归在工作台下，不记来源；从其他视图进去的回到来时的视图。
            if (originView(homeUrl) === 'home') homeOrigins.delete(target);
            else homeOrigins.set(target, homeUrl);
            workbenchChildren.delete(target);
          }
          schedule();
        });
        watchedRouter = router;
      }
      const route = router?.currentRoute?.value;
      const path = normalizePath(route?.path || location.pathname);
      if (redirectLegacyBoard(router, route, normalizePath(location.protocol === 'file:' ? path : location.pathname))) return;
      if (isEnabled()) findWorkbench(router, route, path);
      // 没有设计过的页面：摘掉根上的 msa 类，所有样式随之失效，页面就是原站的样子。
      const designed = isHomePage() || isAuthPath(path) || /^\/(?:subsystem-selection|workbench|workspace|dashboard)(?:\/|$)/i.test(path) || Boolean(workbenchPath && (path === workbenchPath || path.startsWith(`${workbenchPath}/`)))
        || designedPages.some(prefix => path === prefix || path.startsWith(`${prefix}/`));
      document.documentElement.classList.toggle('msa', isEnabled() && designed);
      if (isEnabled() && !designed) {
        detach();
        detachNativePage();
        return;
      }
      const candidate = isEnabled() && isHomePage() && document.querySelector('.student-container');
      if (!candidate) {
        detach();
        syncNativePage(route, path, router);
        return;
      }
      detachNativePage();
      homeUrl = location.href;
      if (candidate !== home) {
        detach();
        home = candidate;
        homeLayout = new ResizeObserver(layoutHome);
        homeTitle = document.title;
        shell = buildShell();
        home.classList.add('msa-home');
        document.documentElement.classList.add('msa-on-home');
        noticeApi.listNotices().then(list => {
          if (home !== candidate) return;
          noticeIndex = list;
          schedule();
        }).catch(() => {});
      }
      const app = document.querySelector('#app');
      const host = app?.contains(home) ? app : home.parentElement;
      if (host && shell.parentElement !== host) host.prepend(shell);

      const picked = currentNotice();
      const view = currentView();
      const noticeBoard = Object.hasOwn(boards, view);
      home.classList.toggle('msa-home--detail', Boolean(picked));
      home.classList.toggle('msa-home--board', !picked && noticeBoard);
      syncAccount();
      setSearch(view, view === 'home' ? (picked ? '在通知、报告与服务中搜索' : '搜索通知、报告与服务') : `在${views[view]}中搜索`);
      syncNavigation(view, picked);
      tagSections();

      if (picked) {
        closeBoard();
        const key = JSON.stringify([picked, view]);
        if (key !== articleKey) renderArticle(picked, key, view);
        return;
      }
      const wasReading = Boolean(article);
      article?.remove();
      article = articleKey = undefined;
      const title = view === 'home' ? homeTitle : `${views[view]} · MathSmart`;
      if (document.title !== title) document.title = title;
      if (noticeBoard) {
        if (board?.view !== view) renderBoard(view);
        updateSearch();
        return;
      }
      closeBoard();
      syncToday();
      syncHomeTodos();
      const content = home.querySelector('.student-main-content');
      if (loadSeminars && optionOn('seminars') && content && !content.querySelector('.msa-seminars')) {
        const section = createSeminarSection(loadSeminars);
        const firstNotice = content.querySelector('.notice-section');
        if (firstNotice) firstNotice.after(section);
        else content.append(section);
        tagSections();
      }
      decorateNotices();
      updateSearch();
      if (wasReading) restoreNoticePosition();
    }

    let lightPending = false;
    function scheduleLight() {
      if (pending || lightPending) return;
      lightPending = true;
      requestAnimationFrame(() => {
        lightPending = false;
        const quick = document.querySelector('.quick-book-page');
        if (!pending && isEnabled() && shell && quick) syncPickers(quick);
      });
    }

    function schedule() {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; sync(); });
    }

    document.addEventListener('click', event => {
      if (!shell || !(event.target instanceof Element)) return;
      if (event.isTrusted) workbenchVisit = undefined;
      if (!event.target.closest('.msa-account')) closeAccount();
      if (!event.target.closest('.msa-nav__group')) { setNoticeMenu(false); setLinksMenu(false); }
      if (!event.target.closest('.msa-switch')) closeSwitcher();
      // 首页通知整行可点，由脚本打开阅读页，原站的弹窗不再出现。
      const card = event.target.closest('.msa-row');
      const anchor = card?.querySelector('.msa-row__link');
      if (!anchor || !home?.contains(card) || card.closest('.msa-list')) return;
      event.stopPropagation();
      openNotice(event, anchor);
    }, true);

    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !shell) return;
      if (openSwitcher) {
        event.preventDefault();
        closeSwitcher(true);
      } else if (part('#msa-account-menu').hidden === false) {
        event.preventDefault();
        closeAccount(true);
      } else if (part('#msa-notice-menu').hidden === false) {
        event.preventDefault();
        setNoticeMenu(false);
      }
    });

    wideBoard.addEventListener('change', schedule);
    addEventListener('resize', schedule);

    if (document.documentElement) applyPageWidth();
    if (isEnabled() && document.documentElement) beginWait();

    function watch() {
      new MutationObserver(records => {
        // 变化全在弹窗里面时走轻的那条路，页面本身没变，不用整页重新对。
        const inside = records.every(record => {
          const node = record.target.nodeType === 1 ? record.target : record.target.parentElement;
          return Boolean(node?.closest?.('.el-overlay'));
        });
        if (inside) scheduleLight();
        else schedule();
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
      sync();
    }
    window.addEventListener('popstate', schedule);
    window.addEventListener('resize', schedule);
    if (document.body) watch();
    else document.addEventListener('DOMContentLoaded', watch, { once: true });
    return sync;
  }

  // 公告正文来自接口的 HTML。只保留排版相关的标签，去掉脚本、样式和外站图片。
  function appendNoticeBody(target, html) {
    const template = document.createElement('template');
    template.innerHTML = String(html || '');
    const allowed = new Set('p div span h1 h2 h3 h4 h5 h6 br hr strong b em i u s sub sup blockquote pre code ul ol li dl dt dd table caption thead tbody tfoot tr td th a img'.split(' '));
    const blocked = new Set(['script', 'style', 'template', 'iframe', 'object', 'embed', 'noscript', 'svg', 'math']);

    function safeUrl(value, image = false) {
      if (!value) return;
      try {
        const url = new URL(value, location.href);
        if (image && url.origin !== location.origin) return;
        if (url.protocol === 'http:' || url.protocol === 'https:' || (!image && url.protocol === 'mailto:')) return url.href;
      } catch { /* 无效地址保留正文文字。 */ }
    }

    function append(parent, node) {
      if (node.nodeType === 3) { parent.append(document.createTextNode(node.textContent)); return; }
      if (node.nodeType !== 1 || blocked.has(node.localName)) return;
      if (!allowed.has(node.localName)) {
        node.childNodes.forEach(child => append(parent, child));
        return;
      }
      const clean = document.createElement(node.localName);
      if (node.localName === 'a') {
        const href = safeUrl(node.getAttribute('href'));
        if (href) clean.href = href;
      }
      if (node.localName === 'img') {
        const src = safeUrl(node.getAttribute('src'), true);
        if (!src) return;
        clean.src = src;
        clean.alt = node.getAttribute('alt') || '';
        clean.loading = 'lazy';
      }
      for (const name of ['rowspan', 'colspan', 'start', 'width', 'height']) {
        const value = node.getAttribute(name);
        if (/^\d{1,4}$/.test(value || '')) clean.setAttribute(name, value);
      }
      node.childNodes.forEach(child => append(clean, child));
      parent.append(clean);
    }

    template.content.childNodes.forEach(child => append(target, child));
  }
