-- 0052 · Reanudar un intento del examen final sin crear otro (EXAM-03)
--
-- Las respuestas ya se guardaban en `final_exam_answers` al hacer clic, pero
-- al recargar la página el frontend volvía al panel y "Comenzar" creaba una
-- sesión nueva. Esta RPC devuelve la sesión `in_progress` más reciente del
-- alumno con sus preguntas y respuestas ya registradas, sin borrar ni cerrar
-- nada. Las sesiones `in_progress` siguen sin contar para el límite de intentos.
--
-- Criterios de aceptación:
--   - Solo el alumno dueño puede reanudar SU sesión abierta.
--   - No revela la clave: devuelve selección y tiempo, nunca corrección.
--   - Si no hay sesión abierta, devuelve error sin insertar nada.
--
-- Rollback:
--   drop function if exists public.app_resume_final_exam();

create or replace function public.app_resume_final_exam()
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
set row_security = off
as $$
declare
  v_student_id uuid;
  v_session public.final_exam_sessions%rowtype;
  v_questions jsonb;
  v_answers jsonb;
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
    raise exception 'La cuenta no está vinculada a un alumno activo' using errcode = '42501';
  end if;

  select *
    into v_session
    from public.final_exam_sessions s
   where s.student_id = v_student_id
     and s.subject_id = 'espanol'
     and s.status = 'in_progress'
   order by s.started_at desc
   limit 1;

  if not found then
    raise exception 'No tienes un examen en curso' using errcode = 'P0002';
  end if;

  select jsonb_agg(jsonb_build_object(
           'id', q.id,
           'sectionKey', q.section_key,
           'sectionTitle', q.section_title,
           'position', q.position,
           'questionKey', q.question_key,
           'prompt', q.prompt,
           'options', q.options
         ) order by q.section_num, q.position)
    into v_questions
    from public.final_exam_questions q
   where q.session_id = v_session.id;

  select jsonb_agg(jsonb_build_object(
           'questionId', a.question_id,
           'selected', a.selected_index,
           'elapsed', coalesce(a.duration_ms, 0)
         ) order by q.section_num, q.position)
    into v_answers
    from public.final_exam_answers a
    join public.final_exam_questions q on q.id = a.question_id
   where a.session_id = v_session.id;

  return jsonb_build_object(
    'sessionId', v_session.id,
    'sections', coalesce(v_session.sections, '[]'::jsonb),
    'questions', coalesce(v_questions, '[]'::jsonb),
    'totalQuestions', v_session.total_questions,
    'answers', coalesce(v_answers, '[]'::jsonb),
    'startedAt', v_session.started_at,
    'answeredQuestions', v_session.answered_questions
  );
end;
$$;

revoke all on function public.app_resume_final_exam() from public;
grant execute on function public.app_resume_final_exam() to authenticated;

comment on function public.app_resume_final_exam() is
  'Devuelve la sesión in_progress más reciente del alumno con sus respuestas, sin crear ni borrar nada.';
