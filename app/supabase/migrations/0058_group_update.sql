-- 0058 · Editar datos del grupo (nombre y nivel)
--
-- Permite al profesor (o administrador) actualizar nombre y nivel de su
-- grupo desde la pestaña Grupos. El horario ya se edita con
-- app_set_group_schedule (0047).
--
-- Rollback:
--   drop function if exists public.app_update_group(uuid, text, text);

create or replace function public.app_update_group(
  p_group_id uuid,
  p_name text default null,
  p_level text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
set row_security = off
as $$
declare
  v_name text;
  v_level text;
begin
  if auth.uid() is null then
    raise exception 'No autenticado' using errcode = '42501';
  end if;

  if not (public.app_is_admin() or public.app_is_teacher_of_group(p_group_id)) then
    raise exception 'Sin permiso para editar este grupo' using errcode = '42501';
  end if;

  v_name := nullif(btrim(coalesce(p_name, '')), '');
  if v_name is null then
    raise exception 'El nombre del grupo no puede quedar vacío' using errcode = '22023';
  end if;

  -- El nivel se asigna tal cual: vacío lo deja sin nivel.
  v_level := nullif(btrim(coalesce(p_level, '')), '');

  update public.groups
     set name = v_name,
         level = v_level,
         updated_at = now()
   where id = p_group_id;

  return jsonb_build_object('ok', true, 'groupId', p_group_id, 'name', v_name, 'level', v_level);
end;
$$;

revoke all on function public.app_update_group(uuid, text, text) from public;
grant execute on function public.app_update_group(uuid, text, text) to authenticated;
