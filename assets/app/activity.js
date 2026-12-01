// 업무 나무: 공개 업무기록을 잎(분류색)·열매(성과)·나이테(월)로 보여 준다.
// innerHTML·저장소(localStorage 등)·인라인 style 속성을 쓰지 않는다(CSP style-src 'self').
const KNOWN = ['사업추진', '행사', 'PPT', '회의', '교육'];
const HAIDA = 'H-AIDA';
const SVG = 'http://www.w3.org/2000/svg';
const $ = selector => document.querySelector(selector);
const canopy = $('#canopy'), timeline = $('#timeline'), statusLine = $('#status'), retry = $('#retry');
const query = $('#q'), order = $('#order');
let records = [], year = '', category = '', openId = null, firstDraw = true;

function el(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined && text !== null) element.textContent = text;
  if (className) element.className = className;
  return element;
}
function svgEl(tag, attrs) {
  const element = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attrs || {})) element.setAttribute(name, String(value));
  return element;
}
function catName(record) {
  const name = (record.category || '').trim();
  return name === '강의' || /^ppt$/i.test(name) ? 'PPT' : name || '기타';
}
function catClass(name) {
  if (name === HAIDA) return 'haida';
  const index = KNOWN.indexOf(name);
  return 'k' + (index < 0 ? 5 : index);
}
const dateLabel = date => date ? date.replaceAll('-', '. ') + '.' : '날짜 확인 중';

function inYear() {
  return records.filter(record => !year || (record.event_date || '').startsWith(year));
}
function visible() {
  const words = query.value.trim().toLowerCase();
  return inYear().filter(record => (!category || catName(record) === category) &&
    (!words || [record.title, record.content, record.outcome, record.category, catName(record)].join(' ').toLowerCase().includes(words)));
}
function countBy(list, key) {
  const counts = new Map();
  list.forEach(item => { const k = key(item); if (k) counts.set(k, (counts.get(k) || 0) + 1); });
  return [...counts].sort((a, b) => b[1] - a[1]);
}

function drawYears() {
  const years = [...new Set(records.map(r => (r.event_date || '').slice(0, 4)).filter(Boolean))].sort().reverse();
  const box = $('#years');
  box.replaceChildren();
  box.hidden = years.length < 2;
  ['', ...years].forEach(value => {
    const button = el('button', value ? value + '년' : '전체');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(value === year));
    button.addEventListener('click', () => { year = value; category = ''; openId = null; firstDraw = true; drawAll(); });
    box.append(button);
  });
  $('#year-title').textContent = year ? year + '년' : '나의';
}

function drawStats() {
  const list = inYear();
  const topCat = countBy(list, catName)[0];
  const topMonth = countBy(list, r => (r.event_date || '').slice(0, 7))[0];
  const items = [
    [list.length + '장', '기록한 잎'],
    [list.filter(r => r.outcome).length + '개', '맺은 열매 (성과)'],
    [topCat ? topCat[0] : '-', '가장 많이 한 일'],
    [topMonth ? Number(topMonth[0].slice(5)) + '월' : '-', '가장 바빴던 달'],
  ];
  $('#stats').replaceChildren(...items.map(([big, small]) => {
    const box = el('div', undefined, 'stat');
    box.append(el('b', big), el('span', small));
    return box;
  }));
}

function drawLegend() {
  const names = countBy(inYear(), catName).map(([name]) => name);
  const legend = $('#legend');
  legend.replaceChildren(...names.map(name => el('span', name, catClass(name))));
  legend.append(el('span', '성과', 'fruit'));
}

function drawChips() {
  const list = inYear();
  const box = $('#chips');
  box.replaceChildren();
  const categories = countBy(list, catName).filter(([name]) => name !== HAIDA);
  const tabs = [['', list.length], ...categories];
  tabs.forEach(([name, count]) => {
    const button = el('button', name || '전체', 'chip ' + (name ? catClass(name) : 'all'));
    button.type = 'button';
    button.append(el('small', String(count)));
    button.setAttribute('aria-pressed', String(name === category));
    button.addEventListener('click', () => { category = name; drawChips(); drawTimeline(); });
    box.append(button);
  });
}

// 잎은 날짜순으로 해바라기 씨앗 배열(황금각 137.5°)을 따라 안쪽에서 바깥으로 자란다.
function drawCanopy() {
  canopy.replaceChildren();
  let seed = 11;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  canopy.append(svgEl('ellipse', {cx: 300, cy: 388, rx: 190, ry: 9, class: 'shadow', fill: '#00000033'}));
  const bark = '#6b4a2f';
  canopy.append(svgEl('path', {d: 'M284 390C291 336 289 280 293 228L307 228C311 280 309 336 316 390Z', fill: bark}));
  canopy.append(svgEl('path', {d: 'M300 244C270 218 238 198 192 178M300 234C332 208 364 190 410 176M298 218C291 186 279 156 260 118M302 212C313 182 331 146 354 114M300 222C300 186 302 146 300 96', stroke: bark, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round'}));
  const crown = svgEl('g', {fill: '#5f9a5a', opacity: .3});
  [[300, 158, 208, 120], [204, 182, 96, 68], [396, 178, 96, 68], [300, 92, 128, 74]].forEach(([cx, cy, rx, ry]) => crown.append(svgEl('ellipse', {cx, cy, rx, ry})));
  canopy.append(crown);
  const foliage = svgEl('g', {fill: '#9cc98a', opacity: .32});
  for (let i = 0; i < 120; i++) {
    const a = rnd() * 6.283, r = Math.sqrt(rnd()), x = 300 + Math.cos(a) * r * 205, y = 150 + Math.sin(a) * r * 112;
    foliage.append(svgEl('ellipse', {cx: x.toFixed(1), cy: y.toFixed(1), rx: 9, ry: 4, transform: `rotate(${Math.round(rnd() * 180)} ${x.toFixed(1)} ${y.toFixed(1)})`}));
  }
  canopy.append(foliage);

  const list = inYear().filter(r => r.event_date).sort((a, b) => a.event_date.localeCompare(b.event_date))
    .concat(inYear().filter(r => !r.event_date));
  const n = Math.max(list.length, 1);
  const size = Math.max(9, Math.min(20, 30 - Math.sqrt(n) * 2.2));
  const leaves = svgEl('g', {class: firstDraw ? 'grow' : ''});
  list.forEach((record, i) => {
    const t = Math.sqrt((i + .6) / n), a = i * 2.39996;
    const x = 300 + Math.cos(a) * t * 196, y = 150 + Math.sin(a) * t * 104;
    const rot = Math.round((a * 57.3) % 180);
    const g = svgEl('g', {class: 'leaf ' + catClass(catName(record)), tabindex: 0, role: 'button', 'data-id': record._id, 'aria-label': `${dateLabel(record.event_date)} ${record.title}`});
    const title = svgEl('title'); title.textContent = `${dateLabel(record.event_date)} ${record.title}`; g.append(title);
    const tf = `rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})`;
    g.append(svgEl('path', {class: 'blade', d: `M${x - size} ${y}Q${x} ${y - size * .8} ${x + size} ${y}Q${x} ${y + size * .8} ${x - size} ${y}Z`, transform: tf}));
    g.append(svgEl('path', {d: `M${x - size * .8} ${y}L${x + size * .8} ${y}`, stroke: '#ffffff80', 'stroke-width': 1.2, transform: tf}));
    if (record.outcome) {
      const fr = Math.max(4.5, size * .38);
      g.append(svgEl('circle', {class: 'berry', cx: x + size * .45, cy: y + size * .5, r: fr}));
      g.append(svgEl('circle', {cx: x + size * .45 - fr * .35, cy: y + size * .5 - fr * .35, r: fr * .3, fill: '#ffffff90'}));
    }
    if (firstDraw) g.style.animationDelay = Math.min(i * 40, 1600) + 'ms';
    leaves.append(g);
  });
  canopy.append(leaves);
  firstDraw = false;
}

function seasonClass(month) {
  if (!month) return 'none';
  return month >= 3 && month <= 5 ? 'spring' : month >= 6 && month <= 8 ? 'summer' : month >= 9 && month <= 11 ? 'autumn' : 'winter';
}

function card(record) {
  const open = record._id === openId;
  const item = el('article', undefined, 'card ' + catClass(catName(record)) + (open ? ' on' : ''));
  item.dataset.id = record._id;
  const meta = el('div', undefined, 'meta');
  meta.append(el('span', dateLabel(record.event_date)), el('span', catName(record), 'tag'));
  const heading = el('h3');
  const toggle = el('button', record.title, 'toggle');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', String(open));
  heading.append(toggle);
  item.append(meta, heading);
  if (record.outcome) item.append(el('p', record.outcome, 'out'));
  if (open) {
    if (record.content) item.append(el('p', record.content, 'more'));
    if (record.has_presentation) {
      const button = el('button', '행사 진행자료 PPT 다운로드', 'link');
      button.type = 'button';
      button.dataset.presentationId = record.id;
      button.addEventListener('click', event => {
        event.stopPropagation();
        button.disabled = true;
        statusLine.textContent = 'PPT를 준비하고 있습니다.';
        parent.postMessage({type:'download-presentation', id:record.id}, location.origin);
      });
      item.append(button);
    }
  }
  return item;
}

function drawTimeline() {
  const list = visible();
  const dir = order.value === 'asc' ? 1 : -1;
  list.sort((a, b) => !a.event_date ? 1 : !b.event_date ? -1 : a.event_date.localeCompare(b.event_date) * dir);
  const shown = new Set(list.map(r => r._id));
  canopy.querySelectorAll('.leaf').forEach(g => {
    g.classList.toggle('dim', !shown.has(Number(g.dataset.id)));
    g.classList.toggle('on', Number(g.dataset.id) === openId);
  });
  statusLine.textContent = records.length ? `업무기록 ${inYear().length}건 중 ${list.length}건` : '';
  timeline.replaceChildren();
  if (!list.length) {
    const message = records.length ? '조건에 맞는 기록이 없습니다.' : '첫 기록을 기다리고 있어요.';
    timeline.append(el('p', message, 'empty'));
    return;
  }
  const groups = [];
  list.forEach(record => {
    const key = (record.event_date || '').slice(0, 7);
    let group = groups[groups.length - 1];
    if (!group || group.key !== key) groups.push(group = {key, items: []});
    group.items.push(record);
  });
  groups.forEach(group => {
    const month = group.key ? Number(group.key.slice(5)) : 0;
    const section = el('section', undefined, 'month');
    section.append(el('span', month ? month + '월' : '?', 'ring ' + seasonClass(month)));
    const h2 = el('h2', group.key ? `${group.key.slice(0, 4)}년 ${month}월` : '날짜 확인 중');
    h2.append(el('small', `잎 ${group.items.length} · 열매 ${group.items.filter(r => r.outcome).length}`));
    const cards = el('div', undefined, 'cards');
    cards.append(...group.items.map(card));
    section.append(h2, cards);
    timeline.append(section);
  });
}

function drawAll() {
  drawYears(); drawStats(); drawLegend(); drawChips(); drawCanopy(); drawTimeline();
}

function openRecord(id, fromTree) {
  openId = openId === id && !fromTree ? null : id;
  if (fromTree && category && !visible().some(r => r._id === id)) { category = ''; drawChips(); }
  if (fromTree && query.value) query.value = '';
  drawTimeline();
  const target = timeline.querySelector(`.card[data-id="${id}"]`);
  if (target && fromTree) {
    target.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center'});
    target.querySelector('.toggle').focus({preventScroll: true});
  } else if (target) target.querySelector('.toggle').focus({preventScroll: true});
}

timeline.addEventListener('click', event => {
  if (event.target.closest('a')) return;
  const item = event.target.closest('.card');
  if (item) openRecord(Number(item.dataset.id), false);
});
timeline.addEventListener('pointerover', event => {
  const item = event.target.closest('.card');
  const id = item ? Number(item.dataset.id) : null;
  canopy.querySelectorAll('.leaf').forEach(g => g.classList.toggle('on', Number(g.dataset.id) === id || Number(g.dataset.id) === openId));
});
canopy.addEventListener('click', event => {
  const leaf = event.target.closest('.leaf');
  if (leaf) openRecord(Number(leaf.dataset.id), true);
});
canopy.addEventListener('keydown', event => {
  const leaf = event.target.closest('.leaf');
  if (leaf && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openRecord(Number(leaf.dataset.id), true); }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && openId !== null) { const id = openId; openId = null; drawTimeline(); const t = timeline.querySelector(`.card[data-id="${id}"] .toggle`); if (t) t.focus(); }
});
query.addEventListener('input', drawTimeline);
order.addEventListener('change', drawTimeline);

window.addEventListener('message', event => {
  if (parent === window || event.source !== parent || event.origin !== location.origin) return;
  if (event.data?.type === 'presentation-status') {
    const button = timeline.querySelector('button[data-presentation-id]');
    if (button?.dataset.presentationId === event.data.id) button.disabled = false;
    statusLine.textContent = event.data.message;
    return;
  }
  if (event.data?.type !== 'private-tree' || !Array.isArray(event.data.records)) return;
  records = event.data.records.map((r, i) => ({...r, _id:i}));
  const years = records.map(r => (r.event_date || '').slice(0,4)).filter(Boolean).sort();
  if (!years.includes(year)) year = years.at(-1) || '';
  openId = null;
  order.disabled = records.length < 2;
  drawAll();
});
if (parent === window) location.replace('admin.html#activity');
