-- Remember only the two design workspaces. Never persist H-AIDA viewer credentials in the client.
create table studio_private.sia_design_devices (
 digest text primary key,
 credential_tag text not null,
 expires_at timestamptz not null
);
alter table studio_private.sia_design_devices enable row level security;
revoke all on studio_private.sia_design_devices from public, anon, authenticated;

create function public.sia_design_login(password text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare auth_result jsonb; device text; tag text;
begin
 auth_result:=public.studio_haida_login(password);
 if auth_result->>'access_token' is null then return auth_result; end if;
 delete from studio_private.haida_view_sessions where token_hash=encode(extensions.digest(auth_result->>'access_token','sha256'),'hex');
 select encode(extensions.digest(a.password_hash,'sha256'),'hex') into strict tag
 from studio_private.haida_access a where a.singleton;
 delete from studio_private.sia_design_devices where expires_at<=now() or credential_tag<>tag;
 device:='w_'||encode(extensions.gen_random_bytes(32),'hex');
 insert into studio_private.sia_design_devices values
 (encode(extensions.digest(device,'sha256'),'hex'),tag,now()+interval '30 days');
 return jsonb_build_object('device',device);
end $$;
revoke all on function public.sia_design_login(text) from public,anon,authenticated;
grant execute on function public.sia_design_login(text) to anon,authenticated;

create function public.sia_design_device(device_token text, workshop text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare h text; page text;
begin
 if device_token is null or device_token !~ '^w_[0-9a-f]{64}$' then return jsonb_build_object('error','forbidden'); end if;
 h:=encode(extensions.digest(device_token,'sha256'),'hex');
 if workshop='lock' then
  delete from studio_private.sia_design_devices d where d.digest=h;
  return jsonb_build_object('locked',true);
 end if;
 if workshop is null or workshop not in ('design','sculta','check') then return jsonb_build_object('error','forbidden'); end if;
 update studio_private.sia_design_devices d set expires_at=now()+interval '30 days'
 from studio_private.haida_access a where a.singleton and d.digest=h and d.expires_at>now()
 and d.credential_tag=encode(extensions.digest(a.password_hash,'sha256'),'hex');
 if not found then return jsonb_build_object('error','forbidden'); end if;
 if workshop='check' then return jsonb_build_object('valid',true); end if;
 select a.page_html into page from studio_private.workshop_assets a where a.slug=workshop;
 if page is null then return jsonb_build_object('error','not_found'); end if;
 return jsonb_build_object('html',page,'lifetime',2592000);
end $$;
revoke all on function public.sia_design_device(text,text) from public,anon,authenticated;
grant execute on function public.sia_design_device(text,text) to anon,authenticated;
