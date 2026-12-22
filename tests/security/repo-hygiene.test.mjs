// 저장소 위생 점검(2026-12-14 추가): 커밋 전에 비밀값·외부링크·CSP 누락을 자동으로 잡는다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const root = new URL('../../', import.meta.url);
const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: root }).toString().split('\0').filter(Boolean);
const textFiles = tracked.filter(f => /\.(html|js|mjs|ts|css|json|md|sql|yml|yaml|txt)$/i.test(f) && !f.startsWith('games/') && !f.startsWith('webtoons/'));
const read = f => readFileSync(new URL(f, root), 'utf8');

const SECRET_PATTERNS = [
  ['Supabase 비밀키', /sb_secret_[A-Za-z0-9_-]{10,}/],
  ['service_role JWT', /eyJhbGciOi[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]*c2VydmljZV9yb2xl/],
  ['GitHub 토큰', /\b(ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})/],
  ['AWS 키', /\bAKIA[0-9A-Z]{16}\b/],
  ['개인키', /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ['bcrypt 해시', /\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}/],
  ['휴대전화 번호', /\b01[016789]-\d{3,4}-\d{4}\b/],
];

test('추적 파일에 비밀값·비밀번호 해시·휴대전화 번호가 없다', () => {
  const hits = [];
  for (const f of textFiles) {
    const s = read(f);
    for (const [name, re] of SECRET_PATTERNS) if (re.test(s)) hits.push(`${f}: ${name}`);
  }
  assert.deepEqual(hits, []);
});

test('새 창으로 여는 외부 링크는 noopener를 갖는다', () => {
  const bad = [];
  for (const f of textFiles.filter(f => /\.(html|js)$/.test(f))) {
    for (const tag of read(f).match(/<a\b[^>]*target=["']?_blank[^>]*>/gi) || []) {
      if (!/rel=["'][^"']*noopener/i.test(tag)) bad.push(`${f}: ${tag.slice(0, 80)}`);
    }
  }
  assert.deepEqual(bad, []);
});

// 비밀번호 관문 페이지는 서버가 내려주는 화면을 그리므로 별도 관리(현재 2개). 늘어나면 검토 후 목록에 추가.
const CSP_EXEMPT = new Set(['activity.html', 'design/index.html']);
test('최상위 화면 페이지는 CSP를 선언한다', () => {
  const pages = tracked.filter(f => /^[^/]+\.html$|^design\/index\.html$/.test(f));
  const missing = pages.filter(f => !CSP_EXEMPT.has(f) && !/http-equiv=["']Content-Security-Policy/i.test(read(f)));
  assert.deepEqual(missing, []);
});
