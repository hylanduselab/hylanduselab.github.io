(() => {
  'use strict';
  const L = window.LAB, C = L.CONTENT;
  const $ = id => document.getElementById(id);
  const picker = $('post-picker'), form = $('editor-form'), frame = $('preview-frame');
  let draft = C.read(), selected = '', view = 'detail', dirty = false;
  const plain = html => { const t = document.createElement('template'); t.innerHTML = html || ''; return t.content.textContent; };
  const post = () => C.records().find(n => n.id === selected);
  const event = () => post()?.event ? C.eventRecord(post().event) : null;
  const status = text => { $('save-status').textContent = text; };
  function populatePicker() {
    picker.innerHTML = C.records().sort((a,b) => b.date.localeCompare(a.date)).map(n => `<option value="${L.esc(n.id)}">${(draft.hidden || []).includes(n.id) ? '[숨김] ' : ''}${L.esc(n.title)}</option>`).join('');
    if (!C.records().some(n => n.id === selected)) selected = C.records()[0]?.id || '';
    picker.value = selected;
  }
  function renderPhotos() {
    const e = event();
    $('photo-editor').innerHTML = (e?.gallery || []).map(([file,alt],i) => `<div class="photo-edit-row" data-index="${i}"><img src="${L.photoURL(file)}" alt="${L.esc(alt)}"><div><small>${i === 0 ? '대표 사진' : '사진 '+(i+1)}</small><input data-photo-alt="${i}" value="${L.esc(alt)}" aria-label="사진 ${i+1} 설명"></div><div class="photo-edit-buttons"><button type="button" data-photo-action="up" ${i === 0 ? 'disabled' : ''} aria-label="사진 ${i+1} 앞으로">↑</button><button type="button" data-photo-action="down" ${i === e.gallery.length-1 ? 'disabled' : ''} aria-label="사진 ${i+1} 뒤로">↓</button><button type="button" data-photo-action="remove">제거</button></div></div>`).join('') || '<p class="field-help">사진을 추가하면 Photo에 앨범이 표시됩니다.</p>';
  }
  function fill() {
    const n = post(); if (!n) return;
    $('edit-title').value = n.title;
    $('edit-summary').value = n.summary || L.firstSentence(n.html);
    $('edit-date').value = n.date;
    $('edit-tag').value = n.tags.find(t => t !== '수상') || '기타';
    $('edit-award').checked = n.tags.includes('수상');
    $('edit-body').value = [plain(n.html), ...(n.paragraphs || [])].join('\n\n');
    $('edit-participation').value = n.participation || '';
    $('edit-history').value = n.history || '';
    const e = event(); $('event-fields').hidden = !e;
    $('edit-from').value = e?.from || '';
    $('edit-to').value = e?.to || '';
    $('edit-place').value = e?.place || '';
    $('edit-theme').value = e?.theme || '';
    $('edit-presenters').value = (e?.presenters || []).join(', ');
    $('edit-album').value = e?.albumName || (L.EVENTS.find(x => x.id === e?.id)?.name || '');
    $('toggle-hidden').textContent = (draft.hidden || []).includes(n.id) ? '소식 복원' : '소식 숨기기';
    renderPhotos(); loadPreview();
  }
  function collect() {
    const n = post(); if (!n) return;
    const paras = $('edit-body').value.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    const originalText = [plain(n.html), ...(n.paragraphs || [])].join('\n\n');
    draft.posts[n.id] = { ...(draft.posts[n.id] || {}),
      title:$('edit-title').value.trim(), summary:$('edit-summary').value.trim(), date:$('edit-date').value.trim(),
      tags:[$('edit-tag').value, ...($('edit-award').checked ? ['수상'] : [])],
      participation:$('edit-participation').value.trim(), history:$('edit-history').value.trim(),
    };
    if ($('edit-body').value !== originalText) {
      draft.posts[n.id].html = L.esc(paras.shift() || '').replace(/\n/g,'<br>');
      draft.posts[n.id].paragraphs = paras;
    }
    const e = event();
    if (e) draft.events[e.id] = { ...(draft.events[e.id] || {}), from:$('edit-from').value, to:$('edit-to').value,
      place:$('edit-place').value.trim(), theme:$('edit-theme').value.trim(), albumName:$('edit-album').value.trim(),
      presenters:$('edit-presenters').value.split(/[,，·]/).map(n => n.trim()).filter(Boolean),
    };
    C.apply(draft);
  }
  function sendPreview() {
    frame.contentWindow?.postMessage({type:'lab-preview',draft},location.origin);
  }
  function previewURL() {
    const n = post();
    if (view === 'home') return 'index.html#home-news-title';
    if (view === 'news') return 'news.html';
    if (view === 'photo') return 'photo.html' + (n?.event ? '#'+encodeURIComponent(n.event) : '');
    return n ? L.newsLink(n) : 'news.html';
  }
  function loadPreview() {
    const url = previewURL();
    $('preview-open').href = url;
    frame.src = url;
    document.querySelectorAll('[data-preview]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.preview === view)));
  }
  function changed() { collect(); dirty = true; status('저장 전 · 미리보기에 반영했습니다. 저장하면 다른 탭에도 적용됩니다.'); sendPreview(); }
  form.addEventListener('input', e => {
    if (e.target.matches('[data-photo-alt]')) {
      const rec = event(); const gallery = rec.gallery || [];
      gallery[Number(e.target.dataset.photoAlt)][1] = e.target.value;
      draft.events[rec.id] = {...(draft.events[rec.id] || {}),gallery};
    }
    changed();
  });
  form.addEventListener('change', e => { if (e.target !== $('photo-upload')) changed(); });
  frame.addEventListener('load',sendPreview);
  picker.addEventListener('change',() => { collect(); selected = picker.value; fill(); status(dirty ? '저장 전 편집 내용이 있습니다.' : '선택한 소식을 편집할 수 있습니다.'); });
  document.querySelectorAll('[data-preview]').forEach(b => b.addEventListener('click',() => { collect(); view = b.dataset.preview; loadPreview(); }));
  form.addEventListener('submit',e => {
    e.preventDefault(); collect();
    if (!form.reportValidity()) return;
    if (/[가-힣]/.test($('edit-title').value)) { status('News 제목은 영어로 입력해 주세요.'); $('edit-title').focus(); return; }
    const rec = event(); if (rec?.to && rec.to < rec.from) { status('종료일을 시작일 이후로 입력해 주세요.'); return; }
    const saved = C.save(draft); dirty = !saved;
    populatePicker(); sendPreview();
    status(saved ? '이 브라우저에 저장했습니다. Home · News · Photo에 함께 반영됩니다.' : '브라우저 저장 용량을 사용할 수 없어 현재 화면의 미리보기에만 반영했습니다. JSON을 내보내면 편집 내용을 보관할 수 있습니다.');
  });
  $('photo-editor').addEventListener('click', e => {
    const button = e.target.closest('[data-photo-action]'); if (!button) return;
    collect(); const rec = event(), gallery = [...rec.gallery], i = Number(button.closest('[data-index]').dataset.index);
    if (button.dataset.photoAction === 'remove') gallery.splice(i,1);
    else { const j = i + (button.dataset.photoAction === 'up' ? -1 : 1); if (j >= 0 && j < gallery.length) [gallery[i],gallery[j]] = [gallery[j],gallery[i]]; }
    draft.events[rec.id] = {...(draft.events[rec.id] || {}),gallery}; C.apply(draft); renderPhotos(); dirty = true; sendPreview(); status('사진 편집을 미리보기에 반영했습니다. 브라우저에 저장을 눌러 보관해 주세요.');
  });
  $('photo-upload').addEventListener('change',async e => {
    collect(); const rec = event(); if (!rec) return;
    const gallery = [...(rec.gallery || [])]; let rejected = 0;
    for (const file of e.target.files) {
      if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 1.5*1024*1024) { rejected++; continue; }
      const data = await new Promise(resolve => {const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = () => resolve(null); r.readAsDataURL(file);});
      if (data) gallery.push([data,file.name.replace(/\.[^.]+$/,'')]); else rejected++;
    }
    draft.events[rec.id] = {...(draft.events[rec.id] || {}),gallery}; C.apply(draft); renderPhotos(); dirty = true; sendPreview(); e.target.value = '';
    status(rejected ? `사진을 반영했습니다. 형식·용량 조건에 맞지 않는 ${rejected}개 파일은 추가하지 않았습니다.` : '사진을 미리보기에 추가했습니다. 브라우저에 저장을 눌러 보관해 주세요.');
  });
  $('toggle-hidden').addEventListener('click',() => {
    collect(); draft.hidden = draft.hidden || [];
    draft.hidden = draft.hidden.includes(selected) ? draft.hidden.filter(id => id !== selected) : [...draft.hidden,selected];
    C.apply(draft); dirty = true; populatePicker(); fill(); status('숨김 상태를 미리보기에 반영했습니다. 저장하면 목록과 Photo 앨범에 함께 적용됩니다.');
  });
  $('new-post').addEventListener('click',() => {
    collect(); const suffix = Date.now().toString(36), id = 'local-news-'+suffix;
    const eventId = 'local-event-'+suffix, isEvent = $('new-kind').value === 'event';
    const date = new Date().toLocaleDateString('sv-SE');
    const n = {id,title:'New Lab News',summary:'새 소식의 요약을 입력해 주세요.',html:'새 소식의 본문을 입력해 주세요.',date,tags:[isEvent ? '학회' : '기타']};
    if (isEvent) { n.event = eventId; n.href = 'news-item.html?id='+eventId; draft.newEvents = [...(draft.newEvents || []),{id:eventId,name:'새 연구실 행사',title:n.title,from:date,tags:['학회'],gallery:[],talks:[],awards:[]}]; }
    draft.newPosts = [...(draft.newPosts || []),n]; C.apply(draft); selected = id; dirty = true; populatePicker(); fill(); status('새 글 초안을 만들었습니다. 내용을 입력하고 브라우저에 저장해 주세요.'); $('edit-title').focus();
  });
  $('revert-post').addEventListener('click',() => {
    const n = post(); if (!n) return;
    delete draft.posts[n.id]; if (n.event) delete draft.events[n.event];
    draft.hidden = (draft.hidden || []).filter(id => id !== selected);
    if ((draft.newPosts || []).some(p => p.id === selected)) { draft.newPosts = draft.newPosts.filter(p => p.id !== selected); draft.newEvents = (draft.newEvents || []).filter(e => e.id !== n.event); }
    C.apply(draft); dirty = true; populatePicker(); fill(); status('이 글을 기본 시안 상태로 되돌렸습니다. 저장하면 변경이 확정됩니다.');
  });
  $('reset-draft').addEventListener('click',() => {
    if (!confirm('이 브라우저의 모든 편집 내용을 지우고 기본 시안으로 되돌릴까요?')) return;
    C.reset(); draft = C.read(); dirty = false; populatePicker(); fill(); status('기본 시안으로 초기화했습니다.');
  });
  $('export-draft').addEventListener('click',() => {
    collect(); const blob = new Blob([JSON.stringify(draft,null,2)],{type:'application/json'}), url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'land-use-lab-local-draft.json'; a.click(); URL.revokeObjectURL(url); status('편집본 JSON을 내보냈습니다.');
  });
  window.addEventListener('beforeunload',e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
  populatePicker(); fill(); status(C.storageAvailable ? '기존 글을 고치거나 새 글을 작성할 수 있습니다.' : '현재 환경은 브라우저 저장을 사용할 수 없습니다. 미리보기와 JSON 내보내기를 이용해 주세요.');
})();
