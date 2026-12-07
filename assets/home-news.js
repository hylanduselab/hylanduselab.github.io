(() => {
  const L = window.LAB;
  function render() { document.getElementById('newslist').innerHTML = L.NEWS.slice(0,4).map(n => `<li><a href="${L.newsLink(n)}"><div><h3>${L.esc(L.newsTitle(n))}</h3><p>${L.esc(n.summary || L.firstSentence(n.html))}</p></div><time datetime="${L.esc(n.date)}">${L.fmtDate(n.date)}</time></a></li>`).join(''); }
  render(); window.addEventListener('lab-content-changed',render);
})();
