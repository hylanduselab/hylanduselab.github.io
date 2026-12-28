(() => {
  'use strict';
  const L = window.LAB;
  const { NEWS, newsTitle, fmtDate, esc, personLink } = L;
  const tags = n => (n.tags || []).map(t => `<span class="ntag">${esc(t)}</span>`).join('');
  const sec = (title, body) => `<section class="sec"><h2>${esc(title)}</h2><div>${body}</div></section>`;
  const people = names => (names || []).map(n => personLink(esc(n))).join(' · ');
  const gallery = photos => `<div class="album-photos">${photos.map(([file, alt]) => `<a href="${L.photoURL(file)}" target="_blank" rel="noopener"><img loading="lazy" src="${L.photoURL(file)}" alt="${esc(alt)}"></a>`).join('')}</div>`;
  const figure = f => `<figure class="article-figure"><a href="${L.photoURL(f.file)}" target="_blank" rel="noopener"><img loading="lazy" src="${L.photoURL(f.file)}" alt="${esc(f.caption)}"></a><figcaption>${esc(f.caption)}</figcaption></figure>`;
  const conferenceOverview = html => html.replace(/\s*\(<a\b[^>]*>행사 기록<\/a>\)/g, '').replace(/<a\b[^>]*>행사 기록<\/a>/g, '');
  const notFound = () => {
    document.title = 'News Not Found — LAND USE LAB';
    document.getElementById('main').innerHTML = '<section class="wrap news-post"><p class="crumb"><a href="news.html">News</a></p><h1>게시물을 찾을 수 없습니다</h1><p>주소를 확인하거나 News 목록에서 소식을 선택해 주세요.</p><a class="more-link" href="news.html">전체 소식 →</a></section>';
  };
  window.renderNewsPost = id => {
    const { post, event, redirect } = L.resolveNews(id);
    if (redirect) { location.replace(redirect); return; }
    if (!post && !event) { notFound(); return; }
    const title = post?.title || event.title;
    const isConference = event?.tags?.includes('학회');
    let body = '';
    if (isConference) {
      const overview = post ? conferenceOverview(post.html) : `${esc(event.name)}에서 연구 ${event.talks.length}편이 발표됐습니다.`;
      const paragraphs = [...(post?.paragraphs || []), ...(post?.participation ? [post.participation] : [])];
      const overviewText = [overview, ...paragraphs].join(' ');
      const theme = event.theme && !overviewText.includes(event.theme) ? `<p><strong>주제</strong> ${esc(event.theme)}</p>` : '';
      const presenters = event.presenters?.length && !event.presenters.every(name => overviewText.includes(name)) ? `<p class="event-presenters"><strong>발표자</strong> ${people(event.presenters)}</p>` : '';
      body += sec('개요', `<div class="rich"><p>${overview}</p>${[...new Set(paragraphs)].map(p => `<p>${esc(p)}</p>`).join('')}${theme}${presenters}</div>`);
    } else if (post) body += sec('개요', `<div class="rich"><p>${post.html}</p>${(post.paragraphs || []).map(p => `<p>${esc(p)}</p>`).join('')}${post.participation ? `<p>${esc(post.participation)}</p>` : ''}</div>`);
    else body += sec('개요', `<p>${esc(event.name)}에 연구실 구성원이 참가했습니다.</p>`);
    if (!isConference && event?.theme) body += sec('행사 주제', `<p>${esc(event.theme)}</p>${event.presenters?.length ? `<p class="event-presenters"><strong>발표자</strong> ${people(event.presenters)}</p>` : ''}`);
    if (event?.talks?.length) body += sec(isConference ? '발표 및 수상' : '발표 연구 및 수상', `<ul class="recs">${event.talks.map(t => `<li>${esc(t.t)}${t.w ? ` <a class="award" href="award.html?id=${encodeURIComponent(t.award.id)}">${esc(t.w)}</a>` : ''}<span class="meta">${people(t.a)}</span></li>`).join('')}</ul>`);
    if (event?.people?.length) body += sec('참가자', `<div class="people-list">${event.people.map(n => `<span>${personLink(n)}</span>`).join('')}</div>`);
    if (post?.figures?.length) body += sec('연구 결과', post.figures.map(figure).join(''));
    if (post?.firstPage) body += sec('논문 첫 페이지', `<details class="first-page"><summary>첫 페이지 보기</summary>${figure(post.firstPage)}</details>`);
    const history = post?.history ?? (isConference ? event.association?.history : null);
    const historyTitle = post?.historyTitle || (isConference ? event.association?.name : '');
    if (history) body += sec('학회 소개', `${historyTitle ? `<h3>${esc(historyTitle)}</h3>` : ''}<p>${esc(history)}</p>`);
    const sourceRecords = [...(post?.sources || []), ...(post?.source ? [{ label: '공식 행사 안내', href: post.source }] : []), ...(isConference && event.association?.source ? [event.association.source] : [])];
    const sources = isConference ? sourceRecords.filter((source, index) => sourceRecords.findIndex(other => other.href === source.href) === index) : sourceRecords;
    if (sources.length) body += sec('관련 자료', `<ul class="source-links">${sources.map(s => `<li><a class="ul" href="${esc(s.href)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a></li>`).join('')}</ul>`);
    if (event?.gallery?.length) body += sec('사진', gallery(event.gallery) + `<p class="src-note"><a class="ul" href="photo.html#${encodeURIComponent(event.id)}">Photo에서 앨범 보기 →</a></p>`);
    else if (!isConference && event && Array.isArray(event.gallery)) body += sec('사진', '<p class="none">등록된 행사 사진이 없습니다.</p>');
    if (post?.attachments?.length) body += sec('첨부 파일', post.attachments.map(a => `<p><a class="ul" href="${esc(a.href)}">${esc(a.label)}</a></p>`).join(''));
    if (post?.href && !event) body += `<p class="article-related"><a class="more-link" href="${esc(post.href)}">논문 서지정보 보기 →</a></p>`;
    const index = NEWS.indexOf(post), prev = index >= 0 ? NEWS[index + 1] : null, next = index >= 0 ? NEWS[index - 1] : null;
    document.title = title + ' — LAND USE LAB';
    document.getElementById('main').innerHTML = `<article><section class="page-head"><div class="wrap">
      <p class="crumb"><a href="news.html">News</a></p><div>${tags(post || event)}</div><h1 class="page-title article-title">${esc(title)}</h1>
      ${event ? `<p class="rep-meta"><span>일자<b>${fmtDate(event.from,event.to)}</b></span>${event.place ? `<span>장소<b>${esc(event.place)}</b></span>` : ''}</p><p class="page-lead event-ko-title">${esc(event.name)}</p>` : `<p class="post-date"><time datetime="${esc(post.date)}">${fmtDate(post.date)}</time></p>`}
      </div></section><div class="wrap article-body">${body}<nav class="pn" aria-label="다른 소식">
      ${prev ? `<a href="${L.newsLink(prev)}"><small>← 이전 소식</small>${esc(prev.title)}</a>` : '<span></span>'}<a class="mid" href="news.html">전체 소식</a>
      ${next ? `<a class="nx" href="${L.newsLink(next)}"><small>다음 소식 →</small>${esc(next.title)}</a>` : '<span></span>'}</nav></div></article>`;
  };
  if (document.getElementById('main')) {
    const params = new URLSearchParams(location.search), render = () => window.renderNewsPost(params.get('post') || params.get('id'));
    render(); window.addEventListener('lab-content-changed',render);
  }
  const form = document.getElementById('news-search');
  if (!form) return;
  const query = document.getElementById('news-query'), category = document.getElementById('news-category');
  const count = document.getElementById('news-count'), list = document.getElementById('news-board-list');
  const firstVisibleYear = new Date().getFullYear() - 2;
  const text = html => { const t = document.createElement('template'); t.innerHTML = html; return t.content.textContent.toLowerCase(); };
  const yearGroups = rows => [...new Set(rows.map(row => row.year))].map(year => `<section class="news-year" aria-labelledby="news-year-${year}"><h2 id="news-year-${year}">${year}년</h2>
    <table class="news-table"><thead><tr><th scope="col">번호</th><th scope="col">제목</th><th scope="col">첨부</th><th scope="col">날짜</th></tr></thead><tbody>
    ${rows.filter(r => r.year === year).map(({post,number}) => `<tr id="${esc(post.id)}"><td>${number}</td><td><a href="${L.newsLink(post)}">${esc(newsTitle(post))}</a></td><td>${post.attachments?.length ? `<a href="${L.newsLink(post)}" aria-label="첨부 파일 보기">${post.attachments.length}건</a>` : '—'}</td><td><time datetime="${esc(post.date)}">${fmtDate(post.date)}</time></td></tr>`).join('')}
    </tbody></table></section>`).join('');
  function render(target = '') {
    const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const records = NEWS.map((post,i) => ({post, number:NEWS.length-i, year:Number(post.date.slice(0,4)), search:text([newsTitle(post),post.summary || '',post.html,post.participation || '',...(post.event === 'kpa-2026-fall' ? L.EVENTS.find(event => event.id === post.event).talks.flatMap(talk => [talk.t, ...talk.a]) : [])].join(' '))}));
    const rows = records.filter(r => (!category.value || r.post.tags.includes(category.value)) && words.every(w => r.search.includes(w)));
    const recent = rows.filter(r => r.year >= firstVisibleYear), archive = rows.filter(r => r.year < firstVisibleYear);
    count.textContent = `총 ${rows.length}건`;
    list.innerHTML = rows.length ? yearGroups(recent) + (archive.length ? `<details class="news-archive" ${words.length || category.value || archive.some(r => r.post.id === target) ? 'open' : ''}><summary>이전 소식 · ${firstVisibleYear-1}년 이전 <span>${archive.length}건</span></summary>${yearGroups(archive)}</details>` : '') : '<p class="news-empty">검색 결과가 없습니다.</p>';
    if (target) requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
  }
  form.addEventListener('submit',e => {e.preventDefault();render();}); category.addEventListener('change',() => render());
  query.addEventListener('search',() => {if (!query.value) render();}); window.addEventListener('lab-content-changed',() => render());
  let target = ''; try { target = decodeURIComponent(location.hash.slice(1)); } catch { /* Invalid hash. */ }
  if ([...category.options].some(o => o.value === target)) { category.value = target; target = ''; }
  const resolved = L.resolveNews(target); if (resolved.post) target = resolved.post.id;
  render(target);
})();
