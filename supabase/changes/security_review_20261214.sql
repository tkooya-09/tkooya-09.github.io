-- 2026-12-14 보안 점검 반영(운영 DB에 적용 완료)
-- 챌린지 게시글 쓰기는 SECURITY DEFINER RPC로만 처리하므로 브라우저 역할의 직접 쓰기 권한을 회수한다.
-- 읽기(SELECT)는 RLS 정책 challenge_read_all(hidden_at IS NULL)로 유지된다.
REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER ON public.challenge_posts FROM anon, authenticated;

-- 같은 날 Edge Function judging-state(v5 → v6)를 410 응답 전용으로 교체했다.
-- 사유: 'name:<이름>' 인증값만으로 관리자, 'dept:N:admin'으로 부서 관리자가 되는 경로가 공개되어 있었음.
-- 심사 결과 데이터(public.hwaseong_judging_events)는 삭제하지 않았다.
-- 원본: tkooya-09/ai-hwaseong-judging 커밋 b95cb98^ 의 supabase/functions/judging-state
