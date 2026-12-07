(() => {
  const { EVENTS, fmtDate, esc } = window.LAB;
  const events = EVENTS.filter(event => Array.isArray(event.gallery))
    .sort((a,b) => b.from.localeCompare(a.from));
  const years = [...new Set(events.map(event => event.from.slice(0,4)))];
  const photo = ([file, alt]) => {
    const url = 'assets/gallery/' + encodeURIComponent(file);
    return `<a href="${url}"><img loading="lazy" src="${url}" alt="${esc(alt)}"></a>`;
  };
  const card = event => {
    const [cover] = event.gallery;
    const title = esc(event.albumName || event.name);
    return `<article class="photo-album" id="${esc(event.id)}">
      ${cover ? `<img class="album-cover" loading="lazy" src="assets/gallery/${encodeURIComponent(cover[0])}" alt="${esc(cover[1])}">`
        : '<div class="album-cover album-empty">사진 등록 예정</div>'}
      <h3 class="photo-album-name">${title}</h3>
      <p class="album-date">${fmtDate(event.from,event.to)}</p>
      ${cover ? `<details class="album-detail">
        <summary>사진 보기 · ${event.gallery.length}장</summary>
        <div class="album-photos">${event.gallery.map(photo).join('')}</div>
      </details>` : ''}
      <a class="more-link" href="news-item.html?id=${encodeURIComponent(event.id)}">행사 소식 →</a>
    </article>`;
  };
  document.getElementById('photo-archive').innerHTML = years.map((year,index) => {
    const group = events.filter(event => event.from.startsWith(year));
    return `<details class="photo-year" ${index === 0 ? 'open' : ''}>
      <summary><span>${year}년</span><small>${group.length}개 행사</small></summary>
      <div class="photo-grid">${group.map(card).join('')}</div>
    </details>`;
  }).join('');
})();
