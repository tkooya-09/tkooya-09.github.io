const byId = id => document.getElementById(id);
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function initHistory({request, run, status, refresh}) {
  const year = byId('history-year'), category = byId('history-category');
  const featured = byId('history-featured'), list = byId('history-years');
  const form = byId('history-form'), fields = form.elements;
  const add = byId('history-add');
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
    fields.category.value = entry?.category || '정례회의';
    for (const key of ['title','outcome','source']) fields[key].value = entry?.[key] || '';
    fields.featured.checked = Boolean(entry?.featured);
    byId('history-editor-title').textContent = entry ? '실적 수정' : '실적 등록';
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
    row.open = expanded.get(entry.id) ?? entry.featured;
    if (entry.featured) row.classList.add('is-featured');
    row.addEventListener('toggle', () => { if (row.isConnected) expanded.set(entry.id,row.open); });
    const summary = element('summary'), line = element('span', undefined, 'history-summary');
    const date = element('time',entry.event_date.slice(5).replace('-','.')); date.dateTime = entry.event_date;
    line.append(date,element('span',entry.category,'kind'),element('strong',entry.title));
    summary.append(line);
    const body = element('div',undefined,'history-detail');
    body.append(element('p',entry.outcome));
    if (entry.source) body.append(element('small','근거 · '+entry.source));
    if (managing) {
      const actions = element('div',undefined,'actions');
      const modify = element('button','수정','secondary'), remove = element('button','삭제','secondary');
      modify.type = remove.type = 'button';
      modify.addEventListener('click',()=>edit(entry));
      remove.addEventListener('click',()=>run(remove,async()=>{
        if (!managing || !confirm('“'+entry.title+'” 실적을 삭제할까요?')) return;
        await change('history_delete',{id:entry.id,version:entry.version});
        if (draft?.id === entry.id) closeEditor();
        await refresh(); status('운영 실적을 삭제했습니다.');
      }));
      actions.append(modify,remove); body.append(actions);
    }
    row.append(summary,body);
    return row;
  }
  function render() {
    const matching = entries.filter(entry=>(!year.value || entry.event_date.startsWith(year.value)) &&
      (!category.value || category.value === entry.category) && (!featured.checked || entry.featured));
    byId('history-count').textContent = matching.length+' / '+entries.length+'건';
    const groups = new Map();
    for (const entry of matching) {
      const y = entry.event_date.slice(0,4);
      if (!groups.has(y)) groups.set(y,[]);
      groups.get(y).push(entry);
    }
    list.replaceChildren();
    for (const [y,items] of groups) {
      const heading = element('h3',y+'년','history-year');
      heading.append(element('small',items.length+'건'));
      const rows = element('div',undefined,'history-entries');
      rows.append(...items.map(entryRow));
      list.append(heading,rows);
    }
    if (!matching.length) list.append(element('p',entries.length ? '조건에 맞는 실적이 없습니다.' : '등록된 운영 실적이 없습니다.'));
  }
  for (const filter of [year,category,featured]) filter.addEventListener('change',render);
  add.addEventListener('click',()=>edit(null));
  byId('history-cancel').addEventListener('click',()=>{closeEditor();add.focus();});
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
      if (category.value) category.value = values.category;
      if (!values.featured) featured.checked = false;
      expanded.set(values.id,true);
      await refresh(); status('운영 실적을 저장했습니다.');
    });
  });
  return {
    show(history,manager) {
      entries = history || [];
      managing = manager;
      add.hidden = !manager;
      const selected = year.value;
      const years = [...new Set(entries.map(e=>e.event_date.slice(0,4)))];
      year.replaceChildren(new Option('전체 연도',''),...years.map(y=>new Option(y+'년',y)));
      year.value = years.includes(selected) ? selected : '';
      render();
    },
    clear() {
      managing = false; entries = []; expanded.clear(); closeEditor();
      add.hidden = true; year.replaceChildren(); category.value = ''; featured.checked = false;
      list.replaceChildren(); byId('history-count').textContent = '';
    }
  };
}
