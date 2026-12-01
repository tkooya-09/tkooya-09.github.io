create table studio_private.activity_presentations (
 record_id uuid primary key references studio_private.records(id) on delete cascade,
 filename text not null,
 contents bytea not null
);
alter table studio_private.activity_presentations enable row level security;
revoke all on studio_private.activity_presentations from public,anon,authenticated;
CREATE OR REPLACE FUNCTION public.studio_private_gateway(session_token text, action text, payload jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE owner_key uuid; digest_key text; rec studio_private.records; rid uuid; k text;
BEGIN
 IF session_token IS NULL OR session_token !~ '^[a-f0-9]{64}$' THEN RETURN jsonb_build_object('error','forbidden'); END IF;
 digest_key:=encode(extensions.digest(session_token,'sha256'),'hex');
 SELECT s.principal INTO owner_key FROM challenge_security.password_sessions s
 JOIN challenge_security.admin_credentials c ON c.principal=s.principal AND c.name='primary'
 WHERE s.token_hash=digest_key AND s.created_at>now()-interval '30 minutes' AND s.last_seen_at>now()-interval '10 minutes' FOR UPDATE OF s;
 IF owner_key IS NULL THEN RETURN jsonb_build_object('error','forbidden'); END IF;
 UPDATE challenge_security.password_sessions SET last_seen_at=now() WHERE token_hash=digest_key;
 IF action='authorize' THEN RETURN jsonb_build_object('ok',true); END IF;
 IF action='list' THEN
  RETURN jsonb_build_object('records',coalesce((SELECT jsonb_agg((to_jsonb(r)-'owner_id'-'file_path') || jsonb_build_object('has_presentation',exists(select 1 from studio_private.activity_presentations ap where ap.record_id=r.id)) ORDER BY event_date DESC,created_at DESC) FROM
   (SELECT * FROM studio_private.records WHERE owner_id=owner_key ORDER BY event_date DESC,created_at DESC LIMIT 1000)r),'[]'::jsonb),
   'total',(SELECT count(*) FROM studio_private.records WHERE owner_id=owner_key));
 END IF;
 IF payload->>'id' IS NOT NULL AND payload->>'id'<>'' THEN
  rid:=(payload->>'id')::uuid;
  SELECT * INTO rec FROM studio_private.records WHERE id=rid AND owner_id=owner_key FOR UPDATE;
  IF NOT FOUND THEN RETURN jsonb_build_object('error','not_found'); END IF;
 END IF;
 IF action IN ('get','delete') THEN
  IF rid IS NULL THEN RETURN jsonb_build_object('error','invalid_request'); END IF;
  IF action='delete' THEN DELETE FROM studio_private.records WHERE id=rid AND owner_id=owner_key; END IF;
  RETURN to_jsonb(rec)-'owner_id';
 END IF;
 IF action<>'save' THEN RETURN jsonb_build_object('error','invalid_request'); END IF;
 k:=payload->>'kind';
 IF k IS NULL OR k NOT IN ('lecture','activity') OR (rid IS NOT NULL AND rec.kind<>k)
  OR coalesce(length(trim(payload->>'title')),0) NOT BETWEEN 1 AND 200
  OR coalesce(length(payload->>'category'),0)>80 OR coalesce(length(payload->>'organization'),0)>200
  OR coalesce(length(payload->>'content'),0)>20000 OR coalesce(length(payload->>'outcome'),0)>5000 OR coalesce(length(payload->>'next_action'),0)>5000
  OR payload->>'event_date' IS NULL
 THEN RETURN jsonb_build_object('error','invalid_request'); END IF;
 IF rid IS NULL THEN
  INSERT INTO studio_private.records(owner_id,kind,title,event_date,category,organization,content,outcome,next_action,file_path,file_name,file_size)
  VALUES(owner_key,k,trim(payload->>'title'),(payload->>'event_date')::date,coalesce(payload->>'category',''),coalesce(payload->>'organization',''),coalesce(payload->>'content',''),coalesce(payload->>'outcome',''),coalesce(payload->>'next_action',''),payload->>'file_path',payload->>'file_name',(payload->>'file_size')::bigint) RETURNING id INTO rid;
 ELSE
  UPDATE studio_private.records SET title=trim(payload->>'title'),event_date=(payload->>'event_date')::date,category=coalesce(payload->>'category',''),organization=coalesce(payload->>'organization',''),content=coalesce(payload->>'content',''),outcome=coalesce(payload->>'outcome',''),next_action=coalesce(payload->>'next_action',''),updated_at=now() WHERE id=rid AND owner_id=owner_key;
 END IF;
 RETURN jsonb_build_object('ok',true,'id',rid);
EXCEPTION WHEN invalid_text_representation OR datetime_field_overflow OR invalid_datetime_format THEN
 RETURN jsonb_build_object('error','invalid_request');
END;
$function$
;
create function public.studio_activity_presentation(session_token text, record_id uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare rec jsonb; attachment jsonb;
begin
 rec := public.studio_private_gateway(session_token,'get',jsonb_build_object('id',record_id));
 if rec ? 'error' then return rec; end if;
 select jsonb_build_object('filename',p.filename,'data',encode(p.contents,'base64')) into attachment
 from studio_private.activity_presentations p where p.record_id=(rec->>'id')::uuid;
 return coalesce(attachment,jsonb_build_object('error','not_found'));
end; $$;
revoke all on function public.studio_activity_presentation(text,uuid) from public;
grant execute on function public.studio_activity_presentation(text,uuid) to anon,authenticated;