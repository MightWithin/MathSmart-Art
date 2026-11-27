  const MATH_SCHOOL_HOME = 'https://math.pku.edu.cn/';
  const MATH_SEMINAR_INDEX = `${MATH_SCHOOL_HOME}kxyj/xsbg/tlb/index.htm`;

  function parseMathSeminars(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const talks = new Map();

    function text(node) {
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      const parts = [];
      while (walker.nextNode()) parts.push(walker.currentNode.textContent);
      return parts.join(' ').replace(/\s+/g, ' ').trim();
    }

    const datePrefix = /^\d{1,2}\s*(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?:\s+|$)/i;
    const fieldLabel = /(?:时间|报告人)\s*[:：]/;
    for (const anchor of template.content.querySelectorAll('a[href]')) {
      let url;
      try { url = new URL(anchor.getAttribute('href'), MATH_SCHOOL_HOME); }
      catch { continue; }
      if (url.origin !== 'https://math.pku.edu.cn' || !url.pathname.startsWith('/kxyj/xsbg/') || talks.has(url.href)) continue;

      const label = text(anchor);
      const row = anchor.closest('li') || anchor;
      const description = row === anchor ? label : text(row);
      const fields = description.split(/(时间|报告人)\s*[:：]/);
      const timeIndex = fields.indexOf('时间');
      const speakerIndex = fields.indexOf('报告人');
      const title = label.split(fieldLabel)[0].replace(datePrefix, '').trim();
      const time = timeIndex > 0 ? fields[timeIndex + 1].trim() : '';
      const speaker = speakerIndex > 0 ? fields[speakerIndex + 1].trim() : '';
      if (title && time && speaker) talks.set(url.href, { url: url.href, title, time, speaker });
    }
    return [...talks.values()];
  }

  function fetchMathSeminars() {
    return new Promise((resolve, reject) => {
      const fail = () => reject(new Error('无法读取数院官网的学术报告'));
      GM_xmlhttpRequest({
        method: 'GET',
        url: MATH_SCHOOL_HOME,
        anonymous: true,
        timeout: 10_000,
        onerror: fail,
        ontimeout: fail,
        onabort: fail,
        onload(response) {
          if (response.status < 200 || response.status >= 300 || typeof response.responseText !== 'string') { fail(); return; }
          try {
            const talks = parseMathSeminars(response.responseText);
            if (talks.length) resolve(talks);
            else fail();
          } catch { fail(); }
        },
      });
    });
  }

  function createSeminarSection(loadSeminars) {
    const make = (tag, className, text) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text) node.textContent = text;
      return node;
    };
    const section = make('section', 'el-card notice-section msa-seminars');
    const header = make('div', 'el-card__header');
    const more = make('a', 'msa-more', '官网更多报告');
    more.href = MATH_SEMINAR_INDEX;
    header.append(make('h3', 'card-header-title', '学术报告'), more);
    const body = make('div', 'el-card__body');
    const status = make('p', 'msa-status');
    status.setAttribute('role', 'status');
    body.append(status);
    section.append(header, body);

    async function load() {
      status.textContent = '正在读取学术报告…';
      try {
        const talks = await loadSeminars();
        const list = make('ul');
        for (const talk of talks) {
          const item = make('li', 'msa-seminar');
          const title = make('a', 'msa-seminar__title', talk.title);
          title.href = talk.url;
          const meta = make('p', 'msa-seminar__meta');
          meta.append(make('span', '', talk.time), make('span', '', talk.speaker));
          item.append(title, meta);
          list.append(item);
        }
        body.replaceChildren(list);
      } catch {
        status.textContent = '暂时无法读取学术报告。';
        const retry = make('button', 'msa-link', '重试');
        retry.type = 'button';
        retry.addEventListener('click', load);
        status.append(retry);
      }
    }

    load();
    return section;
  }
