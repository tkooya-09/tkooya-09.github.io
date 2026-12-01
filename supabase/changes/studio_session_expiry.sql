alter table challenge_security.password_sessions add column expires_at timestamptz;
update challenge_security.password_sessions set expires_at=least(created_at+interval '30 minutes',last_seen_at+interval '10 minutes') where expires_at is null;
alter table challenge_security.password_sessions alter column expires_at set default (now()+interval '12 hours'), alter column expires_at set not null;
alter table studio_private.haida_view_sessions add column expires_at timestamptz;
update studio_private.haida_view_sessions set expires_at=least(created_at+interval '30 minutes',last_seen_at+interval '10 minutes') where expires_at is null;
alter table studio_private.haida_view_sessions alter column expires_at set default (now()+interval '12 hours'), alter column expires_at set not null;
-- Preserve other RPC actions while updating the existing expiry predicates.
do $migration$
declare f regprocedure; original text; revised text;
begin
 foreach f in array array['public.studio_haida(text,text,jsonb)'::regprocedure,
 'public.studio_haida_login(text)'::regprocedure,
 'public.studio_password_admin(text,text,text,bigint,boolean,text,text,text)'::regprocedure,
 'public.studio_password_login(text)'::regprocedure,
 'public.studio_private_gateway(text,text,jsonb)'::regprocedure] loop
  original := pg_get_functiondef(f); revised := original;
  revised := replace(revised,$before$s.created_at>now()-interval '30 minutes' AND s.last_seen_at>now()-interval '10 minutes'$before$,$after$s.expires_at>now()$after$);
  revised := replace(revised,$before$created_at>now()-interval '30 minutes' AND last_seen_at>now()-interval '10 minutes'$before$,$after$expires_at>now()$after$);
  revised := replace(revised,$before$created_at<now()-interval '30 minutes' OR last_seen_at<now()-interval '10 minutes'$before$,$after$expires_at<=now()$after$);
  revised := replace(revised,$before$created_at<=now()-interval '30 minutes' OR last_seen_at<=now()-interval '10 minutes'$before$,$after$expires_at<=now()$after$);
  revised := replace(revised,$before$'expires_in',1800$before$,$after$'expires_in',43200$after$);
  if revised=original then raise exception 'Unexpected session definition for %',f; end if;
  execute revised;
 end loop;
end $migration$;
create function public.studio_session_expiry(session_token text)
returns timestamptz language plpgsql stable security definer set search_path='' as $$
declare deadline timestamptz; h text;
begin
 if session_token is null or session_token !~ '^(v_)?[0-9a-f]{64}$' then return null; end if;
 h:=encode(extensions.digest(session_token,'sha256'),'hex');
 if left(session_token,2)='v_' then
  select s.expires_at into deadline from studio_private.haida_view_sessions s where s.token_hash=h and s.expires_at>now();
 else
  select s.expires_at into deadline from challenge_security.password_sessions s join challenge_security.admin_credentials c on c.principal=s.principal and c.name='primary' where s.token_hash=h and s.expires_at>now();
 end if;
 return deadline;
end $$;
revoke all on function public.studio_session_expiry(text) from public;
grant execute on function public.studio_session_expiry(text) to anon,authenticated,service_role;