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

  function draw() {
    const months = [...new Set([currentMonth(), ...documents.map(doc => doc.month)])].sort().reverse();
    list.replaceChildren();
    for (const month of months) {
      const card = document.createElement('article'), title = document.createElement('h3');
      card.className = 'meeting-month';
      title.textContent = month.slice(0, 4) + '년 ' + Number(month.slice(5)) + '월';
      card.append(title);
      for (const [kind, label] of Object.entries(labels)) {
        const doc = documents.find(item => item.month === month && item.kind === kind);
        const row = document.createElement('div'), name = document.createElement('span');
        row.className = 'meeting-file';
        name.textContent = label;
        row.append(name);
        if (doc) {
          const button = document.createElement('button');
          button.type = 'button';
          button.textContent = doc.filename.split('.').pop().toUpperCase() + ' 다운로드';
          button.title = doc.filename;
          button.setAttribute('aria-label', title.textContent + ' ' + label + ' 다운로드');
          button.addEventListener('click', () => run(button, () => download(month, kind)));
          row.append(button);
        } else {
          const empty = document.createElement('small');
          empty.textContent = '미등록';
          row.append(empty);
        }
        card.append(row);
      }
      list.append(card);
    }
  }

  async function refresh() {
    const stamp = ++generation;
    const result = await request('list');
    if (!active || generation !== stamp) return;
    documents = result.documents;
    draw();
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
      await refresh();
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
      form.reset();
      panel.hidden = true;
    }
  };
}
