(() => {
  const L = window.LAB, { EVENTS, fmtDate, esc } = L;
  let trackedHash = null, pendingHashTarget = true;
  function followHashTarget() {
    const hash = location.hash;
    if (hash !== trackedHash) { trackedHash = hash; pendingHashTarget = true; }
    let id = ''; try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
    if (!id) return;
    const album = document.getElementById(id);
    if (!album?.classList.contains('photo-album')) { pendingHashTarget = true; return; }
    if (!pendingHashTarget) return;
    pendingHashTarget = false;
    album.closest('.photo-year').open = true;
    const photos = album.querySelector('.album-detail');
    if (photos) photos.open = true;
    requestAnimationFrame(() => {
      if (location.hash === hash) document.getElementById(id)?.scrollIntoView();
    });
  }
  function render() {
    const openYears = [...document.querySelectorAll('.photo-year[open]')].map(el => el.dataset.year);
    const openAlbums = [...document.querySelectorAll('.album-detail[open]')].map(el => el.dataset.event);
    const initialized = document.getElementById('photo-archive').hasChildNodes();
    const events = EVENTS.filter(e => Array.isArray(e.gallery)).sort((a,b) => b.from.localeCompare(a.from));
    const years = [...new Set(events.map(e => e.from.slice(0,4)))];
    const card = e => {
      const cover = e.gallery[0], id = esc(e.id);
      return `<article class="photo-album" id="${id}">${cover ? `<img class="album-cover" loading="lazy" src="${L.photoURL(cover[0])}" alt="${esc(cover[1])}">` : '<div class="album-cover album-empty">사진 등록 예정</div>'}
        <h3 class="photo-album-name">${esc(e.albumName || e.name)}</h3><p class="album-date">${fmtDate(e.from,e.to)}</p>
        ${cover ? `<details class="album-detail" data-event="${id}" ${openAlbums.includes(e.id) ? 'open' : ''}><summary>사진 보기 · ${e.gallery.length}장</summary><div class="album-photos">${e.gallery.map(([file,alt]) => `<a href="${L.photoURL(file)}" target="_blank" rel="noopener"><img loading="lazy" src="${L.photoURL(file)}" alt="${esc(alt)}"></a>`).join('')}</div></details>` : ''}
        <a class="more-link" href="news-item.html?id=${encodeURIComponent(e.id)}">행사 소식 →</a></article>`;
    };
    document.getElementById('photo-archive').innerHTML = years.map((year,i) => { const group = events.filter(e => e.from.startsWith(year));
      return `<details class="photo-year" data-year="${year}" ${initialized ? (openYears.includes(year) ? 'open' : '') : (i === 0 ? 'open' : '')}><summary><span>${year}년</span><small>${group.length}개 행사</small></summary><div class="photo-grid">${group.map(card).join('')}</div></details>`;
    }).join('');
    followHashTarget();
  }
  render(); window.addEventListener('lab-content-changed',render);
  window.addEventListener('hashchange',followHashTarget);
})();
