(() => {
  const header = document.querySelector('header');
  const menuButton = header.querySelector('.menu-btn');
  const menu = header.querySelector('nav');
  menu.id = 'site-menu';
  menuButton.setAttribute('aria-controls', menu.id);
  menuButton.setAttribute('aria-expanded', 'false');

  function toggleMenu(open) {
    header.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  }
  menuButton.addEventListener('click', () => toggleMenu(!header.classList.contains('menu-open')));
  menu.addEventListener('click', event => { if (event.target.closest('a')) toggleMenu(false); });
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      toggleMenu(false);
      menuButton.focus();
    }
  });

  const links = [
    ['instagram','Instagram · 한양대학교 도시대학원','https://www.instagram.com/hy_gsus/','<span class="link-camera"></span>'],
    ['linkedin','LinkedIn · 엄선용 교수','https://kr.linkedin.com/in/sunyong-eom-2a77a5b0','in'],
    ['scholar','Google Scholar · 기존 연구실 링크','https://scholar.google.com/citations?user=lIETjGEAAAAJ','G'],
    ['university','한양대학교 도시대학원 홈페이지','https://gsus.hanyang.ac.kr/','HY'],
  ];
  const shortcuts = document.createElement('aside');
  shortcuts.className = 'site-shortcuts';
  shortcuts.setAttribute('aria-label','외부 바로가기');
  for (const [kind,label,url,icon] of links) {
    const anchor = document.createElement('a');
    anchor.className = 'external-' + kind;
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.setAttribute('aria-label', label);
    anchor.title = label;
    anchor.innerHTML = '<span aria-hidden="true">' + icon + '</span>';
    shortcuts.appendChild(anchor);
  }
  document.querySelector('footer').before(shortcuts);
})();
