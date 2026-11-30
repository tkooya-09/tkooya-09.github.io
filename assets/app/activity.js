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
function render() {
  tree.replaceChildren();
  statusLine.textContent = '공개 기록 ' + records.length + '건';
  if (!records.length) {
    const branch = node('div', undefined, 'entry');
    const card = node('p', undefined, 'empty');
    card.append(node('strong', '첫 기록을 기다리고 있어요.'), '업무기록을 작성하면 이 가지에서 연표가 시작됩니다.');
    branch.append(card);
    tree.append(branch);
    return;
  }
  let year, list;
  const dated = records.filter(record => record.event_date);
  if (order.value === 'desc') dated.reverse();
  for (const record of dated.concat(records.filter(record => !record.event_date))) {
    const currentYear = record.event_date ? record.event_date.slice(0, 4) + '년' : '날짜 확인 중';
    if (currentYear !== year) {
      year = currentYear;
      list = node('ol', undefined, 'entries');
      tree.append(node('h3', year, 'year'), list);
    }
    const branch = node('li', undefined, 'entry');
    const card = node('article');
    const date = record.event_date ? node('time', record.event_date.slice(5).replace('-', '. ') + '.') : node('span', '날짜 미정');
    if (record.event_date) date.dateTime = record.event_date;
    card.append(date, node('span', record.category, 'category'), node('h3', record.title));
    if (record.content) card.append(node('p', record.content));
    if (record.outcome) card.append(node('p', '성과 · ' + record.outcome, 'outcome'));
    branch.append(card);
    list.append(branch);
  }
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