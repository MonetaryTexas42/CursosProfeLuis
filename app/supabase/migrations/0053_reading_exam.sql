-- 0053 · Examen de lectura y comprensión (Español) — aprobado y con estadísticas
--
-- Segundo examen de Español: 5 lecturas largas + 30 preguntas de opción
-- múltiple. Banco fijo (curado en frontend), no depende de unidades quiz.
-- El alumno lo contesta en plataforma; el profesor ve sesiones y puntajes.
--
-- Rollback:
--   drop function if exists public.app_resume_reading_exam();
--   drop function if exists public.app_finish_reading_exam(uuid);
--   drop function if exists public.app_answer_reading_exam(uuid, bigint, int, int);
--   drop function if exists public.app_start_reading_exam();
--   drop function if exists public.app_effective_reading_exam_status();
--   drop function if exists public.app_reading_exam_status();
--   drop table if exists public.reading_exam_answers;
--   drop table if exists public.reading_exam_key;
--   drop table if exists public.reading_exam_questions;
--   drop table if exists public.reading_exam_sessions;
--   delete from public.settings where key in
--     ('reading_exam_spanish_enabled','reading_exam_spanish_max_attempts');

insert into public.settings (key, value)
values
  ('reading_exam_spanish_enabled', 'true'::jsonb),
  ('reading_exam_spanish_max_attempts', '0'::jsonb)
on conflict (key) do nothing;

create table if not exists public.reading_exam_sessions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  subject_id text not null default 'espanol' references public.subjects(id),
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

create index if not exists reading_exam_sessions_student_idx
  on public.reading_exam_sessions (student_id, started_at desc);

create table if not exists public.reading_exam_questions (
  id bigserial primary key,
  session_id uuid not null references public.reading_exam_sessions(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  section_key text not null,
  section_title text not null,
  section_num int not null,
  position int not null,
  question_key text not null,
  prompt text not null,
  options jsonb not null,
  unique (session_id, question_key)
);

create index if not exists reading_exam_questions_session_idx
  on public.reading_exam_questions (session_id, section_num, position);

create table if not exists public.reading_exam_key (
  question_id bigint primary key
    references public.reading_exam_questions(id) on delete cascade,
  correct_index int not null check (correct_index >= 0),
  explanation text
);

create table if not exists public.reading_exam_answers (
  question_id bigint primary key
    references public.reading_exam_questions(id) on delete cascade,
  session_id uuid not null references public.reading_exam_sessions(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  selected_index int,
  duration_ms int not null default 0 check (duration_ms >= 0),
  answered_at timestamptz,
  check (selected_index is null or selected_index >= 0)
);

create index if not exists reading_exam_answers_session_idx
  on public.reading_exam_answers (session_id);

alter table public.reading_exam_sessions enable row level security;
alter table public.reading_exam_questions enable row level security;
alter table public.reading_exam_answers enable row level security;
alter table public.reading_exam_key enable row level security;

drop policy if exists reading_exam_sessions_select on public.reading_exam_sessions;
create policy reading_exam_sessions_select
on public.reading_exam_sessions for select to authenticated
using (
  student_id = public.app_student_id()
  or public.app_is_admin()
  or public.app_is_teacher_of_student(student_id)
);

drop policy if exists reading_exam_questions_select on public.reading_exam_questions;
create policy reading_exam_questions_select
on public.reading_exam_questions for select to authenticated
using (
  student_id = public.app_student_id()
  or public.app_is_admin()
  or public.app_is_teacher_of_student(student_id)
);

drop policy if exists reading_exam_answers_select on public.reading_exam_answers;
create policy reading_exam_answers_select
on public.reading_exam_answers for select to authenticated
using (
  student_id = public.app_student_id()
  or public.app_is_admin()
  or public.app_is_teacher_of_student(student_id)
);

revoke all on public.reading_exam_sessions, public.reading_exam_questions,
  public.reading_exam_answers, public.reading_exam_key from public, anon;
revoke all on public.reading_exam_key from authenticated;
grant select on public.reading_exam_sessions, public.reading_exam_questions,
  public.reading_exam_answers to authenticated;

comment on table public.reading_exam_sessions is
  'Sesiones del examen de lectura y comprensión (Español, banco fijo).';
comment on table public.reading_exam_key is
  'Respuestas correctas del examen de lectura. Sin grants: solo RPCs.';

-- Banco fijo (lecturas + preguntas) como constante.
create or replace function public.app_reading_exam_bank()
returns jsonb
language sql
immutable
as $$
  select '{"lecturas":[{"id":"lec-1","tipo":"Texto literario · Cuento","titulo":"La llave de madera","autor":"Anónimo","texto":"El abuelo Simón pasaba las tardes en su taller, rodeado de serrín y de herramientas que brillaban por el uso. Un día, su nieto Emiliano, de doce años, le preguntó por qué seguía tallando figuras si ya casi nadie se las compraba.\n\n—No tallo para vender —respondió el abuelo sin levantar la vista—. Tallo para no olvidar cómo se hace.\n\nEmiliano no entendió. Durante semanas observó cómo las manos del abuelo convertían bloques de cedro en pájaros, flores y pequeñas casas. Un martes se animó a intentarlo: tomó una gubia y atacó un trozo de madera con todas sus fuerzas. La punta resbaló y el bloque saltó al piso, partido en dos.\n\n—Las prisas son enemigas de las manos —le dijo el abuelo, sin enojarse—. La madera se talla como se aprende: quitando de a poquito, sin arrancarle más de lo que está lista para dar.\n\nLe enseñó a sostener la herramienta, a respirar antes de cada corte y a detenerse justo antes de terminar una figura, porque, según decía, una pieza nunca se acaba: se abandona cuando ya aprendió a vivir sola.\n\nAl final del verano, el abuelo le dio una caja con su nombre grabado. Dentro había una llave de madera, tosca pero pulida con paciencia. —Esta llave no abre puertas —dijo—. Abre las ganas de hacer las cosas con las manos. Si algún día sientes que todo se compra y nada se vale, tócala y recuerda lo que aprendiste aquí.\n\nAños después, Emiliano se convirtió en carpintero. En su taller conserva, colgada junto a la puerta, aquella llave de madera. Un cliente le preguntó una vez por qué guardaba un adorno tan sencillo entre herramientas tan caras. Emiliano sonrió y respondió lo mismo que su abuelo: —No la guardo para mirarla. La guardo para no olvidar."},{"id":"lec-2","tipo":"Texto informativo · Divulgación científica","titulo":"Dormir para aprender: lo que hace el cerebro mientras descansamos","autor":"Revista de divulgación","texto":"Dormir no es apagar el cuerpo: es una de las actividades más intensas del día. Mientras descansamos, el cerebro repasa lo aprendido, ordena la información del día y consolida los recuerdos importantes. Durante la fase de sueño profundo, las neuronas se sincronizan en ondas lentas y \"ensayan\" una y otra vez las conexiones que se formaron mientras estudiábamos.\n\nUn grupo de investigadores pidió a estudiantes aprender una lista de palabras por la mañana. La mitad durmió una siesta de noventa minutos; la otra mitad permaneció despierta. Al evaluarlos por la tarde, quienes durmieron recordaron casi un treinta por ciento más de palabras.\n\nEl fenómeno tiene explicación. Desde el siglo XIX se sabe que lo que se memoriza se desvanece siguiendo una curva predecible: al poco tiempo olvidamos mucho, y después el olvido se hace lento. Dormir justo después de estudiar frena esa caída, porque el cerebro dedica la noche a repasar la información y a guardarla en regiones más estables.\n\nAdemás de fijar recuerdos, el sueño permite limpiar los desechos que las células acumulan durante el día, como si una cuadrilla nocturna barriera las calles de la ciudad mientras todos duermen.\n\nPor eso los médicos insisten: dormir menos de siete horas no es un logro de personas ocupadas, sino un riesgo para la memoria, la atención y el aprendizaje. Las pantallas encendidas hasta tarde, la cafeína después de comer y los horarios irregulares son enemigos silenciosos del descanso.\n\nAsí que la próxima vez que alguien te diga que estudiar de madrugada es mejor, recuerda: la mejor estrategia de estudio empieza por una buena noche de sueño."},{"id":"lec-3","tipo":"Texto argumentativo · Artículo de opinión","titulo":"Leer en papel, pensar mejor","autor":"Columna de opinión","texto":"Cada vez más estudiantes leen sus libros en pantallas, y no hay nada de malo en ello: las versiones digitales son baratas, ligeras y ecológicas. Sin embargo, algunos estudios recientes sugieren que leer en papel favorece la comprensión profunda, sobre todo en textos largos.\n\n¿La razón? El papel ofrece pistas físicas que la pantalla no da: sabemos cuánto llevamos leído, dónde apareció una idea y podemos subrayar o escribir al margen sin interrupciones. Esas pequeñas acciones convierten la lectura en un acto de todo el cuerpo, no solo de la vista. Quien ha estudiado con un libro prestado sabe lo que se siente al encontrar las notas de otro lector: es como conversar con alguien que pasó por ahí antes.\n\nQuienes defienden la lectura digital dirán, con razón, que la pantalla permite buscar palabras al instante, cambiar el tamaño de la letra y cargar cientos de libros en un solo aparato. Ninguna de esas ventajas desaparece por reconocer que, para estudiar a fondo, el papel sigue siendo un aliado difícil de superar.\n\nTambién conviene recordar que no toda lectura es igual. Leer un mensaje corto, una noticia o una novela ligera exige poco del lector, y ahí la pantalla cumple de sobra. Pero cuando el texto pide regresar, comparar y retener, las ventajas del papel se notan.\n\nNo se trata, pues, de elegir un bando: se trata de elegir bien según el propósito. Para una novela rápida, la pantalla funciona. Para estudiar, subrayar y regresar a las ideas, el papel todavía tiene la última palabra."},{"id":"lec-4","tipo":"Crónica · Relato periodístico","titulo":"Una noche en el cerro de la Cruz","autor":"Crónica escolar","texto":"Subimos al cerro a las ocho de la noche. Íbamos cuarenta y dos estudiantes, tres profesores y el señor Toño, el guía, que cargaba un telescopio a la espalda como quien carga un tambor.\n\nLa ciudad se veía pequeña desde la primera curva. Al llegar a la cima, el señor Toño apagó la lámpara y nos pidió un minuto de silencio. Al principio solo vimos oscuridad; después, poco a poco, el cielo se llenó de puntos de luz, como si alguien hubiera encendido la bóveda entera.\n\n—Eso que apenas se alcanza a ver allá arriba —dijo, señalando una franja blanquecina— es la Vía Láctea. Es la ciudad la que no nos deja verla: sus luces se llaman contaminación lumínica.\n\nArmó el telescopio con movimientos rápidos y seguros. Cuando me tocó mirar, contuve la respiración. Ahí estaba Saturno, chiquito pero perfecto, con sus anillos flotando a su alrededor como un juguete suspendido en la nada.\n\n—¿Y eso es real? —preguntó Mariana, mi compañera de banca, sin despegar el ojo del lente.\n\n—Es lo más real que vas a ver en tu vida —respondió el guía, y por primera vez nadie se rio.\n\nBajamos al amanecer, con los zapatos llenos de polvo y la cabeza llena de preguntas. Esa noche no solo vimos planetas: vimos lo pequeño que es nuestro ruido de todos los días y lo inmenso que es lo que existe cuando alguien apaga la luz."},{"id":"lec-5","tipo":"Texto expositivo · Cultural","titulo":"El maíz que nos hizo","autor":"Revista cultural","texto":"Pocos alimentos cuentan una historia tan larga como el maíz. Domesticado hace miles de años en lo que hoy es México, este grano no solo alimentó a las civilizaciones mesoamericanas: las hizo posibles. Alrededor de él se organizaron calendarios, mercados, fiestas y formas de vivir que llegan hasta nuestros días.\n\nUna de las grandes invenciones de esos pueblos fue la nixtamalización: cocer el maíz con cal antes de molerlo. El proceso no es un simple paso de cocina. Al cocerlo con cal, el grano libera nutrientes que el cuerpo aprovecha mejor y la masa resultante se vuelve elástica, lista para convertirse en tortillas, tamales o pozole. Sin nixtamal, el maíz alimenta, pero no sostiene.\n\nEl maíz se cultiva, además, dentro de un sistema que los propios campesinos diseñaron: la milpa. En ella no crece solo: junto a él se siembran frijol, calabaza y otras plantas que se ayudan entre sí, protegen el suelo y aprovechan mejor el agua. La milpa no es un campo cualquiera; es una forma de pensar la tierra.\n\nHoy existen decenas de variedades criollas de maíz: blancas, azules, rojas, pintas, cada una con sabor, uso y territorio propios. Esa diversidad es un tesoro vivo que se conserva en las manos de los campesinos, y protegerla es proteger también la cocina, las fiestas y los saberes que nacieron con ella.\n\nPor eso, cuando en 2010 la cocina tradicional mexicana fue inscrita en la lista del patrimonio cultural inmaterial de la humanidad, se reconoció algo más que recetas: se reconoció una cadena completa que empieza en la semilla y termina en la mesa."}],"preguntas":[{"id":"q-01","lecturaId":"lec-1","prompt":"¿Cuál es la idea central del cuento?","options":["El conocimiento que se transmite de una generación a otra vale más que el dinero.","La carpintería es el oficio más completo que puede aprender un joven.","Los abuelos siempre tienen razón cuando enseñan a sus nietos.","Es importante ahorrar para comprar herramientas de buena calidad."],"correctIndex":0,"explanation":"El abuelo no talla para vender, sino para \"no olvidar cómo se hace\"; la llave de madera simboliza ese saber transmitido a Emiliano, que después lo convierte en su oficio."},{"id":"q-02","lecturaId":"lec-1","prompt":"¿Qué consejo le da el abuelo a Emiliano cuando el bloque de madera se le parte en dos?","options":["Que compre madera de cedro, porque es más suave para tallar.","Que deje la carpintería y se dedique a estudiar.","Que las prisas son enemigas de las manos y que hay que quitar de a poquito.","Que pida ayuda a un maestro antes de tocar las herramientas."],"correctIndex":2,"explanation":"El abuelo responde sin enojarse: \"las prisas son enemigas de las manos\" y le enseña a tallar \"quitando de a poquito\", sin arrancarle a la madera más de lo que está lista para dar."},{"id":"q-03","lecturaId":"lec-1","prompt":"Según el abuelo, una figura tallada \"se abandona cuando ya aprendió a vivir sola\". Con esto quiere decir que…","options":["las figuras cobran vida cuando nadie las mira.","una pieza se termina cuando el artesano siente que ya no necesita más trabajo.","las figuras viejas deben regalarse para que sigan viviendo.","un buen artesano nunca termina sus piezas porque le da miedo venderlas."],"correctIndex":1,"explanation":"La frase expresa que el momento de terminar no lo fija una regla, sino la mirada del artesano: la pieza está lista cuando él considera que ya no requiere más intervención."},{"id":"q-04","lecturaId":"lec-1","prompt":"¿Qué representa la llave de madera en el cuento?","options":["La herencia económica que el abuelo deja a su nieto.","Un adorno del taller que Emiliano conserva por nostalgia.","El recuerdo de las tardes de verano en casa del abuelo.","El aprendizaje del oficio y el valor de crear con las propias manos."],"correctIndex":3,"explanation":"El abuelo lo explica: la llave \"abre las ganas de hacer las cosas con las manos\". Es un símbolo del aprendizaje y del valor del trabajo manual, no de dinero ni simple nostalgia."},{"id":"q-05","lecturaId":"lec-1","prompt":"Cuando el cliente pregunta por qué guarda un adorno tan sencillo, Emiliano responde \"La guardo para no olvidar\". Esta frase revela que Emiliano…","options":["ha heredado la misma actitud de su abuelo hacia el oficio.","está empezando a olvidar lo que aprendió en el taller.","quiere vender la llave de madera al mejor postor.","se arrepiente de haberse hecho carpintero."],"correctIndex":0,"explanation":"Emiliano repite casi literalmente las palabras de su abuelo (\"tallo para no olvidar cómo se hace\"): la lección no solo la aprendió, sino que ahora la transmite."},{"id":"q-06","lecturaId":"lec-1","prompt":"¿Qué tipo de narrador cuenta la historia?","options":["Un narrador protagonista, que cuenta su propia vida en primera persona.","Un narrador testigo, que observa todo desde dentro del taller.","Un narrador en tercera persona, que cuenta los hechos como un recuerdo lejano.","Un narrador que se dirige directamente al lector con preguntas."],"correctIndex":2,"explanation":"El cuento está narrado en tercera persona (\"el abuelo Simón\", \"su nieto Emiliano\") y salta a \"años después\", presentando los hechos como una historia ya ocurrida."},{"id":"q-07","lecturaId":"lec-2","prompt":"¿Cuál es la idea principal del texto?","options":["Dormir es una pérdida de tiempo para las personas ocupadas.","El sueño ayuda a fijar recuerdos y a limpiar el cerebro, por lo que es parte del estudio.","Las siestas de noventa minutos son mejores que dormir de noche.","La cafeína es la principal causa del olvido en los estudiantes."],"correctIndex":1,"explanation":"El texto explica que durante el sueño el cerebro consolida recuerdos y elimina desechos, y cierra afirmando que la mejor estrategia de estudio empieza por dormir bien."},{"id":"q-08","lecturaId":"lec-2","prompt":"Según el estudio que menciona el texto, los estudiantes que tomaron una siesta…","options":["aprendieron la lista de palabras más rápido por la mañana.","recordaron casi un treinta por ciento más de palabras.","confundieron las palabras al despertar.","obtuvieron el mismo resultado que quienes permanecieron despiertos."],"correctIndex":1,"explanation":"El texto lo afirma de manera explícita: quienes durmieron noventa minutos recordaron casi un 30% más de palabras que quienes no durmieron."},{"id":"q-09","lecturaId":"lec-2","prompt":"En \"el cerebro… consolida los recuerdos importantes\", la palabra CONSOLIDA significa…","options":["borra","mezcla","hace fuertes y estables","cuenta una y otra vez"],"correctIndex":2,"explanation":"\"Consolidar\" quiere decir hacer algo firme y estable; en el texto, el sueño vuelve sólidos y duraderos los recuerdos, no los borra ni los mezcla."},{"id":"q-10","lecturaId":"lec-2","prompt":"De acuerdo con el texto, ¿qué se puede inferir de estudiar de madrugada y dormir pocas horas?","options":["Es la mejor forma de aprovechar el tiempo de los estudiantes.","Funciona solo si se acompaña con una siesta por la tarde.","Puede perjudicar la memoria, porque el cerebro no tiene tiempo de fijar lo aprendido.","Es recomendable solo durante los exámenes finales."],"correctIndex":2,"explanation":"El texto explica que dormir poco es \"un riesgo para la memoria, la atención y el aprendizaje\", así que sacrificar el sueño para estudiar va contra lo que la evidencia sugiere."},{"id":"q-11","lecturaId":"lec-2","prompt":"¿Qué estructura sigue el texto?","options":["Presenta un problema, describe un experimento, explica la causa, expone beneficios y cierra con una recomendación.","Narra una historia personal para después sacar una moraleja.","Compara dos opiniones contrarias sobre el descanso escolar.","Ordena cronológicamente los descubrimientos sobre el sueño."],"correctIndex":0,"explanation":"El texto plantea la importancia del sueño, relata el estudio de la siesta, explica la curva del olvido, menciona la limpieza cerebral y termina con un consejo práctico."},{"id":"q-12","lecturaId":"lec-2","prompt":"¿Cuál es el propósito principal del texto?","options":["Convencer a los estudiantes de que dejen de usar pantallas en la noche.","Informar, con apoyo de evidencia, sobre la relación entre sueño y aprendizaje.","Criticar a las personas que duermen menos de siete horas.","Demostrar que las siestas deben ser obligatorias en las escuelas."],"correctIndex":1,"explanation":"Es un texto de divulgación: expone cómo funciona el sueño y qué dice la investigación, para informar y aconsejar, no para regañar ni para prohibir."},{"id":"q-13","lecturaId":"lec-3","prompt":"¿Cuál es la tesis que defiende el autor?","options":["Los libros digitales deben sustituir a los libros de papel.","Leer en papel favorece la comprensión profunda de textos largos.","Las pantallas dañan la vista de los estudiantes.","Subrayar los libros es una costumbre que ya no se necesita."],"correctIndex":1,"explanation":"La tesis aparece desde el primer párrafo: \"leer en papel favorece la comprensión profunda, sobre todo en textos largos\". El resto del texto la sostiene."},{"id":"q-14","lecturaId":"lec-3","prompt":"¿Qué argumento usa el autor para defender su postura?","options":["El papel es más barato que cualquier dispositivo electrónico.","Los libros impresos nunca se quedan sin batería.","El papel ofrece pistas físicas (avance, ubicación de ideas, márgenes) que ayudan a comprender.","Leer en pantalla provoca insomnio en la mayoría de los estudiantes."],"correctIndex":2,"explanation":"El autor explica que saber cuánto llevamos leído, dónde apareció una idea y poder escribir al margen convierten la lectura en un acto que favorece la comprensión."},{"id":"q-15","lecturaId":"lec-3","prompt":"¿Qué ventaja de la lectura digital reconoce el autor como válida?","options":["Buscar palabras al instante, ajustar el tamaño de letra y cargar muchos libros en un aparato.","Leer más rápido sin perder comprensión.","Estudiar sin necesidad de dormir bien.","Subrayar con colores ilimitados."],"correctIndex":0,"explanation":"El autor cita textualmente las ventajas digitales —búsqueda instantánea, letra ajustable, cientos de libros— y acepta que no desaparecen por defender el papel."},{"id":"q-16","lecturaId":"lec-3","prompt":"De acuerdo con la conclusión del texto, la mejor actitud ante el papel y la pantalla es…","options":["usar siempre papel, porque la pantalla no sirve para nada.","usar siempre pantallas, porque son más modernas.","elegir el soporte según el propósito: pantalla para lecturas rápidas y papel para estudiar a fondo.","regalar los dispositivos y regresar a las bibliotecas."],"correctIndex":2,"explanation":"El cierre es explícito: \"se trata de elegir bien según el propósito\"; la pantalla sirve para novelas rápidas y el papel para estudiar, subrayar y volver a las ideas."},{"id":"q-17","lecturaId":"lec-3","prompt":"Cuando el autor dice que el papel es \"un aliado difícil de superar\", quiere decir que…","options":["es imposible superar al papel en cualquier tipo de lectura.","el papel sigue siendo una opción muy fuerte para estudiar a fondo.","los libros de papel están desapareciendo de las escuelas.","el papel supera a la pantalla en precio y durabilidad."],"correctIndex":1,"explanation":"La metáfora del \"aliado\" presenta al papel como un apoyo valioso: difícil de vencer en la tarea concreta de estudiar a fondo, no en todos los usos posibles."},{"id":"q-18","lecturaId":"lec-3","prompt":"¿A qué tipo de texto pertenece esta lectura?","options":["Un cuento, porque narra una historia con personajes.","Una noticia, porque reporta un hecho reciente.","Un artículo de opinión, porque defiende una postura y reconoce los argumentos contrarios.","Un instructivo, porque da pasos para leer mejor."],"correctIndex":2,"explanation":"El texto defiende una tesis, aporta razones, concede las ventajas del contrario y cierra con una postura matizada: rasgos propios del artículo de opinión."},{"id":"q-19","lecturaId":"lec-4","prompt":"¿Cuál es la idea central de la crónica?","options":["La observación del cielo nocturno despierta asombro y cambia la forma de ver lo cotidiano.","Los telescopios son instrumentos peligrosos para los estudiantes.","La ciudad es el mejor lugar para observar las estrellas.","Los guías turísticos ganan poco dinero por su trabajo."],"correctIndex":0,"explanation":"La crónica narra cómo el grupo descubre el cielo en la cima y termina reflexionando sobre lo \"pequeño que es nuestro ruido de todos los días\" frente a la inmensidad que se ve al apagar la luz."},{"id":"q-20","lecturaId":"lec-4","prompt":"¿Qué hizo el señor Toño apenas llegaron a la cima?","options":["Encendió una fogata para alumbrar el cerro.","Apagó la lámpara y pidió un minuto de silencio.","Repartió café caliente entre los estudiantes.","Les mostró fotografías de Saturno."],"correctIndex":1,"explanation":"El texto lo dice de manera explícita: \"el señor Toño apagó la lámpara y nos pidió un minuto de silencio\", y solo después el cielo se llenó de puntos de luz."},{"id":"q-21","lecturaId":"lec-4","prompt":"La pregunta de Mariana, \"¿Y eso es real?\", revela que…","options":["no estaba poniendo atención a la explicación del guía.","le parecía demasiado perfecto lo que veía por el telescopio.","quería burlarse del señor Toño.","prefería ver planetas en fotografías que en el telescopio."],"correctIndex":1,"explanation":"La pregunta expresa asombro: Saturno con sus anillos le parecía tan perfecto que no podía creer que fuera real. El narrador nota que, por primera vez, nadie se rio."},{"id":"q-22","lecturaId":"lec-4","prompt":"En el texto, \"contaminación lumínica\" se refiere a…","options":["la suciedad que producen las fábricas de la ciudad.","el exceso de luz artificial que impide ver las estrellas.","las lámparas rotas de los parques.","la luz del Sol que tapa a los planetas."],"correctIndex":1,"explanation":"El guía lo aclara al señalar la Vía Láctea: \"Es la ciudad la que no nos deja verla: sus luces se llaman contaminación lumínica\"."},{"id":"q-23","lecturaId":"lec-4","prompt":"¿Por qué este texto es una crónica y no un cuento?","options":["Porque inventa personajes y un final sorprendente.","Porque narra una experiencia real en orden temporal, con detalles del lugar y de las personas.","Porque explica paso a paso cómo usar un telescopio.","Porque está escrito en verso y con rimas."],"correctIndex":1,"explanation":"La crónica relata un suceso vivido (la subida al cerro) siguiendo el tiempo —de las ocho de la noche al amanecer—, con descripciones, diálogos y una reflexión final."},{"id":"q-24","lecturaId":"lec-4","prompt":"¿Qué mensaje transmite la reflexión final del narrador?","options":["Que el cerro es peligroso y no deberían volver a subir.","Que la ciudad es más importante que el cielo.","Que existen maravillas enormes que dejamos de ver por el ruido y las luces de todos los días.","Que los estudiantes deben estudiar astronomía para graduarse."],"correctIndex":2,"explanation":"El cierre —\"vimos lo pequeño que es nuestro ruido de todos los días y lo inmenso que es lo que existe cuando alguien apaga la luz\"— invita a valorar lo que la rutina oculta."},{"id":"q-25","lecturaId":"lec-5","prompt":"¿Cuál es la idea principal del texto?","options":["El maíz es un alimento antiguo que ya casi nadie consume.","El maíz y sus técnicas de cultivo y preparación son fundamento cultural y alimentario de México.","La nixtamalización es un método de cocina que solo se usa en las fiestas.","Las tortillas deben prepararse con maíz azul para ser nutritivas."],"correctIndex":1,"explanation":"El texto recorre la historia, la técnica y el cultivo del maíz para mostrar que alimentó y organizó a las civilizaciones y sigue siendo pilar de la cultura."},{"id":"q-26","lecturaId":"lec-5","prompt":"Según el texto, ¿qué efectos tiene la nixtamalización?","options":["Endulza el maíz y lo vuelve más caro.","Hace que el grano libere nutrientes que el cuerpo aprovecha mejor y que la masa sea elástica.","Permite guardar el maíz por más de diez años.","Convierte el maíz en una bebida fermentada."],"correctIndex":1,"explanation":"El texto explica que cocer el maíz con cal \"libera nutrientes que el cuerpo aprovecha mejor\" y produce \"masa elástica, lista para tortillas, tamales o pozole\"."},{"id":"q-27","lecturaId":"lec-5","prompt":"De la lectura se puede inferir que conservar las variedades criollas de maíz es importante porque…","options":["son las únicas que se pueden exportar a otros países.","cuestan menos que las variedades modernas.","protegen la diversidad, los sabores y los saberes que forman parte de la cultura.","necesitan más agua que las variedades modernas."],"correctIndex":2,"explanation":"El texto llama a esa diversidad \"un tesoro vivo\" y afirma que protegerla \"es proteger también la cocina, las fiestas y los saberes que nacieron con ella\"."},{"id":"q-28","lecturaId":"lec-5","prompt":"En el texto, la palabra MILPA se refiere a…","options":["una fiesta que se celebra cada año en los pueblos.","un sistema de cultivo donde el maíz crece junto con otras plantas que se ayudan entre sí.","una variedad de maíz de color azul.","un mercado donde se venden granos y semillas."],"correctIndex":1,"explanation":"El texto define la milpa: \"En ella no crece solo: junto a él se siembran frijol, calabaza y otras plantas que se ayudan entre sí\". Es un sistema de cultivo, no una fiesta ni una variedad."},{"id":"q-29","lecturaId":"lec-5","prompt":"¿Cuál es el propósito principal del texto?","options":["Convencer a los lectores de sembrar maíz en sus casas.","Explicar el valor histórico, alimentario y cultural del maíz.","Criticar a quienes compran tortillas en las tiendas.","Comparar la cocina mexicana con la de otros países."],"correctIndex":1,"explanation":"Es un texto expositivo: informa sobre la domesticación, la nixtamalización, la milpa y el patrimonio cultural ligado al maíz, sin dar órdenes ni emitir juicios."},{"id":"q-30","lecturaId":"lec-5","prompt":"¿Cuál de los siguientes enunciados del texto es un DATO verificable y no una opinión?","options":["\"La milpa no es un campo cualquiera; es una forma de pensar la tierra.\"","\"El maíz es el alimento más delicioso del mundo.\"","\"En 2010 la cocina tradicional mexicana fue inscrita en la lista del patrimonio cultural inmaterial de la humanidad.\"","\"Proteger el maíz debería ser obligación de todos los gobiernos.\""],"correctIndex":2,"explanation":"La inscripción de la UNESCO en 2010 es un hecho comprobable. Las demás opciones expresan valoraciones (\"no es un campo cualquiera\", \"el más delicioso\", \"debería\"), es decir, opiniones."}]}'::jsonb;
$$;

revoke all on function public.app_reading_exam_bank() from public;

create or replace function public.app_reading_exam_status()
returns jsonb
language sql
stable
security definer
set search_path = public, pg_temp
set row_security = off
as $$
  select jsonb_build_object(
    'subject', 'espanol',
    'kind', 'reading_comprehension',
    'enabled', coalesce(
      (select (value #>> '{}')::boolean from public.settings where key = 'reading_exam_spanish_enabled'),
      false
    ),
    'maxAttempts', coalesce(
      (select (value #>> '{}')::int from public.settings where key = 'reading_exam_spanish_max_attempts'),
      0
    ),
    'sections', jsonb_array_length((public.app_reading_exam_bank()->'lecturas')),
    'questions', jsonb_array_length((public.app_reading_exam_bank()->'preguntas'))
  );
$$;

revoke all on function public.app_reading_exam_status() from public;
grant execute on function public.app_reading_exam_status() to authenticated;

-- Estado efectivo (respeta intentos globales/grupo; espejo de final exam)
create or replace function public.app_effective_reading_exam_status()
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

  v_bank := public.app_reading_exam_bank();
  v_enabled := coalesce((select (value #>> '{}')::boolean from public.settings where key = 'reading_exam_spanish_enabled'), false);
  v_global_max := greatest(0, coalesce((select (value #>> '{}')::int from public.settings where key = 'reading_exam_spanish_max_attempts'), 0));

  if v_group_id is not null then
    select coalesce(gec.max_attempts, 0) into v_group_max
      from public.group_exam_config gec
     where gec.group_id = v_group_id;
  end if;
  v_group_max := greatest(0, coalesce(v_group_max, 0));

  -- límite efectivo: si alguno es 0 se ignora; si ambos >0 toma el menor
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
      'subject','espanol','kind','reading_comprehension','enabled',v_enabled,
      'maxAttempts',v_effective,'attemptsUsed',0,'attemptsRemaining',case when v_effective=0 then null else v_effective end,
      'sections', jsonb_array_length(v_bank->'lecturas'),
      'questions', jsonb_array_length(v_bank->'preguntas'),
      'inProgressSessionId', null
    );
  end if;

  select count(*)::int into v_used
    from public.reading_exam_sessions
   where student_id = v_student_id and status = 'completed';

  select id into v_in_progress
    from public.reading_exam_sessions
   where student_id = v_student_id and status = 'in_progress'
   order by started_at desc
   limit 1;

  return jsonb_build_object(
    'subject','espanol','kind','reading_comprehension','enabled',v_enabled,
    'maxAttempts',v_effective,
    'attemptsUsed',v_used,
    'attemptsRemaining', case when v_effective=0 then null else greatest(v_effective - v_used, 0) end,
    'sections', jsonb_array_length(v_bank->'lecturas'),
    'questions', jsonb_array_length(v_bank->'preguntas'),
    'inProgressSessionId', v_in_progress
  );
end;
$$;

revoke all on function public.app_effective_reading_exam_status() from public;
grant execute on function public.app_effective_reading_exam_status() to authenticated;


create or replace function public.app_start_reading_exam()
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
  v_lec jsonb;
  v_q jsonb;
  v_section_no int := 0;
  v_q_no int := 0;
  v_question_id bigint;
  v_opt text;
  v_opts jsonb;
  v_i int;
  v_sec_questions jsonb;
  v_seed text;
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

  v_enabled := coalesce((select (value #>> '{}')::boolean from public.settings where key = 'reading_exam_spanish_enabled'), false);
  if not v_enabled then
    raise exception 'El examen de lectura aún no está activo' using errcode = '42501';
  end if;

  -- límite de intentos (mismo criterio que examen final)
  v_global_max := greatest(0, coalesce((select (value #>> '{}')::int from public.settings where key = 'reading_exam_spanish_max_attempts'), 0));
  if v_group_id is not null then
    select coalesce(gec.max_attempts, 0) into v_group_max from public.group_exam_config gec where gec.group_id = v_group_id;
  end if;
  v_group_max := greatest(0, coalesce(v_group_max, 0));
  if v_global_max > 0 and v_group_max > 0 then v_effective := least(v_global_max, v_group_max);
  elsif v_global_max > 0 then v_effective := v_global_max;
  elsif v_group_max > 0 then v_effective := v_group_max;
  else v_effective := 0; end if;

  select id into v_in_progress
    from public.reading_exam_sessions
   where student_id = v_student_id and status = 'in_progress'
   order by started_at desc limit 1;
  if v_in_progress is not null then
    raise exception 'Ya tienes una sesión en curso de este examen' using errcode = '23505';
  end if;

  select count(*)::int into v_used from public.reading_exam_sessions where student_id = v_student_id and status = 'completed';
  if v_effective > 0 and v_used >= v_effective then
    raise exception 'Ya usaste tus intentos disponibles para este examen' using errcode = '42501';
  end if;

  v_bank := public.app_reading_exam_bank();
  v_seed := md5(v_student_id::text || clock_timestamp()::text || random()::text);

  insert into public.reading_exam_sessions (student_id, subject_id, sections)
  values (v_student_id, 'espanol', '[]'::jsonb)
  returning id into v_session_id;

  for v_lec in
    select value from jsonb_array_elements(v_bank->'lecturas')
  loop
    v_section_no := v_section_no + 1;
    v_sections := v_sections || jsonb_build_array(jsonb_build_object(
      'key', v_lec->>'id',
      'title', v_lec->>'titulo',
      'tipo', v_lec->>'tipo',
      'num', v_section_no
    ));

    v_sec_questions := '[]'::jsonb;
    v_q_no := 0;
    for v_q in
      select value from jsonb_array_elements(v_bank->'preguntas') q
       where q.value->>'lecturaId' = v_lec->>'id'
    loop
      v_q_no := v_q_no + 1;
      v_total := v_total + 1;

      insert into public.reading_exam_questions (
        session_id, student_id, section_key, section_title, section_num,
        position, question_key, prompt, options
      ) values (
        v_session_id, v_student_id,
        v_lec->>'id', v_lec->>'titulo', v_section_no,
        v_q_no, v_q->>'id', v_q->>'prompt', v_q->'options'
      ) returning id into v_question_id;

      insert into public.reading_exam_key (question_id, correct_index, explanation)
      values (v_question_id, (v_q->>'correctIndex')::int, v_q->>'explanation');

      insert into public.reading_exam_answers (session_id, student_id, question_id)
      values (v_session_id, v_student_id, v_question_id);

      v_sec_questions := v_sec_questions || jsonb_build_array(jsonb_build_object(
        'id', v_question_id,
        'key', v_q->>'id',
        'prompt', v_q->>'prompt',
        'options', v_q->'options',
        'selectedIndex', null,
        'durationMs', 0
      ));
    end loop;

    v_questions := v_questions || jsonb_build_array(jsonb_build_object(
      'key', v_lec->>'id',
      'title', v_lec->>'titulo',
      'tipo', v_lec->>'tipo',
      'texto', v_lec->>'texto',
      'autor', v_lec->>'autor',
      'num', v_section_no,
      'questions', v_sec_questions
    ));
  end loop;

  update public.reading_exam_sessions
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

revoke all on function public.app_start_reading_exam() from public;
grant execute on function public.app_start_reading_exam() to authenticated;


create or replace function public.app_answer_reading_exam(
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
    from public.reading_exam_sessions
   where id = p_session_id and student_id = v_student_id
   for update;
  if not found then
    raise exception 'Sesión no encontrada' using errcode = '42501';
  end if;
  if v_session.status <> 'in_progress' then
    raise exception 'La sesión ya fue entregada' using errcode = '42501';
  end if;

  select q.id, q.options into v_q
    from public.reading_exam_questions q
   where q.id = p_question_id and q.session_id = p_session_id and q.student_id = v_student_id;
  if not found then
    raise exception 'Pregunta no encontrada' using errcode = '42501';
  end if;

  if p_selected_index is null or p_selected_index < 0 or p_selected_index >= jsonb_array_length(v_q.options) then
    raise exception 'Opción inválida' using errcode = '22023';
  end if;

  update public.reading_exam_answers
     set selected_index = p_selected_index,
         duration_ms = greatest(0, coalesce(p_duration_ms, 0)),
         answered_at = v_now
   where question_id = p_question_id and session_id = p_session_id and student_id = v_student_id;

  update public.reading_exam_sessions s
     set answered_questions = (
       select count(*)::int from public.reading_exam_answers a
        where a.session_id = s.id and a.selected_index is not null
     )
   where s.id = p_session_id;

  return jsonb_build_object('ok', true, 'questionId', p_question_id, 'selectedIndex', p_selected_index);
end;
$$;

revoke all on function public.app_answer_reading_exam(uuid, bigint, int, int) from public;
grant execute on function public.app_answer_reading_exam(uuid, bigint, int, int) to authenticated;

create or replace function public.app_finish_reading_exam(p_session_id uuid)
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
    from public.reading_exam_sessions
   where id = p_session_id and student_id = v_student_id
   for update;
  if not found then
    raise exception 'Sesión no encontrada' using errcode = '42501';
  end if;

  if v_session.status = 'completed' then
    -- devolver resultado ya calculado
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
      from public.reading_exam_questions q
      join public.reading_exam_key k on k.question_id = q.id
      left join public.reading_exam_answers a on a.question_id = q.id and a.session_id = q.session_id
     where q.session_id = p_session_id;

    v_score := case when v_total > 0 then round((v_correct::numeric * 100.0) / v_total, 2) else 0 end;
    v_duration := greatest(0, floor(extract(epoch from (v_now - v_session.started_at)) * 1000)::bigint);

    update public.reading_exam_sessions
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
          'options', qq.options,
          'selectedIndex', aa.selected_index,
          'correctIndex', kk.correct_index,
          'isCorrect', (aa.selected_index = kk.correct_index),
          'explanation', kk.explanation,
          'durationMs', coalesce(aa.duration_ms, 0)
        ) order by qq.position), '[]'::jsonb)
        from public.reading_exam_questions qq
        join public.reading_exam_key kk on kk.question_id = qq.id
        left join public.reading_exam_answers aa on aa.question_id = qq.id
        where qq.session_id = p_session_id and qq.section_key = q.section_key
      )
    ) as sec
    from public.reading_exam_questions q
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

revoke all on function public.app_finish_reading_exam(uuid) from public;
grant execute on function public.app_finish_reading_exam(uuid) to authenticated;


-- Reanudar sesión en curso (no crea otro intento).
create or replace function public.app_resume_reading_exam()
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
    from public.reading_exam_sessions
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
      'tipo', (select lec.value->>'tipo' from jsonb_array_elements(public.app_reading_exam_bank()->'lecturas') lec where lec.value->>'id' = q.section_key limit 1),
      'texto', (select lec.value->>'texto' from jsonb_array_elements(public.app_reading_exam_bank()->'lecturas') lec where lec.value->>'id' = q.section_key limit 1),
      'autor', (select lec.value->>'autor' from jsonb_array_elements(public.app_reading_exam_bank()->'lecturas') lec where lec.value->>'id' = q.section_key limit 1),
      'num', q.section_num,
      'questions', (
        select coalesce(jsonb_agg(jsonb_build_object(
          'id', qq.id,
          'key', qq.question_key,
          'prompt', qq.prompt,
          'options', qq.options,
          'selectedIndex', aa.selected_index,
          'durationMs', coalesce(aa.duration_ms, 0)
        ) order by qq.position), '[]'::jsonb)
        from public.reading_exam_questions qq
        left join public.reading_exam_answers aa on aa.question_id = qq.id
        where qq.session_id = v_session.id and qq.section_key = q.section_key
      )
    ) as sec
    from public.reading_exam_questions q
    where q.session_id = v_session.id
    group by q.section_num, q.section_key, q.section_title
  ) s(sec, sec_num);

  return jsonb_build_object(
    'sessionId', v_session.id,
    'status', v_session.status,
    'startedAt', v_session.started_at,
    'totalQuestions', v_session.total_questions,
    'answeredQuestions', (select count(*)::int from public.reading_exam_answers where session_id = v_session.id and selected_index is not null),
    'sections', v_sections
  );
end;
$$;

revoke all on function public.app_resume_reading_exam() from public;
grant execute on function public.app_resume_reading_exam() to authenticated;
