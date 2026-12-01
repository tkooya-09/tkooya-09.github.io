const byId = id => document.getElementById(id);
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function initHistory({request, run, status, refresh}, prefix='history') {
  const office = prefix==='report';
  const noun = office ? '업무보고' : '실적';
  const field = name => byId(prefix+'-'+name);
  const year = field('year'), chips = field('categories');
  const search = field('search'), sort = field('sort');
  let category = '';
  const categories = office ? [] : [...field('form').elements.category.options].map(o=>o.value);
  const featured = field('featured'), list = field('years');
  const form = field('form'), fields = form.elements;
  const add = field('add');
  let entries = [], managing = false, draft = null;
  const expanded = new Map();

  function closeEditor() {
    draft = null;
    form.hidden = true;
    form.reset();
  }
  function edit(entry) {
    if (!managing) return;
    draft = {id:entry?.id || crypto.randomUUID(), version:entry?.version};
    fields.event_date.value = entry?.event_date || new Date(Date.now() + 9*3600000).toISOString().slice(0,10);
    fields.category.value = entry?.category || (office?'업무보고':'정례회의');
    for (const key of ['title','outcome','source']) fields[key].value = entry?.[key] || '';
    fields.featured.checked = Boolean(entry?.featured);
    field('editor-title').textContent = noun+(entry?' 수정':' 등록');
    form.hidden = false;
    fields.title.focus();
  }
  async function change(action, payload) {
    try {
      await request(action, payload);
    } catch (error) {
      if (error.code === 'history_changed') await refresh();
      throw error;
    }
  }
  function entryRow(entry) {
    const row = element('details', undefined, 'history-entry');
    row.open = expanded.get(entry.id) ?? false;
    row.dataset.kind = entry.category;
    if (entry.featured) row.classList.add('is-featured');
    row.addEventListener('toggle', () => { if (row.isConnected) expanded.set(entry.id,row.open); });
    const summary = element('summary'), line = element('span', undefined, 'history-summary');
    const date = element('time',entry.event_date.replaceAll('-','. ')+'.'); date.dateTime = entry.event_date;
    const meta = element('span',undefined,'history-meta');
    meta.append(date,element('span',entry.category,'kind'));
    if(entry.featured) meta.append(element('span','주요','history-star'));
    line.append(meta,element('strong',entry.title),element('span',entry.outcome,'history-outcome'));
    summary.append(line);
    const body = element('div',undefined,'history-detail');

    if (entry.source) body.append(element('small','근거 · '+entry.source));
    if (managing) {
      const actions = element('div',undefined,'actions');
      const modify = element('button','수정','secondary'), remove = element('button','삭제','secondary');
      modify.type = remove.type = 'button';
      modify.addEventListener('click',()=>edit(entry));
      remove.addEventListener('click',()=>run(remove,async()=>{
        if (!managing || !confirm('“'+entry.title+'” 항목을 삭제할까요?')) return;
        await change('history_delete',{id:entry.id,version:entry.version,category:entry.category});
        if (draft?.id === entry.id) closeEditor();
        await refresh(); status(noun+' 삭제를 완료했습니다.');
      }));
      actions.append(modify,remove); body.append(actions);
    }
    row.append(summary,body);
    return row;
  }
  function render() {
    const query = search.value.trim().toLocaleLowerCase('ko');
    const base = entries.filter(entry=>(!year.value || entry.event_date.startsWith(year.value)) &&
      (!featured.checked || entry.featured) && (!query || [entry.title,entry.outcome,entry.source,entry.category].some(v=>(v||'').toLocaleLowerCase('ko').includes(query))));
    const counts = new Map();
    for (const entry of base) counts.set(entry.category,(counts.get(entry.category)||0)+1);
    for(const button of chips?.children || []) {
      const key=button.dataset.kind;
      button.setAttribute('aria-pressed',String(category===key));
      button.lastElementChild.textContent=key ? counts.get(key)||0 : base.length;
      button.hidden=!!key && !entries.some(e=>e.category===key) && key!==category;
    }
    const matching = base.filter(entry=>!category || category===entry.category);
    matching.sort((a,b)=>sort.value==='asc' ? a.event_date.localeCompare(b.event_date) : b.event_date.localeCompare(a.event_date));
    field('count').textContent='전체 '+entries.length+'건 중 '+matching.length+'건';
    const groups=new Map();
    for(const entry of matching) {
      const month=entry.event_date.slice(0,7);
      if(!groups.has(month))groups.set(month,[]);
      groups.get(month).push(entry);
    }
    list.replaceChildren();
    for(const [key,items] of groups) {
      const [y,m]=key.split('-');
      const group=element('div',undefined,'history-month');
      const marker=element('span',Number(m)+'월','history-marker');marker.setAttribute('aria-hidden','true');
      const heading=element('h3',y+'년 '+Number(m)+'월','history-year');
      heading.append(element('small',items.length+'건'));
      const rows=element('div',undefined,'history-entries');rows.append(...items.map(entryRow));
      group.append(marker,heading,rows);list.append(group);
    }
    if(!matching.length)list.append(element('p',entries.length ? '조건에 맞는 '+noun+' 항목이 없습니다.' : office ? '아직 등록된 H-AIDA 관련 업무보고가 없습니다.' : '등록된 운영 실적이 없습니다.', 'track-empty'));
  }
  for(const key of chips ? ['',...categories] : []) {
    const button=element('button',key||'전체');button.type='button';button.dataset.kind=key;
    button.append(element('span','0'));button.addEventListener('click',()=>{category=key;render();});chips.append(button);
  }
  for(const filter of [year,sort,featured])filter.addEventListener('change',render);
  search.addEventListener('input',render);
  add.addEventListener('click',()=>edit(null));
  field('cancel').addEventListener('click',()=>{closeEditor();add.focus();});
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if (!managing || !draft) return;
    const current = draft;
    const values = {...current,...Object.fromEntries(new FormData(form)),featured:fields.featured.checked};
    run(form.querySelector('[type=submit]'),async()=>{
      await change('history_save',values);
      if (!managing || current !== draft) return;
      closeEditor();
      if (year.value) year.value = values.event_date.slice(0,4);
      if (category) category = values.category;
      search.value = '';
      if (!values.featured) featured.checked = false;
      expanded.set(values.id,true);
      await refresh(); status(noun+' 저장을 완료했습니다.');
    });
  });
  return {
    show(history,manager) {
      entries = history || [];
      managing = manager;
      add.hidden = !manager;
      const selected = year.value;
      const years = [...new Set(entries.map(e=>e.event_date.slice(0,4)))].sort().reverse();
      year.replaceChildren(new Option('전체 연도',''),...years.map(y=>new Option(y+'년',y)));
      year.value = years.includes(selected) ? selected : '';
      render();
    },
    clear() {
      managing = false; entries = []; expanded.clear(); closeEditor();
      add.hidden = true; year.replaceChildren(); category = ''; featured.checked = false;
      search.value='';sort.value='desc';
      for(const button of chips?.children || [])button.lastElementChild.textContent='0';
      list.replaceChildren(); field('count').textContent = '';
    }
  };
}
