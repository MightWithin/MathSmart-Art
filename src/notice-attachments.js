  function getNoticeAttachments(value) {
    if (typeof value === 'string') {
      try {
        value = JSON.parse(value);
      } catch {
        return [];
      }
    }
    if (!Array.isArray(value)) return [];

    const files = new Map();
    for (const file of value) {
      const storageName = file?.storageName || String(file?.fileUrl ?? '')
        .match(/\/api\/files\/(?:download|preview)\/([^/?#]+)/)?.[1];
      if (typeof storageName !== 'string' || !/^[\w.-]+$/.test(storageName)
        || storageName === '.' || storageName === '..' || files.has(storageName)) continue;
      files.set(storageName, {
        storageName,
        name: file.originalName || file.fileName || storageName,
      });
    }
    return [...files.values()];
  }

  function renderNoticeAttachments(section, files, downloadAttachment, noticeKey = '') {
    const panel = document.createElement('section');
    panel.className = 'msa-notice-attachments';
    panel.dataset.noticeKey = noticeKey;
    panel.setAttribute('aria-label', '附件');

    const heading = document.createElement('h4');
    heading.textContent = '附件';
    const list = document.createElement('ul');
    for (const file of files) {
      const item = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = file.name;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'el-button el-button--primary is-link';
      button.textContent = '下载';
      button.setAttribute('aria-label', `下载 ${file.name}`);
      button.addEventListener('click', async () => {
        button.disabled = true;
        button.textContent = '下载中…';
        try {
          await downloadAttachment(file);
          button.textContent = '下载';
        } catch (error) {
          console.warn('[MathSmart-Art] 读取下载功能失败', error);
          button.textContent = '重试下载';
        } finally {
          button.disabled = false;
        }
      });
      item.append(label, button);
      list.append(item);
    }
    panel.append(heading, list);
    section.append(panel);
    return panel;
  }

  // 识别被点击的首页公告，把对应附件追加到当前打开的弹窗。
  function installNoticeAttachments({ listNotices, downloadAttachment }, isHomePage) {
    const categoriesBySection = {
      '教务信息': 'academic-info',
      '学生园地': 'student-garden',
      '学院通知': 'college-notice',
      '通知公告': 'announcement',
    };
    const cardSelector = '.notice-item-student, .notice-item-teacher';
    const dialogSectionSelector = '[role="dialog"] .notice-detail > .detail-section';
    const nativeAttachmentsSelector = '.attachment-section, .attachment-panel, .attachment-list, .attachments-list, .attachment-row';
    const panelClass = 'msa-notice-attachments';
    let selection;
    let pendingFrame = false;

    const cleanTitle = value => String(value ?? '').trim().replace(/\s+/g, ' ');
    const cleanTime = value => String(value ?? '').match(/\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(?::\d{2})?/)?.[0]
      .replace('T', ' ');

    function findNotice(notices, picked) {
      if (picked.id) return notices.find(notice => String(notice.id) === picked.id);

      const matches = notices.filter(notice => {
        const time = cleanTime(notice.publishTime || notice.createTime);
        const categories = String(notice.category ?? '').split(',').map(category => category.trim());
        return time && time.slice(0, picked.time.length) === picked.time
          && cleanTitle(notice.title) === picked.title
          && picked.categories.some(category => categories.includes(category));
      });
      return matches.length === 1 ? matches[0] : undefined;
    }

    function findOpenSection(picked) {
      if (!isHomePage()) return;
      for (const section of document.querySelectorAll(dialogSectionSelector)) {
        const time = cleanTime(section.querySelector('.detail-time')?.textContent);
        if (section.getClientRects().length && time === picked.time
          && cleanTitle(section.querySelector('.detail-title')?.textContent) === picked.title) return section;
      }
    }

    async function refresh() {
      const picked = selection;
      if (!picked || picked.started) return;
      const section = findOpenSection(picked);
      if (!section) return;

      picked.started = true;
      const existing = section.querySelector(`:scope > .${panelClass}`);
      if (existing?.dataset.noticeKey === picked.key) return;
      existing?.remove();
      if (section.querySelector(nativeAttachmentsSelector)) return;

      try {
        const notice = findNotice(await listNotices(), picked);
        const files = getNoticeAttachments(notice?.attachments);
        // 请求返回时用户可能已关闭弹窗，或打开了另一篇公告。
        if (selection !== picked || findOpenSection(picked) !== section
          || section.querySelector(nativeAttachmentsSelector) || !files.length) return;
        renderNoticeAttachments(section, files, downloadAttachment, picked.key);
      } catch (error) {
        console.warn('[MathSmart-Art] 读取首页公告附件失败', error);
      }
    }

    function scheduleRefresh() {
      if (!selection || selection.started || pendingFrame) return;
      pendingFrame = true;
      requestAnimationFrame(() => {
        pendingFrame = false;
        refresh();
      });
    }

    document.addEventListener('click', event => {
      if (!isHomePage()) return;
      const card = event.target instanceof Element && event.target.closest(cardSelector);
      if (!card) return;
      const label = card.closest('.el-card')?.querySelector('.el-card__header .card-header-title')?.textContent.trim();
      const category = categoriesBySection[label];
      const role = card.classList.contains('notice-item-student') ? 'student' : 'teacher';
      const title = cleanTitle(card.querySelector('.notice-title-text')?.textContent);
      const time = cleanTime(card.querySelector('.notice-date')?.textContent);
      const id = card.dataset.noticeId || card.dataset.id;
      if (!title || !time || (!id && !category)) return;
      const categories = category ? [`${category}-${role}`] : [];
      if (role === 'teacher' && category !== 'announcement') categories.push(category);
      const key = id || JSON.stringify([category, role, title, time]);
      selection = { id, categories, title, time, key, started: false };
      scheduleRefresh();
    }, true);

    function watchBody() {
      new MutationObserver(scheduleRefresh).observe(document.body, { childList: true, subtree: true });
    }
    if (document.body) watchBody();
    else document.addEventListener('DOMContentLoaded', watchBody, { once: true });
  }
