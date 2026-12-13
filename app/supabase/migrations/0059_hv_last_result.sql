-- 0059 · Habilidad Verbal: último resultado visible para el alumno
--
-- Extiende app_effective_hv_exam_status con el resultado de la última
-- sesión entregada (puntaje, aciertos, total y fecha), para que la
-- tarjeta del examen en el panel del alumno muestre "Último resultado"
-- igual que el examen final de Español.
--
-- Rollback: reemplazar la función por la versión de 0056.

create or replace function public.app_effective_hv_exam_status()
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
set row_security = off
as $$
declare
  v_student_id uuid;
  v_group_id uuid;
  v_enabled boolean;
  v_global_max int;
  v_group_max int;
  v_effective int;
  v_used int;
  v_in_progress uuid;
  v_bank jsonb;
  v_last record;
begin
  select s.id, s.group_id into v_student_id, v_group_id
    from public.students s
   where s.profile_id = auth.uid()
     and s.status = 'active'::public.student_status
   limit 1;

  v_bank := public.app_hv_exam_bank();
  v_enabled := coalesce((select (value #>> '{}')::boolean from public.settings where key = 'hv_exam_enabled'), false);
  v_global_max := greatest(0, coalesce((select (value #>> '{}')::int from public.settings where key = 'hv_exam_max_attempts'), 0));

  if v_group_id is not null then
    select coalesce(gec.max_attempts, 0) into v_group_max
      from public.group_exam_config gec
     where gec.group_id = v_group_id;
  end if;
  v_group_max := greatest(0, coalesce(v_group_max, 0));

  if v_global_max > 0 and v_group_max > 0 then
    v_effective := least(v_global_max, v_group_max);
  elsif v_global_max > 0 then
    v_effective := v_global_max;
  elsif v_group_max > 0 then
    v_effective := v_group_max;
  else
    v_effective := 0;
  end if;

  if v_student_id is null then
    return jsonb_build_object(
      'subject','habilidad-verbal','kind','habilidad_verbal','enabled',v_enabled,
      'maxAttempts',v_effective,'attemptsUsed',0,'attemptsRemaining',case when v_effective=0 then null else v_effective end,
      'sections', jsonb_array_length(v_bank->'sections'),
      'questions', jsonb_array_length(v_bank->'preguntas'),
      'inProgressSessionId', null,
      'lastScore', null, 'lastCorrectAnswers', null, 'lastTotalQuestions', null, 'lastFinishedAt', null
    );
  end if;

  select count(*)::int into v_used
    from public.hv_exam_sessions
   where student_id = v_student_id and status = 'completed';

  select id into v_in_progress
    from public.hv_exam_sessions
   where student_id = v_student_id and status = 'in_progress'
   order by started_at desc
   limit 1;

  select score, correct_answers, total_questions, finished_at into v_last
    from public.hv_exam_sessions
   where student_id = v_student_id and status = 'completed'
   order by finished_at desc nulls last
   limit 1;

  return jsonb_build_object(
    'subject','habilidad-verbal','kind','habilidad_verbal','enabled',v_enabled,
    'maxAttempts',v_effective,
    'attemptsUsed',v_used,
    'attemptsRemaining', case when v_effective=0 then null else greatest(v_effective - v_used, 0) end,
    'sections', jsonb_array_length(v_bank->'sections'),
    'questions', jsonb_array_length(v_bank->'preguntas'),
    'inProgressSessionId', v_in_progress,
    'lastScore', v_last.score,
    'lastCorrectAnswers', v_last.correct_answers,
    'lastTotalQuestions', v_last.total_questions,
    'lastFinishedAt', v_last.finished_at
  );
end;
$$;

revoke all on function public.app_effective_hv_exam_status() from public;
grant execute on function public.app_effective_hv_exam_status() to authenticated;
