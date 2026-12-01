CREATE TABLE studio_private.haida_access (
 singleton boolean PRIMARY KEY CHECK (singleton), password_hash text NOT NULL
);
CREATE TABLE studio_private.haida_view_sessions (
 token_hash text PRIMARY KEY, created_at timestamptz NOT NULL DEFAULT now(), last_seen_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE studio_private.haida_access ENABLE ROW LEVEL SECURITY;
ALTER TABLE studio_private.haida_view_sessions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON studio_private.haida_access,studio_private.haida_view_sessions FROM PUBLIC,anon,authenticated;

CREATE FUNCTION public.studio_haida_login(password text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE h text; token text;
BEGIN
 IF password IS NULL OR octet_length(password) NOT BETWEEN 1 AND 72 THEN RETURN jsonb_build_object('error','invalid_viewer_password'); END IF;
 IF NOT studio_visitors.allow_rate('haida:login:minute',10,60) OR NOT studio_visitors.allow_rate('haida:login:hour',60,3600) THEN RETURN jsonb_build_object('error','rate_limited'); END IF;
 SELECT password_hash INTO h FROM studio_private.haida_access WHERE singleton FOR SHARE;
 IF NOT FOUND THEN RETURN jsonb_build_object('error','haida_unconfigured'); END IF;
 IF extensions.crypt(password,h) IS DISTINCT FROM h THEN RETURN jsonb_build_object('error','invalid_viewer_password'); END IF;
 DELETE FROM studio_private.haida_view_sessions WHERE created_at<=now()-interval '30 minutes' OR last_seen_at<=now()-interval '10 minutes';
 token:='v_'||encode(extensions.gen_random_bytes(32),'hex');
 INSERT INTO studio_private.haida_view_sessions(token_hash) VALUES(encode(extensions.digest(token,'sha256'),'hex'));
 RETURN jsonb_build_object('access_token',token);
END; $$;
REVOKE ALL ON FUNCTION public.studio_haida_login(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.studio_haida_login(text) TO anon,authenticated;

CREATE OR REPLACE FUNCTION public.studio_haida(session_token text,action text,payload jsonb DEFAULT '{}'::jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE m date; k text:=payload->>'kind'; n text:=payload->>'filename'; bytes bytea; answer jsonb; viewer boolean:=left(session_token,2)='v_'; key_hash text; src studio_private.haida_documents%rowtype;
BEGIN
 IF viewer THEN
  IF session_token !~ '^v_[0-9a-f]{64}$' THEN RETURN jsonb_build_object('error','forbidden'); END IF;
  key_hash:=encode(extensions.digest(session_token,'sha256'),'hex');
  IF action='logout' THEN
   DELETE FROM studio_private.haida_view_sessions WHERE token_hash=key_hash;
   RETURN jsonb_build_object('ok',true);
  END IF;
  IF action IS NULL OR action NOT IN ('list','download') THEN RETURN jsonb_build_object('error','forbidden'); END IF;
  UPDATE studio_private.haida_view_sessions SET last_seen_at=now() WHERE token_hash=key_hash AND created_at>now()-interval '30 minutes' AND last_seen_at>now()-interval '10 minutes';
  IF NOT FOUND THEN RETURN jsonb_build_object('error','forbidden'); END IF;
 ELSIF public.studio_private_gateway(session_token,'authorize') IS DISTINCT FROM '{"ok":true}'::jsonb THEN
  RETURN jsonb_build_object('error','forbidden');
 END IF;
 IF action='set_password' THEN
  IF coalesce(length(payload->>'password'),0)<7 OR octet_length(payload->>'password')>72 THEN RETURN jsonb_build_object('error','password_length'); END IF;
  INSERT INTO studio_private.haida_access(singleton,password_hash) VALUES(true,extensions.crypt(payload->>'password',extensions.gen_salt('bf',12)))
  ON CONFLICT(singleton) DO UPDATE SET password_hash=excluded.password_hash;
  DELETE FROM studio_private.haida_view_sessions WHERE token_hash IS NOT NULL;
  RETURN jsonb_build_object('ok',true);
 END IF;
 IF action='list' THEN
  RETURN jsonb_build_object('password_set',exists(select 1 from studio_private.haida_access),'documents',coalesce((SELECT jsonb_agg(jsonb_build_object('month',to_char(meeting_month,'YYYY-MM'),'kind',kind,'filename',filename,'version',version) ORDER BY meeting_month DESC,kind) FROM studio_private.haida_documents),'[]'::jsonb));
 END IF;
 IF coalesce(payload->>'month','') !~ '^[1-9][0-9]{3}-(0[1-9]|1[0-2])$' OR k IS NULL OR k NOT IN ('plan','result') THEN RETURN jsonb_build_object('error','invalid_request'); END IF;
 m:=((payload->>'month')||'-01')::date;
 IF action='download' THEN
  SELECT jsonb_build_object('filename',filename,'data',encode(contents,'base64')) INTO answer FROM studio_private.haida_documents WHERE meeting_month=m AND kind=k;
  RETURN coalesce(answer,jsonb_build_object('error','not_found'));
 END IF;
 IF action IN ('delete','edit') THEN
  SELECT * INTO src FROM studio_private.haida_documents WHERE version::text=payload->>'version' FOR UPDATE;
  IF NOT FOUND THEN RETURN jsonb_build_object('error','document_changed'); END IF;
  IF action='delete' THEN
   IF src.meeting_month<>m OR src.kind<>k THEN RETURN jsonb_build_object('error','document_changed'); END IF;
   DELETE FROM studio_private.haida_documents WHERE meeting_month=m AND kind=k;
   RETURN jsonb_build_object('ok',true);
  END IF;
 END IF;
 IF action IS NULL OR action NOT IN ('save','edit') OR n IS NULL OR length(n) NOT BETWEEN 1 AND 255 OR n ~ '[[:cntrl:]/]' OR strpos(n,chr(92))>0 OR lower(n) !~ '[.](hwpx?|pdf|docx|pptx)$'
 THEN RETURN jsonb_build_object('error','invalid_request'); END IF;
 IF action='save' OR payload->>'data' IS NOT NULL THEN
  IF coalesce(length(payload->>'data'),0) NOT BETWEEN 4 AND 11184812 THEN RETURN jsonb_build_object('error','invalid_request'); END IF;
  bytes:=decode(payload->>'data','base64');
  IF octet_length(bytes) NOT BETWEEN 1 AND 8388608 THEN RETURN jsonb_build_object('error','invalid_request'); END IF;
 ELSIF lower(substring(n from '[.][^.]+$')) IS DISTINCT FROM lower(substring(src.filename from '[.][^.]+$')) THEN
  RETURN jsonb_build_object('error','extension_changed');
 END IF;
 IF action='edit' THEN
  UPDATE studio_private.haida_documents SET meeting_month=m,kind=k,filename=n,contents=coalesce(bytes,src.contents),version=gen_random_uuid()
   WHERE meeting_month=src.meeting_month AND kind=src.kind;
  RETURN jsonb_build_object('ok',true);
 END IF;
 IF payload->>'version' IS NULL THEN
  INSERT INTO studio_private.haida_documents(meeting_month,kind,filename,contents) VALUES(m,k,n,bytes) ON CONFLICT DO NOTHING;
 ELSE
  UPDATE studio_private.haida_documents SET filename=n,contents=bytes,version=gen_random_uuid() WHERE meeting_month=m AND kind=k AND version::text=payload->>'version';
 END IF;
 IF NOT FOUND THEN RETURN jsonb_build_object('error','document_changed'); END IF;
 RETURN jsonb_build_object('ok',true);
EXCEPTION WHEN unique_violation THEN RETURN jsonb_build_object('error','slot_taken');
 WHEN invalid_parameter_value THEN RETURN jsonb_build_object('error','invalid_request');
END; $$;
