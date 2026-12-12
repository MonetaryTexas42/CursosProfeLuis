-- 0057 · Analítica de exámenes: incluye Habilidad Verbal
--
-- Extiende app_teacher_exam_analytics (0054/0055) para incluir las
-- sesiones del examen de Habilidad Verbal (kind = 'habilidad') con su
-- desglose por tema y tiempos por sección, igual que final y lectura.
--
-- Rollback: reemplazar por la versión de 0055.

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

  select coalesce(jsonb_agg(x order by x->>'group_name', x->>'student_code', x->>'kind'), '[]'::jsonb)
    into v_result
  from (
    select jsonb_build_object(
      'studentId', s.id,
      'studentCode', s.student_code,
      'studentName', p.full_name,
      'groupId', g.id,
      'groupName', g.name,
      'kind', ses.kind,
      'examLabel', ses.exam_label,
      'sessionId', ses.id,
      'status', ses.status,
      'score', ses.score,
      'correctAnswers', ses.correct_answers,
      'totalQuestions', ses.total_questions,
      'answeredQuestions', ses.answered_questions,
      'durationMs', ses.duration_ms,
      'startedAt', ses.started_at,
      'finishedAt', ses.finished_at,
      'topics', coalesce(t2.topics, t4.topics, t6.topics, '[]'::jsonb),
      'sectionTimes', coalesce(t3.section_times, t5.section_times, t7.section_times, '[]'::jsonb)
    ) as x    from public.students s
    join public.profiles p on p.id = s.profile_id
    join public.groups g on g.id = s.group_id
    left join lateral (
      select * from (
        select 'final'::text as kind, 'Examen final'::text as exam_label, id, student_id, subject_id,
               status, score, correct_answers, total_questions, answered_questions, duration_ms,
               started_at, finished_at
          from public.final_exam_sessions fes
         where fes.student_id = s.id and fes.subject_id = p_subject_id
        union all
        select 'reading'::text, 'Lectura y comprensión'::text, id, student_id, subject_id,
               status, score, correct_answers, total_questions, answered_questions, duration_ms,
               started_at, finished_at
          from public.reading_exam_sessions res2
         where res2.student_id = s.id and res2.subject_id = p_subject_id
        union all
        select 'habilidad'::text, 'Habilidad Verbal'::text, id, student_id, subject_id,
               status, score, correct_answers, total_questions, answered_questions, duration_ms,
               started_at, finished_at
          from public.hv_exam_sessions hvs
         where hvs.student_id = s.id and hvs.subject_id = p_subject_id
      ) u
      order by u.started_at desc nulls last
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
         where q.session_id = ses.id and ses.kind = 'final'
         group by q.section_key, q.section_title
      ) t
    ) t2 on true
    left join lateral (
      select coalesce(jsonb_agg(t order by t->>'sectionNum'), '[]'::jsonb) as section_times
      from (
        select jsonb_build_object(
          'sectionKey', q.section_key,
          'sectionTitle', q.section_title,
          'sectionNum', min(q.section_num),
          'durationMs', coalesce(sum(a.duration_ms), 0)::bigint,
          'correct', count(*) filter (where a.selected_index = k.correct_index)::int,
          'total', count(*)::int
        ) as t
          from public.final_exam_questions q
          join public.final_exam_key k on k.question_id = q.id
          left join public.final_exam_answers a on a.question_id = q.id
         where q.session_id = ses.id and ses.kind = 'final'
         group by q.section_key, q.section_title
      ) t
    ) t3 on true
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
          from public.reading_exam_questions q
          join public.reading_exam_key k on k.question_id = q.id
          left join public.reading_exam_answers a on a.question_id = q.id
         where q.session_id = ses.id and ses.kind = 'reading'
         group by q.section_key, q.section_title
      ) t
    ) t4 on true
    left join lateral (
      select coalesce(jsonb_agg(t order by t->>'sectionNum'), '[]'::jsonb) as section_times
      from (
        select jsonb_build_object(
          'sectionKey', q.section_key,
          'sectionTitle', q.section_title,
          'sectionNum', min(q.section_num),
          'durationMs', coalesce(sum(a.duration_ms), 0)::bigint,
          'correct', count(*) filter (where a.selected_index = k.correct_index)::int,
          'total', count(*)::int
        ) as t
          from public.reading_exam_questions q
          join public.reading_exam_key k on k.question_id = q.id
          left join public.reading_exam_answers a on a.question_id = q.id
         where q.session_id = ses.id and ses.kind = 'reading'
         group by q.section_key, q.section_title
      ) t
    ) t5 on true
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
          from public.hv_exam_questions q
          join public.hv_exam_key k on k.question_id = q.id
          left join public.hv_exam_answers a on a.question_id = q.id
         where q.session_id = ses.id and ses.kind = 'habilidad'
         group by q.section_key, q.section_title
      ) t
    ) t6 on true
    left join lateral (
      select coalesce(jsonb_agg(t order by t->>'sectionNum'), '[]'::jsonb) as section_times
      from (
        select jsonb_build_object(
          'sectionKey', q.section_key,
          'sectionTitle', q.section_title,
          'sectionNum', min(q.section_num),
          'durationMs', coalesce(sum(a.duration_ms), 0)::bigint,
          'correct', count(*) filter (where a.selected_index = k.correct_index)::int,
          'total', count(*)::int
        ) as t
          from public.hv_exam_questions q
          join public.hv_exam_key k on k.question_id = q.id
          left join public.hv_exam_answers a on a.question_id = q.id
         where q.session_id = ses.id and ses.kind = 'habilidad'
         group by q.section_key, q.section_title
      ) t
    ) t7 on true
    where g.teacher_id = auth.uid()
  ) x;

  return v_result;
end;
$$;

revoke all on function public.app_teacher_exam_analytics(text) from public;
grant execute on function public.app_teacher_exam_analytics(text) to authenticated;

comment on function public.app_teacher_exam_analytics(text) is
  'Analítica de exámenes (final, lectura y habilidad verbal) por alumno: estado, puntaje, desglose por tema y tiempo por sección. Solo el profesor del grupo.';
