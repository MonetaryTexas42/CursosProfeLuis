-- 0051 · Cambio de contraseña disponible desde la base (SEC-03)
--
-- La Edge Function `complete-password-change` no está desplegada en los
-- proyectos actuales, así que el formulario de "Primer ingreso" devuelve
-- 404 y la alumna no puede crear su contraseña. Este RPC hace exactamente
-- lo mismo del lado del servidor: valida la política, cambia la contraseña
-- en Auth, limpia `must_change_password`, registra `password_changed_at` y
-- escribe la auditoría. El usuario siempre se identifica por `auth.uid()`.
--
-- Criterios de aceptación:
--   - Solo un usuario autenticado y activo puede cambiar SU contraseña.
--   - La contraseña debe tener 12..128 caracteres, minúscula, mayúscula y número.
--   - La bandera de cambio obligatorio solo se limpia si la contraseña cambió.
--
-- Rollback:
--   drop function if exists public.app_change_password(text);

create or replace function public.app_change_password(p_new_password text)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
set row_security = off
as $$
declare
  v_user_id uuid := auth.uid();
  v_forced boolean;
begin
  if v_user_id is null then
    raise exception 'No autenticado' using errcode = '42501';
  end if;

  select p.must_change_password into v_forced
    from public.profiles p
   where p.id = v_user_id and p.active;

  if not found then
    raise exception 'El perfil no existe o está inactivo' using errcode = '42501';
  end if;

  if p_new_password is null
     or length(p_new_password) < 12
     or length(p_new_password) > 128
     or p_new_password !~ '[a-z]'
     or p_new_password !~ '[A-Z]'
     or p_new_password !~ '[0-9]' then
    raise exception 'La contraseña debe tener entre 12 y 128 caracteres, con minúscula, mayúscula y número'
      using errcode = '22023';
  end if;

  update auth.users u
     set encrypted_password = extensions.crypt(p_new_password, extensions.gen_salt('bf', 10)),
         updated_at = now()
   where u.id = v_user_id;

  if not found then
    raise exception 'Usuario de autenticación no encontrado' using errcode = 'P0002';
  end if;

  update public.profiles p
     set must_change_password = false,
         password_changed_at = now(),
         updated_at = now()
   where p.id = v_user_id;

  insert into public.audit_log (actor_id, action, entity_type, entity_id, after)
  values (
    v_user_id,
    'profile.password_changed',
    'profile',
    v_user_id::text,
    jsonb_build_object('forced', coalesce(v_forced, false))
  );

  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function public.app_change_password(text) from public;
grant execute on function public.app_change_password(text) to authenticated;

comment on function public.app_change_password(text) is
  'Cambia la contraseña del usuario autenticado y limpia el cambio obligatorio.';
