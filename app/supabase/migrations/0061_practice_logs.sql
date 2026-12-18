-- 0061 · Registro de práctica en herramientas (lectura y matemáticas)
--
-- Las herramientas de práctica (lectura y matemáticas) reportan su
-- actividad al servidor: el alumno ve su práctica y el profesor puede
-- revisar quién practicó, en qué herramienta y cómo le fue.
--
-- Rollback:
--   drop function if exists public.app_teacher_practice_logs(int);
--   drop function if exists public.app_log_practice(text, text, jsonb, boolean);
--   drop table if exists public.practice_logs;

create table if not exists public.practice_logs (
  id bigint generated always as identity primary key,
  student_id uuid not null references public.students(id) on delete cascade,
  tool text not null check (tool in ('lectura', 'matematicas')),
  activity text not null,
  detail jsonb not null default '{}'::jsonb,
  is_correct boolean,
  created_at timestamptz not null default now()
);

create index if not exists practice_logs_student_idx
  on public.practice_logs (student_id, created_at desc);

alter table public.practice_logs enable row level security;

drop policy if exists practice_logs_select on public.practice_logs;
create policy practice_logs_select
on public.practice_logs for select to authenticated
using (
  student_id = public.app_student_id()
  or public.app_is_admin()
  or public.app_is_teacher_of_student(student_id)
);

revoke all on public.practice_logs from public, anon;
grant select on public.practice_logs to authenticated;

-- El alumno registra su propia práctica desde las herramientas.
create or replace function public.app_log_practice(
  p_tool text,
  p_activity text,
  p_detail jsonb default '{}'::jsonb,
  p_is_correct boolean default null
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
set row_security = off
as $$
declare
  v_student_id uuid;
  v_log_id bigint;
begin
  if auth.uid() is null then
    raise exception 'No autenticado' using errcode = '42501';
  end if;

  select s.id into v_student_id
    from public.students s
   where s.profile_id = auth.uid()
     and s.status = 'active'::public.student_status
   limit 1;

  if v_student_id is null then
    return jsonb_build_object('ok', false, 'reason', 'sin alumno vinculado');
  end if;

  if p_tool not in ('lectura', 'matematicas') then
    raise exception 'Herramienta inválida' using errcode = '22023';
  end if;

  insert into public.practice_logs (student_id, tool, activity, detail, is_correct)
  values (
    v_student_id,
    p_tool,
    nullif(btrim(coalesce(p_activity, '')), ''),
    coalesce(p_detail, '{}'::jsonb),
    p_is_correct
  )
  returning id into v_log_id;

  return jsonb_build_object('ok', true, 'id', v_log_id);
end;
$$;

revoke all on function public.app_log_practice(text, text, jsonb, boolean) from public;
grant execute on function public.app_log_practice(text, text, jsonb, boolean) to authenticated;

-- El profesor ve la práctica reciente de sus alumnas.
create or replace function public.app_teacher_practice_logs(p_limit int default 50)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
set row_security = off
as $$
declare
  v_result jsonb;
begin
  if auth.uid() is null then
    raise exception 'No autenticado' using errcode = '42501';
  end if;

  if not (public.app_is_admin() or exists (
    select 1 from public.groups g where g.teacher_id = auth.uid()
  )) then
    raise exception 'Sin permiso para ver la práctica' using errcode = '42501';
  end if;

  select coalesce(jsonb_agg(x order by x->>'createdAt' desc), '[]'::jsonb)
    into v_result
  from (
    select jsonb_build_object(
      'id', l.id,
      'studentId', l.student_id,
      'studentName', p.full_name,
      'studentCode', s.student_code,
      'groupName', g.name,
      'tool', l.tool,
      'activity', l.activity,
      'detail', l.detail,
      'isCorrect', l.is_correct,
      'createdAt', l.created_at
    ) as x
    from public.practice_logs l
    join public.students s on s.id = l.student_id
    join public.profiles p on p.id = s.profile_id
    left join public.groups g on g.id = s.group_id
    where public.app_is_admin()
       or exists (
         select 1 from public.groups g2
          where g2.id = s.group_id and g2.teacher_id = auth.uid()
       )
    order by l.created_at desc
    limit greatest(1, least(coalesce(p_limit, 50), 200))
  ) x;

  return v_result;
end;
$$;

revoke all on function public.app_teacher_practice_logs(int) from public;
grant execute on function public.app_teacher_practice_logs(int) to authenticated;

comment on table public.practice_logs is
  'Actividad de práctica en las herramientas (lectura y matemáticas).';
