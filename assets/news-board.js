(() => {
  const { NEWS, EVENTS, newsTitle, fmtDate, esc } = window.LAB;
  const link = n => 'news-item.html?post=' + encodeURIComponent(n.id);
  const tags = n => n.tags.map(tag => `<span class="ntag">${esc(tag)}</span>`).join('');

  window.renderNewsPost = id => {
    const main = document.getElementById('main');
    const post = NEWS.find(n => n.id === id);
    if (!post) {
      main.innerHTML = '<section class="wrap news-post"><h1>게시물을 찾을 수 없습니다</h1><a class="more-link" href="news.html">목록으로 →</a></section>';
      return;
    }
    const title = newsTitle(post);
    const event = EVENTS.find(e => e.id === post.event);
    const eventMeta = event ? [fmtDate(event.from, event.to), event.place].filter(Boolean).join(' · ') : '';
    const prizes = (post.prizes || []).map(([name, topic]) =>
      `<li><strong>${esc(name)}</strong> <span class="award">우수논문상</span><span class="meta">${esc(topic)}</span></li>`).join('');
    document.title = title + ' — LAND USE LAB';
    main.innerHTML = `<article class="wrap news-post">
      <p class="crumb"><a href="news.html">News</a></p>
      <h1>${esc(title)}</h1>
      <div class="post-meta"><time datetime="${esc(post.date)}">${fmtDate(post.date)}</time>${tags(post)}</div>
      <div class="rich">
        ${eventMeta ? `<p class="news-event-meta">${esc(eventMeta)}</p>` : ''}
        <p>${post.html}</p>
        ${post.participation ? `<p>${esc(post.participation)}</p>` : ''}
        ${prizes ? `<h2>수상작</h2><ul class="recs">${prizes}</ul>` : ''}
        ${post.source ? `<p><a class="ul" href="${esc(post.source)}">학회 공식 행사 후기 ↗</a></p>` : ''}
        ${(post.attachments || []).map(a => `<p><a class="ul" href="${esc(a.href)}">${esc(a.label)}</a></p>`).join('')}
      </div>
      <div class="news-post-actions">
        <a class="more-link" href="news.html">목록으로 →</a>
        <a class="more-link" href="${esc(post.href)}">관련 기록 보기 →</a>
      </div>
    </article>`;
  };

  const form = document.getElementById('news-search');
  if (!form) return;
  const query = document.getElementById('news-query');
  const category = document.getElementById('news-category');
  const count = document.getElementById('news-count');
  const list = document.getElementById('news-board-list');
  const newestYear = new Date().getFullYear();
  const firstVisibleYear = newestYear - 2;
  const text = html => {
    const container = document.createElement('template');
    container.innerHTML = html;
    return container.content.textContent.toLowerCase();
  };
  const records = NEWS.map((post,index) => ({
    post, number: NEWS.length - index, year: Number(post.date.slice(0,4)),
    title: newsTitle(post),
    search: text([newsTitle(post), post.html, post.participation || '', ...(post.prizes || []).flat()].join(' ')),
  }));
  const yearGroups = rows => [...new Set(rows.map(row => row.year))].map(year => {
    const items = rows.filter(row => row.year === year);
    return `<section class="news-year" aria-labelledby="news-year-${year}">
      <h2 id="news-year-${year}">${year}년</h2>
      <table class="news-table"><thead><tr><th scope="col">번호</th><th scope="col">제목</th><th scope="col">첨부</th><th scope="col">날짜</th></tr></thead>
      <tbody>${items.map(({post,number,title}) => `<tr id="${esc(post.id)}">
        <td>${number}</td><td><a href="${link(post)}">${esc(title)}</a></td>
        <td>${post.attachments?.length ? `<a href="${link(post)}" aria-label="첨부 파일 보기">${post.attachments.length}건</a>` : '—'}</td>
        <td><time datetime="${esc(post.date)}">${fmtDate(post.date)}</time></td></tr>`).join('')}</tbody></table>
    </section>`;
  }).join('');

  function render(target = '') {
    const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const visible = records.filter(row =>
      (!category.value || row.post.tags.includes(category.value)) && words.every(word => row.search.includes(word)));
    const recent = visible.filter(row => row.year >= firstVisibleYear);
    const archive = visible.filter(row => row.year < firstVisibleYear);
    const openArchive = !!words.length || !!category.value || archive.some(row => row.post.id === target);
    count.textContent = `총 ${visible.length}건`;
    list.innerHTML = visible.length ? yearGroups(recent) + (archive.length ? `<details class="news-archive" ${openArchive ? 'open' : ''}>
      <summary>이전 소식 · ${firstVisibleYear - 1}년 이전 <span>${archive.length}건</span></summary>${yearGroups(archive)}</details>` : '')
      : '<p class="news-empty">검색 결과가 없습니다.</p>';
    if (target) requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
  }
  form.addEventListener('submit',event => {event.preventDefault();render();});
  category.addEventListener('change',() => render());
  query.addEventListener('search',() => {if (!query.value) render();});
  let target = '';
  try { target = decodeURIComponent(location.hash.slice(1)); } catch { /* Ignore incomplete URL escapes. */ }
  if ([...category.options].some(option=>option.value===target)) {category.value=target;target='';}
  render(target);
})();
