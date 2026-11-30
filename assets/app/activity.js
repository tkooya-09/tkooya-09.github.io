const tree = document.querySelector('#tree');
const order = document.querySelector('#order');
const statusLine = document.querySelector('#status');
const retry = document.querySelector('#retry');
let records = [];
function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}
const detail = document.querySelector('#detail');
let activeButton = null;
let pinned = false;
function closeDetail() {
  if (activeButton) activeButton.setAttribute('aria-expanded', 'false');
  activeButton = null;
  pinned = false;
  detail.hidden = true;
}
function showDetail(button, record) {
  closeDetail();
  activeButton = button;
  button.setAttribute('aria-expanded', 'true');
  document.querySelector('#meta').textContent = [record.event_date || '날짜 확인 중', record.category].filter(Boolean).join(' · ');
  document.querySelector('#detail-title').textContent = record.title;
  document.querySelector('#body-text').textContent = record.content || '';
  document.querySelector('#outcome').textContent = record.outcome ? '성과 · ' + record.outcome : '';
  document.querySelector('#presentation-link').hidden = !(record.event_date === '2026-09-17' && record.title === 'AI화성 챌린지 개최');
  detail.hidden = false;
}
function dismiss() {
  const button = activeButton;
  closeDetail();
  if (button) button.focus({preventScroll:true});
}
document.querySelector('#close-detail').addEventListener('click', dismiss);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && activeButton) dismiss();
});
function render() {
  closeDetail();
  tree.replaceChildren();
  tree.scrollLeft = 0;
  statusLine.textContent = '공개 기록 ' + records.length + '건';
  document.querySelector('#hint').hidden = !records.length;
  if (!records.length) {
    tree.append(node('p', '첫 기록을 기다리고 있어요.', 'empty'));
    return;
  }

  const dated = records.filter(record => record.event_date);
  dated.sort((a, b) => a.event_date.localeCompare(b.event_date));
  const undated = records.filter(record => !record.event_date);
  if (order.value === 'desc') dated.reverse();
  const ordered = dated.concat(undated);
  const branches = [[], [], []];
  ordered.forEach((record, index) => branches[index % 3].push(record));

  const list = node('ol', undefined, 'entries');
  list.setAttribute('aria-label', '세 갈래 업무 기록 나무');
  branches.forEach((branchRecords, branchIndex) => {
    const branch = node('li', undefined, 'entry');
    branch.setAttribute('aria-label', ['첫째 가지', '둘째 가지', '셋째 가지'][branchIndex]);
    branchRecords.forEach(record => {
      const button = node('button', undefined, 'bud');
      button.type = 'button';
      button.setAttribute('aria-controls', 'detail');
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', [record.event_date || '날짜 확인 중', record.title].join(' · '));
      button.append(
        node('small', record.event_date ? record.event_date.replaceAll('-', '. ') + '.' : '날짜 확인 중'),
        node('strong', record.title)
      );
      button.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && !pinned) showDetail(button, record);
      });
      button.addEventListener('click', () => {
        if (pinned && button === activeButton) return closeDetail();
        showDetail(button, record);
        pinned = true;
      });
      branch.append(button);
    });
    list.append(branch);
  });
  tree.append(list);
}
async function refresh() {
  retry.hidden = true;
  statusLine.textContent = '기록을 불러오는 중입니다.';
  try {
    const allRecords = [];
    for (let offset = 0; ; offset = allRecords.length) {
      const response = await fetch('https://sbnjodqxvwgqgdnzcziz.supabase.co/rest/v1/rpc/studio_activity_timeline?limit=500&offset=' + offset, {
        method: 'POST', headers: {apikey:'sb_publishable_vDOafQ_YqlElOwBxLeHHvA_x1mgHGLw','Content-Type':'application/json'}, body:'{}',cache:'no-store'
      });
      if (!response.ok) throw Error();
      const page = await response.json();
      allRecords.push(...page);
      if (page.length < 500) break;
    }
    records = allRecords;
    order.disabled = records.length < 2;
    render();
  } catch {
    statusLine.textContent = '업무기록을 불러오지 못했습니다.';
    retry.hidden = false;
  }
}
order.addEventListener('change', render);
retry.addEventListener('click', refresh);
refresh();