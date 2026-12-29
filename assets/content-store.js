/* A shared, local-only content layer for the integrated website draft. */
(() => {
  'use strict';
  const L = window.LAB;
  const { NEWS, EVENTS } = L;
  const titles = {
    'hksts-2026': 'The 30th HKSTS International Conference, December 14–15, 2026',
    'kpa-2026-fall': '2026 Fall Joint Conference of KPA, October 30–31, 2026',
    'udi-2026-fall': '2026 Fall Conference of UDIK, October 16–17, 2026',
    'kst-2026-fall': '2026 Fall Conference of KST, September 17–19, 2026',
    'apsa-2026': 'ICAPPS 2026, August 19–22, 2026',
    'urs-2026-spring': '2026 Spring Conference on Urban Regeneration, May 8, 2026',
    'kpa-2026-spring': '2026 Spring Conference of KPA, April 24, 2026',
    'udi-2026-spring': '2026 Spring Conference of UDIK, April 18, 2026',
    'kst-2026-spring': '2026 Spring Conference of KST, March 12–14, 2026',
    'mda-2026': 'The First MDA Workshop: Hanyang–Tsukuba Research Exchange, 2026',
    'auri-2025': '2025 AURI Housing Policy Forum, November 26, 2025',
    'udi-2025-fall': '2025 Fall Conference of UDIK, November 8, 2025',
    'kpa-2025-fall': '2025 Fall Conference of KPA, October 31–November 1, 2025',
    'kst-2025-fall': '2025 Fall Conference of KST, September 25–27, 2025',
    'ure-2025-spring': '2025 Spring Conference on Urban Real Estate, May 24, 2025',
  };
  for (const e of EVENTS) { e.title = titles[e.id] || e.title; e.tags = [...new Set(e.tags)]; }
  const byId = id => NEWS.find(n => n.id === id);
  const eventPosts = {
    'n-2026-hksts': 'hksts-2026',
    'n-2026-kpa-fall': 'kpa-2026-fall', 'n-2026-10-17': 'udi-2026-fall',
    'n-2026-09-18': 'kst-2026-fall', 'n-2026-08-19': 'apsa-2026',
    'n-2026-04-24': 'kpa-2026-spring', 'n-2026-04-18': 'udi-2026-spring',
    'n-2026-03-13': 'kst-2026-spring', 'n-2026-02-04': 'mda-2026',
    'n-2025-11-26': 'auri-2025', 'n-2025-11-08': 'udi-2025-fall',
    'n-2025-11-01': 'kpa-2025-fall', 'n-2025-09-26': 'kst-2025-fall',
    'n-2025-05-24': 'ure-2025-spring',
  };
  for (const [id, event] of Object.entries(eventPosts)) {
    const n = byId(id); if (!n) continue;
    n.event = event; n.title = titles[event]; n.href = 'news-item.html?id=' + event;
  }
  const kst = byId('n-2026-09-18');
  Object.assign(kst, {
    id: 'n-2026-kst-fall', date: '2026-09-19',
    summary: '지혜원·오은총 학생이 대한교통학회 추계학술대회에서 연구를 1편씩 발표했으며, 두 연구 모두 우수논문상을 받았습니다.',
    html: '2026년 9월 17일부터 19일까지 강릉컨벤션센터에서 열린 대한교통학회 추계학술대회에 참가했습니다. 이번 대회는 ‘AX와 Physical AI 시대의 교통모빌리티’를 주제로 열렸습니다.',
    participation: '토지이용연구실에서는 지혜원·오은총 학생이 연구를 1편씩, 총 2편 발표했으며 두 연구 모두 우수논문상을 받았습니다. 지혜원 학생이 제1저자로 참여한 「통신 이동데이터를 활용한 도시철도 역세권 보행 도달거리 분석: 부산 도시철도역을 대상으로」의 공동저자는 이유리·최준영·엄선용이며, 오은총 학생이 제1저자로 참여한 「서울시 역세권 보행공급 구조 진단: 도로 연장과 면적을 중심으로」의 공동저자는 엄선용입니다.',
    sources: [{ label: '대한교통학회 공식 행사 안내', href: 'https://kst.or.kr/shop/item.php?it_id=1775199013' }],
  });
  const udi = byId('n-2026-10-17');
  Object.assign(udi, {
    id: 'n-2026-udik-fall', date: '2026-10-17',
    summary: '한국도시설계학회 추계학술대회에서 오은총·지혜원 학생이 참여한 부산시 역세권 보행 공간 연구가 우수논문상을 받았습니다.',
    html: '2026년 10월 16일부터 17일까지 수원컨벤션센터 컨벤션홀 3에서 ‘혁신생태계와 도시’를 주제로 열린 한국도시설계학회 추계학술대회에 참가했습니다. 이번 대회에서는 약 80편의 연구가 발표됐으며 약 150명이 참석했습니다.',
    participation: '오은총·지혜원·이유리·최준영·엄선용이 함께 연구한 「부산시 역세권 보행 공간의 다차원적 구조 특성과 유형별 진단」이 우수논문상을 받았습니다. 역세권 보행 공간의 구조적 특성을 여러 차원에서 살피고 유형별로 진단한 연구입니다.',
    sources: [{ label: '한국도시설계학회 공식 행사 안내', href: 'https://www.udik.or.kr/board/?_0000_method=view&ncode=a0002&num=1382' }, { label: '한국도시설계학회 연혁', href: 'https://udik.or.kr/pages_introduce/history.vm' }],
  });
  const kpa = byId('n-2026-kpa-fall');
  kpa.summary = '엄선용 교수가 공동저자로 참여한 연구 7편이 대한국토·도시계획학회 추계학술대회에서 발표됐으며, 홍성경·박사랑 학생이 우수논문상을 수상했습니다.';
  kpa.participation = '토지이용연구실에서는 엄선용 교수와 김승훈, 홍성경, 지혜원, 박사랑, 육준수, 윤종혁 학생이 참석했습니다. 엄선용 교수가 공동저자로 참여한 연구 7편이 발표됐으며, 홍성경 학생과 박사랑 학생이 우수논문상을 수상했습니다.';
  kpa.historyTitle = '대한국토·도시계획학회';
  kpa.history = '사단법인 대한국토·도시계획학회는 지속가능한 국토의 계획 및 관리에 이바지할 국토·지역·도시계획의 연구 및 교육 그리고 기술 발전을 도모하는 목적으로 1959년 7월 25일에 설립된 학술단체이다. 사무실은 서울특별시 강남구 테헤란로7길 22 한국과학기술회관 1관 708호에 있다.';
  kpa.sources = [{ label: '대한국토·도시계획학회 공식 행사 후기', href: kpa.source }, { label: '2026 추계학술대회 공식 프로그램', href: 'https://www.kpa1959.or.kr/file/conference/2026/2026_autum_session_plan.pdf' }, { label: '대한국토·도시계획학회 소개', href: 'https://www.kpa1959.or.kr/?menuno=263' }];
  delete kpa.source;
  const icapps = byId('n-2026-08-19');
  icapps.tags = ['학회', '수상'];
  icapps.summary = '자카르타에서 열린 ICAPPS 2026에서 연구 4편을 발표했으며, 도시 목적지 통행량을 설명하는 연구가 수상했습니다.';
  icapps.participation = '홍성경·김승훈·이채원·강민지 학생이 각 연구의 제1저자로 발표했습니다. 강민지·최준영·정진오·엄선용의 「Explaining urban destination flows with context-conditioned distance decay and walkable-bundle attractiveness」가 수상했습니다.';
  const jtg = byId('n-2026-jtg');
  Object.assign(jtg, {
    title: 'Diagnosing public transport disadvantage in multi-activity accessibility: Opportunity-side and service-side signals',
    summary: '강민지·엄선용의 Journal of Transport Geography 논문은 전국 229개 시군구 가운데 114개(49.8%)에서 기회 측·서비스 측의 세 취약 신호가 모두 나타남을 확인했습니다.',
    html: '강민지 학생과 엄선용 교수의 논문 「Diagnosing public transport disadvantage in multi-activity accessibility: Opportunity-side and service-side signals」가 Journal of Transport Geography에 게재되었습니다. 이 연구는 생활 필수 서비스를 여러 활동과 연결해 이용할 수 있는 대중교통 접근성을 살피고, 접근성 취약이 목적지 기회의 구조와 대중교통 서비스 중 어느 쪽과 관련되는지 진단했습니다.',
    paragraphs: [
      '전국 인구가중 평균을 기준으로 229개 시군구를 비교한 결과, 114개 시군구(49.8%)에서 차량 기준 시설 도달성 취약, 동반입지 기반 활동 묶음 기회 취약, 추가 대중교통 측 불이익이라는 세 신호가 모두 나타났습니다. 49.8%는 분석 대상 시군구 수에서 차지하는 비율입니다.',
      '연구는 목적지의 공급과 공간적 분포에서 나타나는 기회 측 신호와 대중교통 서비스 측 신호를 함께 살펴 지역별 취약 유형을 구분합니다. 접근성 수준만으로 지역을 나열하는 데서 나아가, 각 지역에서 어떤 요인을 우선 살펴볼지 판단할 수 있는 진단 틀을 제시합니다.',
      '논문은 2026년 9월 17일 온라인 공개되었으며 2026년 12월호(제137권, 논문번호 104848)에 수록되었습니다.',
    ],
    figures: [
      { file: 'jtg-2026-framework.jpg', caption: 'Fig. 2. 연구의 분석 체계. 출처: Kang & Eom (2026), Journal of Transport Geography.' },
      { file: 'jtg-2026-classification.jpg', caption: 'Fig. 6. 전국 시군구의 진단 유형 지도와 분류. 출처: Kang & Eom (2026).' },
      { file: 'jtg-2026-signals.jpg', caption: 'Fig. 7. 진단 신호 조합별 비율. 출처: Kang & Eom (2026).' },
    ],
    firstPage: { file: 'jtg-2026-figure.png', caption: '논문 첫 페이지. 출처: Kang & Eom (2026), Journal of Transport Geography, 137, 104848. DOI: 10.1016/j.jtrangeo.2026.104848.' },
    sources: [{ label: '논문 원문 · DOI: 10.1016/j.jtrangeo.2026.104848', href: 'https://doi.org/10.1016/j.jtrangeo.2026.104848' }],
  });
  const ag = byId('n-2026-ag');
  Object.assign(ag, {
    title: 'Multi-activity accessibility by public transit: Regional disparities in daily access to essential services',
    summary: '강민지·엄선용의 Applied Geography 논문은 대중교통으로 도달 가능한 거점에서 여러 생활 필수 시설 유형에 함께 접근할 수 있는 기회를 측정하고, 전국 시군구의 지역 격차를 분석했습니다.',
    html: '강민지 학생과 엄선용 교수의 논문 「Multi-activity accessibility by public transit: Regional disparities in daily access to essential services」가 Applied Geography에 게재되었습니다. 이 연구는 개별 시설에 닿을 수 있는지와 여러 유형의 시설에 함께 접근할 수 있는지를 구분해, 대중교통을 통한 생활 필수 서비스 접근성의 지역 간 격차를 살폈습니다.',
    paragraphs: [
      '연구는 정해진 통행시간 안에 각 시설 유형에 도달할 수 있는 인구 비율을 먼저 살핀 뒤, 대중교통으로 도달 가능한 격자를 거점으로 삼아 같은 격자 안에 함께 위치한 서로 다른 생활 필수 시설 유형의 구성을 측정했습니다. 다활동 접근성은 도달 가능한 거점에서 여러 활동을 결합할 수 있는 기회를 나타냅니다.',
      '분석 결과, 의원과 식료품점은 다른 생활 필수 시설과 함께 밀집하는 경향을 보인 반면, 공원·노인시설·공공서비스시설의 공동 입지는 상대적으로 덜 일관되게 나타났습니다. 전국 시군구의 종합 및 시설 유형별 접근성 분포와 공간 군집에서는 중심부와 주변부 사이의 접근성 격차가 확인되었습니다.',
      '논문은 2026년 4월 4일 온라인으로 공개되었으며 2026년 6월호(제191권, 논문번호 104004)에 수록되었습니다.',
    ],
    figures: [
      { file: 'ag-2026-framework.jpg', caption: 'Fig. 2. 대중교통으로 도달 가능한 거점과 거점별 다활동 접근성 산정 예시. 출처: Kang & Eom (2026), Applied Geography.' },
      { file: 'ag-2026-distribution.jpg', caption: 'Fig. 5. 전국 시군구의 종합 및 시설 유형별 다활동 접근성. 출처: Kang & Eom (2026), Applied Geography.' },
      { file: 'ag-2026-clusters.jpg', caption: 'Fig. 6. 시설 도달 가능 인구 비율과 다활동 접근성의 공간 군집. 출처: Kang & Eom (2026), Applied Geography.' },
    ],
    firstPage: { file: 'ag-2026-first-page.png', caption: '논문 첫 페이지. 출처: Kang & Eom (2026), Applied Geography, 191, 104004. DOI: 10.1016/j.apgeog.2026.104004.' },
    sources: [{ label: '논문 원문 · DOI: 10.1016/j.apgeog.2026.104004', href: 'https://doi.org/10.1016/j.apgeog.2026.104004' }],
  });
  kst.sources.push({ label: '대한교통학회 소개', href: 'https://kst.or.kr/bbs/page.php?hid=greeting' });
  const associations = {
    hksts: { name: '홍콩교통학회 (HKSTS)', history: '홍콩교통학회(HKSTS)는 교통 분야 연구자와 실무자의 교류를 위해 1996년에 설립된 학술단체입니다. 매년 12월 열리는 국제학술대회에서는 대중교통, 접근성, 도시 이동성 등을 주제로 연구 성과와 현장 경험을 나눕니다.', source: { label: 'HKSTS 공식 국제학술대회 안내', href: 'https://www.hksts.org/en/conference/1/' } },
    kpa: { name: '대한국토·도시계획학회', history: kpa.history, source: { label: '대한국토·도시계획학회 소개', href: 'https://www.kpa1959.or.kr/?menuno=263' } },
    udi: { name: '한국도시설계학회', history: '한국도시설계학회는 사람과 장소 중심의 도시공간 조성과 관리를 위해 도시, 건축, 조경, 행정, 부동산, 경제 등 다양한 전문 분야 간 교류와 통합적 연구를 수행함으로써 도시공간과 관련된 종합적이고 창의적인 해결책을 제시하고 있는 국내 도시설계 분야의 최고 전문학술연구 단체입니다.', source: { label: '한국도시설계학회 소개', href: 'https://udik.or.kr/pages_introduce/history.vm' } },
    apsa: { name: 'ICAPPS', history: 'ICAPPS는 대한국토·도시계획학회, 일본도시계획학회, 대만도시계획학회, 베트남도시계획개발협회, 인도네시아도시계획협회가 매년 개최하는 도시계획 국제학술대회로써, 아시아·태평양 국가 간의 도시 및 지역 계획에 관한 학술 연구 성과를 공유하고, 차세대 도시계획가(Young Planners) 육성 및 국제 교류 협력을 증진하는 것을 목표로 한다.', source: { label: 'ICAPPS 2026 공식 홈페이지', href: 'https://icapps2026jakarta.id/' } },
    urs: { name: '한국도시재생학회', history: '한국도시재생학회는 2014년 창립 이후, 도시재생 분야의 학문적 지평을 넓히고 정책에 기여하는 핵심적인 역할을 수행하며, 연구자·실무자·정책 담당자가 함께 모여 도시재생 정책과 현장 사례를 공유하고 학술지 『도시재생』을 발행하는 학회이다.', source: { label: '한국도시재생학회 공식 홈페이지', href: 'https://www.kura2015.or.kr/' } },
    kst: { name: '대한교통학회', history: '대한교통학회는 1982년 창립된 국내 대표 교통 학술단체로, 도로·철도·해운·항공·유통 등 교통 전반의 학문·기술·정책 발전을 이끌고 있다.', source: { label: '대한교통학회 소개', href: 'https://kst.or.kr/bbs/page.php?hid=greeting' } },
    ure: { name: '한국도시부동산학회', history: '한국도시부동산학회는 도시계획과 부동산 개발·정책을 연구하고 학계와 실무 전문가의 교류를 지원하는 학술단체이다.', source: { label: '한국도시부동산학회 소개', href: 'https://www.kura.kr/sub/intro/intro_03.asp' } },
  };
  for (const event of EVENTS.filter(event => event.tags.includes('학회'))) {
    const association = associations[event.id.split('-')[0]];
    if (!association) continue;
    event.association = association;
    const post = NEWS.find(post => post.event === event.id);
    if (post) { post.historyTitle = association.name; post.history = association.history; }
  }
  // A single event article replaces each date-only award teaser; historical URLs remain supported.
  const aliases = {
    'n-2026-09-18': { event: 'kst-2026-fall' },
    'n-2026-10-17': { event: 'udi-2026-fall' },
    'n-2026-05-08': { href: byId('n-2026-05-08').href },
    'udik-2026-fall': { event: 'udi-2026-fall' },
    'icapps-2026': { event: 'apsa-2026' },
  };
  NEWS.splice(NEWS.findIndex(n => n.id === 'n-2026-05-08'), 1);
  NEWS.sort((a,b) => b.date.localeCompare(a.date));
  L.newsLink = n => n.event ? 'news-item.html?id=' + encodeURIComponent(n.event) : 'news-item.html?post=' + encodeURIComponent(n.id);
  L.resolveNews = id => {
    const alias = aliases[id];
    if (alias?.href) return { redirect: alias.href };
    const event = alias?.event || id;
    const post = NEWS.find(n => n.id === id || n.event === event);
    return post ? { post, event: EVENTS.find(e => e.id === post.event) } : { event: EVENTS.find(e => e.id === event) };
  };
  L.photoURL = file => /^(data:image\/(?:jpeg|png|webp|gif);base64,)/i.test(file) ? file : 'assets/gallery/' + encodeURIComponent(file);

  const KEY = 'land-use-lab-content-draft-v1';
  const clone = x => JSON.parse(JSON.stringify(x));
  const eventKeys = ['title','albumName','from','to','place','theme','presenters','gallery'];
  const postKeys = ['title','summary','html','date','tags','participation','paragraphs','history','figures','firstPage'];
  const basePosts = clone(NEWS);
  const originalEvents = [...EVENTS];
  const baseEvents = Object.fromEntries(EVENTS.map(e => [e.id, Object.fromEntries(eventKeys.filter(k => e[k] !== undefined).map(k => [k, clone(e[k])]))]));
  let allPosts = clone(basePosts);
  let memoryDraft = { version: 1, posts: {}, events: {} };
  let storageAvailable = true;
  function read() {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || 'null');
      return value?.version === 1 && value.posts && value.events ? value : { version: 1, posts: {}, events: {} };
    } catch { storageAvailable = false; return memoryDraft; }
  }
  function apply(draft) {
    memoryDraft = clone(draft);
    allPosts = clone([...basePosts, ...(draft.newPosts || [])]);
    for (const post of allPosts) {
      for (const key of postKeys) {
        if (draft.posts[post.id] && key in draft.posts[post.id]) post[key] = clone(draft.posts[post.id][key]);
      }
    }
    NEWS.splice(0, NEWS.length, ...allPosts.filter(n => !(draft.hidden || []).includes(n.id)));
    const hiddenEvents = allPosts.filter(n => (draft.hidden || []).includes(n.id)).map(n => n.event).filter(Boolean);
    EVENTS.splice(0, EVENTS.length, ...[...originalEvents, ...clone(draft.newEvents || [])].filter(e => !hiddenEvents.includes(e.id)));
    for (const event of EVENTS) {
      const base = baseEvents[event.id] || (draft.newEvents || []).find(e => e.id === event.id) || {};
      for (const key of eventKeys) {
        if (key in base) event[key] = clone(base[key]); else delete event[key];
        if (draft.events[event.id] && key in draft.events[event.id]) event[key] = clone(draft.events[event.id][key]);
      }
      const post = NEWS.find(n => n.event === event.id);
      if (post) event.title = post.title;
    }
    NEWS.sort((a,b) => b.date.localeCompare(a.date));
    window.dispatchEvent(new CustomEvent('lab-content-changed'));
  }
  L.CONTENT = {
    key: KEY, read: () => clone(memoryDraft), apply,
    records: () => clone(allPosts),
    eventRecord: id => {
      const base = baseEvents[id] || (memoryDraft.newEvents || []).find(e => e.id === id);
      if (!base) return null;
      return { id, ...clone(base), ...clone(memoryDraft.events[id] || {}) };
    },
    save(draft) {
      let saved = true;
      try { localStorage.setItem(KEY, JSON.stringify(draft)); storageAvailable = true; }
      catch { saved = false; storageAvailable = false; }
      apply(draft);
      return saved;
    },
    reset() {
      try { localStorage.removeItem(KEY); } catch { /* In-memory fallback remains usable. */ }
      apply({ version: 1, posts: {}, events: {} });
    },
    get storageAvailable() { return storageAvailable; },
    basePosts: clone(basePosts), baseEvents: clone(baseEvents),
  };
  apply(read());
  window.addEventListener('storage', e => { if (e.key === KEY || e.key === null) apply(read()); });
  window.addEventListener('message', e => {
    if (e.origin !== location.origin || e.source !== window.parent || !e.data || e.data.type !== 'lab-preview') return;
    const draft = e.data.draft;
    if (draft?.version === 1 && draft.posts && draft.events) apply(draft);
  });
})();
