-- 0050 · El profesorado también puede configurar los intentos globales
--
-- `settings` es de lectura/escritura exclusiva del admin (0003_rls). El
-- profesorado ya podía fijar intentos por grupo (0049), pero no leer ni
-- cambiar el tope global. Estos dos RPCs exponen SOLO ese parámetro y
-- comprueban `app_is_staff()` (admin o profesor), sin abrir el resto de
-- `settings`.
--
-- Criterios de aceptación:
--   - `app_get_final_exam_max_attempts()` devuelve el valor global actual.
--   - `app_set_final_exam_max_attempts(int)` lo actualiza; 0 = ilimitado.
--   - Ningún alumno puede leerlo ni escribirlo.
--
-- Rollback:
--   drop function if exists public.app_set_final_exam_max_attempts(integer);
--   drop function if exists public.app_get_final_exam_max_attempts();

create or replace function public.app_get_final_exam_max_attempts()
returns integer
language plpgsql
stable
security definer
set search_path = public, pg_temp
set row_security = off
as $$
begin
  if auth.uid() is null or not public.app_is_staff() then
    raise exception 'No tienes permiso para leer esta configuración' using errcode = '42501';
  end if;

  return greatest(
    coalesce(
      (select (value #>> '{}')::integer from public.settings
        where key = 'final_exam_spanish_max_attempts'),
      0
    ),
    0
  );
end;
$$;

revoke all on function public.app_get_final_exam_max_attempts() from public;
grant execute on function public.app_get_final_exam_max_attempts() to authenticated;

comment on function public.app_get_final_exam_max_attempts() is
  'Lee el tope global de intentos del examen final; solo admin o profesor.';

create or replace function public.app_set_final_exam_max_attempts(p_max_attempts integer)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
set row_security = off
as $$
begin
  if auth.uid() is null or not public.app_is_staff() then
    raise exception 'No tienes permiso para cambiar esta configuración' using errcode = '42501';
  end if;

  if p_max_attempts is null or p_max_attempts < 0 or p_max_attempts > 999 then
    raise exception 'Los intentos deben ser un número entero entre 0 (ilimitado) y 999'
      using errcode = '22023';
  end if;

  insert into public.settings (key, value, updated_by)
  values ('final_exam_spanish_max_attempts', to_jsonb(p_max_attempts), auth.uid())
  on conflict (key) do update
    set value = excluded.value,
        updated_by = excluded.updated_by,
        updated_at = now();

  return jsonb_build_object('maxAttempts', p_max_attempts);
end;
$$;

revoke all on function public.app_set_final_exam_max_attempts(integer) from public;
grant execute on function public.app_set_final_exam_max_attempts(integer) to authenticated;

comment on function public.app_set_final_exam_max_attempts(integer) is
  'Actualiza el tope global de intentos del examen final; solo admin o profesor.';
