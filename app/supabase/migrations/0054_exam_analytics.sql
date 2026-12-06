-- 0054 · Analítica de exámenes para el panel del profesor
--
-- El profesor necesita ver, por alumno: estado (en curso / calificado),
-- puntaje, aciertos y desglose por sección/tema. El desglose requiere la
-- clave de respuestas (final_exam_key), que no tiene grants. Esta RPC es
-- SECURITY DEFINER y solo la puede llamar un profesor para SUS alumnos.
--
-- Rollback:
--   drop function if exists public.app_teacher_exam_analytics(text);

create or replace function public.app_teacher_exam_analytics(p_subject_id text default 'espanol')
returns jsonb
language plpgsql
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
    raise exception 'Sin permiso para ver analítica de exámenes' using errcode = '42501';
  end if;

  select coalesce(jsonb_agg(x order by x->>'group_name', x->>'student_code'), '[]'::jsonb)
    into v_result
  from (
    select jsonb_build_object(
      'studentId', s.id,
      'studentCode', s.student_code,
      'studentName', p.full_name,
      'groupId', g.id,
      'groupName', g.name,
      'sessionId', ses.id,
      'status', ses.status,
      'score', ses.score,
      'correctAnswers', ses.correct_answers,
      'totalQuestions', ses.total_questions,
      'answeredQuestions', ses.answered_questions,
      'durationMs', ses.duration_ms,
      'startedAt', ses.started_at,
      'finishedAt', ses.finished_at,
      'topics', coalesce(t2.topics, '[]'::jsonb)
    ) as x
    from public.students s
    join public.profiles p on p.id = s.profile_id
    join public.groups g on g.id = s.group_id
    left join lateral (
      select *
        from public.final_exam_sessions fes
       where fes.student_id = s.id
         and fes.subject_id = p_subject_id
       order by fes.started_at desc
       limit 1
    ) ses on true
    left join lateral (
      select coalesce(jsonb_agg(t order by t->>'sectionNum'), '[]'::jsonb) as topics
      from (
        select jsonb_build_object(
          'sectionKey', q.section_key,
          'sectionTitle', q.section_title,
          'sectionNum', min(q.section_num),
          'correct', count(*) filter (where a.selected_index = k.correct_index)::int,
          'total', count(*)::int
        ) as t
          from public.final_exam_questions q
          join public.final_exam_key k on k.question_id = q.id
          left join public.final_exam_answers a on a.question_id = q.id
         where q.session_id = ses.id
         group by q.section_key, q.section_title
      ) t
    ) t2 on true
    where g.teacher_id = auth.uid()
  ) x;

  return v_result;
end;
$$;

revoke all on function public.app_teacher_exam_analytics(text) from public;
grant execute on function public.app_teacher_exam_analytics(text) to authenticated;

comment on function public.app_teacher_exam_analytics(text) is
  'Analítica del examen por alumno (estado, puntaje y desglose por sección) para el profesor del grupo.';
