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
  let documents = [], active = false, generation = 0;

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

  function drawYear() {
    const year = yearSelect.value;
    const tables = [];
    for (const firstMonth of [1, 7]) {
      const table = document.createElement('table');
      table.setAttribute('aria-label', year + '년 ' + (firstMonth === 1 ? '상반기' : '하반기') + ' 회의 자료');
      const header = table.createTHead().insertRow();
      for (const text of ['월', '계획', '결과']) {
        const th = document.createElement('th');
        th.scope = 'col';
        th.textContent = text;
        header.append(th);
      }
      const body = table.createTBody();
      for (let number = firstMonth; number < firstMonth + 6; number++) {
        const month = year + '-' + String(number).padStart(2, '0');
        const row = body.insertRow(), heading = document.createElement('th');
        heading.scope = 'row';
        heading.textContent = number + '월';
        if (month === currentMonth()) heading.setAttribute('aria-current', 'date');
        row.append(heading);
        for (const [kind, label] of Object.entries(labels)) {
          const cell = row.insertCell();
          const doc = documents.find(item => item.month === month && item.kind === kind);
          if (!doc) {
            cell.textContent = '—';
            cell.title = '미등록';
            cell.setAttribute('aria-label', '미등록');
            continue;
          }
          const button = document.createElement('button');
          button.type = 'button';
          button.textContent = '↓ ' + doc.filename.split('.').pop().toUpperCase();
          button.title = doc.filename;
          button.setAttribute('aria-label', year + '년 ' + number + '월 ' + label + ' 다운로드');
          button.addEventListener('click', () => run(button, () => download(month, kind)));
          cell.append(button);
        }
      }
      tables.push(table);
    }
    list.replaceChildren(...tables);
  }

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
    draw(preferredYear);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    run(form.querySelector('button'), async () => {
      const month = form.elements.month.value, kind = form.elements.kind.value;
      const file = form.elements.file.files[0];
      if (!file || !file.size || file.size > maximumSize) throw Error('1바이트 이상 8MB 이하의 파일을 선택해 주세요.');
      const old = documents.find(doc => doc.month === month && doc.kind === kind);
      if (old && !confirm(month + ' ' + labels[kind] + ' 파일을 교체할까요?')) return;
      try {
        await request('save', {month, kind, filename:file.name, data:await encodeFile(file), version:old?.version ?? null});
      } catch (error) {
        if (active) await refresh();
        throw error;
      }
      form.elements.file.value = '';
      await refresh(month.slice(0, 4));
      byId('haida-register').open = false;
      status('회의 자료를 등록했습니다.');
    });
  });
  return {
    async open() {
      active = true;
      panel.hidden = false;
      form.elements.month.value = currentMonth();
      await refresh();
    },
    refresh,
    clear() {
      active = false;
      generation++;
      documents = [];
      list.replaceChildren();
      yearSelect.replaceChildren();
      byId('haida-register').open = false;
      form.reset();
      panel.hidden = true;
    }
  };
}
