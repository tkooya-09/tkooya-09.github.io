alter table studio_private.haida_history drop constraint haida_history_category_check,
 add constraint haida_history_category_check check (category in ('협약','정례회의','공동사업','대외협력','기타','업무보고'));
do $migration$
declare source text:=pg_get_functiondef('public.studio_haida(text,text,jsonb)'::regprocedure);
begin
 if strpos(source,$before$'대외협력','기타')$before$)=0 then raise exception 'Unexpected H-AIDA history definition'; end if;
 source:=replace(source,$before$'대외협력','기타')$before$,$after$'대외협력','기타','업무보고')$after$);
 if strpos(source,$before$h.version::text=payload->>'version';$before$)=0 then raise exception 'Unexpected H-AIDA history definition'; end if;
 source:=replace(source,$before$h.version::text=payload->>'version';$before$,$after$h.version::text=payload->>'version' AND (h.category='업무보고')=(coalesce(payload->>'category','')='업무보고');$after$);
 if strpos(source,$before$FROM studio_private.haida_history h),'[]'::jsonb),'password_set'$before$)=0 then raise exception 'Unexpected H-AIDA history definition'; end if;
 source:=replace(source,$before$FROM studio_private.haida_history h),'[]'::jsonb),'password_set'$before$,$after$FROM studio_private.haida_history h WHERE h.category<>'업무보고'),'[]'::jsonb),'reports',coalesce((SELECT jsonb_agg(to_jsonb(h) ORDER BY h.event_date,h.title,h.id) FROM studio_private.haida_history h WHERE h.category='업무보고'),'[]'::jsonb),'password_set'$after$);
 execute source;
end $migration$;