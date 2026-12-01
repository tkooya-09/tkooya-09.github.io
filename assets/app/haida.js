const labels = {plan:'회의 계획', result:'회의 결과'};
const maximumSize = 8 * 1024 * 1024;
const byId = id => document.getElementById(id);
const currentMonth = () => new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 7);

function encodeFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = () => reject(Error('파일을 읽지 못했습니다.'));
    reader.readAsDataURL(file);
  });
}

export function initHaida({request, run, status}) {
  const panel = byId('haida-panel'), list = byId('haida-months'), form = byId('haida-upload');
  const yearSelect = byId('haida-year');
  const choice = byId('haida-file-choice');
  let documents = [], active = false, managing = false, generation = 0;
  const selected = () => documents.find(doc => doc.version === choice.value);

  function selectFile() {
    const doc = selected();
    form.elements.month.value = doc?.month || currentMonth();
    form.elements.kind.value = doc?.kind || 'plan';
    form.elements.filename.value = doc?.filename || '';
    form.elements.file.value = '';
    form.elements.file.required = !doc;
    byId('haida-save').textContent = doc ? '수정 저장' : '파일 등록';
    byId('haida-delete').hidden = !doc;
  }
  choice.addEventListener('change', selectFile);
  form.elements.file.addEventListener('change', () => {
    const file = form.elements.file.files[0];
    if (file) form.elements.filename.value = file.name;
  });


  async function download(month, kind) {
    const file = await request('download', {month, kind});
    const bytes = Uint8Array.from(atob(file.data), char => char.charCodeAt(0));
    const url = URL.createObjectURL(new Blob([bytes], {type:'application/octet-stream'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = file.filename;
    panel.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  const horizontalTable = () => list.clientWidth >= 900;

  function heading(row, text, scope, current = false) {
    const th = document.createElement('th');
    th.scope = scope;
    th.textContent = text;
    if (current) th.setAttribute('aria-current', 'date');
    row.append(th);
  }

  function drawYear() {
    const year = yearSelect.value;
    const today = currentMonth();
    const months = Array.from({length:12}, (_, i) => year + '-' + String(i + 1).padStart(2, '0'));
    const yearDocs = documents.filter(doc => doc.month.startsWith(year + '-'));
    const slots = new Map(yearDocs.map(doc => [doc.month + '/' + doc.kind, doc]));
    const plans = yearDocs.filter(doc => doc.kind === 'plan').length;
    byId('haida-count').textContent = '계획 ' + plans + '건 · 결과 ' + (yearDocs.length - plans) + '건';

    function appendFile(row, month, kind) {
      const cell = row.insertCell();
      const doc = slots.get(month + '/' + kind);
      if (!doc) {
        cell.textContent = '—';
        cell.title = '미등록';
        cell.setAttribute('aria-label', '미등록');
        return;
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'download-' + kind;
      button.textContent = '↓ ' + doc.filename.split('.').pop().toUpperCase();
      button.title = doc.filename;
      button.setAttribute('aria-label', year + '년 ' + Number(month.slice(5)) + '월 ' + labels[kind] + ' 다운로드');
      button.addEventListener('click', () => run(button, () => download(month, kind)));
      cell.append(button);
    }

    function tableFor(group, horizontal) {
      const table = document.createElement('table');
      table.setAttribute('aria-label', year + '년 ' + Number(group[0].slice(5)) + '월부터 ' + Number(group.at(-1).slice(5)) + '월까지 회의자료');
      const head = table.createTHead().insertRow(), body = table.createTBody();
      if (horizontal) {
        heading(head, '자료', 'col');
        group.forEach(month => heading(head, Number(month.slice(5)) + '월', 'col', month === today));
        for (const kind of Object.keys(labels)) {
          const row = body.insertRow();
          heading(row, labels[kind], 'row');
          group.forEach(month => appendFile(row, month, kind));
        }
      } else {
        ['월', '계획', '결과'].forEach(label => heading(head, label, 'col'));
        for (const month of group) {
          const row = body.insertRow();
          heading(row, Number(month.slice(5)) + '월', 'row', month === today);
          for (const kind of Object.keys(labels)) appendFile(row, month, kind);
        }
      }
      return table;
    }
    const horizontal = horizontalTable();
    list.classList.toggle('horizontal-months', horizontal);
    const tables = horizontal ? [tableFor(months, true)] : [tableFor(months.slice(0, 6), false), tableFor(months.slice(6), false)];
    list.replaceChildren(...tables);
  }
  const sizeObserver = new ResizeObserver(() => {
    if (active && yearSelect.value && horizontalTable() !== list.classList.contains('horizontal-months')) drawYear();
  });

  function draw(preferredYear = yearSelect.value) {
    const thisYear = currentMonth().slice(0, 4);
    const years = [...new Set([thisYear, ...documents.map(doc => doc.month.slice(0, 4))])].sort().reverse();
    yearSelect.replaceChildren(...years.map(year => new Option(year + '년', year)));
    yearSelect.value = years.includes(preferredYear) ? preferredYear : thisYear;
    drawYear();
  }
  yearSelect.addEventListener('change', drawYear);

  async function refresh(preferredYear) {
    const stamp = ++generation;
    const result = await request('list');
    if (!active || generation !== stamp) return;
    documents = result.documents;
    if (managing) {
      const previous = choice.value;
      choice.replaceChildren(new Option('새 파일 등록', ''), ...documents.map(doc =>
        new Option(doc.month + ' · ' + labels[doc.kind] + ' · ' + doc.filename, doc.version)));
      choice.value = documents.some(doc => doc.version === previous) ? previous : '';
      selectFile();
      byId('haida-password-state').textContent = result.password_set ? '설정됨' : '미설정';
    }
    draw(preferredYear);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!managing) return;
    run(byId('haida-save'), async () => {
      const doc = selected();
      const month = form.elements.month.value, kind = form.elements.kind.value;
      const file = form.elements.file.files[0];
      if ((!doc && !file) || (file && (!file.size || file.size > maximumSize))) throw Error('1바이트 이상 8MB 이하의 파일을 선택해 주세요.');
      const filename = form.elements.filename.value.trim() || file?.name || doc?.filename;
      if (file && filename.split('.').pop().toLowerCase() !== file.name.split('.').pop().toLowerCase()) throw Error('첨부파일과 같은 확장자를 사용해 주세요.');
      const occupied = documents.find(item => item.month === month && item.kind === kind);
      if (occupied && occupied.version !== doc?.version) throw Error('해당 월·종류에 등록된 자료가 있습니다. 관리할 파일 목록에서 선택해 주세요.');
      const payload = {month, kind, filename, version:doc?.version ?? null};
      if (file) payload.data = await encodeFile(file);
      try {
        await request(doc ? 'edit' : 'save', payload);
      } catch (error) {
        if (active && error.code === 'document_changed') await refresh();
        throw error;
      }
      await refresh(month.slice(0, 4));
      status(doc ? '파일 수정을 저장했습니다.' : '파일을 등록했습니다.');
    });
  });
  byId('haida-delete').addEventListener('click', event => run(event.currentTarget, async () => {
    const doc = selected();
    if (!managing || !doc || !confirm(doc.month + ' ' + labels[doc.kind] + '에서 “' + doc.filename + '” 파일을 삭제할까요?')) return;
    try {
      await request('delete', {month:doc.month, kind:doc.kind, version:doc.version});
    } catch (error) {
      if (active && error.code === 'document_changed') await refresh();
      throw error;
    }
    await refresh(doc.month.slice(0,4));
    status('파일을 삭제했습니다.');
  }));
  const passwordForm = byId('haida-password-form');
  passwordForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!managing) return;
    run(passwordForm.querySelector('button'), async () => {
      const password = passwordForm.elements.next.value;
      if (password !== passwordForm.elements.confirm.value) throw Error('열람 비밀번호 확인이 일치하지 않습니다.');
      if (new TextEncoder().encode(password).length > 72) throw Error('열람 비밀번호는 72바이트 이하로 입력해 주세요.');
      await request('set_password', {password});
      passwordForm.reset();
      byId('haida-password-state').textContent = '설정됨';
      byId('haida-password-settings').open = false;
      status('H-AIDA 열람 비밀번호를 저장했습니다.');
    });
  });
  return {
    async open(manager = false) {
      active = true;
      managing = manager;
      byId('haida-management-heading').hidden = !manager;
      byId('haida-register').hidden = !manager;
      panel.hidden = false;
      sizeObserver.observe(list);
      form.elements.month.value = currentMonth();
      await refresh();
    },
    refresh,
    clear() {
      active = false;
      managing = false;
      sizeObserver.disconnect();
      byId('haida-management-heading').hidden = true;
      byId('haida-register').hidden = true;
      byId('haida-password-settings').open = false;
      byId('haida-password-state').textContent = '';
      choice.replaceChildren();
      passwordForm.reset();
      generation++;
      documents = [];
      list.replaceChildren();
      yearSelect.replaceChildren();
      byId('haida-count').textContent = '';
      byId('haida-register').open = false;
      form.reset();
      panel.hidden = true;
    }
  };
}
