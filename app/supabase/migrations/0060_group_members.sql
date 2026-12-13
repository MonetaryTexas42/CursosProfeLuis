-- 0060 · Gestión de miembros de grupo (asignar/quitar) y lista con filtros
--
-- 1. Permite alumnos sin grupo (group_id nullable) para poder "quitar"
--    a un alumno de su grupo sin perderlo del concentrado.
-- 2. app_group_unassign_student: quita al alumno de su grupo actual.
-- 3. app_teacher_students: lista de alumnos del profesor (o admin) con
--    grupo y nombre, incluyendo a los que no tienen grupo, para poder
--    asignarlos desde la pestaña Grupos o filtrarlos en Alumnos.
--
-- Rollback:
--   drop function if exists public.app_teacher_students();
--   drop function if exists public.app_group_unassign_student(uuid);
--   update public.students set group_id = (select id from public.groups limit 1)
--     where group_id is null;
--   alter table public.students alter column group_id set not null;

alter table public.students alter column group_id drop not null;

create or replace function public.app_group_unassign_student(p_student_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
set row_security = off
as $$
declare
  v_group_id uuid;
begin
  if auth.uid() is null then
    raise exception 'No autenticado' using errcode = '42501';
  end if;

  select group_id into v_group_id
    from public.students
   where id = p_student_id;

  if v_group_id is null then
    return jsonb_build_object('student_id', p_student_id, 'group_id', null, 'assigned', false);
  end if;

  if not (public.app_is_admin() or public.app_is_teacher_of_group(v_group_id)) then
    raise exception 'Sin permiso para quitar a este alumno del grupo' using errcode = '42501';
  end if;

  update public.students
     set group_id = null,
         updated_at = now()
   where id = p_student_id;

  return jsonb_build_object('student_id', p_student_id, 'group_id', null, 'assigned', false);
end;
$$;

revoke all on function public.app_group_unassign_student(uuid) from public;
grant execute on function public.app_group_unassign_student(uuid) to authenticated;

create or replace function public.app_teacher_students()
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
    raise exception 'Sin permiso para ver alumnos' using errcode = '42501';
  end if;

  select coalesce(jsonb_agg(x order by x->>'groupName', x->>'studentCode'), '[]'::jsonb)
    into v_result
  from (
    select jsonb_build_object(
      'id', s.id,
      'profileId', s.profile_id,
      'studentCode', s.student_code,
      'fullName', p.full_name,
      'groupId', s.group_id,
      'groupName', g.name,
      'status', s.status
    ) as x
    from public.students s
    join public.profiles p on p.id = s.profile_id
    left join public.groups g on g.id = s.group_id
    where public.app_is_admin()
       or s.group_id is null
       or exists (
         select 1 from public.groups g2
          where g2.id = s.group_id and g2.teacher_id = auth.uid()
       )
  ) x;

  return v_result;
end;
$$;

revoke all on function public.app_teacher_students() from public;
grant execute on function public.app_teacher_students() to authenticated;

comment on function public.app_teacher_students() is
  'Alumnos visibles para el profesor (o admin): los de sus grupos y los que aún no tienen grupo, para poder asignarlos.';
