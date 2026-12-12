-- 0056 · Examen de Habilidad Verbal (ECOEMS) — 30 reactivos
--
-- Examen de Habilidad Verbal: 14 preguntas de comprensión de lectura
-- (textos breves) + 16 reactivos "tipo examen" ECOEMS (6 analogías,
-- 6 sinónimos y 4 antónimos). Banco fijo (curado en frontend), igual
-- que el examen de lectura. El alumno lo contesta en plataforma y el
-- profesor ve sesiones y puntajes en la analítica (migración 0057).
--
-- Rollback:
--   drop function if exists public.app_resume_hv_exam();
--   drop function if exists public.app_finish_hv_exam(uuid);
--   drop function if exists public.app_answer_hv_exam(uuid, bigint, int, int);
--   drop function if exists public.app_start_hv_exam();
--   drop function if exists public.app_effective_hv_exam_status();
--   drop function if exists public.app_hv_exam_status();
--   drop function if exists public.app_hv_exam_bank();
--   drop table if exists public.hv_exam_answers;
--   drop table if exists public.hv_exam_key;
--   drop table if exists public.hv_exam_questions;
--   drop table if exists public.hv_exam_sessions;
--   delete from public.settings where key in ('hv_exam_enabled','hv_exam_max_attempts');

insert into public.settings (key, value)
values
  ('hv_exam_enabled', 'true'::jsonb),
  ('hv_exam_max_attempts', '0'::jsonb)
on conflict (key) do nothing;

create table if not exists public.hv_exam_sessions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  subject_id text not null default 'habilidad-verbal' references public.subjects(id),
  status text not null default 'in_progress' check (status in ('in_progress', 'completed')),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  total_questions int not null default 0 check (total_questions >= 0),
  answered_questions int not null default 0 check (answered_questions >= 0),
  correct_answers int not null default 0 check (correct_answers >= 0),
  score numeric(6,2),
  duration_ms bigint,
  sections jsonb not null default '[]'::jsonb,
  check (finished_at is null or finished_at >= started_at),
  check (score is null or (score >= 0 and score <= 100))
);

create index if not exists hv_exam_sessions_student_idx
  on public.hv_exam_sessions (student_id, started_at desc);

create table if not exists public.hv_exam_questions (
  id bigserial primary key,
  session_id uuid not null references public.hv_exam_sessions(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  section_key text not null,
  section_title text not null,
  section_num int not null,
  position int not null,
  question_key text not null,
  prompt text not null,
  support_text text,
  options jsonb not null,
  unique (session_id, question_key)
);

create index if not exists hv_exam_questions_session_idx
  on public.hv_exam_questions (session_id, section_num, position);

create table if not exists public.hv_exam_key (
  question_id bigint primary key
    references public.hv_exam_questions(id) on delete cascade,
  correct_index int not null check (correct_index >= 0),
  explanation text
);

create table if not exists public.hv_exam_answers (
  question_id bigint primary key
    references public.hv_exam_questions(id) on delete cascade,
  session_id uuid not null references public.hv_exam_sessions(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  selected_index int,
  duration_ms int not null default 0 check (duration_ms >= 0),
  answered_at timestamptz,
  check (selected_index is null or selected_index >= 0)
);

create index if not exists hv_exam_answers_session_idx
  on public.hv_exam_answers (session_id);

alter table public.hv_exam_sessions enable row level security;
alter table public.hv_exam_questions enable row level security;
alter table public.hv_exam_answers enable row level security;
alter table public.hv_exam_key enable row level security;

drop policy if exists hv_exam_sessions_select on public.hv_exam_sessions;
create policy hv_exam_sessions_select
on public.hv_exam_sessions for select to authenticated
using (
  student_id = public.app_student_id()
  or public.app_is_admin()
  or public.app_is_teacher_of_student(student_id)
);

drop policy if exists hv_exam_questions_select on public.hv_exam_questions;
create policy hv_exam_questions_select
on public.hv_exam_questions for select to authenticated
using (
  student_id = public.app_student_id()
  or public.app_is_admin()
  or public.app_is_teacher_of_student(student_id)
);

drop policy if exists hv_exam_answers_select on public.hv_exam_answers;
create policy hv_exam_answers_select
on public.hv_exam_answers for select to authenticated
using (
  student_id = public.app_student_id()
  or public.app_is_admin()
  or public.app_is_teacher_of_student(student_id)
);

revoke all on public.hv_exam_sessions, public.hv_exam_questions,
  public.hv_exam_answers, public.hv_exam_key from public, anon;
revoke all on public.hv_exam_key from authenticated;
grant select on public.hv_exam_sessions, public.hv_exam_questions,
  public.hv_exam_answers to authenticated;

comment on table public.hv_exam_sessions is
  'Sesiones del examen de Habilidad Verbal (banco fijo de 30 reactivos).';
comment on table public.hv_exam_key is
  'Respuestas correctas del examen de Habilidad Verbal. Sin grants: solo RPCs.';

-- Banco fijo (secciones + preguntas) como constante.
create or replace function public.app_hv_exam_bank()
returns jsonb
language sql
immutable
as $$
  select jsonb_build_object(
    'sections', '[
      {"id":"hv-u01","num":1,"titulo":"Comprensión de lectura","preguntas":14},
      {"id":"hv-u02","num":2,"titulo":"Analogías entre palabras","preguntas":6},
      {"id":"hv-u03","num":3,"titulo":"Palabras con significado similar","preguntas":6},
      {"id":"hv-u04","num":4,"titulo":"Palabras con significado opuesto","preguntas":4}
    ]'::jsonb,
    'preguntas', $preguntas$[
      {"id":"hv-01","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"En México se generan alrededor de 120 mil toneladas de residuos plásticos al día, pero apenas una fracción se recicla. Las campañas de separación en escuelas y mercados lograron que el reciclaje creciera 23% el año pasado. Los especialistas explican que el problema no es solo recolectar el plástico: también hay que limpiarlo, clasificarlo y encontrar quién lo compre para transformarlo. Por eso, dicen, reciclar no es el primer paso, sino el último: lo primero es reducir el consumo y reutilizar los envases. Sin embargo, reconocen que cada botella separada correctamente cuenta, porque evita que el material termine enterrado o flotando en ríos y mares.","prompt":"1. La idea principal del texto es que…","options":["el reciclaje de plásticos creció 23% gracias a las escuelas y los mercados","reciclar ayuda, pero la prioridad es reducir el consumo y reutilizar los envases","México produce demasiadas botellas de plástico al día y no sabe qué hacer con ellas","los especialistas prohíben enterrar el plástico porque contamina ríos y mares"],"correctIndex":1,"explanation":"El texto reconoce el avance del reciclaje, pero concluye que lo primero es reducir y reutilizar; reciclar es el último paso."},
      {"id":"hv-02","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"En México se generan alrededor de 120 mil toneladas de residuos plásticos al día, pero apenas una fracción se recicla. Las campañas de separación en escuelas y mercados lograron que el reciclaje creciera 23% el año pasado. Los especialistas explican que el problema no es solo recolectar el plástico: también hay que limpiarlo, clasificarlo y encontrar quién lo compre para transformarlo. Por eso, dicen, reciclar no es el primer paso, sino el último: lo primero es reducir el consumo y reutilizar los envases. Sin embargo, reconocen que cada botella separada correctamente cuenta, porque evita que el material termine enterrado o flotando en ríos y mares.","prompt":"2. Según el texto, ¿cuánto creció el reciclaje el año pasado?","options":["Un 23%","Un 32%","Un 12%","Un 30%"],"correctIndex":0,"explanation":"El texto indica de manera literal: «el reciclaje creciera 23% el año pasado»."},
      {"id":"hv-03","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"En México se generan alrededor de 120 mil toneladas de residuos plásticos al día, pero apenas una fracción se recicla. Las campañas de separación en escuelas y mercados lograron que el reciclaje creciera 23% el año pasado. Los especialistas explican que el problema no es solo recolectar el plástico: también hay que limpiarlo, clasificarlo y encontrar quién lo compre para transformarlo. Por eso, dicen, reciclar no es el primer paso, sino el último: lo primero es reducir el consumo y reutilizar los envases. Sin embargo, reconocen que cada botella separada correctamente cuenta, porque evita que el material termine enterrado o flotando en ríos y mares.","prompt":"3. ¿Por qué dicen los especialistas que reciclar es el último paso?","options":["Porque primero hay que comprar más plástico para que el proceso funcione","Porque el plástico debe limpiarse, clasificarse y venderse, y antes conviene reducir y reutilizar","Porque las escuelas no tienen botes suficientes para separar la basura","Porque enterrar el plástico es más rápido y barato que reciclarlo"],"correctIndex":1,"explanation":"El texto explica que reciclar exige limpiar, clasificar y vender el material; por eso la primera opción es reducir y reutilizar."},
      {"id":"hv-04","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"En México se generan alrededor de 120 mil toneladas de residuos plásticos al día, pero apenas una fracción se recicla. Las campañas de separación en escuelas y mercados lograron que el reciclaje creciera 23% el año pasado. Los especialistas explican que el problema no es solo recolectar el plástico: también hay que limpiarlo, clasificarlo y encontrar quién lo compre para transformarlo. Por eso, dicen, reciclar no es el primer paso, sino el último: lo primero es reducir el consumo y reutilizar los envases. Sin embargo, reconocen que cada botella separada correctamente cuenta, porque evita que el material termine enterrado o flotando en ríos y mares.","prompt":"4. En la frase «cada botella separada correctamente cuenta», la palabra cuenta significa que…","options":["las botellas se deben contar una por una antes de tirarlas","solo las botellas grandes valen la pena para el reciclaje","cada acción individual suma y tiene valor para evitar que el plástico contamine","las botellas separadas se venden a mejor precio en los mercados"],"correctIndex":2,"explanation":"En contexto, «cuenta» quiere decir que cada pequeña acción importa, porque evita que el material termine en ríos o mares."},
      {"id":"hv-05","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"Aprender un segundo idioma no es un lujo: es una ventaja que se acumula con los años. Quien estudia una lengua extranjera no solo memoriza palabras; entrena la atención, porque debe distinguir sonidos y estructuras nuevas, y ejercita la memoria al asociar significados. Varios estudios señalan que los bilingües resuelven mejor ciertos problemas que exigen concentración y flexibilidad mental. Algunos dirán que las aplicaciones traducen todo y que ya no hace falta esforzarse. Pero traducir no es lo mismo que pensar en otro idioma: quien solo traduce entiende el mensaje, pero no la cultura ni los matices que trae consigo. Además, en un mundo conectado, el idioma abre puertas laborales y académicas que ninguna aplicación puede abrir por sí sola. No se trata de dominar veinte lenguas, sino de abrir la mente a otras formas de nombrar el mundo.","prompt":"5. ¿Cuál es la tesis principal del texto?","options":["Las aplicaciones de traducción hacen innecesario estudiar otros idiomas","Aprender un idioma entrena la mente y abre oportunidades que la traducción no da","Es necesario dominar veinte lenguas para tener éxito en el mundo actual","Los bilingües tienen mejor memoria que las demás personas"],"correctIndex":1,"explanation":"El texto sostiene que estudiar un idioma entrena atención y memoria, y abre puertas laborales y académicas que traducir no puede abrir."},
      {"id":"hv-06","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"Aprender un segundo idioma no es un lujo: es una ventaja que se acumula con los años. Quien estudia una lengua extranjera no solo memoriza palabras; entrena la atención, porque debe distinguir sonidos y estructuras nuevas, y ejercita la memoria al asociar significados. Varios estudios señalan que los bilingües resuelven mejor ciertos problemas que exigen concentración y flexibilidad mental. Algunos dirán que las aplicaciones traducen todo y que ya no hace falta esforzarse. Pero traducir no es lo mismo que pensar en otro idioma: quien solo traduce entiende el mensaje, pero no la cultura ni los matices que trae consigo. Además, en un mundo conectado, el idioma abre puertas laborales y académicas que ninguna aplicación puede abrir por sí sola. No se trata de dominar veinte lenguas, sino de abrir la mente a otras formas de nombrar el mundo.","prompt":"6. ¿Qué argumento usa el autor contra quienes dicen que las aplicaciones ya traducen todo?","options":["Que las aplicaciones son caras y no todos pueden pagarlas","Que traducir no es lo mismo que pensar en el idioma, porque se pierden la cultura y los matices","Que las aplicaciones traducen mal los textos largos y confunden al lector","Que usar aplicaciones en clase está prohibido en la mayoría de las escuelas"],"correctIndex":1,"explanation":"El texto distingue entre traducir (entender el mensaje) y pensar en otro idioma (captar matices y cultura)."},
      {"id":"hv-07","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"Aprender un segundo idioma no es un lujo: es una ventaja que se acumula con los años. Quien estudia una lengua extranjera no solo memoriza palabras; entrena la atención, porque debe distinguir sonidos y estructuras nuevas, y ejercita la memoria al asociar significados. Varios estudios señalan que los bilingües resuelven mejor ciertos problemas que exigen concentración y flexibilidad mental. Algunos dirán que las aplicaciones traducen todo y que ya no hace falta esforzarse. Pero traducir no es lo mismo que pensar en otro idioma: quien solo traduce entiende el mensaje, pero no la cultura ni los matices que trae consigo. Además, en un mundo conectado, el idioma abre puertas laborales y académicas que ninguna aplicación puede abrir por sí sola. No se trata de dominar veinte lenguas, sino de abrir la mente a otras formas de nombrar el mundo.","prompt":"7. ¿Qué evidencia menciona el texto a favor de aprender idiomas?","options":["Encuestas sobre estudiantes que viajan al extranjero","Estudios que señalan que los bilingües resuelven mejor ciertos problemas de concentración y flexibilidad mental","Cifras de empleos mejor pagados en empresas de tecnología","Testimonios de profesores de lenguas en universidades públicas"],"correctIndex":1,"explanation":"El único dato concreto que aporta el texto son los estudios sobre bilingües y su mejor desempeño en problemas que exigen concentración y flexibilidad."},
      {"id":"hv-08","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"Aprender un segundo idioma no es un lujo: es una ventaja que se acumula con los años. Quien estudia una lengua extranjera no solo memoriza palabras; entrena la atención, porque debe distinguir sonidos y estructuras nuevas, y ejercita la memoria al asociar significados. Varios estudios señalan que los bilingües resuelven mejor ciertos problemas que exigen concentración y flexibilidad mental. Algunos dirán que las aplicaciones traducen todo y que ya no hace falta esforzarse. Pero traducir no es lo mismo que pensar en otro idioma: quien solo traduce entiende el mensaje, pero no la cultura ni los matices que trae consigo. Además, en un mundo conectado, el idioma abre puertas laborales y académicas que ninguna aplicación puede abrir por sí sola. No se trata de dominar veinte lenguas, sino de abrir la mente a otras formas de nombrar el mundo.","prompt":"8. La expresión «abre puertas laborales y académicas que ninguna aplicación puede abrir por sí sola» quiere decir que…","options":["saber otro idioma da oportunidades reales de estudio y trabajo que la tecnología no sustituye","las aplicaciones están prohibidas en las oficinas y en las universidades","solo quien habla inglés puede entrar a trabajar en empresas grandes","las puertas de las escuelas se abren con aplicaciones de seguridad"],"correctIndex":0,"explanation":"Es una metáfora: el dominio real del idioma brinda oportunidades (laborales y académicas) que una aplicación no puede conseguir por sí misma."},
      {"id":"hv-09","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"La casa de la abuela olía a pan y a leña. En la cocina, el reloj de pared marcaba las horas con un tic-tac que parecía contar los recuerdos. Desde la ventana se veía el patio, donde el naranjo dejaba caer sus frutas al suelo, como si regalara lo que ya no podía sostener. La abuela decía que las cosas viejas no se tiran: se guardan, porque guardan a su vez las historias de quienes las usaron. Por eso en su sala había sillas de tres épocas distintas y un espejo con el azogue gastado, donde ella juraba que todavía se asomaba el abuelo. Nadie le creía, pero nadie se atrevía a mirar el espejo de noche.","prompt":"9. ¿Qué sensación transmite principalmente el texto?","options":["Miedo por el espejo misterioso de la abuela","Nostalgia y calidez por los recuerdos de la casa de la abuela","Enfado porque la abuela no quiere tirar las cosas viejas","Tristeza por la ausencia definitiva del abuelo"],"correctIndex":1,"explanation":"El texto evoca olores, sonidos y objetos con cariño: transmite nostalgia y calidez, no miedo ni enojo."},
      {"id":"hv-10","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"La casa de la abuela olía a pan y a leña. En la cocina, el reloj de pared marcaba las horas con un tic-tac que parecía contar los recuerdos. Desde la ventana se veía el patio, donde el naranjo dejaba caer sus frutas al suelo, como si regalara lo que ya no podía sostener. La abuela decía que las cosas viejas no se tiran: se guardan, porque guardan a su vez las historias de quienes las usaron. Por eso en su sala había sillas de tres épocas distintas y un espejo con el azogue gastado, donde ella juraba que todavía se asomaba el abuelo. Nadie le creía, pero nadie se atrevía a mirar el espejo de noche.","prompt":"10. La frase «el reloj de pared marcaba las horas con un tic-tac que parecía contar los recuerdos» sugiere que…","options":["el reloj estaba descompuesto y sonaba raro","en la casa el paso del tiempo estaba unido a la memoria de lo vivido","la abuela coleccionaba relojes antiguos de distintas épocas","los recuerdos se escuchaban como un reloj por las noches"],"correctIndex":1,"explanation":"Es una imagen poética: el tiempo (tic-tac) se relaciona con los recuerdos, no con el mal funcionamiento del reloj."},
      {"id":"hv-11","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"La casa de la abuela olía a pan y a leña. En la cocina, el reloj de pared marcaba las horas con un tic-tac que parecía contar los recuerdos. Desde la ventana se veía el patio, donde el naranjo dejaba caer sus frutas al suelo, como si regalara lo que ya no podía sostener. La abuela decía que las cosas viejas no se tiran: se guardan, porque guardan a su vez las historias de quienes las usaron. Por eso en su sala había sillas de tres épocas distintas y un espejo con el azogue gastado, donde ella juraba que todavía se asomaba el abuelo. Nadie le creía, pero nadie se atrevía a mirar el espejo de noche.","prompt":"11. En «el naranjo dejaba caer sus frutas al suelo, como si regalara lo que ya no podía sostener», la comparación significa que…","options":["el árbol se estaba secando y perdía sus frutas por enfermedad","las frutas caían de forma natural, como un gesto de entrega generosa","alguien cortaba las naranjas y las dejaba tiradas en el patio","la abuela regalaba las naranjas a los vecinos todas las tardes"],"correctIndex":1,"explanation":"La comparación humaniza al árbol: las frutas maduras caen por su propio peso, como si el árbol las regalara."},
      {"id":"hv-12","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"Las abejas cumplen una función que pocas personas notan: mientras buscan néctar, transportan polen de una flor a otra y permiten que las plantas produzcan frutos y semillas. Se calcula que cerca de un tercio de los alimentos que consumimos depende, directa o indirectamente, de la polinización. Sin embargo, las poblaciones de abejas están disminuyendo en varias regiones del mundo por el uso de ciertos plaguicidas, la pérdida de flores silvestres y el cambio climático. Los científicos proponen soluciones sencillas: sembrar flores nativas, reducir el uso de químicos en jardines y proteger los espacios verdes. No se trata solo de salvar a un insecto: se trata de proteger la cadena que pone comida en nuestra mesa.","prompt":"12. ¿Cuál es la función principal de las abejas según el texto?","options":["Producir miel y cera para el consumo humano","Transportar polen entre flores y permitir que las plantas den frutos y semillas","Proteger los jardines de las plagas y de los insectos dañinos","Avisar con su zumbido cuando va a llover"],"correctIndex":1,"explanation":"El texto destaca la polinización: al buscar néctar, las abejas transportan polen y permiten frutos y semillas."},
      {"id":"hv-13","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"Las abejas cumplen una función que pocas personas notan: mientras buscan néctar, transportan polen de una flor a otra y permiten que las plantas produzcan frutos y semillas. Se calcula que cerca de un tercio de los alimentos que consumimos depende, directa o indirectamente, de la polinización. Sin embargo, las poblaciones de abejas están disminuyendo en varias regiones del mundo por el uso de ciertos plaguicidas, la pérdida de flores silvestres y el cambio climático. Los científicos proponen soluciones sencillas: sembrar flores nativas, reducir el uso de químicos en jardines y proteger los espacios verdes. No se trata solo de salvar a un insecto: se trata de proteger la cadena que pone comida en nuestra mesa.","prompt":"13. Según el texto, ¿por qué están disminuyendo las abejas?","options":["Por el uso de plaguicidas, la pérdida de flores silvestres y el cambio climático","Porque las personas las cazan para vender su miel a precios altos","Porque las abejas no encuentran reinas jóvenes en los panales","Por el exceso de flores nativas en los parques y jardines"],"correctIndex":0,"explanation":"El texto menciona tres causas: ciertos plaguicidas, la pérdida de flores silvestres y el cambio climático."},
      {"id":"hv-14","sectionKey":"hv-u01","sectionTitle":"Comprensión de lectura","sectionNum":1,"texto":"Las abejas cumplen una función que pocas personas notan: mientras buscan néctar, transportan polen de una flor a otra y permiten que las plantas produzcan frutos y semillas. Se calcula que cerca de un tercio de los alimentos que consumimos depende, directa o indirectamente, de la polinización. Sin embargo, las poblaciones de abejas están disminuyendo en varias regiones del mundo por el uso de ciertos plaguicidas, la pérdida de flores silvestres y el cambio climático. Los científicos proponen soluciones sencillas: sembrar flores nativas, reducir el uso de químicos en jardines y proteger los espacios verdes. No se trata solo de salvar a un insecto: se trata de proteger la cadena que pone comida en nuestra mesa.","prompt":"14. La conclusión del texto es que proteger a las abejas…","options":["solo sirve para que los jardines se vean más bonitos en primavera","es importante porque de ellas depende parte de la cadena que pone comida en nuestra mesa","es una tarea exclusiva de los científicos y de los apicultores","resulta demasiado caro para las familias y los gobiernos"],"correctIndex":1,"explanation":"El cierre del texto lo dice claramente: se trata de proteger la cadena que lleva los alimentos a nuestra mesa."},
      {"id":"hv-15","sectionKey":"hv-u02","sectionTitle":"Analogías entre palabras","sectionNum":2,"prompt":"15. Escultor es a cincel como pintor es a ______. Elige la palabra que completa la analogía.","options":["lienzo","pincel","caballete","paleta"],"correctIndex":1,"explanation":"La relación es de oficio a herramienta característica: el escultor talla con el cincel y el pintor aplica el color con el pincel. Lienzo y caballete son soportes, no herramientas."},
      {"id":"hv-16","sectionKey":"hv-u02","sectionTitle":"Analogías entre palabras","sectionNum":2,"prompt":"16. Biblioteca es a libros como museo es a ______. Elige la palabra que completa la analogía.","options":["turistas","cuadros","vitrinas","entradas"],"correctIndex":1,"explanation":"La relación es de lugar a lo que resguarda y exhibe: la biblioteca guarda libros y el museo resguarda cuadros (obras)."},
      {"id":"hv-17","sectionKey":"hv-u02","sectionTitle":"Analogías entre palabras","sectionNum":2,"prompt":"17. Raíz es a árbol como cimiento es a ______. Elige la palabra que completa la analogía.","options":["techo","puerta","casa","ventana"],"correctIndex":2,"explanation":"La relación es de parte que sostiene al todo: la raíz sostiene al árbol y el cimiento sostiene la casa."},
      {"id":"hv-18","sectionKey":"hv-u02","sectionTitle":"Analogías entre palabras","sectionNum":2,"prompt":"18. Pez es a nadar como ave es a ______. Elige la palabra que completa la analogía.","options":["volar","cantar","anidar","picotear"],"correctIndex":0,"explanation":"La relación es de animal a su forma característica de desplazarse: el pez nada y el ave vuela."},
      {"id":"hv-19","sectionKey":"hv-u02","sectionTitle":"Analogías entre palabras","sectionNum":2,"prompt":"19. Pan es a trigo como queso es a ______. Elige la palabra que completa la analogía.","options":["sal","vaca","leche","grasa"],"correctIndex":2,"explanation":"La relación es de producto a su materia prima: el pan se elabora con trigo y el queso se elabora con leche."},
      {"id":"hv-20","sectionKey":"hv-u02","sectionTitle":"Analogías entre palabras","sectionNum":2,"prompt":"20. Tristeza es a llanto como alegría es a ______. Elige la palabra que completa la analogía.","options":["sonrisa","fiesta","regalo","aplauso"],"correctIndex":0,"explanation":"La relación es de emoción a su expresión característica: la tristeza se expresa con el llanto y la alegría con la sonrisa."},
      {"id":"hv-21","sectionKey":"hv-u03","sectionTitle":"Palabras con significado similar","sectionNum":3,"prompt":"21. Elige la palabra con el significado MÁS parecido a EFÍMERO.","options":["eterno","pasajero","pesado","oscuro"],"correctIndex":1,"explanation":"Efímero significa que dura muy poco tiempo; su sinónimo más cercano es «pasajero»."},
      {"id":"hv-22","sectionKey":"hv-u03","sectionTitle":"Palabras con significado similar","sectionNum":3,"prompt":"22. Elige la palabra con el significado MÁS parecido a PROLIJO.","options":["descuidado","breve","minucioso","rápido"],"correctIndex":2,"explanation":"Prolijo se refiere a algo hecho con esmero y detalle; equivale a «minucioso» o «cuidadoso»."},
      {"id":"hv-23","sectionKey":"hv-u03","sectionTitle":"Palabras con significado similar","sectionNum":3,"prompt":"23. Elige la palabra con el significado MÁS parecido a CONCISO.","options":["detallado","extenso","breve","confuso"],"correctIndex":2,"explanation":"Conciso significa expresado con pocas palabras y exactitud; su sinónimo es «breve»."},
      {"id":"hv-24","sectionKey":"hv-u03","sectionTitle":"Palabras con significado similar","sectionNum":3,"prompt":"24. Elige la palabra con el significado MÁS parecido a VERAZ.","options":["falso","sincero","callado","dudoso"],"correctIndex":1,"explanation":"Veraz significa que dice o contiene la verdad; equivale a «sincero» o «verdadero»."},
      {"id":"hv-25","sectionKey":"hv-u03","sectionTitle":"Palabras con significado similar","sectionNum":3,"prompt":"25. Elige la palabra con el significado MÁS parecido a ÍNTEGRO.","options":["corrupto","honesto","indeciso","frágil"],"correctIndex":1,"explanation":"Íntegro, referido a una persona, significa recto y de principios firmes; su sinónimo es «honesto»."},
      {"id":"hv-26","sectionKey":"hv-u03","sectionTitle":"Palabras con significado similar","sectionNum":3,"prompt":"26. Elige la palabra con el significado MÁS parecido a INCIPIENTE.","options":["maduro","final","inicial","constante"],"correctIndex":2,"explanation":"Incipiente significa que apenas comienza; equivale a «inicial» o «naciente»."},
      {"id":"hv-27","sectionKey":"hv-u04","sectionTitle":"Palabras con significado opuesto","sectionNum":4,"prompt":"27. Elige la palabra con el significado OPUESTO a OPULENTO.","options":["rico","lujoso","austero","abundante"],"correctIndex":2,"explanation":"Opulento significa lleno de riqueza y lujo; su opuesto es «austero» (sobrio, sin lujos)."},
      {"id":"hv-28","sectionKey":"hv-u04","sectionTitle":"Palabras con significado opuesto","sectionNum":4,"prompt":"28. Elige la palabra con el significado OPUESTO a HOSTIL.","options":["agresivo","violento","amistoso","frío"],"correctIndex":2,"explanation":"Hostil significa enemigo o agresivo; su opuesto es «amistoso» o «cordial»."},
      {"id":"hv-29","sectionKey":"hv-u04","sectionTitle":"Palabras con significado opuesto","sectionNum":4,"prompt":"29. Elige la palabra con el significado OPUESTO a ESCASO.","options":["raro","abundante","limitado","pequeño"],"correctIndex":1,"explanation":"Escaso significa poco o insuficiente; su opuesto es «abundante»."},
      {"id":"hv-30","sectionKey":"hv-u04","sectionTitle":"Palabras con significado opuesto","sectionNum":4,"prompt":"30. Elige la palabra con el significado OPUESTO a ERRAR.","options":["fallar","equivocarse","acertar","dudar"],"correctIndex":2,"explanation":"Errar significa fallar o equivocarse; su opuesto es «acertar»."}
    ]$preguntas$::jsonb
  );
$$;

revoke all on function public.app_hv_exam_bank() from public;

create or replace function public.app_hv_exam_status()
returns jsonb
language sql
stable
security definer
set search_path = public, pg_temp
set row_security = off
as $$
  select jsonb_build_object(
    'subject', 'habilidad-verbal',
    'kind', 'habilidad_verbal',
    'enabled', coalesce(
      (select (value #>> '{}')::boolean from public.settings where key = 'hv_exam_enabled'),
      false
    ),
    'maxAttempts', coalesce(
      (select (value #>> '{}')::int from public.settings where key = 'hv_exam_max_attempts'),
      0
    ),
    'sections', jsonb_array_length((public.app_hv_exam_bank()->'sections')),
    'questions', jsonb_array_length((public.app_hv_exam_bank()->'preguntas'))
  );
$$;

revoke all on function public.app_hv_exam_status() from public;
grant execute on function public.app_hv_exam_status() to authenticated;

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
     where gec.group_id = v_group_id
       and gec.subject_id = 'habilidad-verbal'
     limit 1;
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
      'inProgressSessionId', null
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

  return jsonb_build_object(
    'subject','habilidad-verbal','kind','habilidad_verbal','enabled',v_enabled,
    'maxAttempts',v_effective,
    'attemptsUsed',v_used,
    'attemptsRemaining', case when v_effective=0 then null else greatest(v_effective - v_used, 0) end,
    'sections', jsonb_array_length(v_bank->'sections'),
    'questions', jsonb_array_length(v_bank->'preguntas'),
    'inProgressSessionId', v_in_progress
  );
end;
$$;

revoke all on function public.app_effective_hv_exam_status() from public;
grant execute on function public.app_effective_hv_exam_status() to authenticated;

create or replace function public.app_start_hv_exam()
returns jsonb
language plpgsql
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
  v_session_id uuid;
  v_total int := 0;
  v_sections jsonb := '[]'::jsonb;
  v_questions jsonb := '[]'::jsonb;
  v_sec jsonb;
  v_q jsonb;
  v_section_no int := 0;
  v_q_no int := 0;
  v_question_id bigint;
  v_sec_questions jsonb;
begin
  if auth.uid() is null then
    raise exception 'No autenticado' using errcode = '42501';
  end if;

  select s.id, s.group_id into v_student_id, v_group_id
    from public.students s
   where s.profile_id = auth.uid()
     and s.status = 'active'::public.student_status
   limit 1;

  if v_student_id is null then
    raise exception 'La cuenta no está vinculada a un alumno activo' using errcode = '42501';
  end if;

  v_enabled := coalesce((select (value #>> '{}')::boolean from public.settings where key = 'hv_exam_enabled'), false);
  if not v_enabled then
    raise exception 'El examen de Habilidad Verbal aún no está activo' using errcode = '42501';
  end if;

  v_global_max := greatest(0, coalesce((select (value #>> '{}')::int from public.settings where key = 'hv_exam_max_attempts'), 0));
  if v_group_id is not null then
    select coalesce(gec.max_attempts, 0) into v_group_max
      from public.group_exam_config gec
     where gec.group_id = v_group_id
       and gec.subject_id = 'habilidad-verbal'
     limit 1;
  end if;
  v_group_max := greatest(0, coalesce(v_group_max, 0));
  if v_global_max > 0 and v_group_max > 0 then v_effective := least(v_global_max, v_group_max);
  elsif v_global_max > 0 then v_effective := v_global_max;
  elsif v_group_max > 0 then v_effective := v_group_max;
  else v_effective := 0; end if;

  select id into v_in_progress
    from public.hv_exam_sessions
   where student_id = v_student_id and status = 'in_progress'
   order by started_at desc limit 1;
  if v_in_progress is not null then
    raise exception 'Ya tienes una sesión en curso de este examen' using errcode = '23505';
  end if;

  select count(*)::int into v_used from public.hv_exam_sessions where student_id = v_student_id and status = 'completed';
  if v_effective > 0 and v_used >= v_effective then
    raise exception 'Ya usaste tus intentos disponibles para este examen' using errcode = '42501';
  end if;

  v_bank := public.app_hv_exam_bank();

  insert into public.hv_exam_sessions (student_id, subject_id, sections)
  values (v_student_id, 'habilidad-verbal', '[]'::jsonb)
  returning id into v_session_id;

  for v_sec in
    select value from jsonb_array_elements(v_bank->'sections') order by (value->>'num')::int
  loop
    v_section_no := v_section_no + 1;
    v_sections := v_sections || jsonb_build_array(jsonb_build_object(
      'key', v_sec->>'id',
      'title', v_sec->>'titulo',
      'num', v_section_no
    ));

    v_sec_questions := '[]'::jsonb;
    v_q_no := 0;
    for v_q in
      select value from jsonb_array_elements(v_bank->'preguntas') q
       where q.value->>'sectionKey' = v_sec->>'id'
       order by (q.value->>'id')
    loop
      v_q_no := v_q_no + 1;
      v_total := v_total + 1;

      insert into public.hv_exam_questions (
        session_id, student_id, section_key, section_title, section_num,
        position, question_key, prompt, support_text, options
      ) values (
        v_session_id, v_student_id,
        v_sec->>'id', v_sec->>'titulo', v_section_no,
        v_q_no, v_q->>'id', v_q->>'prompt', nullif(v_q->>'texto', '') , v_q->'options'
      ) returning id into v_question_id;

      insert into public.hv_exam_key (question_id, correct_index, explanation)
      values (v_question_id, (v_q->>'correctIndex')::int, v_q->>'explanation');

      insert into public.hv_exam_answers (session_id, student_id, question_id)
      values (v_session_id, v_student_id, v_question_id);

      v_sec_questions := v_sec_questions || jsonb_build_array(jsonb_build_object(
        'id', v_question_id,
        'key', v_q->>'id',
        'prompt', v_q->>'prompt',
        'texto', v_q->>'texto',
        'options', v_q->'options',
        'selectedIndex', null,
        'durationMs', 0
      ));
    end loop;

    v_questions := v_questions || jsonb_build_array(jsonb_build_object(
      'key', v_sec->>'id',
      'title', v_sec->>'titulo',
      'num', v_section_no,
      'questions', v_sec_questions
    ));
  end loop;

  update public.hv_exam_sessions
     set sections = v_sections,
         total_questions = v_total
   where id = v_session_id;

  return jsonb_build_object(
    'sessionId', v_session_id,
    'status', 'in_progress',
    'startedAt', now(),
    'totalQuestions', v_total,
    'answeredQuestions', 0,
    'sections', v_questions
  );
end;
$$;

revoke all on function public.app_start_hv_exam() from public;
grant execute on function public.app_start_hv_exam() to authenticated;

create or replace function public.app_answer_hv_exam(
  p_session_id uuid,
  p_question_id bigint,
  p_selected_index int,
  p_duration_ms int default 0
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
set row_security = off
as $$
declare
  v_student_id uuid;
  v_session record;
  v_q record;
  v_now timestamptz := now();
begin
  if auth.uid() is null then
    raise exception 'No autenticado' using errcode = '42501';
  end if;

  select s.id into v_student_id
    from public.students s
   where s.profile_id = auth.uid() and s.status = 'active'::public.student_status
   limit 1;
  if v_student_id is null then
    raise exception 'La cuenta no está vinculada a un alumno activo' using errcode = '42501';
  end if;

  select * into v_session
    from public.hv_exam_sessions
   where id = p_session_id and student_id = v_student_id
   for update;
  if not found then
    raise exception 'Sesión no encontrada' using errcode = '42501';
  end if;
  if v_session.status <> 'in_progress' then
    raise exception 'La sesión ya fue entregada' using errcode = '42501';
  end if;

  select q.id, q.options into v_q
    from public.hv_exam_questions q
   where q.id = p_question_id and q.session_id = p_session_id and q.student_id = v_student_id;
  if not found then
    raise exception 'Pregunta no encontrada' using errcode = '42501';
  end if;

  if p_selected_index is null or p_selected_index < 0 or p_selected_index >= jsonb_array_length(v_q.options) then
    raise exception 'Opción inválida' using errcode = '22023';
  end if;

  update public.hv_exam_answers
     set selected_index = p_selected_index,
         duration_ms = greatest(0, coalesce(p_duration_ms, 0)),
         answered_at = v_now
   where question_id = p_question_id and session_id = p_session_id and student_id = v_student_id;

  update public.hv_exam_sessions s
     set answered_questions = (
       select count(*)::int from public.hv_exam_answers a
        where a.session_id = s.id and a.selected_index is not null
     )
   where s.id = p_session_id;

  return jsonb_build_object('ok', true, 'questionId', p_question_id, 'selectedIndex', p_selected_index);
end;
$$;

revoke all on function public.app_answer_hv_exam(uuid, bigint, int, int) from public;
grant execute on function public.app_answer_hv_exam(uuid, bigint, int, int) to authenticated;

create or replace function public.app_finish_hv_exam(p_session_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
set row_security = off
as $$
declare
  v_student_id uuid;
  v_session record;
  v_total int;
  v_correct int;
  v_answered int;
  v_score numeric(6,2);
  v_now timestamptz := now();
  v_duration bigint;
  v_sections jsonb;
begin
  if auth.uid() is null then
    raise exception 'No autenticado' using errcode = '42501';
  end if;

  select s.id into v_student_id
    from public.students s
   where s.profile_id = auth.uid() and s.status = 'active'::public.student_status
   limit 1;
  if v_student_id is null then
    raise exception 'La cuenta no está vinculada a un alumno activo' using errcode = '42501';
  end if;

  select * into v_session
    from public.hv_exam_sessions
   where id = p_session_id and student_id = v_student_id
   for update;
  if not found then
    raise exception 'Sesión no encontrada' using errcode = '42501';
  end if;

  if v_session.status = 'completed' then
    v_total := v_session.total_questions;
    v_correct := v_session.correct_answers;
    v_answered := v_session.answered_questions;
    v_score := v_session.score;
    v_duration := v_session.duration_ms;
  else
    select count(*)::int,
           count(*) filter (where a.selected_index is not null)::int,
           count(*) filter (where a.selected_index = k.correct_index)::int
      into v_total, v_answered, v_correct
      from public.hv_exam_questions q
      join public.hv_exam_key k on k.question_id = q.id
      left join public.hv_exam_answers a on a.question_id = q.id and a.session_id = q.session_id
     where q.session_id = p_session_id;

    v_score := case when v_total > 0 then round((v_correct::numeric * 100.0) / v_total, 2) else 0 end;
    v_duration := greatest(0, floor(extract(epoch from (v_now - v_session.started_at)) * 1000)::bigint);

    update public.hv_exam_sessions
       set status = 'completed',
           finished_at = v_now,
           total_questions = v_total,
           answered_questions = v_answered,
           correct_answers = v_correct,
           score = v_score,
           duration_ms = v_duration
     where id = p_session_id;
  end if;

  select coalesce(jsonb_agg(sec order by sec_num), '[]'::jsonb) into v_sections
  from (
    select q.section_num, jsonb_build_object(
      'key', q.section_key,
      'title', q.section_title,
      'num', q.section_num,
      'questions', (
        select coalesce(jsonb_agg(jsonb_build_object(
          'id', qq.id,
          'key', qq.question_key,
          'prompt', qq.prompt,
          'texto', qq.support_text,
          'options', qq.options,
          'selectedIndex', aa.selected_index,
          'correctIndex', kk.correct_index,
          'isCorrect', (aa.selected_index = kk.correct_index),
          'explanation', kk.explanation,
          'durationMs', coalesce(aa.duration_ms, 0)
        ) order by qq.position), '[]'::jsonb)
        from public.hv_exam_questions qq
        join public.hv_exam_key kk on kk.question_id = qq.id
        left join public.hv_exam_answers aa on aa.question_id = qq.id
        where qq.session_id = p_session_id and qq.section_key = q.section_key
      )
    ) as sec
    from public.hv_exam_questions q
    where q.session_id = p_session_id
    group by q.section_num, q.section_key, q.section_title
  ) s(sec, sec_num);

  return jsonb_build_object(
    'sessionId', p_session_id,
    'status', 'completed',
    'totalQuestions', v_total,
    'answeredQuestions', v_answered,
    'correctAnswers', v_correct,
    'score', v_score,
    'durationMs', v_duration,
    'sections', v_sections
  );
end;
$$;

revoke all on function public.app_finish_hv_exam(uuid) from public;
grant execute on function public.app_finish_hv_exam(uuid) to authenticated;

create or replace function public.app_resume_hv_exam()
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
set row_security = off
as $$
declare
  v_student_id uuid;
  v_session record;
  v_sections jsonb;
begin
  if auth.uid() is null then
    raise exception 'No autenticado' using errcode = '42501';
  end if;

  select s.id into v_student_id
    from public.students s
   where s.profile_id = auth.uid() and s.status = 'active'::public.student_status
   limit 1;
  if v_student_id is null then
    raise exception 'La cuenta no está vinculada a un alumno activo' using errcode = '42501';
  end if;

  select * into v_session
    from public.hv_exam_sessions
   where student_id = v_student_id and status = 'in_progress'
   order by started_at desc
   limit 1;

  if not found then
    return null;
  end if;

  select coalesce(jsonb_agg(sec order by sec_num), '[]'::jsonb) into v_sections
  from (
    select q.section_num, jsonb_build_object(
      'key', q.section_key,
      'title', q.section_title,
      'num', q.section_num,
      'questions', (
        select coalesce(jsonb_agg(jsonb_build_object(
          'id', qq.id,
          'key', qq.question_key,
          'prompt', qq.prompt,
          'texto', qq.support_text,
          'options', qq.options,
          'selectedIndex', aa.selected_index,
          'durationMs', coalesce(aa.duration_ms, 0)
        ) order by qq.position), '[]'::jsonb)
        from public.hv_exam_questions qq
        left join public.hv_exam_answers aa on aa.question_id = qq.id
        where qq.session_id = v_session.id and qq.section_key = q.section_key
      )
    ) as sec
    from public.hv_exam_questions q
    where q.session_id = v_session.id
    group by q.section_num, q.section_key, q.section_title
  ) s(sec, sec_num);

  return jsonb_build_object(
    'sessionId', v_session.id,
    'status', v_session.status,
    'startedAt', v_session.started_at,
    'totalQuestions', v_session.total_questions,
    'answeredQuestions', (select count(*)::int from public.hv_exam_answers where session_id = v_session.id and selected_index is not null),
    'sections', v_sections
  );
end;
$$;

revoke all on function public.app_resume_hv_exam() from public;
grant execute on function public.app_resume_hv_exam() to authenticated;
