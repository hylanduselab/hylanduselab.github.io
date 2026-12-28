(() => {
  const { EVENTS, AWARDS, fmtDate, esc } = window.LAB;
  const conferences = EVENTS.filter(event => event.tags.includes('학회'));
  document.getElementById('conference-count').textContent = conferences.length;
  document.getElementById('award-count').textContent = AWARDS.length;

  const years = [...new Set(conferences.map(event => event.from.slice(0,4)))];
  document.getElementById('conference-list').innerHTML = years.map(year => {
    const events = conferences.filter(event => event.from.startsWith(year));
    return `<section class="yr-grp">
      <h2><span>${year}</span><span class="c">${events.length}건</span></h2>
      <ul class="list">${events.map(event => {
        const awardCount = AWARDS.filter(award => award.event.id === event.id).length;
        const meta = [fmtDate(event.from,event.to), event.place, `발표 ${event.talks.length}편`, awardCount ? `수상 ${awardCount}개` : ''].filter(Boolean);
        return `<li class="conference-row">
          <a href="news-item.html?id=${encodeURIComponent(event.id)}"><strong>${esc(event.name)}</strong></a>
          <p>${meta.map(esc).join(' · ')}</p>
          ${event.talks.length ? `<ul class="conference-talks">${event.talks.map(talk=>`<li>${esc(talk.t)} <span>· ${esc(talk.a.join(', '))}</span></li>`).join('')}</ul>` : ''}
        </li>`;
      }).join('')}</ul></section>`;
  }).join('');
})();
