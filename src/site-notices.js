  // 集中处理站点模块和请求。导入原站函数可以沿用当前登录会话和下载行为。
  function createSiteNoticeApi(store) {
    const listCacheMs = 30_000;
    const siteModules = new Map();
    const noticePages = new Map();

    // 原站模块的地址带构建哈希。从已加载的资源里按文件名前缀找；同一前缀可能有多个文件。
    // 上次用过的地址记在脚本存储里，供没有加载过该模块的页面使用。
    function moduleUrls(chunk, endpoint) {
      const resources = performance.getEntriesByType('resource').map(entry => entry.name);
      for (const link of document.querySelectorAll('link[rel="modulepreload"][href]')) {
        resources.push(link.href);
      }
      const remembered = store?.get(`module:${endpoint}`);
      if (typeof remembered === 'string') resources.push(remembered);
      return [...new Set(resources.filter(resource => {
        try {
          const { origin, pathname } = new URL(resource, location.href);
          return origin === location.origin && pathname.startsWith(`/assets/${chunk}-`) && pathname.endsWith('.js');
        } catch {
          return false;
        }
      }))];
    }

    async function loadSiteFunction(chunk, endpoint, matches = source => source.includes(endpoint)) {
      if (!siteModules.has(endpoint)) {
        siteModules.set(endpoint, (async () => {
          const urls = moduleUrls(chunk, endpoint);
          if (!urls.length) throw new Error(`未找到 MathSmart 模块 ${chunk}`);
          // 导出别名会随构建改变，按函数源码里的接口路径识别。函数可能直接导出，也可能是导出对象的方法。
          for (const url of urls) {
            const module = await import(url).catch(() => null);
            for (const exported of Object.values(module ?? {})) {
              const owners = typeof exported === 'function' ? [[exported, null]]
                : exported && typeof exported === 'object' ? Object.values(exported).map(value => [value, exported]) : [];
              const found = owners.find(([value]) => typeof value === 'function' && matches(Function.prototype.toString.call(value)));
              if (found) {
                store?.set(`module:${endpoint}`, url);
                return found[1] ? found[0].bind(found[1]) : found[0];
              }
            }
          }
          throw new Error(`MathSmart 模块 ${chunk} 已变更`);
        })().catch(error => {
          siteModules.delete(endpoint);
          throw error;
        }));
      }
      return siteModules.get(endpoint);
    }

    function listNoticePage(page) {
      const cached = noticePages.get(page);
      if (cached && Date.now() < cached.expiresAt) return cached.request;
      const entry = { expiresAt: Infinity };
      entry.request = loadSiteFunction('internal-information', '/api/internal-information/list')
        .then(list => list({ page, size: 100 }))
        .then(response => {
          if (response?.code !== 200) throw new Error('MathSmart 公告列表读取失败');
          const data = response.data;
          const notices = Array.isArray(data) ? data : data?.content;
          if (!Array.isArray(notices)) throw new Error('MathSmart 公告列表格式已变更');
          entry.expiresAt = Date.now() + listCacheMs;
          return { notices, totalPages: data.totalPages, last: data.last };
        }).catch(error => {
          noticePages.delete(page);
          throw error;
        });
      noticePages.set(page, entry);
      return entry.request;
    }

    async function listNotices() {
      return (await listNoticePage(0)).notices;
    }

    async function listBoardNotices(signal) {
      const rows = new Map();
      for (let index = 0; !signal?.aborted; index++) {
        const page = await listNoticePage(index);
        for (const notice of page.notices) {
          if (notice?.id != null) rows.set(String(notice.id), notice);
        }
        if (page.last || !page.notices.length || !Number.isSafeInteger(page.totalPages) || index + 1 >= page.totalPages) break;
      }
      return [...rows.values()];
    }

    async function downloadAttachment(file) {
      const download = await loadSiteFunction('attachment', '/api/files/download/');
      await download(file);
    }

    async function getNotice(id) {
      const cached = await listNotices().then(notices => notices.find(notice => String(notice.id) === id), () => undefined);
      if (cached) return cached;

      const get = await loadSiteFunction('internal-information', '/api/internal-information/{id}',
        source => /\.get\(\s*`\/api\/internal-information\/\$\{[^}]+\}`/.test(source));
      const response = await get(encodeURIComponent(id));
      if (response?.code !== 200 || String(response.data?.id) !== id) throw new Error('公告不可用');
      return response.data;
    }

    // 学生的待办和原站首页一致：自己在本机新建的，加上待处理的活动室预约邀请。
    // 返回 { items, failed }；接口读不到时仍给出本机的待办。
    // 我的待办：和原站「待办事项管理」页读同一份数据（它调的 scheduleApi.getTodoList），规则也照它的来：
    // 已完成、已取消、已忽略、已看过的不算待办；新的在前；每条的去向和按钮文字与管理页一致。
    // 管理页另外给审批人合并的「待我审批」来自教师端接口，学生用不到，这里不取。
    async function listTodos() {
      try {
        const getTodoList = await loadSiteFunction('index', '/api/schedule/todos',
          source => /["'`]\/api\/schedule\/todos["'`]/.test(source) && /method:\s*["']get["']/.test(source));
        const response = await getTodoList();
        const payload = response?.data?.data ?? response?.data ?? response;
        const rows = Array.isArray(payload) ? payload : payload?.content;
        if (!Array.isArray(rows)) throw new Error('MathSmart 待办列表格式已变更');
        const finished = todo => todo.isViewed || ['completed', 'ignored', 'done', 'cancelled', 'rejected'].includes(String(todo.status || '').toLowerCase());
        const approval = todo => /-reservation$/.test(String(todo.referenceType || ''))
          && (todo.isReservationApproval === true || /[（(]审批[）)]\s*$/.test(todo.title || todo.text || ''));
        const created = todo => (typeof todo.createTime === 'number' ? todo.createTime : Date.parse(todo.createTime)) || 0;
        const items = rows.filter(todo => todo && !finished(todo)).sort((first, second) => created(second) - created(first)).map(todo => {
          const reservation = /-reservation$/.test(String(todo.referenceType || '')) && !approval(todo);
          const detail = String(todo.detailUrl || '').trim();
          // 活动室预约邀请去「我参加的」；有处理地址的去那里；其余在管理页里打开这一条。
          const path = todo.referenceType === 'activity-room-reservation' && !approval(todo)
            ? `/activity-room/my-participations${todo.referenceId ? `?id=${encodeURIComponent(todo.referenceId)}` : ''}`
            : detail || `/schedule/todo-list?todoId=${encodeURIComponent(todo.id)}`;
          return {
            id: String(todo.id),
            title: String(todo.title || todo.text || ''),
            time: String(todo.scheduledTime || todo.time || ''),
            description: String(todo.description || ''),
            action: reservation ? '查看预约' : todo.status === 'pending' && detail ? '去处理' : '查看详情',
            path,
          };
        });
        return { items, failed: false };
      } catch (error) {
        console.warn('[MathSmart-Art] 读取待办失败', error);
        return { items: [], failed: true };
      }
    }

    // 今天是第几教学周。原站的校历在一个状态仓库里（academicCalendar），算周次的函数在日期模块里：
    // 先让仓库把当前学年读进来，再调那个函数。两者都按特征识别，原站改了就读不到，首页只显示日期和星期。
    async function getTeachingWeek() {
      const today = new Date();
      const date = [today.getFullYear(), today.getMonth() + 1, today.getDate()].map(part => String(part).padStart(2, '0')).join('-');
      const exports = async chunk => {
        const found = [];
        for (const url of moduleUrls(chunk, `week:${chunk}`)) {
          const module = await import(url).catch(() => null);
          found.push(...Object.values(module ?? {}));
        }
        return found;
      };
      const useCalendar = (await exports('calendar')).find(value => typeof value === 'function' && value.$id === 'academicCalendar');
      await useCalendar?.().fetchCurrentYear?.();
      const termInfo = (await exports('date')).find(value => typeof value === 'function'
        && /weekNo/.test(Function.prototype.toString.call(value)) && /isInTerm/.test(Function.prototype.toString.call(value)));
      const info = termInfo?.(date);
      if (!info || typeof info !== 'object') return null;
      return { inTerm: Boolean(info.isInTerm), week: Number(info.weekNo) || 0, semester: String(info.semester?.name || '') };
    }

    return { listNotices, listBoardNotices, getNotice, downloadAttachment, listTodos, getTeachingWeek };
  }
