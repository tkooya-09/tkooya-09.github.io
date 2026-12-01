CREATE TABLE studio_private.haida_documents (
 meeting_month date NOT NULL CHECK (extract(day from meeting_month)=1),
 kind text NOT NULL CHECK (kind IN ('plan','result')),
 filename text NOT NULL CHECK (length(filename) BETWEEN 1 AND 255),
 contents bytea NOT NULL CHECK (octet_length(contents) BETWEEN 1 AND 8388608),
 version uuid NOT NULL DEFAULT gen_random_uuid(),
 PRIMARY KEY (meeting_month,kind)
);
ALTER TABLE studio_private.haida_documents ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON studio_private.haida_documents FROM PUBLIC,anon,authenticated;

CREATE FUNCTION public.studio_haida(session_token text,action text,payload jsonb DEFAULT '{}'::jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE m date; k text:=payload->>'kind'; n text:=payload->>'filename'; bytes bytea; answer jsonb;
BEGIN
 IF public.studio_private_gateway(session_token,'authorize') IS DISTINCT FROM '{"ok":true}'::jsonb THEN RETURN jsonb_build_object('error','forbidden'); END IF;
 IF action='list' THEN
  RETURN jsonb_build_object('documents',coalesce((SELECT jsonb_agg(jsonb_build_object('month',to_char(meeting_month,'YYYY-MM'),'kind',kind,'filename',filename,'version',version) ORDER BY meeting_month DESC,kind) FROM studio_private.haida_documents),'[]'::jsonb));
 END IF;
 IF coalesce(payload->>'month','') !~ '^[1-9][0-9]{3}-(0[1-9]|1[0-2])$' OR k IS NULL OR k NOT IN ('plan','result') THEN RETURN jsonb_build_object('error','invalid_request'); END IF;
 m:=((payload->>'month')||'-01')::date;
 IF action='download' THEN
  SELECT jsonb_build_object('filename',filename,'data',encode(contents,'base64')) INTO answer FROM studio_private.haida_documents WHERE meeting_month=m AND kind=k;
  RETURN coalesce(answer,jsonb_build_object('error','not_found'));
 END IF;
 IF action IS DISTINCT FROM 'save' OR n IS NULL OR length(n) NOT BETWEEN 1 AND 255 OR n ~ '[[:cntrl:]/]' OR strpos(n,chr(92))>0 OR lower(n) !~ '[.](hwpx?|pdf|docx|pptx)$'
    OR coalesce(length(payload->>'data'),0) NOT BETWEEN 4 AND 11184812 THEN RETURN jsonb_build_object('error','invalid_request'); END IF;
 bytes:=decode(payload->>'data','base64');
 IF octet_length(bytes) NOT BETWEEN 1 AND 8388608 THEN RETURN jsonb_build_object('error','invalid_request'); END IF;
 IF payload->>'version' IS NULL THEN
  INSERT INTO studio_private.haida_documents(meeting_month,kind,filename,contents) VALUES(m,k,n,bytes) ON CONFLICT DO NOTHING;
 ELSE
  UPDATE studio_private.haida_documents SET filename=n,contents=bytes,version=gen_random_uuid() WHERE meeting_month=m AND kind=k AND version::text=payload->>'version';
 END IF;
 IF NOT FOUND THEN RETURN jsonb_build_object('error','document_changed'); END IF;
 RETURN jsonb_build_object('ok',true);
EXCEPTION WHEN invalid_parameter_value THEN RETURN jsonb_build_object('error','invalid_request');
END; $$;
REVOKE ALL ON FUNCTION public.studio_haida(text,text,jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.studio_haida(text,text,jsonb) TO anon,authenticated;

CREATE FUNCTION public.studio_change_password(session_token text,current_password text,new_password text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE h text; owner_id uuid;
BEGIN
 IF public.studio_private_gateway(session_token,'authorize') IS DISTINCT FROM '{"ok":true}'::jsonb THEN RETURN jsonb_build_object('error','forbidden'); END IF;
 IF current_password IS NULL OR octet_length(current_password) NOT BETWEEN 1 AND 72 OR new_password IS NULL OR length(new_password)<7 OR octet_length(new_password)>72 THEN RETURN jsonb_build_object('error','password_length'); END IF;
 IF NOT studio_visitors.allow_rate('admin:password-change',5,300) THEN RETURN jsonb_build_object('error','rate_limited'); END IF;
 SELECT password_hash,principal INTO h,owner_id FROM challenge_security.admin_credentials WHERE name='primary' FOR UPDATE;
 IF h IS NULL OR extensions.crypt(current_password,h) IS DISTINCT FROM h THEN RETURN jsonb_build_object('error','invalid_credentials'); END IF;
 UPDATE challenge_security.admin_credentials SET password_hash=extensions.crypt(new_password,extensions.gen_salt('bf',12)) WHERE name='primary';
 DELETE FROM challenge_security.password_sessions WHERE principal=owner_id;
 RETURN jsonb_build_object('ok',true);
END; $$;
REVOKE ALL ON FUNCTION public.studio_change_password(text,text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.studio_change_password(text,text,text) TO anon,authenticated;
