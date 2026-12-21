import { supabase, isConfigured, toStudentEmail, studentEmailDomain, appEnv } from '../lib/supabase.js';
import { downloadReceiptPdf } from './receipt-pdf.js';
import { fetchExamSummary, fetchHvExamSummary, fetchReadingExamSummary, examDashboardCard, lecturaExamStudentCard, hvExamStudentCard, openFinalExam, EXAM_GUIDE_URL } from './final-exam.js';
import { MATE_BANK } from './mate-bank-data.js';
import { LECTURAS, EXAMEN_LECTURAS } from './lectura-exam-data.js';
import { HV_PREGUNTAS, HV_SECCIONES } from './hv-exam-data.js';
import { vocationalDashboardCard } from './vocational.js';

const roleLabels = {
  admin: 'Administrador',
  teacher: 'Profesor',
  student: 'Alumno',
  guardian: 'Tutor'
};

const roleCopy = {
  admin: 'Administra usuarios, contenido y configuración del piloto.',
  teacher: 'Activa unidades, registra asistencia y da seguimiento a tu grupo.',
  student: 'Tus unidades activas aparecerán aquí cuando el profesor las abra.',
  guardian: 'Aquí verás el avance de tus hijos cuando la cuenta esté vinculada.'
};

const progressLabels = {
  not_started: 'Sin empezar',
  in_progress: 'En progreso',
  completed: 'Completada',
  mastered: 'Dominada'
};

const quizPartLabels = {
  tipo: 'Preguntas tipo examen',
  reto: 'Reto final',
  capitulo: 'Repaso por conceptos'
};

const assignmentStatusLabels = {
  draft: 'Borrador',
  active: 'Activa',
  closed: 'Cerrada'
};

// Debe coincidir con settings.privacy_document_version de la base.
// La versión vigente también se lee de la vista pública `privacy_document`.
const PRIVACY_DOCUMENT_VERSION = 'v3-2026';

// Etiqueta de versión visible en la cabecera: sirve para confirmar que el
// navegador cargó el build más reciente (no una versión en caché).
const APP_BUILD = 'v9-grupos';

// FUN-09: tamaño de página compartido por los listados paginados.
const PAGE_SIZE = 20;

const staffTabLabels = {
  dashboard: '📊 Dashboard',
  grupos: '🏫 Grupos',
  alumnos: '👥 Alumnos',
  examen: '🎓 Exámenes',
  materias: '📚 Materias',
  asistencia: '📅 Asistencia',
  pagos: '💳 Pagos',
  tareas: '📝 Tareas',
  actividad: '📈 Actividad',
  tutores: '💬 Tutores',
  usuarios: '🛠️ Usuarios',
  contenido: '🗂️ Contenido',
  auditoria: '🧾 Auditoría',
  configuracion: '⚙️ Configuración'
};

// Iconos de línea (estilo lucide, los mismos del diseño de referencia).
const SVG = 'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

const staffNavIcons = {
  dashboard: `<svg ${SVG}><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>`,
  grupos: `<svg ${SVG}><path d="M14 22v-4a2 2 0 1 0-4 0v4"/><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2"/><path d="M18 5v17"/><path d="m12 3 10 5-10 5L2 8Z"/></svg>`,
  alumnos: `<svg ${SVG}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  examen: `<svg ${SVG}><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>`,
  materias: `<svg ${SVG}><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>`,
  asistencia: `<svg ${SVG}><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>`,
  pagos: `<svg ${SVG}><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,
  tareas: `<svg ${SVG}><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>`,
  actividad: `<svg ${SVG}><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>`,
  tutores: `<svg ${SVG}><path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/></svg>`,
  usuarios: `<svg ${SVG}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  contenido: `<svg ${SVG}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>`,
  auditoria: `<svg ${SVG}><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3"/><path d="m9 18-1.5-1.5"/><circle cx="5" cy="14" r="3"/></svg>`,
  configuracion: `<svg ${SVG}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,
  vocacional: `<svg ${SVG}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  collapse: `<svg ${SVG}><path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/></svg>`,
  expand: `<svg ${SVG}><path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/></svg>`,
  logout: `<svg ${SVG}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`
};

function navIconFor(key) {
  return staffNavIcons[key] || staffNavIcons.dashboard;
}

const attendanceLabels = {
  present: 'Presente',
  late: 'Tarde',
  excused: 'Justificado',
  absent: 'Falta'
};

const assessmentTypeLabels = {
  diagnostic: 'Diagnóstico',
  quiz: 'Examen corto',
  exam: 'Examen',
  project: 'Tarea / Proyecto',
  participation: 'Participación',
  other: 'Otra'
};

/* ---------------- Tests del alumno: personalidad y orientación ---------------- */

const personalityDimensionLabels = {
  apertura: {
    label: 'Apertura a la experiencia',
    emoji: '💡',
    copy: 'Curiosidad, imaginación y ganas de aprender cosas nuevas.'
  },
  responsabilidad: {
    label: 'Responsabilidad',
    emoji: '🎯',
    copy: 'Constancia, orden y cumplimiento de tus metas.'
  },
  extraversion: {
    label: 'Extraversión',
    emoji: '🗣️',
    copy: 'Energía social y facilidad para conectar con otras personas.'
  },
  amabilidad: {
    label: 'Amabilidad',
    emoji: '🤝',
    copy: 'Empatía, respeto y ganas de colaborar.'
  },
  estabilidad: {
    label: 'Estabilidad emocional',
    emoji: '🌊',
    copy: 'Calma y manejo de la presión en momentos difíciles.'
  }
};

const personalityQuestions = [
  { id: 'p1', dim: 'apertura', text: 'Me gusta probar cosas nuevas y aprender temas distintos.' },
  { id: 'p2', dim: 'apertura', text: 'Soy imaginativo/a y disfruto crear ideas, historias o proyectos.' },
  { id: 'p3', dim: 'apertura', reverse: true, text: 'Prefiero quedarme con las rutinas de siempre antes que probar novedades.' },
  { id: 'p4', dim: 'responsabilidad', text: 'Cumplo mis tareas aunque no tenga muchas ganas.' },
  { id: 'p5', dim: 'responsabilidad', text: 'Organizo mi tiempo y mis materiales con anticipación.' },
  { id: 'p6', dim: 'responsabilidad', reverse: true, text: 'Dejo las cosas para el último momento.' },
  { id: 'p7', dim: 'extraversion', text: 'Disfruto hablar con gente nueva y hacer amigos.' },
  { id: 'p8', dim: 'extraversion', text: 'Me siento con energía cuando estoy en grupo.' },
  { id: 'p9', dim: 'extraversion', reverse: true, text: 'Prefiero quedarme callado/a en reuniones grandes.' },
  { id: 'p10', dim: 'amabilidad', text: 'Escucho y ayudo cuando alguien tiene un problema.' },
  { id: 'p11', dim: 'amabilidad', reverse: true, text: 'Me cuesta ponerme en el lugar de los demás.' },
  { id: 'p12', dim: 'amabilidad', text: 'Trato con respeto a quienes piensan distinto a mí.' },
  { id: 'p13', dim: 'estabilidad', text: 'Me recupero rápido cuando algo me sale mal.' },
  { id: 'p14', dim: 'estabilidad', reverse: true, text: 'Me preocupo mucho por cosas que todavía no pasan.' },
  { id: 'p15', dim: 'estabilidad', text: 'Mantengo la calma en situaciones de presión.' }
];

const personalityScale = [
  { label: 'Nada', emoji: '😐' },
  { label: 'Poco', emoji: '🙂' },
  { label: 'A veces', emoji: '😌' },
  { label: 'Bastante', emoji: '😄' },
  { label: 'Mucho', emoji: '🤩' }
];

const vocationalSteps = [
  {
    id: 'series',
    title: 'Contenido que disfrutas',
    prompt: '¿Qué series, películas o videos sueles ver?',
    help: 'Elige todo lo que de verdad ves. Tus gustos nos ayudan a detectar áreas de interés.',
    options: [
      { label: 'Novelas y K-dramas', tags: ['personas', 'emociones'] },
      { label: 'Series de policías, crimen o misterio', tags: ['análisis', 'lógica', 'justicia'] },
      { label: 'Anime', tags: ['creatividad', 'arte'] },
      { label: 'Ciencia ficción y fantasía', tags: ['ciencia', 'tecnología', 'creatividad'] },
      { label: 'Documentales de naturaleza', tags: ['ciencia', 'naturaleza'] },
      { label: 'Documentales de historia', tags: ['historia', 'cultura'] },
      { label: 'Deportes', tags: ['deporte', 'equipo', 'salud'] },
      { label: 'Comedia', tags: ['creatividad', 'personas'] },
      { label: 'Drama', tags: ['personas', 'emociones'] },
      { label: 'Terror o suspenso', tags: ['análisis', 'creatividad'] },
      { label: 'Caricaturas', tags: ['arte', 'creatividad'] },
      { label: 'Reality shows', tags: ['personas', 'actualidad'] },
      { label: 'Superhéroes', tags: ['justicia', 'creatividad'] },
      { label: 'Videos de YouTube', tags: ['actualidad', 'tecnología'] },
      { label: 'Podcasts', tags: ['cultura', 'actualidad'] },
      { label: 'Videojuegos', tags: ['tecnología', 'lógica'] },
      { label: 'Contenido de cocina', tags: ['cocina', 'creatividad'] },
      { label: 'Música y conciertos', tags: ['música', 'arte'] },
      { label: 'Moda y belleza', tags: ['diseño', 'creatividad'] },
      { label: 'Tecnología y gadgets', tags: ['tecnología', 'ciencia'] }
    ]
  },
  {
    id: 'subjects',
    title: 'Materias favoritas',
    prompt: '¿Qué materias de la escuela disfrutas o se te dan mejor?',
    help: 'Piensa en las clases que más te gustan, aunque no seas el mejor de tu grupo.',
    options: [
      { label: 'Español y Literatura', tags: ['lectura', 'escritura'] },
      { label: 'Matemáticas', tags: ['cálculo', 'lógica'] },
      { label: 'Física y Química', tags: ['ciencia', 'experimentos'] },
      { label: 'Biología', tags: ['ciencia', 'naturaleza'] },
      { label: 'Historia', tags: ['historia', 'cultura'] },
      { label: 'Geografía', tags: ['naturaleza', 'cultura'] },
      { label: 'Inglés u otros idiomas', tags: ['idiomas', 'cultura'] },
      { label: 'Computación', tags: ['tecnología', 'lógica'] },
      { label: 'Artes', tags: ['arte', 'creatividad'] },
      { label: 'Música', tags: ['música', 'arte'] },
      { label: 'Educación física', tags: ['deporte', 'salud'] },
      { label: 'Civismo o Ética', tags: ['sociedad', 'debate'] },
      { label: 'Tecnología o taller', tags: ['manualidades', 'construcción'] }
    ]
  },
  {
    id: 'activities',
    title: 'Actividades favoritas',
    prompt: '¿Qué actividades disfrutas hacer en tu tiempo libre o en la escuela?',
    help: 'Marca todas las que realmente disfrutes, no las que creas que deberías elegir.',
    options: [
      { label: 'Leer', tags: ['lectura', 'cultura'] },
      { label: 'Escribir', tags: ['escritura', 'creatividad'] },
      { label: 'Resolver problemas matemáticos', tags: ['cálculo', 'lógica'] },
      { label: 'Hacer experimentos', tags: ['ciencia', 'experimentos'] },
      { label: 'Dibujar o diseñar', tags: ['arte', 'diseño'] },
      { label: 'Tocar un instrumento o cantar', tags: ['música', 'arte'] },
      { label: 'Hacer deporte', tags: ['deporte', 'salud'] },
      { label: 'Bailar', tags: ['arte', 'deporte'] },
      { label: 'Ayudar a otras personas', tags: ['ayudar', 'empatía'] },
      { label: 'Usar computadoras o programar', tags: ['tecnología', 'lógica'] },
      { label: 'Jugar videojuegos', tags: ['tecnología', 'lógica'] },
      { label: 'Cuidar plantas o animales', tags: ['naturaleza', 'animales'] },
      { label: 'Cocinar', tags: ['cocina', 'creatividad'] },
      { label: 'Armar o reparar cosas', tags: ['manualidades', 'construcción'] },
      { label: 'Debatir', tags: ['debate', 'sociedad'] },
      { label: 'Organizar eventos', tags: ['organización', 'liderazgo'] },
      { label: 'Aprender idiomas', tags: ['idiomas', 'cultura'] },
      { label: 'Vender o emprender', tags: ['negocios', 'emprendimiento'] }
    ]
  },
  {
    id: 'aptitudes',
    title: 'Aptitudes',
    prompt: '¿En qué te sientes bueno/a o crees que destacas?',
    help: 'Piensa en lo que profesores, familiares o amigos te han reconocido.',
    options: [
      { label: 'Cálculo mental', tags: ['cálculo'] },
      { label: 'Comprensión de lectura', tags: ['lectura'] },
      { label: 'Escritura', tags: ['escritura'] },
      { label: 'Memorizar', tags: ['memoria'] },
      { label: 'Creatividad', tags: ['creatividad'] },
      { label: 'Comunicación', tags: ['comunicación'] },
      { label: 'Liderazgo', tags: ['liderazgo'] },
      { label: 'Organización', tags: ['organización'] },
      { label: 'Tecnología', tags: ['tecnología'] },
      { label: 'Deporte', tags: ['deporte'] },
      { label: 'Música', tags: ['música'] },
      { label: 'Dibujo o arte', tags: ['arte'] },
      { label: 'Empatía', tags: ['empatía'] },
      { label: 'Resolver conflictos', tags: ['sociedad', 'empatía'] },
      { label: 'Manualidades', tags: ['manualidades'] },
      { label: 'Análisis de datos', tags: ['datos', 'análisis'] }
    ]
  },
  {
    id: 'workdays',
    title: 'Un día de trabajo',
    prompt: '¿Qué te gustaría hacer en un día de trabajo?',
    help: 'Imagina tu rutina ideal. Elige las actividades que más te emocionen.',
    options: [
      { label: 'Atender y ayudar personas', tags: ['ayudar', 'personas'] },
      { label: 'Resolver problemas con números', tags: ['cálculo', 'análisis'] },
      { label: 'Crear diseños o contenido', tags: ['creatividad', 'diseño'] },
      { label: 'Construir o reparar cosas', tags: ['construcción', 'manualidades'] },
      { label: 'Investigar y experimentar', tags: ['ciencia', 'experimentos'] },
      { label: 'Vender o negociar', tags: ['negocios', 'comunicación'] },
      { label: 'Enseñar o capacitar', tags: ['comunicación', 'personas'] },
      { label: 'Organizar equipos o eventos', tags: ['organización', 'liderazgo'] },
      { label: 'Cuidar animales', tags: ['animales', 'naturaleza'] },
      { label: 'Cuidar la salud de personas', tags: ['salud', 'ayudar'] },
      { label: 'Programar o crear apps', tags: ['tecnología', 'lógica'] },
      { label: 'Escribir historias o noticias', tags: ['escritura', 'lectura'] },
      { label: 'Defender causas o personas', tags: ['justicia', 'debate'] },
      { label: 'Cocinar o preparar alimentos', tags: ['cocina', 'creatividad'] },
      { label: 'Producir música o videos', tags: ['música', 'creatividad'] },
      { label: 'Entrenar o competir', tags: ['deporte', 'salud'] }
    ]
  },
  {
    id: 'environment',
    title: 'Ambiente de trabajo',
    prompt: '¿Cómo te imaginas trabajando en el futuro?',
    help: 'Puedes elegir varios ambientes. No hay respuestas correctas o incorrectas.',
    options: [
      { label: 'Solo/a', tags: ['autonomía'] },
      { label: 'En equipo', tags: ['equipo'] },
      { label: 'Al aire libre', tags: ['naturaleza'] },
      { label: 'En oficina', tags: ['organización'] },
      { label: 'En laboratorio', tags: ['experimentos'] },
      { label: 'Con personas', tags: ['personas'] },
      { label: 'Con animales', tags: ['animales'] },
      { label: 'Con números y datos', tags: ['datos', 'cálculo'] },
      { label: 'Con tecnología', tags: ['tecnología'] },
      { label: 'Creando cosas', tags: ['creatividad', 'diseño'] },
      { label: 'Ayudando a la comunidad', tags: ['ayudar', 'sociedad'] },
      { label: 'Liderando proyectos', tags: ['liderazgo'] }
    ]
  },
  {
    id: 'values',
    title: 'Lo que valoras',
    prompt: '¿Qué es lo más importante para ti en un futuro trabajo?',
    help: 'Elige hasta tres opciones que más te importen.',
    options: [
      { label: 'Ayudar a los demás', tags: ['ayudar'] },
      { label: 'Creatividad', tags: ['creatividad'] },
      { label: 'Estabilidad económica', tags: ['estabilidad'] },
      { label: 'Libertad', tags: ['autonomía'] },
      { label: 'Aprender siempre', tags: ['ciencia', 'cultura'] },
      { label: 'Liderar', tags: ['liderazgo'] },
      { label: 'Impacto social', tags: ['sociedad'] },
      { label: 'Trabajo seguro', tags: ['estabilidad'] },
      { label: 'Reconocimiento', tags: ['liderazgo'] },
      { label: 'Tiempo libre', tags: ['bienestar'] }
    ]
  },
  {
    id: 'future',
    title: 'Tu futuro',
    prompt: '¿Cómo te imaginas en el futuro?',
    help: 'Elige las escenas que más te gustaría vivir dentro de unos años.',
    options: [
      { label: 'Ayudando a mi comunidad', tags: ['ayudar', 'sociedad'] },
      { label: 'Con mi propio negocio', tags: ['negocios', 'liderazgo'] },
      { label: 'Viviendo de mi arte', tags: ['arte', 'creatividad'] },
      { label: 'Siendo reconocido en mi profesión', tags: ['liderazgo'] },
      { label: 'Viajando por mi trabajo', tags: ['idiomas', 'actualidad'] },
      { label: 'Trabajando con tecnología', tags: ['tecnología'] },
      { label: 'En un hospital o laboratorio', tags: ['salud', 'ciencia'] },
      { label: 'En una oficina', tags: ['organización', 'negocios'] },
      { label: 'Al aire libre', tags: ['naturaleza', 'deporte'] },
      { label: 'Dando clases', tags: ['comunicación', 'personas'] },
      { label: 'En un juzgado o despacho', tags: ['justicia', 'debate'] },
      { label: 'Con estabilidad económica', tags: ['estabilidad'] }
    ]
  }
];

const careerCatalog = [
  { name: 'Medicina', tags: ['salud', 'ciencia', 'ayudar', 'personas'] },
  { name: 'Enfermería', tags: ['salud', 'ayudar', 'personas', 'equipo'] },
  { name: 'Psicología', tags: ['personas', 'emociones', 'ayudar', 'ciencia'] },
  { name: 'Nutrición', tags: ['salud', 'ciencia', 'ayudar', 'bienestar'] },
  { name: 'Veterinaria', tags: ['animales', 'salud', 'ciencia', 'naturaleza'] },
  { name: 'Biología', tags: ['ciencia', 'naturaleza', 'experimentos', 'análisis'] },
  { name: 'Química', tags: ['ciencia', 'experimentos', 'análisis', 'cálculo'] },
  { name: 'Física', tags: ['ciencia', 'cálculo', 'análisis', 'tecnología'] },
  { name: 'Matemáticas', tags: ['cálculo', 'análisis', 'datos', 'lógica'] },
  { name: 'Ingeniería en sistemas', tags: ['tecnología', 'cálculo', 'lógica', 'datos'] },
  { name: 'Ciencia de datos', tags: ['datos', 'cálculo', 'tecnología', 'análisis'] },
  { name: 'Ingeniería civil', tags: ['cálculo', 'construcción', 'naturaleza', 'organización'] },
  { name: 'Ingeniería mecánica', tags: ['cálculo', 'construcción', 'tecnología', 'manualidades'] },
  { name: 'Ingeniería industrial', tags: ['cálculo', 'organización', 'negocios', 'liderazgo'] },
  { name: 'Arquitectura', tags: ['arte', 'construcción', 'creatividad', 'diseño'] },
  { name: 'Diseño gráfico', tags: ['arte', 'creatividad', 'tecnología', 'diseño'] },
  { name: 'Animación y videojuegos', tags: ['arte', 'tecnología', 'creatividad', 'lógica'] },
  { name: 'Diseño de modas', tags: ['diseño', 'arte', 'creatividad', 'actualidad'] },
  { name: 'Comunicación', tags: ['escritura', 'personas', 'creatividad', 'actualidad'] },
  { name: 'Periodismo', tags: ['escritura', 'lectura', 'actualidad', 'sociedad'] },
  { name: 'Derecho', tags: ['lectura', 'debate', 'sociedad', 'justicia'] },
  { name: 'Criminología', tags: ['justicia', 'análisis', 'sociedad', 'lógica'] },
  { name: 'Administración', tags: ['organización', 'liderazgo', 'negocios', 'datos'] },
  { name: 'Contaduría', tags: ['cálculo', 'organización', 'datos', 'negocios'] },
  { name: 'Docencia', tags: ['ayudar', 'personas', 'comunicación', 'lectura'] },
  { name: 'Trabajo social', tags: ['ayudar', 'sociedad', 'personas', 'empatía'] },
  { name: 'Gastronomía', tags: ['cocina', 'creatividad', 'manualidades', 'emprendimiento'] },
  { name: 'Música', tags: ['música', 'arte', 'creatividad', 'disciplina'] },
  { name: 'Artes escénicas', tags: ['arte', 'creatividad', 'personas', 'comunicación'] },
  { name: 'Ciencias del deporte', tags: ['deporte', 'salud', 'equipo', 'disciplina'] },
  { name: 'Turismo', tags: ['personas', 'idiomas', 'organización', 'actualidad'] },
  { name: 'Mercadotecnia', tags: ['creatividad', 'negocios', 'personas', 'actualidad'] },
  { name: 'Relaciones internacionales', tags: ['idiomas', 'sociedad', 'debate', 'actualidad'] },
  { name: 'Ciencias políticas', tags: ['sociedad', 'debate', 'actualidad', 'liderazgo'] },
  { name: 'Historia', tags: ['historia', 'cultura', 'lectura', 'sociedad'] },
  { name: 'Literatura', tags: ['lectura', 'escritura', 'cultura', 'creatividad'] },
  { name: 'Lenguas extranjeras', tags: ['idiomas', 'cultura', 'comunicación', 'lectura'] }
];

const testKindLabels = {
  personality: 'Test de personalidad',
  vocational: 'Test de orientación vocacional'
};


const state = {
  mode: 'student',
  session: null,
  profile: null,
  dashboard: null,
  dashboardError: '',
  view: 'dashboard',
  unitView: null,
  unitResults: {},
  error: '',
  notice: '',
  staffTab: 'dashboard',
  paymentsPage: 1,
  sidebarCollapsed: localStorage.getItem('ecoems_sidebar') === 'collapsed',
  collapsedSubjects: readCollapsedSubjects(),
  fichaStudentId: null,
  fichaTrigger: null,
  fichaEscHandler: null,
  unitAssign: null,
  payDialog: null,
  subjectsGroupId: null,
  activeTest: null,
  subjectFilter: 'all',
  loading: true,
  pendingLoginUsername: '',
  studentInvitation: null,
  passwordRecovery: false,
  examAnalytics: null,
  examPassingScore: 70,
  practiceLogs: [],
  taskGenSource: 'mate',
  taskGenTopic: '',
  taskGenCount: 5,
  studentsGroupFilter: 'all',
  examScope: 'all',
  examScopeGroup: '',
  examTopicCohort: 'all',
  examStatusFilter: 'all',
  examExpandedStudent: '',
  examSubjectOpen: 'espanol',
  examOpen: 'espanol:final',
  examRulesOpen: ''
};

let appRoot = null;
let lastSessionToken = null;
let passwordResetCleanup = null;
let dataRequestCleanup = null;

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function readCollapsedSubjects() {
  try {
    const raw = JSON.parse(localStorage.getItem('ecoems_collapsed_subjects') || '[]');
    return new Set(Array.isArray(raw) ? raw : []);
  } catch {
    return new Set();
  }
}

function persistCollapsedSubjects() {
  localStorage.setItem(
    'ecoems_collapsed_subjects',
    JSON.stringify([...state.collapsedSubjects])
  );
}

function toggleCollapsedSubject(subjectId) {
  if (state.collapsedSubjects.has(subjectId)) {
    state.collapsedSubjects.delete(subjectId);
  } else {
    state.collapsedSubjects.add(subjectId);
  }
  persistCollapsedSubjects();
}

function tabParts(label) {
  const [emoji, ...rest] = String(label).split(' ');
  return { emoji, text: rest.join(' ') };
}

// PRIV-04 / COD-01: el navegador no debe conservar preferencias ni borradores
// de una sesión terminada. Se eliminan las claves actuales y las heredadas.
const LEGACY_STORAGE_KEYS = [
  'ecoems_nav_open',
  'ecoems_sidebar_off',
  'curso_comipems_v1',
  'curso_ecoems_alumnos_v1',
  'curso_ecoems_pagos_v1',
  'curso_ecoems_asistencia_v1',
  'curso_ecoems_plan_v1',
  'curso_ecoems_perfiles_v1',
  'curso_ecoems_entregas_v1',
  'lectura_reto_v1',
  'mate_reto_v1'
];

function clearLocalSessionData() {
  const keys = new Set();

  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (key && key.startsWith('ecoems_')) keys.add(key);
  }
  for (const key of LEGACY_STORAGE_KEYS) keys.add(key);
  for (const key of keys) localStorage.removeItem(key);

  state.sidebarCollapsed = false;
  state.collapsedSubjects = new Set();
}

function setError(message) {
  state.error = message;
  state.notice = '';
}

function setNotice(message) {
  state.notice = message;
  state.error = '';
}

// UX-02: un solo helper para los diálogos. Mantiene el foco dentro mientras
// el diálogo está abierto, cierra con Escape y devuelve el foco al disparador.
// Devuelve la función de limpieza que deben llamar los `close*`.
function trapDialogFocus(container, close) {
  if (!container) return () => {};

  const previous = document.activeElement;
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ].join(',');

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }

    if (event.key !== 'Tab') return;

    const items = [...container.querySelectorAll(selector)].filter(
      (element) => element.offsetParent !== null || element === document.activeElement
    );
    if (!items.length) return;

    const first = items[0];
    const last = items[items.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  document.addEventListener('keydown', onKeyDown);
  requestAnimationFrame(() => {
    (container.querySelector('[autofocus]') || container.querySelector(selector))?.focus();
  });

  return () => {
    document.removeEventListener('keydown', onKeyDown);
    if (previous?.isConnected && typeof previous.focus === 'function') previous.focus();
  };
}

function alertMarkup() {
  if (!state.error && !state.notice) return '';
  const isError = Boolean(state.error);
  const type = isError ? 'error' : 'notice';
  const text = state.error || state.notice;
  return `<div class="alert ${type}" role="${isError ? 'alert' : 'status'}" aria-live="${isError ? 'assertive' : 'polite'}">${escapeHtml(text)}</div>`;
}

function headerMarkup() {
  return `
    <header class="top">
      <a class="brand" href="/" aria-label="ECOEMS inicio">
        <span class="brand-mark">E</span>
        <span class="brand-copy">ECOEMS <small>Plataforma</small></span>
      </a>
      <div class="top-actions">
        <span class="env-pill">${escapeHtml(appEnv)}</span>
        <span class="env-pill" title="Versión del build">${escapeHtml(APP_BUILD)}</span>
        <button class="theme-toggle" id="theme-toggle" aria-label="Cambiar tema" title="Cambiar entre modo oscuro y claro">🌓</button>
      </div>
    </header>
  `;
}

function privacyFooterMarkup() {
  const version = state.dashboard?.privacy?.version || PRIVACY_DOCUMENT_VERSION;
  const url = state.dashboard?.privacy?.url || '/privacidad.html';

  return `
    <footer class="privacy-footer">
      <a href="${escapeHtml(url)}" target="_blank" rel="noopener">Aviso de privacidad</a>
      ${state.session ? `
        <span aria-hidden="true">·</span>
        <button class="link-button" type="button" id="data-request-btn">Solicitar mis datos</button>
      ` : ''}
      <span aria-hidden="true">·</span>
      <span>Versión ${escapeHtml(version)}</span>
      <span aria-hidden="true">·</span>
      <span>Documento en revisión legal</span>
    </footer>
  `;
}

function applyTheme() {
  const saved = localStorage.getItem('ecoems_theme');
  document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('ecoems_theme', next);
  const button = appRoot.querySelector('#theme-toggle');
  if (button) button.textContent = next === 'light' ? '☀️' : '🌙';
}

function wireThemeToggle() {
  const button = appRoot.querySelector('#theme-toggle');
  if (!button) return;
  button.textContent = document.documentElement.getAttribute('data-theme') === 'light' ? '☀️' : '🌙';
  button.addEventListener('click', toggleTheme);
}

function renderLoading() {
  appRoot.innerHTML = `
    <div class="shell">
      ${headerMarkup()}
      <main id="main-content" tabindex="-1" class="center">
        <div class="panel loading-panel">
          <div class="spinner" aria-hidden="true"></div>
          <p>Cargando sesión…</p>
        </div>
      </main>
    </div>
  `;
}

function renderConfig() {
  appRoot.innerHTML = `
    <div class="shell">
      ${headerMarkup()}
      <main id="main-content" tabindex="-1" class="center">
        <section class="panel config-panel">
          <span class="kicker">Fase 1 · base local</span>
          <h1>Falta conectar Supabase</h1>
          <p>La estructura del proyecto ya está creada. Para iniciar sesión, copia las llaves de tu proyecto de Supabase en el archivo <code>.env</code>.</p>
          <ol class="steps">
            <li>Copia <code>.env.example</code> a <code>.env</code>.</li>
            <li>Pega <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code>.</li>
            <li>Reinicia el servidor con <code>npm run dev</code>.</li>
          </ol>
          <pre><code>cp .env.example .env
npm run dev</code></pre>
          <p class="muted">El dominio de alumnos configurado es <strong>${escapeHtml(studentEmailDomain)}</strong>.</p>
          <div class="row">
            <span class="pill">Sin datos reales</span>
            <span class="pill">Sin llaves privadas en el frontend</span>
          </div>
        </section>
      </main>
    </div>
  `;
}

function authAsideMarkup({ kicker = 'Plataforma ECOEMS', title, copy, points = [], foot = '' }) {
  return `
    <aside class="auth-aside">
      <span class="kicker">${escapeHtml(kicker)}</span>
      <div class="auth-aside-copy">
        <p class="auth-aside-title">${escapeHtml(title)}</p>
        <p>${escapeHtml(copy)}</p>
      </div>
      <ul class="auth-points">
        ${points.map(([icon, label, detail]) => `
          <li>
            <span class="auth-point-icon" aria-hidden="true">${icon}</span>
            <div><strong>${escapeHtml(label)}</strong><small>${escapeHtml(detail)}</small></div>
          </li>
        `).join('')}
      </ul>
      ${foot ? `<p class="auth-aside-foot">${escapeHtml(foot)}</p>` : ''}
    </aside>
  `;
}

function renderLogin() {
  const isStudent = state.mode === 'student';
  const isGuardian = state.mode === 'guardian';
  const prefillUsername = state.pendingLoginUsername || '';
  state.pendingLoginUsername = '';

  appRoot.innerHTML = `
    <div class="shell">
      ${headerMarkup()}
      <main id="main-content" tabindex="-1" class="center auth-center">
        <div class="auth-shell">
          ${authAsideMarkup({
            title: 'Todo tu avance, en un solo lugar.',
            copy: 'Entra para consultar tus unidades, calificaciones, asistencia y resultados del examen final.',
            points: [
              ['📚', 'Ruta de estudio', 'Unidades, ejercicios y quizzes con tu avance al día.'],
              ['🎓', 'Examen final', 'Resultados, intentos y guía de estudio en un mismo panel.'],
              ['👪', 'Seguimiento familiar', 'Los tutores consultan el avance con consentimiento.']
            ],
            foot: 'Sin autorregistro · Las cuentas las crea la institución.'
          })}
          <div class="auth-panel">
        <section class="panel login-panel">
          <span class="kicker">Acceso al piloto</span>
          <h1>Entra a tu cuenta</h1>
          <p class="muted">Sin autorregistro. Las cuentas las crea el profesor o el administrador.</p>

          <div class="mode-tabs" role="tablist" aria-label="Tipo de acceso">
            <button class="mode-tab ${isStudent ? 'active' : ''}" data-mode="student" role="tab" aria-selected="${isStudent}">Alumno</button>
            <button class="mode-tab ${state.mode === 'teacher' ? 'active' : ''}" data-mode="teacher" role="tab" aria-selected="${state.mode === 'teacher'}">Profesor</button>
            <button class="mode-tab ${isGuardian ? 'active' : ''}" data-mode="guardian" role="tab" aria-selected="${isGuardian}">Tutor</button>
          </div>

          ${alertMarkup()}

          <form id="login-form" class="form">
            ${isStudent ? `
              <label class="field">
                <span>Usuario</span>
                <input name="username" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="ana.martinez o tu correo" value="${escapeHtml(prefillUsername)}" required>
              </label>
              <p class="hint">Entra con el usuario que te dio tu profesor, o con tu <strong>correo</strong> si ya tenías cuenta.</p>
              <label class="field">
                <span>Contraseña</span>
                <input name="password" type="password" autocomplete="current-password" placeholder="Tu contraseña" required>
              </label>
            ` : isGuardian ? `
              <div class="guardian-login-note">
                <span class="card-label">Acceso para tutores</span>
                <h2>Usa tu enlace de acceso</h2>
                <p>Tu profesor te envía el enlace de acceso por <strong>correo electrónico</strong>. Ábrelo desde tu bandeja de entrada y entrarás directo, sin contraseña.</p>
                <p class="hint">¿El enlace venció o no lo tienes? Pídele a tu profesor que te reenvíe la invitación.</p>
              </div>
            ` : `
              <label class="field">
                <span>Correo</span>
                <input name="email" type="email" autocomplete="email" placeholder="profesor@correo.com" required>
              </label>
              <label class="field">
                <span>Contraseña</span>
                <input name="password" type="password" autocomplete="current-password" placeholder="Tu contraseña" required>
              </label>
            `}
            ${isGuardian ? '' : `
              <div class="row">
                <button class="btn primary" type="submit" id="submit-btn">Entrar</button>
                <button class="btn ghost" type="button" id="forgot-password-btn">Olvidé mi contraseña</button>
              </div>
            `}
          </form>

          <p class="fine-print">Recupera tu contraseña con tu correo registrado. Los tutores entran con el enlace que reciben por correo.</p>
          ${privacyFooterMarkup()}
        </section>
          </div>
        </div>
      </main>
    </div>
  `;

  appRoot.querySelectorAll('[data-mode]').forEach((button) => {
    button.addEventListener('click', () => {
      state.mode = button.dataset.mode;
      state.error = '';
      state.notice = '';
      renderLogin();
    });
  });

  appRoot.querySelector('#login-form').addEventListener('submit', handleLogin);
  appRoot.querySelector('#forgot-password-btn')?.addEventListener('click', openPasswordReset);
  wireThemeToggle();
}

// FUN-06: recuperación de contraseña con el correo registrado. Supabase
// envía el enlace; la interfaz nunca muestra si la cuenta existe o no.
function passwordResetMarkup(prefill) {
  return `
    <div class="unit-assign-overlay" data-password-reset-overlay>
      <section class="unit-assign-dialog" role="dialog" aria-modal="true" aria-labelledby="password-reset-title">
        <button type="button" class="ficha-close" data-password-reset-close aria-label="Cerrar">✕</button>
        <header class="unit-assign-head">
          <span class="card-label">Recuperar acceso</span>
          <h2 id="password-reset-title">Restablece tu contraseña</h2>
          <p class="muted">Te enviaremos un enlace de un solo uso a tu correo registrado.</p>
        </header>
        <form id="password-reset-form" class="form">
          <label class="field">
            <span>Correo registrado</span>
            <input name="email" type="email" autocomplete="email" value="${escapeHtml(prefill)}" placeholder="tu@correo.com" required>
          </label>
          <p class="hint">Si el correo existe en la plataforma, recibirás las instrucciones en unos minutos.</p>
          <div class="unit-assign-error" data-password-reset-error hidden></div>
          <footer class="unit-assign-foot">
            <button type="button" class="btn ghost" data-password-reset-close>Cancelar</button>
            <button type="submit" class="btn primary" id="password-reset-submit">Enviar enlace</button>
          </footer>
        </form>
      </section>
    </div>
  `;
}

function prefillResetEmail() {
  const input = appRoot.querySelector('#login-form input[name="username"], #login-form input[name="email"]');
  const raw = String(input?.value || '').trim();
  if (!raw) return '';
  return raw.includes('@') ? raw.toLowerCase() : toStudentEmail(raw);
}

function openPasswordReset() {
  closePasswordReset();
  document.body.insertAdjacentHTML('beforeend', passwordResetMarkup(prefillResetEmail()));
  document.body.classList.add('unit-assign-open');

  const overlay = document.querySelector('[data-password-reset-overlay]');
  passwordResetCleanup = trapDialogFocus(overlay, closePasswordReset);

  overlay.querySelectorAll('[data-password-reset-close]').forEach((button) => {
    button.addEventListener('click', closePasswordReset);
  });
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closePasswordReset();
  });
  overlay.querySelector('#password-reset-form').addEventListener('submit', submitPasswordReset);
}

function closePasswordReset() {
  if (passwordResetCleanup) {
    passwordResetCleanup();
    passwordResetCleanup = null;
  }
  document.querySelectorAll('[data-password-reset-overlay]').forEach((overlay) => overlay.remove());
  document.body.classList.remove('unit-assign-open');
}

async function submitPasswordReset(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const email = String(new FormData(form).get('email') || '').trim().toLowerCase();
  const button = form.querySelector('#password-reset-submit');
  const errorBox = form.querySelector('[data-password-reset-error]');

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    if (errorBox) {
      errorBox.textContent = 'Escribe un correo válido.';
      errorBox.hidden = false;
    }
    return;
  }

  button.disabled = true;
  button.textContent = 'Enviando…';

  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.href.split('#')[0]
    });
    if (error) throw error;
  } catch {
    // FUN-06: mantenemos el diálogo abierto para no perder lo escrito. El
    // mensaje es neutro: no revela si la cuenta existe.
    if (errorBox) {
      errorBox.textContent = 'No se pudo enviar el enlace. Intenta de nuevo en unos minutos.';
      errorBox.hidden = false;
    }
    button.disabled = false;
    button.textContent = 'Enviar enlace';
    return;
  }

  closePasswordReset();
  setNotice('Si el correo está registrado, ya recibiste las instrucciones para crear tu contraseña.');
  renderLogin();
}

// PRIV-06: canal interno para ejercer los derechos ARCO. La dirección de
// contacto se configura en `settings`; mientras esté vacía no se inventa.
function dataRequestMarkup() {
  return `
    <div class="unit-assign-overlay" data-data-request-overlay>
      <section class="unit-assign-dialog" role="dialog" aria-modal="true" aria-labelledby="data-request-title">
        <button type="button" class="ficha-close" data-data-request-close aria-label="Cerrar">✕</button>
        <header class="unit-assign-head">
          <span class="card-label">Privacidad</span>
          <h2 id="data-request-title">Solicitar mis datos</h2>
          <p class="muted">Registramos tu solicitud con fecha y plazo de respuesta en el portal.</p>
        </header>
        <form id="data-request-form" class="form">
          <label class="field">
            <span>Tipo de solicitud</span>
            <select name="kind" required>
              <option value="access">Acceso a mis datos</option>
              <option value="rectification">Rectificación</option>
              <option value="cancellation">Cancelación</option>
              <option value="opposition">Oposición</option>
              <option value="portability">Portabilidad</option>
              <option value="revocation">Revocación de consentimiento</option>
            </select>
          </label>
          <label class="field">
            <span>Detalles (opcional)</span>
            <textarea name="details" rows="4" maxlength="2000" placeholder="Explica qué necesitas"></textarea>
          </label>
          <div class="unit-assign-error" data-data-request-error hidden></div>
          <footer class="unit-assign-foot">
            <button type="button" class="btn ghost" data-data-request-close>Cancelar</button>
            <button type="submit" class="btn primary">Enviar solicitud</button>
          </footer>
        </form>
      </section>
    </div>
  `;
}

function openDataRequest() {
  closeDataRequest();
  document.body.insertAdjacentHTML('beforeend', dataRequestMarkup());
  document.body.classList.add('unit-assign-open');

  const overlay = document.querySelector('[data-data-request-overlay]');
  dataRequestCleanup = trapDialogFocus(overlay, closeDataRequest);

  overlay.querySelectorAll('[data-data-request-close]').forEach((button) => {
    button.addEventListener('click', closeDataRequest);
  });
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeDataRequest();
  });
  overlay.querySelector('#data-request-form').addEventListener('submit', submitDataRequest);
}

function closeDataRequest() {
  if (dataRequestCleanup) {
    dataRequestCleanup();
    dataRequestCleanup = null;
  }
  document.querySelectorAll('[data-data-request-overlay]').forEach((overlay) => overlay.remove());
  document.body.classList.remove('unit-assign-open');
}

async function submitDataRequest(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const errorBox = form.querySelector('[data-data-request-error]');
  const button = form.querySelector('button[type="submit"]');

  button.disabled = true;
  button.textContent = 'Enviando…';

  let result;
  try {
    const response = await supabase.rpc('app_create_data_request', {
      p_kind: String(data.get('kind') || ''),
      p_details: String(data.get('details') || '').trim() || null
    });
    if (response.error) throw response.error;
    result = response.data;
  } catch (error) {
    if (errorBox) {
      errorBox.textContent = error?.message || 'No se pudo registrar la solicitud. Intenta de nuevo.';
      errorBox.hidden = false;
    }
    button.disabled = false;
    button.textContent = 'Enviar solicitud';
    return;
  }

  closeDataRequest();

  setNotice(`Solicitud registrada. Plazo de respuesta: ${formatDate(String(result?.due_at || '').slice(0, 10))}.`);
  renderDashboard();
}

function renderChangePassword() {
  const name = state.profile?.full_name || '';
  const recovery = Boolean(state.passwordRecovery);

  appRoot.innerHTML = `
    <div class="shell">
      ${headerMarkup()}
      <main id="main-content" tabindex="-1" class="center auth-center">
        <div class="auth-shell">
          ${authAsideMarkup({
            kicker: 'Seguridad',
            title: recovery ? 'Protege tu cuenta.' : 'Un último paso para entrar.',
            copy: 'Crea una contraseña nueva que solo tú conozcas. La usarás en cada inicio de sesión.',
            points: [
              ['🔐', 'Mínimo 12 caracteres', 'Incluye mayúscula, minúscula y número.'],
              ['🙈', 'No la compartas', 'Ni con compañeros ni por mensaje.'],
              ['♻️', 'Puedes cambiarla', 'Si algo no cuadra, pide apoyo a la institución.']
            ],
            foot: 'Tu contraseña se guarda cifrada en Supabase.'
          })}
          <div class="auth-panel">
        <section class="panel login-panel">
          <span class="kicker">${recovery ? 'Recuperación de acceso' : 'Primer ingreso'}</span>
          <h1>${recovery ? 'Elige una nueva contraseña' : `Hola, ${escapeHtml(name.split(' ')[0] || 'alumno')} 👋`}</h1>
          <p class="muted">${recovery
            ? 'Usamos el enlace de recuperación que enviamos a tu correo. Crea una contraseña nueva para entrar.'
            : 'Tu contraseña actual es temporal. Crea una nueva que solo tú conozcas para continuar.'}</p>

          ${alertMarkup()}

          <form id="change-password-form" class="form">
            <label class="field">
              <span>Nueva contraseña (mínimo 12 caracteres, con mayúscula, minúscula y número)</span>
              <input name="password" type="password" autocomplete="new-password" minlength="12" placeholder="Tu nueva contraseña" required>
            </label>
            <label class="field">
              <span>Confirma tu nueva contraseña</span>
              <input name="confirm" type="password" autocomplete="new-password" minlength="12" placeholder="Repite la contraseña" required>
            </label>
            <button class="btn primary" type="submit" id="change-password-btn">Guardar y continuar</button>
          </form>

          <p class="fine-print">Elige una contraseña que recuerdes: con ella entrarás a partir de ahora.</p>
          ${privacyFooterMarkup()}
        </section>
          </div>
        </div>
      </main>
    </div>
  `;

  appRoot.querySelector('#change-password-form').addEventListener('submit', changePassword);
  wireThemeToggle();
}

async function changePassword(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const button = appRoot.querySelector('#change-password-btn');

  const password = String(data.get('password') || '');
  const confirm = String(data.get('confirm') || '');

  state.error = '';
  state.notice = '';

  if (password.length < 12) {
    setError('La contraseña debe tener al menos 12 caracteres.');
    renderChangePassword();
    return;
  }

  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password)) {
    setError('La contraseña debe incluir al menos una minúscula, una mayúscula y un número.');
    renderChangePassword();
    return;
  }

  if (password !== confirm) {
    setError('Las contraseñas no coinciden.');
    renderChangePassword();
    return;
  }

  button.disabled = true;
  button.textContent = 'Guardando…';

  try {
    // SEC-03: el cambio y el borrado de la bandera ocurren en el servidor.
    // La RPC anterior permitía limpiar la bandera sin cambiar la contraseña.
    const { data: result, error } = await supabase.rpc('app_change_password', {
      p_new_password: password
    });

    if (error) throw error;
    if (!result?.ok) throw new Error(result?.error || 'No se pudo actualizar la contraseña');

    state.profile = { ...(state.profile || {}), must_change_password: false };
    state.passwordRecovery = false;
    setNotice('Contraseña actualizada. ¡Bienvenido!');
    state.view = 'dashboard';
    renderDashboard();
    await loadDashboard(state.profile);
    openDeepLink();
  } catch (error) {
    setError(error?.message || 'No se pudo actualizar la contraseña. Intenta de nuevo.');
    renderChangePassword();
  }
}

function clearLinkTokenFromUrl() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has('link_token')) return;
  url.searchParams.delete('link_token');
  window.history.replaceState({}, '', url.pathname + url.search + url.hash);
}

function renderLinkRedemption(token) {
  appRoot.innerHTML = `
    <div class="shell">
      ${headerMarkup()}
      <main id="main-content" tabindex="-1" class="center auth-center">
        <div class="auth-shell">
          ${authAsideMarkup({
            kicker: 'Invitación de alumno',
            title: 'Activa tu cuenta.',
            copy: 'Este enlace es de un solo uso. Al crear tu contraseña podrás entrar a la plataforma.',
            points: [
              ['🎓', 'Tu cuenta de alumno', 'Con acceso a unidades, tareas y examen.'],
              ['🔐', 'Contraseña personal', 'Mínimo 12 caracteres, con mayúscula, minúscula y número.'],
              ['⏳', 'Enlace temporal', 'Si venció, tu profesor puede generar otro.']
            ],
            foot: 'No compartas este enlace: cualquiera podría activar la cuenta.'
          })}
          <div class="auth-panel">
        <section class="panel login-panel">
          <span class="kicker">Invitación de alumno</span>
          <h1>Crea tu contraseña</h1>
          <p class="muted">Tu profesor generó este enlace de un solo uso. Elige una contraseña que solo tú conozcas.</p>

          ${alertMarkup()}

          <form id="link-redeem-form" class="form">
            <label class="field">
              <span>Nueva contraseña (mínimo 12, con mayúscula, minúscula y número)</span>
              <input name="password" type="password" autocomplete="new-password" minlength="12" placeholder="Tu nueva contraseña" required>
            </label>
            <label class="field">
              <span>Confirma tu nueva contraseña</span>
              <input name="confirm" type="password" autocomplete="new-password" minlength="12" placeholder="Repite la contraseña" required>
            </label>
            <button class="btn primary" type="submit" id="link-redeem-btn">Guardar contraseña</button>
          </form>

          <p class="fine-print">Si el enlace venció, pide a tu profesor que genere uno nuevo.</p>
          <div class="row">
            <button class="btn ghost" type="button" id="link-redeem-cancel">Ya tengo contraseña</button>
          </div>
          ${privacyFooterMarkup()}
        </section>
          </div>
        </div>
      </main>
    </div>
  `;

  appRoot.querySelector('#link-redeem-form').addEventListener('submit', (event) => {
    redeemLinkToken(event, token);
  });
  appRoot.querySelector('#link-redeem-cancel').addEventListener('click', () => {
    clearLinkTokenFromUrl();
    state.error = '';
    state.notice = '';
    renderLogin();
  });
  wireThemeToggle();
}

async function redeemLinkToken(event, token) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const button = appRoot.querySelector('#link-redeem-btn');

  const password = String(data.get('password') || '');
  const confirm = String(data.get('confirm') || '');

  state.error = '';
  state.notice = '';

  if (password.length < 12) {
    setError('La contraseña debe tener al menos 12 caracteres.');
    renderLinkRedemption(token);
    return;
  }

  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password)) {
    setError('La contraseña debe incluir al menos una minúscula, una mayúscula y un número.');
    renderLinkRedemption(token);
    return;
  }

  if (password !== confirm) {
    setError('Las contraseñas no coinciden.');
    renderLinkRedemption(token);
    return;
  }

  button.disabled = true;
  button.textContent = 'Guardando…';

  try {
    const { data: result, error } = await supabase.functions.invoke('redeem-student-link-token', {
      body: { token, new_password: password }
    });

    if (error) throw error;
    if (!result?.ok) throw new Error(result?.error || 'No se pudo canjear la invitación');

    clearLinkTokenFromUrl();
    state.mode = 'student';
    state.pendingLoginUsername = result.username || result.email || '';
    setNotice(`Contraseña creada. Entra con tu usuario ${result.username || result.email}.`);
    renderLogin();
  } catch (error) {
    setError(await functionErrorMessage(error, 'No se pudo canjear la invitación. Pide un enlace nuevo.'));
    renderLinkRedemption(token);
  }
}

async function functionErrorMessage(error, fallback) {
  try {
    const response = error?.context;
    if (response && typeof response.clone === 'function') {
      const body = await response.clone().json();
      if (body?.error) return String(body.error);
    }
  } catch {
    // El cuerpo no era JSON: se usa el mensaje genérico.
  }

  return error?.message || fallback;
}

async function handleLogin(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = appRoot.querySelector('#submit-btn');
  const data = new FormData(form);

  state.error = '';
  state.notice = '';
  button.disabled = true;
  button.textContent = 'Conectando…';

  try {
    const rawUser = String(data.get('username') || '').trim();
    const email = state.mode === 'student'
      ? (rawUser.includes('@') ? rawUser.toLowerCase() : toStudentEmail(rawUser))
      : String(data.get('email') || '').trim().toLowerCase();

    if (!email) throw new Error('Escribe un usuario válido.');

    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email,
      password: String(data.get('password') || '')
    });

    if (error) throw error;
    if (authData.session) await handleSession(authData.session);
  } catch (error) {
    const message = String(error?.message || '');

    if (message.toLowerCase().includes('invalid login')) {
      setError('Usuario o contraseña incorrectos.');
    } else if (message.toLowerCase().includes('email not confirmed')) {
      setError('La cuenta aún no está confirmada. Pide apoyo al administrador.');
    } else if (message.toLowerCase().includes('rate limit')) {
      setError('Demasiados intentos. Espera un momento y vuelve a probar.');
    } else {
      setError('No se pudo iniciar sesión. Revisa tus datos o consulta a soporte.');
    }

    renderLogin();
  } finally {
    button.disabled = false;
    button.textContent = 'Entrar';
  }
}

async function handleSession(session) {
  if (!session) {
    state.session = null;
    state.profile = null;
    state.dashboard = null;
    state.dashboardError = '';
    state.view = 'dashboard';
    state.unitView = null;
    state.unitResults = {};
    lastSessionToken = null;
    renderLogin();
    return;
  }

  if (lastSessionToken === session.access_token) return;
  lastSessionToken = session.access_token;
  state.session = session;

  const { data, error } = await supabase
    .from('profiles')
    .select('id, role, full_name, username, email, active, must_change_password')
    .eq('id', session.user.id)
    .maybeSingle();

  if (error) {
    lastSessionToken = null;
    setError('No se pudo cargar tu perfil. Revisa la conexión con Supabase.');
    renderFatal('No se pudo cargar el perfil', state.error);
    return;
  }

  if (!data) {
    await supabase.auth.signOut();
    lastSessionToken = null;
    setError('Tu cuenta existe, pero no tiene perfil. Pide al administrador que la complete.');
    renderLogin();
    return;
  }

  if (!data.active) {
    await supabase.auth.signOut();
    lastSessionToken = null;
    setError('Tu cuenta está inactiva. Consulta a la institución.');
    renderLogin();
    return;
  }

  state.profile = data;
  state.dashboard = null;
  state.dashboardError = '';
  state.view = 'dashboard';
  state.unitView = null;
  state.unitResults = {};
  state.error = '';
  state.notice = '';

  if (data.must_change_password) {
    state.view = 'change-password';
    renderChangePassword();
    return;
  }

  renderDashboard();
  await loadDashboard(data);
  openDeepLink();
}

async function loadDashboard(profile) {
  try {
    const data = await fetchDashboardData(profile);
    if (state.profile?.id !== profile.id) return;
    state.dashboard = data;
    state.dashboardError = '';
  } catch (error) {
    if (state.profile?.id !== profile.id) return;
    console.error('dashboard_error', error?.message || error);
    state.dashboard = null;
    state.dashboardError = `No se pudieron cargar los datos de tu panel. ${error?.message || ''}`;
  }

  renderDashboard();

  // Práctica en herramientas (solo profesor/admin).
  if (state.profile?.role === 'teacher' || state.profile?.role === 'admin') {
    fetchPracticeLogs().then(() => {
      if (state.profile?.id === profile.id && state.staffTab === 'dashboard') renderDashboard();
    });
  }
}

// Rutas del panel: cada sección tiene su propia URL con hash (#/pagos,
// #/examenes, #/materias…). Al recargar, se restaura la última sección.
const STAFF_TAB_ROUTES = {
  dashboard: 'dashboard',
  grupos: 'grupos',
  alumnos: 'alumnos',
  examen: 'examenes',
  materias: 'materias',
  asistencia: 'asistencia',
  pagos: 'pagos',
  tareas: 'tareas',
  actividad: 'actividad',
  tutores: 'tutores',
  usuarios: 'usuarios',
  contenido: 'contenido',
  auditoria: 'auditoria',
  configuracion: 'configuracion',
  vocacional: 'vocacional'
};

const STUDENT_SECTION_ROUTES = ['mis-unidades', 'examenes', 'vocacional'];

function routeKey() {
  return String(window.location.hash || '')
    .replace(/^#\/?/, '')
    .split('?')[0]
    .toLowerCase();
}

// Accesos directos desde el reproductor legacy (/curso/): ../#examen y
// ../#vocacional abren las mismas vistas del panel sin recargar el material.
function openDeepLink() {
  const key = routeKey();

  if (!state.session || !state.profile || state.view === 'change-password') return;

  if (key === 'examen' || key === 'final-exam') {
    if (state.profile.role !== 'student') return;
    window.history.replaceState({}, '', window.location.pathname + window.location.search);
    openFinalExam(appRoot, {
      onClose: () => {
        renderDashboard();
        loadDashboard(state.profile);
      }
    });
    return;
  }

  if (key === 'vocacional' || key === 'vocational') {
    if (state.profile.role !== 'teacher' && state.profile.role !== 'admin') {
      window.history.replaceState({}, '', window.location.pathname + window.location.search);
      window.location.assign(new URL('vocacional.html', window.location.href).href);
      return;
    }
    // Profesor/admin: la pestaña vocacional vive dentro del panel.
    state.staffTab = 'vocacional';
    state.error = '';
    state.notice = '';
    renderDashboard();
    return;
  }

  // Profesor/admin: restaurar la pestaña desde la ruta.
  if (state.profile.role === 'teacher' || state.profile.role === 'admin') {
    const tab = Object.keys(STAFF_TAB_ROUTES).find((item) => STAFF_TAB_ROUTES[item] === key);
    if (tab) {
      state.staffTab = tab;
      state.error = '';
      state.notice = '';
      renderDashboard();
      if (tab === 'examen') {
        fetchExamAnalytics().then(() => {
          if (state.staffTab === 'examen') renderDashboard();
        });
      }
    }
    return;
  }

  // Alumno: scroll a la sección (las secciones viven en una sola página).
  if (state.profile.role === 'student') {
    const section = STUDENT_SECTION_ROUTES.find((item) => item === key);
    if (section) {
      requestAnimationFrame(() => {
        const target = document.getElementById(section);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }
}

function setRoute(key) {
  const target = `#/${key}`;
  if (window.location.hash === target) return;
  window.history.replaceState({}, '', window.location.pathname + window.location.search + target);
}

function assertNoError(error) {
  if (error) throw error;
}

async function fetchDashboardData(profile) {
  if (profile.role === 'admin') return fetchAdminDashboard();
  if (profile.role === 'teacher') return fetchTeacherDashboard(profile.id);
  if (profile.role === 'guardian') return fetchGuardianDashboard(profile);
  return fetchStudentDashboard(profile.id);
}

async function fetchAdminDashboard() {
  const [
    yearRes, groupsRes, profilesRes, studentsRes, guardiansRes, linksRes,
    settingsRes, statsRes, unitsRes, overviewRes, boardRes, studentProfilesRes, termsRes, assignmentsRes,
    unitVersionsRes, overridesRes, tasksRes, activityRes, externalAccountsRes, billingRes, paymentsRes, billingStatusRes,
    auditRes, dataRequestsRes, examSessionsRes, groupExamConfigRes, activeYearRes
  ] = await Promise.all([
    supabase
      .from('academic_years')
      .select('name,starts_on,ends_on')
      .eq('is_active', true)
      .maybeSingle(),
    supabase.from('groups').select('id,name,level,schedule,schedule_days,schedule_start,schedule_end,active,teacher_id').order('name'),
    supabase
      .from('profiles')
      .select('id,role,full_name,email,username,active,phone,created_at')
      .order('created_at'),
    supabase.from('students').select('id,student_code,group_id,profile_id,status').order('student_code'),
    supabase.from('guardians').select('id,profile_id,email,full_name,phone,active').order('email'),
    supabase.from('student_guardians').select('student_id,guardian_id'),
    supabase.from('settings').select('key,value,updated_at,updated_by').order('key'),
    supabase.rpc('app_admin_content_stats'),
    supabase.from('units').select('id,subject_id,num,title,status').order('num'),
    supabase.rpc('app_staff_dashboard'),
    supabase.rpc('app_subject_board'),
    supabase.from('student_profiles').select('*'),
    supabase.from('terms').select('id,academic_year_id,name,starts_on,ends_on').order('starts_on'),
    supabase.from('unit_assignments').select('id,group_id,unit_id,unit_version_id,status,visible,opens_at,closes_at'),
    supabase
      .from('unit_versions')
      .select('id,unit_id,version,published_at')
      .not('published_at', 'is', null)
      .order('version', { ascending: false }),
    supabase
      .from('student_unit_overrides')
      .select('assignment_id,student_id,status,opens_at,closes_at'),
    supabase.rpc('app_staff_tasks'),
    supabase.rpc('app_activity_log', { p_limit: 80 }),
    supabase.rpc('app_external_accounts'),
    supabase.from('student_billing').select('*'),
    supabase
      .from('payments')
      .select('id,student_id,amount,paid_at,method,period,notes,period_start,period_end,status,receipt_no,voided_at,void_reason')
      .order('paid_at', { ascending: false })
      .limit(600),
    supabase.from('student_billing_status').select('*'),
    supabase
      .from('audit_log')
      .select('id,actor_id,action,entity_type,entity_id,created_at')
      .order('created_at', { ascending: false })
      .limit(200),
    supabase
      .from('data_requests')
      .select('id,profile_id,student_id,kind,details,status,received_at,due_at,resolved_at,resolution')
      .order('received_at', { ascending: false })
      .limit(200),
    supabase
      .from('final_exam_sessions')
      .select('id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at')
      .order('started_at', { ascending: false })
      .limit(300),
    supabase.from('group_exam_config').select('group_id,exam_enabled,max_attempts'),
    supabase.from('academic_years').select('id,name').eq('is_active', true).maybeSingle()
  ]);

  assertNoError(yearRes.error);
  assertNoError(groupsRes.error);
  assertNoError(profilesRes.error);
  assertNoError(studentsRes.error);
  assertNoError(guardiansRes.error);
  assertNoError(linksRes.error);
  assertNoError(settingsRes.error);
  assertNoError(statsRes.error);
  assertNoError(unitsRes.error);
  assertNoError(overviewRes.error);
  assertNoError(boardRes.error);
  assertNoError(studentProfilesRes.error);
  assertNoError(termsRes.error);
  assertNoError(assignmentsRes.error);
  assertNoError(unitVersionsRes.error);
  assertNoError(overridesRes.error);
  assertNoError(tasksRes.error);
  assertNoError(activityRes.error);
  assertNoError(externalAccountsRes.error);
  assertNoError(billingRes.error);
  assertNoError(paymentsRes.error);
  assertNoError(billingStatusRes.error);
  assertNoError(auditRes.error);
  assertNoError(dataRequestsRes.error);
  assertNoError(examSessionsRes.error);
  assertNoError(groupExamConfigRes.error);
  assertNoError(activeYearRes.error);

  let readingExamSessions = [];
  if (students.length) {
    const studentIds = students.map((s) => s.id);
    const readingRes = await supabase
      .from('reading_exam_sessions')
      .select('id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at')
      .in('student_id', studentIds)
      .order('started_at', { ascending: false })
      .limit(300);
    if (!readingRes.error) readingExamSessions = readingRes.data || [];
  }

  const profiles = profilesRes.data || [];
  const students = studentsRes.data || [];
  const guardians = guardiansRes.data || [];
  const groups = groupsRes.data || [];
  const units = unitsRes.data || [];

  const subjectNameMap = new Map(
    (statsRes.data || []).map((row) => [row.subject_id, row.subject_name])
  );

  const versionsByUnit = new Map();
  for (const version of unitVersionsRes.data || []) {
    if (!versionsByUnit.has(version.unit_id)) versionsByUnit.set(version.unit_id, []);
    versionsByUnit.get(version.unit_id).push(version);
  }

  const publishedUnits = units
    .filter((unit) => unit.status === 'published')
    .map((unit) => ({
      ...unit,
      subject_name: subjectNameMap.get(unit.subject_id) || unit.subject_id,
      versions: versionsByUnit.get(unit.id) || []
    }));

  const overridesByAssignment = new Map();
  for (const override of overridesRes.data || []) {
    if (!overridesByAssignment.has(override.assignment_id)) {
      overridesByAssignment.set(override.assignment_id, []);
    }
    overridesByAssignment.get(override.assignment_id).push(override);
  }

  const roleCounts = profiles.reduce((counts, item) => {
    counts[item.role] = (counts[item.role] || 0) + 1;
    return counts;
  }, {});

  const profileNames = new Map(profiles.map((profile) => [profile.id, profile.full_name]));
  const groupNames = new Map(groups.map((group) => [group.id, group.name]));
  const teacherNames = new Map(profiles.map((profile) => [profile.id, profile.full_name]));

  const studentCodes = new Map(students.map((student) => [student.id, student.student_code]));
  const studentById = new Map(students.map((student) => [student.id, student]));
  const guardianLinks = new Map();
  for (const link of linksRes.data || []) {
    if (!guardianLinks.has(link.guardian_id)) guardianLinks.set(link.guardian_id, []);
    guardianLinks.get(link.guardian_id).push(studentCodes.get(link.student_id) || '?');
  }

  return {
    kind: 'admin',
    year: yearRes.data,
    activeYear: activeYearRes.data,
    groups: groups.map((group) => ({
      ...group,
      exam_enabled: Boolean(
        (groupExamConfigRes.data || []).find((config) => config.group_id === group.id)?.exam_enabled
      ),
      max_attempts: Math.max(0, Number(
        (groupExamConfigRes.data || []).find((config) => config.group_id === group.id)?.max_attempts
      ) || 0),
      teacher_name: teacherNames.get(group.teacher_id) || 'Sin profesor'
    })),
    profiles,
    students: students.map((student) => ({
      ...student,
      full_name: profileNames.get(student.profile_id) || 'Alumno sin nombre',
      group_name: groupNames.get(student.group_id) || 'Sin grupo'
    })),
    guardians: guardians.map((guardian) => ({
      ...guardian,
      students: guardianLinks.get(guardian.id) || []
    })),
    settings: settingsRes.data || [],
    stats: statsRes.data || [],
    units,
    overview: overviewRes.data || null,
    board: (boardRes.data || {}).subjects || [],
    assignments: (assignmentsRes.data || []).map((assignment) => ({
      ...assignment,
      overrides: overridesByAssignment.get(assignment.id) || []
    })),
    publishedUnits,
    tasks: (tasksRes.data || {}).tasks || [],
    activity: (activityRes.data || {}).entries || [],
    externalAccounts: externalAccountsRes.data || [],
    billingByStudent: new Map(
      (billingRes.data || []).map((row) => [row.student_id, row])
    ),
    payments: paymentsRes.data || [],
    billingStatusByStudent: new Map(
      (billingStatusRes.data || []).map((row) => [row.student_id, row])
    ),
    auditLog: auditRes.data || [],
    dataRequests: dataRequestsRes.data || [],
    examSessions: [
      ...(examSessionsRes.data || []).map((session) => {
        const student = studentById.get(session.student_id) || {};
        return {
          ...session,
          kind: 'final',
          exam_label: 'Examen final',
          student_name: profileNames.get(student.profile_id) || 'Alumno sin nombre',
          student_code: studentCodes.get(session.student_id) || '—',
          group_name: groupNames.get(student.group_id) || 'Sin grupo'
        };
      }),
      ...readingExamSessions.map((session) => {
        const student = studentById.get(session.student_id) || {};
        return {
          ...session,
          kind: 'reading',
          exam_label: 'Lectura y comprensión',
          student_name: profileNames.get(student.profile_id) || 'Alumno sin nombre',
          student_code: studentCodes.get(session.student_id) || '—',
          group_name: groupNames.get(student.group_id) || 'Sin grupo'
        };
      })
    ].sort((a, b) => new Date(b.started_at || 0) - new Date(a.started_at || 0)),
    studentProfiles: new Map(
      (studentProfilesRes.data || []).map((profile) => [profile.student_id, profile])
    ),
    terms: termsRes.data || [],
    subjectNames: new Map(
      (statsRes.data || []).map((row) => [row.subject_id, row.subject_name])
    ),
    counts: {
      profiles: profiles.length,
      students: students.length,
      ...roleCounts
    }
  };
}

async function fetchTeacherDashboard(teacherId) {
  const groupsRes = await supabase
    .from('groups')
    .select('id,name,level,schedule,schedule_days,schedule_start,schedule_end,active')
    .eq('teacher_id', teacherId)
    .order('name');

  assertNoError(groupsRes.error);

  const groups = groupsRes.data || [];
  const groupIds = groups.map((group) => group.id);
  let students = [];

  const [studentsRes, visibleStudentsRes] = await Promise.all([
    groupIds.length
      ? supabase
          .from('students')
          .select('id,student_code,group_id,profile_id')
          .in('group_id', groupIds)
          .order('student_code')
      : Promise.resolve({ data: [], error: null }),
    // Lista visible completa (propios + sin grupo) para poder asignarlos.
    supabase.rpc('app_teacher_students')
  ]);

  assertNoError(studentsRes.error);
  students = studentsRes.data || [];

  // Alumnos sin grupo: se agregan para poder asignarlos desde Grupos.
  // Si la migración aún no existe, se omite sin romper el panel.
  const visibleRows = visibleStudentsRes.error
    ? []
    : (Array.isArray(visibleStudentsRes.data) ? visibleStudentsRes.data : []);
  const knownIds = new Set(students.map((student) => student.id));
  for (const row of visibleRows) {
    if (row?.groupId == null && !knownIds.has(row.id)) {
      students.push({
        id: row.id,
        student_code: row.studentCode,
        group_id: null,
        profile_id: row.profileId
      });
    }
  }

  const studentIds = students.map((student) => student.id);

  const profileIds = [...new Set(students.map((student) => student.profile_id))];
  let profiles = [];

  if (profileIds.length) {
    const profilesRes = await supabase
      .from('profiles')
      .select('id,full_name')
      .in('id', profileIds);

    assertNoError(profilesRes.error);
    profiles = profilesRes.data || [];
  }

  // Nombres de alumnos sin grupo que no están en el select de profiles.
  for (const row of visibleRows) {
    if (row?.profileId && row?.fullName && !profiles.some((profile) => profile.id === row.profileId)) {
      profiles.push({ id: row.profileId, full_name: row.fullName });
    }
  }

  const [unitsRes, versionsRes, assignmentsRes, overridesRes, subjectsRes, overviewRes, statsRes, linksRes, guardiansRes, boardRes, studentProfilesRes, termsRes, tasksRes, activityRes, billingRes, paymentsRes, billingStatusRes, examSessionsRes, groupExamConfigRes, activeYearRes, globalAttemptsRes] = await Promise.all([
    supabase
      .from('units')
      .select('id,title,subject_id,estimated_minutes')
      .eq('status', 'published')
      .order('title'),
    supabase
      .from('unit_versions')
      .select('id,unit_id,version,published_at')
      .not('published_at', 'is', null)
      .order('version', { ascending: false }),
    groupIds.length
      ? supabase
          .from('unit_assignments')
          .select('id,group_id,unit_id,unit_version_id,status,visible,opens_at,closes_at')
          .in('group_id', groupIds)
          .order('created_at', { ascending: false })
      : Promise.resolve({ data: [], error: null }),
    groupIds.length
      ? supabase
          .from('student_unit_overrides')
          .select('assignment_id,student_id,status,opens_at,closes_at')
      : Promise.resolve({ data: [], error: null }),
    supabase.from('subjects').select('id,name').order('name'),
    supabase.rpc('app_staff_dashboard'),
    studentIds.length
      ? supabase
          .from('student_stats')
          .select('student_id,xp_total,current_streak,best_streak,units_completed,last_activity_date')
          .in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase.from('student_guardians').select('student_id,guardian_id').in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    supabase.from('guardians').select('id,full_name,email,phone,relationship'),
    supabase.rpc('app_subject_board'),
    studentIds.length
      ? supabase.from('student_profiles').select('*').in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    supabase.from('terms').select('id,academic_year_id,name,starts_on,ends_on').order('starts_on'),
    supabase.rpc('app_staff_tasks'),
    supabase.rpc('app_activity_log', { p_limit: 80 }),
    studentIds.length
      ? supabase.from('student_billing').select('*').in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase
          .from('payments')
          .select('id,student_id,amount,paid_at,method,period,notes,period_start,period_end,status,receipt_no,voided_at,void_reason')
          .in('student_id', studentIds)
          .order('paid_at', { ascending: false })
          .limit(400)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase
          .from('student_billing_status')
          .select('*')
          .in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase
          .from('final_exam_sessions')
          .select('id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at')
          .in('student_id', studentIds)
          .order('started_at', { ascending: false })
          .limit(300)
      : Promise.resolve({ data: [], error: null }),
    groupIds.length
      ? supabase.from('group_exam_config').select('group_id,exam_enabled,max_attempts').in('group_id', groupIds)
      : Promise.resolve({ data: [], error: null }),
    supabase.from('academic_years').select('id,name').eq('is_active', true).maybeSingle(),
    supabase.rpc('app_get_final_exam_max_attempts')
  ]);

  assertNoError(unitsRes.error);
  assertNoError(versionsRes.error);
  assertNoError(assignmentsRes.error);
  assertNoError(overridesRes.error);
  assertNoError(subjectsRes.error);
  assertNoError(overviewRes.error);
  assertNoError(statsRes.error);
  assertNoError(linksRes.error);
  assertNoError(guardiansRes.error);
  assertNoError(boardRes.error);
  assertNoError(studentProfilesRes.error);
  assertNoError(termsRes.error);
  assertNoError(tasksRes.error);
  assertNoError(activityRes.error);
  assertNoError(billingRes.error);
  assertNoError(paymentsRes.error);
  assertNoError(billingStatusRes.error);
  assertNoError(examSessionsRes.error);
  assertNoError(groupExamConfigRes.error);
  assertNoError(activeYearRes.error);

  // Examen de lectura (tabla paralela; tolerante si la migración no se ha aplicado).
  let readingExamSessions = [];
  if (studentIds.length) {
    const readingRes = await supabase
      .from('reading_exam_sessions')
      .select('id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at')
      .in('student_id', studentIds)
      .order('started_at', { ascending: false })
      .limit(300);
    if (!readingRes.error) readingExamSessions = readingRes.data || [];
  }

  const names = new Map(profiles.map((profile) => [profile.id, profile.full_name]));
  const studentById = new Map(students.map((student) => [student.id, student]));
  const groupNames = new Map(groups.map((group) => [group.id, group.name]));
  const subjectMap = new Map((subjectsRes.data || []).map((subject) => [subject.id, subject.name]));
  const versionsByUnit = new Map();

  for (const version of versionsRes.data || []) {
    if (!versionsByUnit.has(version.unit_id)) versionsByUnit.set(version.unit_id, []);
    versionsByUnit.get(version.unit_id).push(version);
  }

  const publishedUnits = (unitsRes.data || []).map((unit) => ({
    ...unit,
    subject_name: subjectMap.get(unit.subject_id) || unit.subject_id,
    versions: versionsByUnit.get(unit.id) || []
  }));

  const unitTitles = new Map(publishedUnits.map((unit) => [unit.id, unit.title]));
  const overridesByAssignment = new Map();
  for (const override of overridesRes.data || []) {
    if (!overridesByAssignment.has(override.assignment_id)) {
      overridesByAssignment.set(override.assignment_id, []);
    }
    overridesByAssignment.get(override.assignment_id).push(override);
  }

  const assignments = (assignmentsRes.data || []).map((assignment) => ({
    ...assignment,
    unit_title: unitTitles.get(assignment.unit_id) || 'Unidad',
    overrides: overridesByAssignment.get(assignment.id) || []
  }));

  const statsByStudent = new Map((statsRes.data || []).map((stats) => [stats.student_id, stats]));

  const guardiansById = new Map(
    (guardiansRes.data || []).map((guardian) => [guardian.id, guardian])
  );

  const guardiansByStudent = new Map();
  for (const link of linksRes.data || []) {
    if (!guardiansByStudent.has(link.student_id)) guardiansByStudent.set(link.student_id, []);
    const guardian = guardiansById.get(link.guardian_id);
    if (guardian) guardiansByStudent.get(link.student_id).push(guardian);
  }

  return {
    kind: 'teacher',
    globalMaxAttempts: Number(globalAttemptsRes?.data ?? 0) || 0,
    overview: overviewRes.data || null,
    board: (boardRes.data || {}).subjects || [],
    tasks: (tasksRes.data || {}).tasks || [],
    activity: (activityRes.data || {}).entries || [],
    billingByStudent: new Map(
      (billingRes.data || []).map((row) => [row.student_id, row])
    ),
    payments: paymentsRes.data || [],
    billingStatusByStudent: new Map(
      (billingStatusRes.data || []).map((row) => [row.student_id, row])
    ),
    examSessions: [
      ...(examSessionsRes.data || []).map((session) => {
        const student = studentById.get(session.student_id) || {};
        return {
          ...session,
          kind: 'final',
          exam_label: 'Examen final',
          student_name: names.get(student.profile_id) || 'Alumno sin nombre',
          student_code: student.student_code || '—',
          group_name: groupNames.get(student.group_id) || 'Sin grupo'
        };
      }),
      ...readingExamSessions.map((session) => {
        const student = studentById.get(session.student_id) || {};
        return {
          ...session,
          kind: 'reading',
          exam_label: 'Lectura y comprensión',
          student_name: names.get(student.profile_id) || 'Alumno sin nombre',
          student_code: student.student_code || '—',
          group_name: groupNames.get(student.group_id) || 'Sin grupo'
        };
      })
    ].sort((a, b) => new Date(b.started_at || 0) - new Date(a.started_at || 0)),
    studentProfiles: new Map(
      (studentProfilesRes.data || []).map((profile) => [profile.student_id, profile])
    ),
    terms: termsRes.data || [],
    activeYear: activeYearRes.data,
    groups: groups.map((group) => ({
      ...group,
      exam_enabled: Boolean(
        (groupExamConfigRes.data || []).find((config) => config.group_id === group.id)?.exam_enabled
      ),
      max_attempts: Math.max(0, Number(
        (groupExamConfigRes.data || []).find((config) => config.group_id === group.id)?.max_attempts
      ) || 0),
      students: students
        .filter((student) => student.group_id === group.id)
        .map((student) => ({
          ...student,
          full_name: names.get(student.profile_id) || 'Alumno sin nombre',
          stats: statsByStudent.get(student.id) || null,
          guardians: guardiansByStudent.get(student.id) || []
        }))
    })),
    students: [
      ...groups
        .map((group) => ({
          ...group,
          students: students
            .filter((student) => student.group_id === group.id)
            .map((student) => ({
              ...student,
              full_name: names.get(student.profile_id) || 'Alumno sin nombre',
              stats: statsByStudent.get(student.id) || null,
              guardians: guardiansByStudent.get(student.id) || [],
              group_name: group.name
            }))
        }))
        .flatMap((group) => group.students),
      ...students
        .filter((student) => student.group_id == null)
        .map((student) => ({
          ...student,
          full_name: names.get(student.profile_id) || 'Alumno sin nombre',
          stats: statsByStudent.get(student.id) || null,
          guardians: guardiansByStudent.get(student.id) || [],
          group_name: 'Sin grupo'
        }))
    ],
    publishedUnits,
    assignments
  };
}

async function fetchExamAnalytics() {
  try {
    const [espRes, hvRes] = await Promise.all([
      supabase.rpc('app_teacher_exam_analytics', { p_subject_id: 'espanol' }),
      supabase.rpc('app_teacher_exam_analytics', { p_subject_id: 'habilidad-verbal' })
    ]);
    const rows = [];
    if (!espRes.error) rows.push(...(Array.isArray(espRes.data) ? espRes.data : []));
    if (!hvRes.error) rows.push(...(Array.isArray(hvRes.data) ? hvRes.data : []));
    state.examAnalytics = rows;
  } catch (err) {
    console.error('exam_analytics_error', err?.message || err);
    state.examAnalytics = [];
  }
}

async function fetchPracticeLogs() {
  try {
    const { data, error } = await supabase.rpc('app_teacher_practice_logs', { p_limit: 50 });
    if (error) throw error;
    state.practiceLogs = Array.isArray(data) ? data : [];
  } catch (err) {
    console.error('practice_logs_error', err?.message || err);
    state.practiceLogs = [];
  }
}

async function fetchStudentDashboard(studentId) {
  const studentRes = await supabase
    .from('students')
    .select('id,student_code,group_id,status')
    .eq('profile_id', studentId)
    .maybeSingle();

  assertNoError(studentRes.error);

  if (!studentRes.data) {
    return { kind: 'student', student: null, group: null, units: [], activeAssignments: 0 };
  }

  const [groupRes, assignmentsRes, profileRes, statsRes] = await Promise.all([
    supabase
      .from('groups')
      .select('name,level,schedule')
      .eq('id', studentRes.data.group_id)
      .maybeSingle(),
    supabase
      .from('unit_assignments')
      .select('id,unit_id,unit_version_id,instructions,opens_at,closes_at,status,visible')
      .eq('group_id', studentRes.data.group_id)
      .in('status', ['active', 'closed'])
      .eq('visible', true)
      .order('created_at'),
    supabase
      .from('student_guidance')
      .select('*')
      .eq('student_id', studentRes.data.id)
      .maybeSingle(),
    supabase
      .from('student_stats')
      .select('xp_total,current_streak,best_streak,units_completed,last_activity_date')
      .eq('student_id', studentRes.data.id)
      .maybeSingle()
  ]);

  assertNoError(groupRes.error);
  assertNoError(assignmentsRes.error);
  assertNoError(profileRes.error);
  assertNoError(statsRes.error);

  const allAssignments = assignmentsRes.data || [];
  const assignmentIds = allAssignments.map((assignment) => assignment.id);

  let overrides = [];

  if (assignmentIds.length) {
    const overridesRes = await supabase
      .from('student_unit_overrides')
      .select('assignment_id,status,opens_at,closes_at')
      .eq('student_id', studentRes.data.id)
      .in('assignment_id', assignmentIds);

    assertNoError(overridesRes.error);
    overrides = overridesRes.data || [];
  }

  const overrideMap = new Map(overrides.map((override) => [override.assignment_id, override]));
  const now = Date.now();

  const assignments = allAssignments.filter((assignment) => {
    const override = overrideMap.get(assignment.id);
    const effectiveStatus = override?.status || assignment.status;
    if (effectiveStatus !== 'active') return false;

    const opensAt = override?.opens_at || assignment.opens_at;
    const closesAt = override?.closes_at || assignment.closes_at;
    if (opensAt && new Date(opensAt).getTime() > now) return false;
    if (closesAt && new Date(closesAt).getTime() <= now) return false;

    return true;
  });

  const unitIds = [...new Set(assignments.map((assignment) => assignment.unit_id))];
  const visibleAssignmentIds = assignments.map((assignment) => assignment.id);

  let unitRows = [];
  let subjectRows = [];
  let progressRows = [];

  if (unitIds.length) {
    const [unitsRes, subjectsRes, progressRes] = await Promise.all([
      supabase
        .from('units')
        .select('id,title,subject_id,estimated_minutes')
        .in('id', unitIds),
      supabase.from('subjects').select('id,name').order('name'),
      supabase
        .from('unit_progress')
        .select('assignment_id,status,attempts_count,best_accuracy,completed_at')
        .eq('student_id', studentRes.data.id)
        .in('assignment_id', visibleAssignmentIds)
    ]);

    assertNoError(unitsRes.error);
    assertNoError(subjectsRes.error);
    assertNoError(progressRes.error);

    unitRows = unitsRes.data || [];
    subjectRows = subjectsRes.data || [];
    progressRows = progressRes.data || [];
  }

  const unitMap = new Map(unitRows.map((unit) => [unit.id, unit]));
  const subjectMap = new Map(subjectRows.map((subject) => [subject.id, subject.name]));
  const progressMap = new Map(progressRows.map((progress) => [progress.assignment_id, progress]));

  const units = assignments.map((assignment) => {
    const unit = unitMap.get(assignment.unit_id);
    return {
      ...assignment,
      unit: unit
        ? {
            ...unit,
            subject_name: subjectMap.get(unit.subject_id) || unit.subject_id
          }
        : null,
      progress: progressMap.get(assignment.id) || null
    };
  });

  // Si la migración del examen aún no está aplicada, fetchExamSummary falla
  // en silencio y el panel sigue funcionando con normalidad.
  const [exam, hvExam, readingExam] = await Promise.all([
    fetchExamSummary(),
    fetchHvExamSummary(),
    fetchReadingExamSummary()
  ]);

  return {
    kind: 'student',
    student: studentRes.data,
    group: groupRes.data,
    profile: profileRes.data || {},
    stats: statsRes.data || {},
    units,
    activeAssignments: units.length,
    exam,
    hvExam,
    readingExam
  };
}

async function fetchGuardianDashboard(profile) {
  const [guardianRes, privacyRes] = await Promise.all([
    supabase
      .from('guardians')
      .select('id')
      .eq('profile_id', profile.id)
      .maybeSingle(),
    supabase
      .from('privacy_document')
      .select('version,url,sha256')
      .maybeSingle()
  ]);

  assertNoError(guardianRes.error);

  const privacy = privacyRes.error || !privacyRes.data
    ? { version: PRIVACY_DOCUMENT_VERSION, url: '/privacidad.html', sha256: '' }
    : privacyRes.data;

  const guardianId = guardianRes.data?.id;
  if (!guardianId) {
    return {
      kind: 'guardian',
      privacy,
      billingByStudent: new Map(),
      payments: [],
      children: [],
      pending: []
    };
  }

  const linksRes = await supabase
    .from('student_guardians')
    .select('student_id')
    .eq('guardian_id', guardianId)
    .order('student_id');

  assertNoError(linksRes.error);

  const linkedIds = [...new Set((linksRes.data || []).map((link) => link.student_id))];
  if (!linkedIds.length) {
    return {
      kind: 'guardian',
      privacy,
      billingByStudent: new Map(),
      payments: [],
      children: [],
      pending: []
    };
  }

  const consentsRes = await supabase
    .from('privacy_consents')
    .select('student_id,document_version,accepted_at,revoked_at')
    .eq('guardian_id', guardianId)
    .in('student_id', linkedIds);

  assertNoError(consentsRes.error);

  const currentVersion = privacy.version || PRIVACY_DOCUMENT_VERSION;
  const consentsByStudent = new Map();
  for (const consent of consentsRes.data || []) {
    if (consent.document_version === currentVersion && !consent.revoked_at) {
      consentsByStudent.set(consent.student_id, consent);
    }
  }

  const consentedIds = linkedIds.filter((id) => consentsByStudent.has(id));
  const pendingIds = linkedIds.filter((id) => !consentsByStudent.has(id));

  const studentsRes = consentedIds.length
    ? await supabase
        .from('students')
        .select('id,student_code,group_id,profile_id')
        .in('id', consentedIds)
        .order('student_code')
    : { data: [], error: null };

  assertNoError(studentsRes.error);

  const students = studentsRes.data || [];
  const profileIds = [...new Set(students.map((student) => student.profile_id))];
  const groupIds = [...new Set(students.map((student) => student.group_id))];
  const studentIds = students.map((student) => student.id);

  const [
    profilesRes, groupsRes, billingRes, paymentsRes, billingStatusRes,
    guidanceRes, progressRes, assignmentsRes, gradesRes, assessmentsRes,
    attendanceRes, sessionsRes, observationsRes, tasksRes, submissionsRes, statsRes, subjectsRes
  ] = await Promise.all([
    profileIds.length
      ? supabase.from('profiles').select('id,full_name').in('id', profileIds)
      : Promise.resolve({ data: [], error: null }),
    groupIds.length
      ? supabase.from('groups').select('id,name').in('id', groupIds)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase.from('student_billing').select('*').in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase
          .from('payments')
          .select('id,student_id,amount,paid_at,method,period,period_start,period_end,status,receipt_no,voided_at,void_reason')
          .in('student_id', studentIds)
          .order('paid_at', { ascending: false })
          .limit(120)
      : Promise.resolve({ data: [], error: null }),
    // FUN-01 · lectura de solo lectura para el tutor (RLS existente).
    studentIds.length
      ? supabase.from('student_billing_status').select('*').in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase.from('student_guidance').select('*').in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase
          .from('unit_progress')
          .select('student_id,assignment_id,status,best_accuracy,completed_at,attempts_count')
          .in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    groupIds.length
      ? supabase
          .from('unit_assignments')
          .select('id,group_id,unit_id,status,visible,opens_at,closes_at')
          .in('group_id', groupIds)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase
          .from('grades')
          .select('student_id,assessment_id,score,status,notes,recorded_at')
          .in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    groupIds.length
      ? supabase
          .from('assessments')
          .select('id,group_id,subject_id,name,type,max_score,assessment_date')
          .in('group_id', groupIds)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase
          .from('attendance')
          .select('student_id,session_id,status,minutes_late')
          .in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    groupIds.length
      ? supabase
          .from('attendance_sessions')
          .select('id,group_id,session_date,topic')
          .in('group_id', groupIds)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase
          .from('observations')
          .select('student_id,category,body,created_at')
          .in('student_id', studentIds)
          .eq('visibility', 'family')
      : Promise.resolve({ data: [], error: null }),
    groupIds.length
      ? supabase
          .from('tasks')
          .select('id,group_id,subject_id,title,due_at,max_score,task_type')
          .in('group_id', groupIds)
          .is('archived_at', null)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase
          .from('task_submissions')
          .select('task_id,student_id,status,score,feedback,submitted_at')
          .in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    studentIds.length
      ? supabase
          .from('student_stats')
          .select('student_id,xp_total,units_completed,units_mastered,accuracy,reading_wpm,reading_comprehension')
          .in('student_id', studentIds)
      : Promise.resolve({ data: [], error: null }),
    supabase.from('subjects').select('id,name').order('name')
  ]);

  assertNoError(profilesRes.error);
  assertNoError(groupsRes.error);
  assertNoError(billingRes.error);
  assertNoError(paymentsRes.error);
  assertNoError(billingStatusRes.error);
  assertNoError(guidanceRes.error);
  assertNoError(progressRes.error);
  assertNoError(assignmentsRes.error);
  assertNoError(gradesRes.error);
  assertNoError(assessmentsRes.error);
  assertNoError(attendanceRes.error);
  assertNoError(sessionsRes.error);
  assertNoError(observationsRes.error);
  assertNoError(tasksRes.error);
  assertNoError(submissionsRes.error);
  assertNoError(statsRes.error);
  assertNoError(subjectsRes.error);

  const unitIds = [...new Set((assignmentsRes.data || []).map((row) => row.unit_id).filter(Boolean))];
  const unitsRes = unitIds.length
    ? await supabase.from('units').select('id,title,subject_id').in('id', unitIds)
    : { data: [], error: null };
  assertNoError(unitsRes.error);

  const names = new Map((profilesRes.data || []).map((item) => [item.id, item.full_name]));
  const groupNames = new Map((groupsRes.data || []).map((group) => [group.id, group.name]));
  const subjectNames = new Map((subjectsRes.data || []).map((subject) => [subject.id, subject.name]));
  const unitsById = new Map((unitsRes.data || []).map((unit) => [unit.id, unit]));
  const assignmentsById = new Map((assignmentsRes.data || []).map((row) => [row.id, row]));
  const assessmentsById = new Map((assessmentsRes.data || []).map((row) => [row.id, row]));
  const sessionsById = new Map((sessionsRes.data || []).map((row) => [row.id, row]));
  const tasksById = new Map((tasksRes.data || []).map((row) => [row.id, row]));
  const guidanceByStudent = new Map((guidanceRes.data || []).map((row) => [row.student_id, row]));
  const statsByStudent = new Map((statsRes.data || []).map((row) => [row.student_id, row]));

  const group = (rows, key) => {
    const map = new Map();
    for (const row of rows || []) {
      const value = row[key];
      if (!map.has(value)) map.set(value, []);
      map.get(value).push(row);
    }
    return map;
  };

  const progressByStudent = group(progressRes.data, 'student_id');
  const gradesByStudent = group(gradesRes.data, 'student_id');
  const attendanceByStudent = group(attendanceRes.data, 'student_id');
  const observationsByStudent = group(observationsRes.data, 'student_id');
  const submissionsByStudent = group(submissionsRes.data, 'student_id');

  const academics = new Map(students.map((student) => {
    const progress = (progressByStudent.get(student.id) || []).map((row) => {
      const assignment = assignmentsById.get(row.assignment_id);
      const unit = assignment ? unitsById.get(assignment.unit_id) : null;
      return {
        ...row,
        unit_title: unit?.title || 'Unidad',
        subject_name: unit ? (subjectNames.get(unit.subject_id) || unit.subject_id) : '',
        opens_at: assignment?.opens_at || null,
        closes_at: assignment?.closes_at || null
      };
    });

    const grades = (gradesByStudent.get(student.id) || []).map((row) => {
      const assessment = assessmentsById.get(row.assessment_id);
      return {
        ...row,
        assessment_name: assessment?.name || 'Evaluación',
        subject_name: assessment ? (subjectNames.get(assessment.subject_id) || assessment.subject_id) : '',
        max_score: assessment?.max_score ?? null,
        assessment_date: assessment?.assessment_date || null
      };
    }).sort((a, b) => String(b.assessment_date || '').localeCompare(String(a.assessment_date || '')));

    const attendance = (attendanceByStudent.get(student.id) || []).map((row) => {
      const session = sessionsById.get(row.session_id);
      return {
        ...row,
        session_date: session?.session_date || null,
        topic: session?.topic || ''
      };
    }).sort((a, b) => String(b.session_date || '').localeCompare(String(a.session_date || '')));

    const observations = (observationsByStudent.get(student.id) || [])
      .slice()
      .sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')));

    const submissions = submissionsByStudent.get(student.id) || [];
    const tasks = (tasksRes.data || [])
      .filter((task) => task.group_id === student.group_id)
      .map((task) => ({
        ...task,
        subject_name: subjectNames.get(task.subject_id) || task.subject_id,
        submission: submissions.find((row) => row.task_id === task.id) || null
      }))
      .sort((a, b) => String(a.due_at || '').localeCompare(String(b.due_at || '')));

    return [student.id, {
      guidance: guidanceByStudent.get(student.id) || {},
      stats: statsByStudent.get(student.id) || {},
      progress,
      grades,
      attendance,
      observations,
      tasks
    }];
  }));

  return {
    kind: 'guardian',
    privacy,
    billingByStudent: new Map(
      (billingRes.data || []).map((row) => [row.student_id, row])
    ),
    payments: paymentsRes.data || [],
    billingStatusByStudent: new Map(
      (billingStatusRes.data || []).map((row) => [row.student_id, row])
    ),
    academics,
    children: students.map((student) => ({
      ...student,
      full_name: names.get(student.profile_id) || 'Alumno sin nombre',
      group_name: groupNames.get(student.group_id) || 'Sin grupo',
      consent_accepted: true,
      consent_accepted_at: consentsByStudent.get(student.id)?.accepted_at || null
    })),
    pending: pendingIds.map((id, index) => ({
      id,
      label: pendingIds.length === 1 ? 'el alumno vinculado' : `el alumno ${index + 1}`
    }))
  };
}

function renderFatal(title, message) {
  appRoot.innerHTML = `
    <div class="shell">
      ${headerMarkup()}
      <main id="main-content" tabindex="-1" class="center">
        <section class="panel config-panel">
          <span class="kicker">Error de acceso</span>
          <h1>${escapeHtml(title)}</h1>
          <p>${escapeHtml(message)}</p>
          <div class="row">
            <button class="btn primary" id="retry-btn">Reintentar</button>
            <button class="btn ghost" id="fatal-logout">Cerrar sesión</button>
          </div>
        </section>
      </main>
    </div>
  `;

  appRoot.querySelector('#retry-btn').addEventListener('click', () => {
    state.error = '';
    renderLoading();
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) handleSession(data.session);
      else renderLogin();
    });
  });

  appRoot.querySelector('#fatal-logout').addEventListener('click', signOut);
}

function formatDate(value) {
  if (!value) return '';
  const [year, month, day] = String(value).split('-').map(Number);
  if (!year || !month || !day) return String(value);

  return new Intl.DateTimeFormat('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function countLabel(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`;
}

function adminDashboardMarkup(data) {
  return staffShellMarkup(data);
}
function adminResumenMarkup(data) {
  return `
    ${staffOverviewMarkup(data.overview)}

    <article class="card wide">
      <div class="card-heading">
        <div>
          <span class="card-label">Grupos</span>
          <h2>${data.groups.length ? countLabel(data.groups.length, 'grupo', 'grupos') : 'Sin grupos'}</h2>
        </div>
      </div>
      ${data.groups.length ? `
        <ul class="data-list">
          ${data.groups.map((group) => `
            <li>
              <div>
                <strong>${escapeHtml(group.name)}</strong>
                <small>${escapeHtml([group.level, group.schedule].filter(Boolean).join(' · ') || 'Sin nivel ni horario')} · Prof.: ${escapeHtml(group.teacher_name)}</small>
              </div>
            </li>
          `).join('')}
        </ul>
      ` : '<p class="empty-state">Todavía no hay grupos. Crea el primero para iniciar el piloto.</p>'}
    </article>
  `;
}

function adminUsersMarkup(data) {
  const teachers = data.profiles.filter((profile) => profile.role === 'teacher');
  const guardians = data.guardians;
  const external = data.externalAccounts || [];
  const students = data.students || [];
  const linkedProfileIds = new Set(students.map((student) => student.profile_id));
  const unlinkedStudents = data.profiles.filter(
    (profile) => profile.role === 'student' && !linkedProfileIds.has(profile.id)
  );

  const userRow = (profile) => `
    <li class="user-row">
      <div class="user-identity">
        <span class="avatar small">${escapeHtml((profile.full_name || '?').slice(0, 1).toUpperCase())}</span>
        <div class="user-meta">
          <strong>${escapeHtml(profile.full_name)}${profile.role === 'admin' ? ' · Tú' : ''}</strong>
          <small>${escapeHtml(profile.email || profile.username || 'Sin identificador')}</small>
        </div>
      </div>
      ${profile.role === 'admin' ? `
        <span class="pill success">Activo</span>
      ` : `
        <div class="user-actions">
          <span class="pill ${profile.active ? 'success' : 'pill-red'}">${profile.active ? 'Activo' : 'Inactivo'}</span>
          <button class="btn ghost" data-toggle-user="${escapeHtml(profile.id)}" data-active="${profile.active ? '1' : '0'}">
            ${profile.active ? 'Desactivar' : 'Activar'}
          </button>
        </div>
      `}
    </li>
  `;

  return `
    <div class="section-title">
      <div>
        <span class="card-label">Usuarios</span>
        <h2>Profesores, alumnos y tutores</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill">${data.profiles.length} ${data.profiles.length === 1 ? 'perfil' : 'perfiles'}</span>
      </div>
    </div>

    <div class="dash-stats admin-user-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Profesores</span><span class="stat-icon" aria-hidden="true">🧑‍🏫</span></div>
        <div class="stat-num">${teachers.length}</div>
        <p class="stat-note">Con acceso al panel docente.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Alumnos</span><span class="stat-icon" aria-hidden="true">🎓</span></div>
        <div class="stat-num">${students.length}</div>
        <p class="stat-note">${unlinkedStudents.length} ${unlinkedStudents.length === 1 ? 'perfil sin ficha' : 'perfiles sin ficha'}.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Tutores</span><span class="stat-icon" aria-hidden="true">👪</span></div>
        <div class="stat-num">${guardians.length}</div>
        <p class="stat-note">Vinculados a un alumno.</p>
      </article>
      <article class="stat-card ${external.length ? 'stat-amber' : 'stat-green'}">
        <div class="stat-top"><span class="stat-label">Cuentas externas</span><span class="stat-icon" aria-hidden="true">🛡️</span></div>
        <div class="stat-num">${external.length}</div>
        <p class="stat-note">${external.length ? 'Revisa y bloquea colados.' : 'Sin cuentas coladas.'}</p>
      </article>
    </div>

    <article class="card wide admin-user-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Profesores y admin</span>
          <h2>${teachers.length ? countLabel(teachers.length, 'profesor', 'profesores') : 'Sin profesores'}</h2>
        </div>
        <span class="pill">${data.profiles.filter((profile) => profile.role === 'teacher' || profile.role === 'admin').length} ${data.profiles.filter((profile) => profile.role === 'teacher' || profile.role === 'admin').length === 1 ? 'cuenta' : 'cuentas'}</span>
      </div>
      <ul class="data-list user-list">
        ${data.profiles.filter((profile) => profile.role === 'teacher' || profile.role === 'admin').map(userRow).join('')}
      </ul>

      <details class="admin-details">
        <summary>Crear profesor</summary>
        <form class="form" id="create-teacher-form">
          <div class="admin-form-grid">
            <label class="field">
              <span>Nombre completo</span>
              <input name="full_name" autocomplete="off" placeholder="Nombre y apellidos" required>
            </label>
            <label class="field">
              <span>Correo</span>
              <input name="email" type="email" autocomplete="off" placeholder="profesor@colegio.mx" required>
            </label>
            <label class="field field-wide">
              <span>Contraseña (mínimo 12, con mayúscula, minúscula y número)</span>
              <input name="password" type="text" autocomplete="off" minlength="12" placeholder="Contraseña temporal" required>
            </label>
          </div>
          <div class="admin-form-actions">
            <button class="btn primary" type="submit">Crear profesor</button>
          </div>
        </form>
      </details>
    </article>

    <article class="card wide admin-user-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Alumnos</span>
          <h2>${students.length ? countLabel(students.length, 'alumno', 'alumnos') : 'Sin alumnos'}</h2>
        </div>
        <span class="pill">${students.length}</span>
      </div>
      ${students.length ? `
        <ul class="data-list user-list">
          ${students.map((student) => `
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${escapeHtml((student.full_name || '?').slice(0, 1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${escapeHtml(student.full_name)}</strong>
                  <small>${escapeHtml(student.student_code)} · ${escapeHtml(student.group_name)} · ${escapeHtml(student.status)}</small>
                </div>
              </div>
              <div class="user-actions">
                <button class="btn ghost" data-reset-student="${escapeHtml(student.id)}" data-student-name="${escapeHtml(student.full_name)}">Nueva contraseña</button>
                <button class="btn ghost" data-reissue-invite="${escapeHtml(student.id)}" data-student-name="${escapeHtml(student.full_name)}">Enlace de acceso</button>
              </div>
            </li>
          `).join('')}
        </ul>
      ` : '<p class="empty-state">Todavía no hay alumnos.</p>'}
    </article>

    <article class="card wide admin-user-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Tutores</span>
          <h2>${guardians.length ? countLabel(guardians.length, 'tutor', 'tutores') : 'Sin tutores'}</h2>
        </div>
        <span class="pill">${guardians.length}</span>
      </div>
      ${guardians.length ? `
        <ul class="data-list user-list">
          ${guardians.map((guardian) => `
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${escapeHtml((guardian.full_name || '?').slice(0, 1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${escapeHtml(guardian.full_name)}</strong>
                  <small>${escapeHtml(guardian.email || guardian.phone || 'Sin contacto')} · Alumnos: ${guardian.students.map(escapeHtml).join(', ') || '—'}</small>
                </div>
              </div>
              <span class="pill ${guardian.active ? 'success' : 'pill-red'}">${guardian.active ? 'Activo' : 'Inactivo'}</span>
            </li>
          `).join('')}
        </ul>
      ` : '<p class="empty-state">Todavía no hay tutores. Invítalos desde el panel del profesor.</p>'}
    </article>

    ${adminExternalAccountsMarkup(external, unlinkedStudents)}
  `;
}

function adminExternalAccountsMarkup(external, unlinkedStudents) {
  return `
    <article class="card wide admin-user-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Detección de colados</span>
          <h2>Cuentas externas</h2>
        </div>
        <span class="pill ${external.length ? 'pill-red' : 'success'}">${external.length ? countLabel(external.length, 'cuenta', 'cuentas') : 'Ninguna'}</span>
      </div>
      <p class="muted">Cuentas creadas fuera de la plataforma (sin perfil ni grupo). No pueden ver nada del curso. Aquí puedes <strong>bloquearlas</strong> o vincularlas desde el alta de alumnos con su correo.</p>
      ${external.length ? `
        <ul class="data-list user-list">
          ${external.map((account) => `
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${escapeHtml((account.email || '?').slice(0, 1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${escapeHtml(account.email)}</strong>
                  <small>
                    ${account.banned ? '⛔ Bloqueada' : account.email_confirmed ? 'Correo confirmado' : '⚠️ Correo sin confirmar'}
                    · Creada ${escapeHtml(formatRelative(account.created_at))}
                    · Último acceso: ${account.last_sign_in_at ? escapeHtml(formatRelative(account.last_sign_in_at)) : 'nunca'}
                  </small>
                </div>
              </div>
              <button class="btn ghost ${account.banned ? '' : 'danger'}" data-ban-account="${escapeHtml(account.id)}" data-ban="${account.banned ? '0' : '1'}">
                ${account.banned ? 'Desbloquear' : 'Bloquear'}
              </button>
            </li>
          `).join('')}
        </ul>
      ` : '<p class="empty-state">No hay cuentas externas detectadas. ¡Nadie colado! ✅</p>'}
    </article>

    ${unlinkedStudents.length ? `
      <article class="card wide admin-user-card">
        <div class="card-heading">
          <div>
            <span class="card-label">Revisar</span>
            <h2>Perfiles de alumno sin ficha vinculada</h2>
          </div>
          <span class="pill pill-amber">${unlinkedStudents.length}</span>
        </div>
        <ul class="data-list user-list">
          ${unlinkedStudents.map((profile) => `
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${escapeHtml((profile.full_name || '?').slice(0, 1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${escapeHtml(profile.full_name)}</strong>
                  <small>${escapeHtml(profile.email || profile.username || 'Sin identificador')} · Sin ficha de alumno en ningún grupo</small>
                </div>
              </div>
              <button class="btn ghost" data-toggle-user="${escapeHtml(profile.id)}" data-active="${profile.active ? '1' : '0'}">
                ${profile.active ? 'Desactivar' : 'Activar'}
              </button>
            </li>
          `).join('')}
        </ul>
      </article>
    ` : ''}
  `;
}

function adminContentMarkup(data) {
  const unitsBySubject = new Map();
  for (const unit of data.units) {
    if (!unitsBySubject.has(unit.subject_id)) unitsBySubject.set(unit.subject_id, []);
    unitsBySubject.get(unit.subject_id).push(unit);
  }

  const totals = data.stats.reduce((acc, row) => {
    acc.units += Number(row.units_total || 0);
    acc.published += Number(row.units_published || 0);
    acc.exercises += Number(row.exercises || 0);
    acc.quizzes += Number(row.quiz_count || 0);
    return acc;
  }, { units: 0, published: 0, exercises: 0, quizzes: 0 });

  return `
    <div class="section-title">
      <div>
        <span class="card-label">Contenido</span>
        <h2>Materias y unidades</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill">Versión 1 publicada</span>
      </div>
    </div>

    <div class="dash-stats admin-content-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Materias</span><span class="stat-icon" aria-hidden="true">📚</span></div>
        <div class="stat-num">${data.stats.length}</div>
        <p class="stat-note">${data.stats.filter((row) => row.subject_active).length} activas.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Unidades</span><span class="stat-icon" aria-hidden="true">📦</span></div>
        <div class="stat-num">${totals.units}</div>
        <p class="stat-note">${totals.published} publicadas.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Ejercicios</span><span class="stat-icon" aria-hidden="true">✏️</span></div>
        <div class="stat-num">${totals.exercises}</div>
        <p class="stat-note">Disponibles para los alumnos.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Quiz</span><span class="stat-icon" aria-hidden="true">📝</span></div>
        <div class="stat-num">${totals.quizzes}</div>
        <p class="stat-note">Evaluaciones cortas.</p>
      </article>
    </div>

    <article class="card wide content-board">
      <div class="card-heading">
        <div>
          <span class="card-label">Plan de estudios</span>
          <h2>Materias y sus unidades</h2>
        </div>
        <span class="pill">${totals.units} ${totals.units === 1 ? 'unidad' : 'unidades'}</span>
      </div>
      ${data.stats.length ? `
        <div class="content-subject-list">
          ${data.stats.map((row) => {
            const units = unitsBySubject.get(row.subject_id) || [];
            const published = units.filter((unit) => unit.status === 'published').length;
            const pct = units.length ? Math.round((published * 100) / units.length) : 0;
            return `
              <section class="content-subject">
                <header class="content-subject-head">
                  <div class="content-subject-copy">
                    <strong>${escapeHtml(row.subject_name)}</strong>
                    <small>
                      ${row.units_total} unidades · ${row.units_published} publicadas ·
                      ${row.exercises} ejercicios · ${row.quiz_count} quiz · ${Number(row.has_reto) > 0 ? 'con reto' : 'sin reto'}
                    </small>
                  </div>
                  <span class="pill ${row.subject_active ? 'success' : 'pill-red'}">${row.subject_active ? 'Activa' : 'Inactiva'}</span>
                </header>
                <div class="content-progress" role="img" aria-label="${pct}% de unidades publicadas">
                  <span style="width:${pct}%"></span>
                </div>
                ${units.length ? `
                  <ul class="content-units">
                    ${units.map((unit) => `
                      <li class="content-unit">
                        <div>
                          <span class="content-unit-num">U${String(unit.num).padStart(2, '0')}</span>
                          <span>${escapeHtml(unit.title)}</span>
                        </div>
                        <span class="pill ${unit.status === 'published' ? 'success' : 'pill-amber'}">${unit.status === 'published' ? 'Publicada' : escapeHtml(unit.status)}</span>
                      </li>
                    `).join('')}
                  </ul>
                ` : '<p class="empty-state">Esta materia aún no tiene unidades.</p>'}
              </section>
            `;
          }).join('')}
        </div>
      ` : '<p class="empty-state">Sin estadísticas de contenido.</p>'}
    </article>
  `;
}

const dataRequestKindLabels = {
  access: 'Acceso',
  rectification: 'Rectificación',
  cancellation: 'Cancelación',
  opposition: 'Oposición',
  portability: 'Portabilidad',
  revocation: 'Revocación'
};

const dataRequestStatusLabels = {
  received: 'Recibida',
  in_progress: 'En proceso',
  resolved: 'Resuelta',
  rejected: 'Rechazada'
};

// FUN-10 / PRIV-06: solo el administrador ve esta vista. No se renderizan
// los campos `before`/`after` del audit_log para no duplicar datos personales.
function adminAuditMarkup(data) {
  const logs = data.auditLog || [];
  const requests = data.dataRequests || [];
  const actorNames = new Map((data.profiles || []).map((item) => [item.id, item.full_name || item.email || item.id]));
  const pending = requests.filter((request) => request.status === 'received' || request.status === 'in_progress');
  const resolved = requests.filter((request) => request.status === 'resolved');

  return `
    <div class="section-title">
      <div>
        <span class="card-label">Gobierno</span>
        <h2>Auditoría y solicitudes ARCO</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill">${logs.length} ${logs.length === 1 ? 'evento' : 'eventos'} · ${requests.length} ${requests.length === 1 ? 'solicitud' : 'solicitudes'}</span>
      </div>
    </div>

    <div class="dash-stats admin-audit-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Eventos auditados</span><span class="stat-icon" aria-hidden="true">🧾</span></div>
        <div class="stat-num">${logs.length}</div>
        <p class="stat-note">Acciones registradas por el sistema.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Solicitudes ARCO</span><span class="stat-icon" aria-hidden="true">📬</span></div>
        <div class="stat-num">${requests.length}</div>
        <p class="stat-note">Derechos de acceso y datos personales.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">En atención</span><span class="stat-icon" aria-hidden="true">⏳</span></div>
        <div class="stat-num">${pending.length}</div>
        <p class="stat-note">Recibidas o en proceso.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Resueltas</span><span class="stat-icon" aria-hidden="true">✅</span></div>
        <div class="stat-num">${resolved.length}</div>
        <p class="stat-note">Con resolución registrada.</p>
      </article>
    </div>

    <article class="card wide audit-requests-card">
      <div class="card-heading">
        <div>
          <span class="card-label">PRIV-06</span>
          <h2>Solicitudes de datos</h2>
        </div>
        <span class="pill ${pending.length ? 'pill-amber' : ''}">${pending.length ? `${pending.length} ${pending.length === 1 ? 'pendiente' : 'pendientes'}` : 'Al día'}</span>
      </div>
      ${requests.length ? `
        <ul class="audit-request-list">
          ${requests.map((request) => {
            const isPending = request.status === 'received' || request.status === 'in_progress';
            return `
              <li class="audit-request status-${escapeHtml(request.status)}">
                <div class="audit-request-head">
                  <div class="audit-request-copy">
                    <strong>${escapeHtml(dataRequestKindLabels[request.kind] || request.kind)}</strong>
                    <small>
                      Recibida: ${escapeHtml(formatDate(String(request.received_at).slice(0, 10)))}
                      · Plazo: ${escapeHtml(formatDate(String(request.due_at).slice(0, 10)))}
                      ${request.resolved_at ? `· Resuelta: ${escapeHtml(formatDate(String(request.resolved_at).slice(0, 10)))}` : ''}
                    </small>
                  </div>
                  <span class="pill ${request.status === 'resolved' ? 'success' : request.status === 'rejected' ? 'pill-red' : 'pill-amber'}">
                    ${escapeHtml(dataRequestStatusLabels[request.status] || request.status)}
                  </span>
                </div>
                ${request.details ? `<p class="audit-request-detail">${escapeHtml(request.details)}</p>` : ''}
                ${request.resolution ? `<p class="audit-request-resolution"><strong>Resolución:</strong> ${escapeHtml(request.resolution)}</p>` : ''}
                ${isPending ? `
                  <div class="audit-request-actions">
                    <select data-request-status="${escapeHtml(request.id)}" aria-label="Nuevo estado">
                      <option value="in_progress">En proceso</option>
                      <option value="resolved">Resuelta</option>
                      <option value="rejected">Rechazada</option>
                    </select>
                    <input data-request-resolution="${escapeHtml(request.id)}" placeholder="Motivo de la resolución (mín. 10)" minlength="10" aria-label="Motivo de la resolución">
                    <button class="btn primary" data-resolve-request="${escapeHtml(request.id)}">Resolver</button>
                  </div>
                ` : ''}
              </li>
            `;
          }).join('')}
        </ul>
      ` : '<p class="empty-state">No hay solicitudes registradas.</p>'}
    </article>

    <article class="card wide audit-log-card">
      <div class="card-heading">
        <div>
          <span class="card-label">SEC-07</span>
          <h2>Registro de acciones</h2>
        </div>
        <span class="pill">${logs.length}</span>
      </div>
      ${logs.length ? `
        <ul class="data-list audit-list">
          ${logs.map((entry) => `
            <li class="audit-log-row">
              <div class="audit-log-copy">
                <strong>${escapeHtml(entry.action)}</strong>
                <small>${escapeHtml(actorNames.get(entry.actor_id) || 'Sistema')} · ${escapeHtml(entry.entity_type)}${entry.entity_id ? ` · ${escapeHtml(entry.entity_id)}` : ''}</small>
              </div>
              <span class="pill">${escapeHtml(formatDate(String(entry.created_at).slice(0, 10)))}</span>
            </li>
          `).join('')}
        </ul>
      ` : '<p class="empty-state">Todavía no hay eventos auditados.</p>'}
    </article>
  `;
}

async function resolveDataRequest(button) {
  const requestId = button.dataset.resolveRequest;
  const status = appRoot.querySelector(`[data-request-status="${requestId}"]`)?.value;
  const resolution = String(appRoot.querySelector(`[data-request-resolution="${requestId}"]`)?.value || '').trim();

  if (status !== 'in_progress' && status !== 'resolved' && status !== 'rejected') {
    setError('Selecciona un estado válido.');
    renderDashboard();
    return;
  }

  if (status !== 'in_progress' && resolution.length < 10) {
    setError('Escribe una resolución de al menos 10 caracteres.');
    renderDashboard();
    return;
  }

  button.disabled = true;
  button.textContent = 'Guardando…';

  const { error } = await supabase.rpc('app_resolve_data_request', {
    p_request_id: requestId,
    p_status: status,
    p_resolution: resolution || 'Solicitud tomada en atención.'
  });

  if (error) {
    setError(error.message || 'No se pudo actualizar la solicitud.');
  } else {
    setNotice('Solicitud actualizada y registrada en auditoría.');
  }
  renderDashboard();
  await loadDashboard(state.profile);
}

function adminSettingsMarkup(data) {
  return `
    <div class="section-title">
      <div>
        <span class="card-label">Configuración</span>
        <h2>Parámetros del sistema</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill">${data.settings.length} ${data.settings.length === 1 ? 'parámetro' : 'parámetros'}</span>
      </div>
    </div>

    <div class="dash-stats admin-settings-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Parámetros</span><span class="stat-icon" aria-hidden="true">⚙️</span></div>
        <div class="stat-num">${data.settings.length}</div>
        <p class="stat-note">Valores editables del sistema.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Entorno</span><span class="stat-icon" aria-hidden="true">🌐</span></div>
        <div class="stat-num stat-num-sm">${escapeHtml(appEnv)}</div>
        <p class="stat-note">GitHub Pages.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Aviso de privacidad</span><span class="stat-icon" aria-hidden="true">🔒</span></div>
        <div class="stat-num stat-num-sm">${escapeHtml(PRIVACY_DOCUMENT_VERSION)}</div>
        <p class="stat-note">Versión vigente.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Supabase</span><span class="stat-icon" aria-hidden="true">🗄️</span></div>
        <div class="stat-num stat-num-sm">${escapeHtml(projectUrlLabel())}</div>
        <p class="stat-note">Proyecto conectado.</p>
      </article>
    </div>

    <article class="card wide settings-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Valores</span>
          <h2>Parámetros editables</h2>
        </div>
      </div>
      ${data.settings.length ? `
        <ul class="data-list settings-list">
          ${data.settings.map((setting) => `
            <li class="setting-row">
              <div class="setting-copy">
                <strong>${escapeHtml(setting.key)}</strong>
                <small>Actualizado: ${escapeHtml(setting.updated_at ? new Date(setting.updated_at).toLocaleString() : '—')}</small>
              </div>
              <div class="row setting-edit">
                <input data-setting-value="${escapeHtml(setting.key)}" value="${escapeHtml(JSON.stringify(setting.value))}">
                <button class="btn primary" data-save-setting="${escapeHtml(setting.key)}">Guardar</button>
              </div>
            </li>
          `).join('')}
        </ul>
      ` : '<p class="empty-state">Sin parámetros configurados.</p>'}
    </article>

    <article class="card wide settings-env-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Entorno</span>
          <h2>Información técnica</h2>
        </div>
      </div>
      <ul class="settings-info">
        <li><span>App</span><strong>${escapeHtml(appEnv)} · GitHub Pages</strong></li>
        <li><span>Supabase</span><strong>${escapeHtml(projectUrlLabel())}</strong></li>
        <li><span>Aviso de privacidad vigente</span><strong>${escapeHtml(PRIVACY_DOCUMENT_VERSION)}</strong></li>
      </ul>
    </article>
  `;
}

function projectUrlLabel() {
  const url = import.meta.env.VITE_SUPABASE_URL || '';
  try {
    return new URL(url).host;
  } catch {
    return 'sin configurar';
  }
}

function formatDayShort(iso) {
  if (!iso) return '';
  const date = new Date(`${String(iso).slice(0, 10)}T12:00:00`);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric' });
}

function formatRelative(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const seconds = Math.max(0, Math.round((Date.now() - date.getTime()) / 1000));
  if (seconds < 60) return 'ahora';
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `hace ${minutes} min`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `hace ${hours} h`;
  const days = Math.round(hours / 24);
  if (days === 1) return 'ayer';
  if (days < 30) return `hace ${days} días`;
  return date.toLocaleDateString('es-MX');
}

function attentionMarkup(attention) {
  const items = [];
  const consent = attention?.pending_consent || [];
  const inactive = attention?.inactive_students || [];
  const ending = attention?.assignments_ending_soon || [];

  if (consent.length) {
    items.push(`
      <div class="attention-item attention-warning">
        <span class="dot dot-amber"></span>
        <div><strong>${consent.length} ${consent.length === 1 ? 'tutor sin consentimiento' : 'tutores sin consentimiento'}</strong>
        <div class="muted"><small>${consent.slice(0, 4).map((item) => `${escapeHtml(item.student)} · ${escapeHtml(item.guardian)}`).join(' · ')}${consent.length > 4 ? '…' : ''}</small></div></div>
      </div>
    `);
  }

  for (const item of inactive.slice(0, 3)) {
    items.push(`
      <div class="attention-item attention-danger">
        <span class="dot dot-red"></span>
        <div><strong>${escapeHtml(item.name || item.student)}</strong> sin actividad reciente
        <div class="muted"><small>${item.days ? `última actividad hace ${item.days} días` : 'sin actividad registrada'} · ${escapeHtml(item.student)}</small></div></div>
      </div>
    `);
  }
  if (inactive.length > 3) {
    items.push(`
      <div class="attention-item attention-danger"><span class="dot dot-red"></span>
      <div><strong>${inactive.length - 3} alumnos más</strong> sin actividad reciente.</div></div>
    `);
  }

  if (attention?.attendance_missing_today) {
    items.push(`
      <div class="attention-item attention-info"><span class="dot dot-blue"></span>
      <div><strong>Asistencia de hoy sin registrar</strong>
      <div class="muted"><small>Pásala en la sección de asistencia del grupo.</small></div></div></div>
    `);
  }

  if (attention?.units_without_assignments > 0) {
    items.push(`
      <div class="attention-item attention-info"><span class="dot dot-blue"></span>
      <div><strong>${attention.units_without_assignments} unidades publicadas sin activar</strong>
      <div class="muted"><small>Actívalas desde la sección de unidades del grupo.</small></div></div></div>
    `);
  }

  for (const item of ending.slice(0, 3)) {
    items.push(`
      <div class="attention-item attention-warning"><span class="dot dot-amber"></span>
      <div><strong>«${escapeHtml(item.unit)}» por cerrar</strong>
      <div class="muted"><small>${escapeHtml(item.group)} · cierra ${escapeHtml(formatDate(String(item.closes).slice(0, 10)))}</small></div></div>
    `);
  }

  if (!items.length) {
    return '<div class="attention-item attention-success"><span class="dot dot-green"></span><div><strong>Todo en orden 🎉</strong><div class="muted"><small>No hay pendientes que requieran tu atención.</small></div></div></div>';
  }

  return items.join('');
}

function recentFeedMarkup(recent) {
  const list = Array.isArray(recent) ? recent : [];
  if (!list.length) {
    return '<p class="empty-state">Todavía no hay actividad reciente. Cuando los alumnos trabajen, aparecerá aquí.</p>';
  }

  return `
    <div class="feed-list">
      ${list.map((item) => `
        <div class="feed-item">
          <span class="feed-emoji">${item.kind === 'completed' ? '🏆' : '✏️'}</span>
          <div>
            <strong>${escapeHtml(item.name || item.student)}</strong> ${escapeHtml(item.text)}
            <div><small>${escapeHtml(item.student)} · ${escapeHtml(formatRelative(item.ts))}</small></div>
          </div>
          <span class="${item.ok ? 'feed-ok' : 'feed-bad'}">${item.ok ? '✓' : '✗'}</span>
        </div>
      `).join('')}
    </div>
  `;
}

function staffStatsMarkup(overview) {
  if (!overview) return '';

  const counts = overview.counts || {};
  const activity = overview.activity || {};
  const kpis = [
    { label: 'Alumnos activos', value: counts.students ?? 0, icon: '👥', tone: 'blue' },
    { label: 'Unidades publicadas', value: counts.published_units ?? 0, icon: '📘', tone: 'violet' },
    { label: 'Intentos hoy', value: activity.today_attempts ?? 0, icon: '📈', tone: 'green' },
    { label: 'Completadas · 7 días', value: activity.week_completions ?? 0, icon: '✅', tone: 'amber' },
    { label: 'XP del grupo', value: activity.xp_total ?? 0, icon: '⚡', tone: 'pink' }
  ];

  return `
    <div class="dash-stats">
      ${kpis.map((item) => `
        <article class="stat-card stat-${item.tone}">
          <div class="stat-top">
            <span class="stat-label">${escapeHtml(item.label)}</span>
            <span class="stat-icon" aria-hidden="true">${item.icon}</span>
          </div>
          <span class="stat-num">${escapeHtml(String(item.value))}</span>
        </article>
      `).join('')}
    </div>
  `;
}

function staffActivityPanelsMarkup(overview) {
  if (!overview) return '';

  const activity = overview.activity || {};
  const series = Array.isArray(activity.series) ? activity.series : [];
  const max = Math.max(1, ...series.map((day) => Math.max(day.attempts || 0, day.completions || 0)));

  return `
    <div class="dash-grid dash-grid-even">
      <article class="card">
        <div class="card-heading">
          <div><span class="card-label">Actividad</span><h2>Últimos 7 días</h2></div>
          <span class="pill pill-blue">${activity.week_attempts ?? 0} intentos</span>
        </div>
        <p class="dash-hint">Intentos de práctica registrados por día.</p>
        <div class="mini-chart" role="img" aria-label="Intentos de práctica de los últimos 7 días">
          ${series.map((day) => {
            const attempts = day.attempts || 0;
            return `
              <div class="bar-wrap" title="${escapeHtml(formatDayShort(day.day))}: ${attempts} intentos">
                <span class="bar-count">${attempts}</span>
                <div class="bar-track">
                  <div class="bar" style="height:${Math.max(4, Math.round((attempts / max) * 100))}%"></div>
                </div>
                <span class="bar-label">${escapeHtml(formatDayShort(day.day))}</span>
              </div>
            `;
          }).join('')}
        </div>
      </article>

      <article class="card">
        <div class="card-heading">
          <div><span class="card-label">Recordatorios</span><h2>Requiere tu atención</h2></div>
        </div>
        <div class="attention-list">${attentionMarkup(overview.attention)}</div>
      </article>
    </div>
  `;
}

function staffOverviewMarkup(overview) {
  if (!overview) {
    return '<article class="card wide"><p class="empty-state">Cargando resumen…</p></article>';
  }

  return `
    ${staffStatsMarkup(overview)}
    ${staffActivityPanelsMarkup(overview)}
    <article class="card wide">
      <div class="card-heading">
        <div><span class="card-label">En vivo</span><h2>Actividad reciente</h2></div>
      </div>
      ${recentFeedMarkup(overview.recent)}
    </article>
  `;
}

function teacherGroupMarkup(group, data) {
  return `
    <div class="teacher-group">
      <p>${escapeHtml([group.level, group.schedule].filter(Boolean).join(' · ') || 'Sin horario')}</p>

      <span class="card-label">Alumnos</span>
      ${group.students.length ? `
        <ul class="data-list invite-list">
          ${group.students.map((student) => `
            <li>
              <div>
                <strong>${escapeHtml(student.full_name)}</strong>
                <small>${escapeHtml(student.student_code)}${student.stats ? ` · ⚡ ${student.stats.xp_total} XP · 🔥 racha ${student.stats.current_streak} · ${student.stats.units_completed} unidades` : ''}</small>
              </div>
              <div class="row">
                <button class="btn ghost" data-student-detail="${escapeHtml(student.id)}">Ver ficha</button>
                <button class="btn ghost" data-invite-toggle="${escapeHtml(student.id)}">Invitar tutor</button>
                <button class="btn ghost" data-advise-student="${escapeHtml(student.id)}" data-advise-name="${escapeHtml(student.full_name)}">Avisar tutor</button>
                <button class="btn ghost" data-reissue-invite="${escapeHtml(student.id)}" data-student-name="${escapeHtml(student.full_name)}">Enlace de acceso</button>
              </div>
              <form class="form invite-form hidden" data-invite-form="${escapeHtml(student.id)}" data-student-code="${escapeHtml(student.student_code)}">
                <label class="field">
                  <span>Nombre del tutor</span>
                  <input name="full_name" autocomplete="off" placeholder="Nombre completo" required>
                </label>
                <label class="field">
                  <span>Teléfono (WhatsApp)</span>
                  <input name="phone" type="tel" autocomplete="off" placeholder="52 1 55 1234 5678">
                </label>
                <label class="field">
                  <span>Parentesco (opcional)</span>
                  <input name="relationship" autocomplete="off" placeholder="madre, padre, tutor…">
                </label>
                <label class="field">
                  <span>Correo (opcional — si no tiene, se genera uno interno)</span>
                  <input name="email" type="email" autocomplete="off" placeholder="correo@ejemplo.com">
                </label>
                <div class="row">
                  <button class="btn primary" type="submit">Crear invitación</button>
                  <button class="btn ghost" type="button" data-invite-cancel="${escapeHtml(student.id)}">Cancelar</button>
                </div>
              </form>
              <div class="invite-result hidden" data-invite-result="${escapeHtml(student.id)}"></div>
              <div class="advise-form hidden" data-advise-form="${escapeHtml(student.id)}"></div>
            </li>
          `).join('')}
        </ul>
      ` : '<p class="empty-state">Este grupo aún no tiene alumnos.</p>'}

      <details class="admin-details">
        <summary>Nuevo alumno</summary>
        <form class="form" data-create-student-group="${escapeHtml(group.id)}">
          <label class="field">
            <span>Nombre completo</span>
            <input name="full_name" autocomplete="off" placeholder="Nombre y apellidos" required>
          </label>
          <label class="field">
            <span>Usuario (opcional — si lo dejas vacío, se genera del nombre)</span>
            <input name="username" autocomplete="off" placeholder="ej. ana.martinez">
          </label>
          <label class="field">
            <span>Contraseña temporal (mín. 12, con mayúscula, minúscula y número)</span>
            <input name="password" type="text" autocomplete="off">
          </label>
          ${passwordChecklistMarkup()}
          <label class="field">
            <span>Matrícula (opcional; si no, se usa el usuario)</span>
            <input name="student_code" autocomplete="off" placeholder="ECO-2027-001">
          </label>
          <div class="row">
            <button class="btn primary" type="submit">Dar de alta</button>
          </div>
          <div class="create-student-result" data-create-result="${escapeHtml(group.id)}"></div>
        </form>
      </details>

      <span class="card-label">Asistencia</span>
      <div class="row">
        <button class="btn ghost" data-attendance-open="${escapeHtml(group.id)}">Asistencia de hoy</button>
        <button class="btn ghost" data-attendance-close="${escapeHtml(group.id)}" style="display:none">Cerrar</button>
      </div>
      <div class="attendance-area hidden" data-attendance-area="${escapeHtml(group.id)}"></div>

      <span class="card-label">Unidades del grupo</span>
      <div data-group-id="${escapeHtml(group.id)}">
        ${unitActivationMarkup(group, data)}
      </div>
    </div>
  `;
}

function unitActivationMarkup(group, data) {
  const groupAssignments = data.assignments.filter((assignment) => assignment.group_id === group.id);
  const assignmentByUnit = new Map(groupAssignments.map((assignment) => [assignment.unit_id, assignment]));

  const bySubject = new Map();
  for (const unit of data.publishedUnits) {
    const subjectKey = unit.subject_name || unit.subject_id || 'Materia';
    if (!bySubject.has(subjectKey)) bySubject.set(subjectKey, []);
    bySubject.get(subjectKey).push(unit);
  }

  if (!bySubject.size) {
    return '<p class="empty-state">Aún no hay unidades publicadas. Primero carga contenido.</p>';
  }

  return [...bySubject.entries()].map(([subjectName, units]) => `
    <div class="subject-block">
      <div class="subject-head">📘 ${escapeHtml(subjectName)}</div>
      ${units.map((unit) => {
        const assignment = assignmentByUnit.get(unit.id);
        const version = unit.versions[0];

        let actions = '';
        let meta = '';

        if (!assignment || assignment.status === 'draft') {
          meta = '<span class="pill">Sin activar</span>';
          actions = version ? `
            <input type="date" data-closes-date="${escapeHtml(unit.id)}" aria-label="Fecha de cierre opcional" title="Fecha de cierre opcional">
            <button class="btn-mini primary" data-activate-unit="${escapeHtml(unit.id)}:${escapeHtml(version.id)}">Activar</button>
          ` : '<span class="muted"><small>Sin versión publicada</small></span>';
        } else if (assignment.status === 'active') {
          const excluded = (assignment.overrides || []).filter((override) => override.status === 'closed').length;
          const activeCount = Math.max(0, group.students.length - excluded);
          meta = `
            <span class="pill pill-green">Activa</span>
            <span class="pill">${activeCount}/${group.students.length} alumnos</span>
            ${assignment.opens_at ? `<span>desde ${escapeHtml(formatDate(String(assignment.opens_at).slice(0, 10)))}</span>` : ''}
            ${assignment.closes_at ? `<span>hasta ${escapeHtml(formatDate(String(assignment.closes_at).slice(0, 10)))}</span>` : '<span>sin cierre</span>'}
          `;
          actions = `
            <button class="btn-mini" data-manage-assignment="${escapeHtml(assignment.id)}" data-unit-group="${escapeHtml(group.id)}">Alumnos</button>
            <button class="btn-mini danger" data-close-assignment="${escapeHtml(assignment.id)}">Cerrar</button>
          `;
        } else {
          meta = `
            <span class="pill pill-red">Cerrada</span>
            ${assignment.closes_at ? `<span>hasta ${escapeHtml(formatDate(String(assignment.closes_at).slice(0, 10)))}</span>` : ''}
          `;
          actions = `<button class="btn-mini" data-reopen-assignment="${escapeHtml(assignment.id)}">Reabrir</button>`;
        }

        return `
          <div class="unit-card">
            <div>
              <strong>${escapeHtml(unit.title)}</strong>
              <div class="muted"><small>${unit.estimated_minutes ? `${unit.estimated_minutes} min` : ''}${version ? ` · v${version.version}` : ''}</small></div>
            </div>
            <div class="unit-actions">${actions}</div>
            <div class="unit-meta">${meta}</div>
          </div>
        `;
      }).join('')}
    </div>
  `).join('');
}

function staffShellMarkup(data) {
  const isAdmin = state.profile?.role === 'admin';
  const tab = state.staffTab || 'dashboard';
  const collapsed = Boolean(state.sidebarCollapsed);

  const teacherTabs = ['dashboard', 'grupos', 'alumnos', 'examen', 'materias', 'asistencia', 'pagos', 'tareas', 'actividad', 'tutores', 'vocacional'];
  const adminTabs = ['dashboard', 'grupos', 'alumnos', 'examen', 'materias', 'asistencia', 'pagos', 'tareas', 'actividad', 'usuarios', 'contenido', 'auditoria', 'configuracion', 'vocacional'];
  const tabs = isAdmin ? adminTabs : teacherTabs;

  return `
    <div class="staff-app ${collapsed ? 'collapsed' : ''}">
      <aside class="staff-sidebar" aria-label="Secciones">
        <a class="brand staff-brand" href="/" aria-label="ECOEMS inicio">
          <span class="brand-mark">E</span>
          <span class="brand-copy">ECOEMS <small>Plataforma</small></span>
        </a>

        <nav class="staff-nav">
          <span class="side-label">${isAdmin ? 'Administración' : 'Mi espacio'}</span>
          ${tabs.map((key) => {
            const parts = tabParts(staffTabLabels[key]);
            return `
              <button class="staff-tab-btn ${tab === key ? 'active' : ''}" data-staff-tab="${key}" title="${escapeHtml(parts.text)}">
                <span class="nav-icon" aria-hidden="true">${navIconFor(key)}</span>
                <span class="nav-text">${escapeHtml(parts.text)}</span>
              </button>
            `;
          }).join('')}

          <span class="side-label">Orientación</span>
          <a class="staff-tab-btn" href="#" data-staff-tab="vocacional" title="Abrir taller vocacional">
            <span class="nav-icon" aria-hidden="true">${navIconFor('vocacional')}</span>
            <span class="nav-text">Taller vocacional</span>
          </a>
        </nav>

        <div class="staff-sidebar-footer">
          <button class="staff-tab-btn sidebar-toggle" id="sidebar-toggle" title="${collapsed ? 'Mostrar menú' : 'Ocultar menú'}" aria-label="${collapsed ? 'Mostrar menú' : 'Ocultar menú'}" aria-expanded="${collapsed ? 'false' : 'true'}">
            <span class="nav-icon" aria-hidden="true">${navIconFor(collapsed ? 'expand' : 'collapse')}</span>
            <span class="nav-text">${collapsed ? 'Mostrar menú' : 'Ocultar menú'}</span>
          </button>
          <button class="theme-toggle" id="theme-toggle" aria-label="Cambiar tema" title="Cambiar entre modo oscuro y claro">🌓</button>
          <button class="staff-tab-btn" id="logout-btn" title="Cerrar sesión">
            <span class="nav-icon" aria-hidden="true">${navIconFor('logout')}</span>
            <span class="nav-text">Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <div class="staff-main">
        <main id="main-content" tabindex="-1" class="staff-content">
          ${alertMarkup()}
          ${staffTabContentMarkup(data, tab)}
          ${privacyFooterMarkup()}
        </main>
      </div>
    </div>
  `;
}

function staffTabContentMarkup(data, tab) {
  if (!data) {
    if (state.dashboardError) {
      return `
        <article class="card wide">
          <span class="card-label">Panel</span>
          <h2>No se pudo cargar</h2>
          <p>${escapeHtml(state.dashboardError)}</p>
        </article>
      `;
    }
    return `
      <article class="card wide">
        <span class="card-label">Panel</span>
        <h2>Cargando datos…</h2>
        <p>Estamos consultando tu grupo y tu avance.</p>
      </article>
    `;
  }

  if (tab === 'grupos') return staffGroupsTabMarkup(data);
  if (tab === 'alumnos') return staffStudentsTabMarkup(data);
  if (tab === 'examen') return staffExamTabMarkup(data);
  if (tab === 'materias') return staffSubjectsTabMarkup(data);
  if (tab === 'asistencia') return staffAttendanceTabMarkup(data);
  if (tab === 'pagos') return staffPaymentsTabMarkup(data);
  if (tab === 'tareas') return staffTasksTabMarkup(data);
  if (tab === 'actividad') return staffActivityTabMarkup(data);
  if (tab === 'vocacional') return staffVocacionalTabMarkup(data);
  if (tab === 'tutores') return staffTutoresTabMarkup(data);
  if (tab === 'usuarios') return adminUsersMarkup(data);
  if (tab === 'contenido') return adminContentMarkup(data);
  if (tab === 'auditoria') return adminAuditMarkup(data);
  if (tab === 'configuracion') return adminSettingsMarkup(data);
  return staffDashboardTabMarkup(data);
}

function staffGreetingMarkup() {
  const profile = state.profile;
  if (!profile) return '';

  const role = roleLabels[profile.role] || 'Usuario';
  const name = profile.full_name || profile.username || profile.email || 'Sin nombre';
  const identifier = profile.username
    ? `@${profile.username}`
    : profile.email || 'Sin identificador';

  return `
    <section class="welcome staff-greeting">
      <div class="welcome-copy">
        <span class="kicker">Sesión activa</span>
        <h1>Hola, ${escapeHtml(name.split(' ')[0])} 👋</h1>
        <p class="muted">${escapeHtml(roleCopy[profile.role] || 'Tu cuenta está conectada.')}</p>
      </div>
      <div class="identity">
        <span class="avatar">${escapeHtml(name.slice(0, 1).toUpperCase())}</span>
        <div class="identity-copy">
          <strong>${escapeHtml(name)}</strong>
          <small>${escapeHtml(role)} · ${escapeHtml(identifier)}</small>
        </div>
      </div>
    </section>
  `;
}

function staffPracticeMarkup() {
  const logs = Array.isArray(state.practiceLogs) ? state.practiceLogs.slice(0, 15) : [];
  const toolMeta = {
    lectura: { icon: '📖', label: 'Lectura', tone: 'success' },
    matematicas: { icon: '📐', label: 'Mate', tone: 'info' }
  };
  const activityLabel = {
    ejercicio: 'ejercicio resuelto',
    reto: 'reto de lectura completado',
    quiz: 'pregunta de quiz'
  };

  return `
    <article class="card wide" style="margin-top:16px">
      <div class="card-heading">
        <div>
          <span class="card-label">Práctica libre</span>
          <h2>Herramientas y actividad de tus alumnas</h2>
        </div>
        <span class="pill ${logs.length ? 'info' : ''}">${logs.length ? `${logs.length} ${logs.length === 1 ? 'registro' : 'registros'}` : 'Sin actividad aún'}</span>
      </div>
      <p class="dash-hint">Abre las herramientas en modo de prueba para verlas tal como les aparecen a las alumnas. Lo que practican queda registrado aquí.</p>
      <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">
        <a class="btn ghost" href="./herramientas-lectura.html" target="_blank" rel="noopener">👁 Ver herramienta de lectura</a>
        <a class="btn ghost" href="./herramientas-matematicas.html" target="_blank" rel="noopener">👁 Ver banco de matemáticas</a>
      </div>
      ${logs.length ? `
        <div class="data-list" style="margin-top:14px">
          ${logs.map((log) => {
            const meta = toolMeta[log.tool] || { icon: '🛠', label: log.tool, tone: '' };
            const detailText = [log.detail?.unidad, log.detail?.tema, log.detail?.reto, log.detail?.pregunta]
              .filter((item) => item && String(item).trim())
              .map((item) => String(item).trim())
              .slice(0, 2)
              .join(' · ');
            const when = log.createdAt
              ? new Date(log.createdAt).toLocaleString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
              : '';
            return `
              <li>
                <span class="pill ${meta.tone}">${meta.icon} ${meta.label}</span>
                <strong>${escapeHtml(log.studentName || 'Alumna')}</strong>
                <small>${escapeHtml(log.studentCode || '')} · ${escapeHtml(activityLabel[log.activity] || log.activity)}${detailText ? ` · ${escapeHtml(detailText)}` : ''}</small>
                <span class="pill ${log.isCorrect === true ? 'success' : log.isCorrect === false ? 'danger' : ''}">${log.isCorrect === true ? '✓' : log.isCorrect === false ? '✗' : '·'}</span>
                <small>${escapeHtml(when)}</small>
              </li>
            `;
          }).join('')}
        </div>
      ` : '<p class="empty-state" style="margin-top:12px">Todavía no hay práctica registrada. Cuando una alumna use las herramientas, verás aquí qué hizo y cómo le fue.</p>'}
    </article>
  `;
}

function staffDashboardTabMarkup(data) {
  const scores = data.overview?.scores || {};
  const students = Array.isArray(scores.students) ? scores.students : [];

  const groupScore = Number(scores.group) || 0;

  return `
    ${staffGreetingMarkup()}

    <div class="section-title">
      <div>
        <span class="card-label">Panel de control</span>
        <h2>¿Cómo va el grupo?</h2>
      </div>
      <span class="pill info">${escapeHtml(data.kind === 'admin' ? 'Vista global' : 'Tu grupo')}</span>
    </div>

    ${staffStatsMarkup(data.overview)}
    ${staffActivityPanelsMarkup(data.overview)}
    ${staffPracticeMarkup()}

    <div class="dash-grid dash-grid-even">
      <article class="card">
        <div class="card-heading card-heading-center">
          <div>
            <span class="card-label">Score del grupo</span>
            <h2 class="score-value">${groupScore} <span class="score-den">/ 100</span></h2>
          </div>
          ${scoreRingMarkup(groupScore, { mini: true })}
        </div>
        <p class="dash-hint">Promedio del grupo: 50 % avance de unidades + 50 % precisión en ejercicios.</p>
        ${students.length ? `
          <div class="score-list">
            ${students.map((student) => {
              const score = Number(student.score) || 0;
              return `
                <button type="button" class="score-row" data-student-detail="${escapeHtml(student.id)}" title="Ver ficha de ${escapeHtml(student.name)}">
                  <span class="score-row-main">
                    <strong>${escapeHtml(student.name)}</strong>
                    <small>${escapeHtml(student.code)} · ⚡ ${student.xp} XP · 📚 ${student.units_done}/${student.units_total} unidades · ${student.accuracy != null ? `🎯 ${Math.round(student.accuracy)}%` : 'sin precisión'} · faltas: ${student.absences}</small>
                  </span>
                  ${scoreRingMarkup(score, { mini: true, hidden: true })}
                </button>
              `;
            }).join('')}
          </div>
        ` : '<p class="empty-state">Aún no hay alumnos en el grupo.</p>'}
      </article>

      <article class="card">
        <div class="card-heading">
          <div><span class="card-label">En vivo</span><h2>Actividad reciente</h2></div>
        </div>
        ${recentFeedMarkup(data.overview?.recent)}
      </article>
    </div>
  `;
}

function scoreRingClass(score) {
  if (score >= 80) return 'high';
  if (score >= 50) return 'mid';
  return 'low';
}

function subjectProgressForStudent(data, studentId) {
  // board.subjects[].units[].students[] → por materia: completadas/totales y precisión
  const result = [];
  for (const subject of data.board || []) {
    let done = 0;
    let total = 0;
    let accuracySum = 0;
    let accuracyCount = 0;
    for (const unit of subject.units || []) {
      total += 1;
      const row = (unit.students || []).find((item) => item.code === studentId || item.id === studentId);
      if (row && (row.status === 'completed' || row.status === 'mastered')) done += 1;
      if (row && row.accuracy != null) {
        accuracySum += Number(row.accuracy);
        accuracyCount += 1;
      }
    }
    if (total > 0) {
      result.push({
        subject: subject.name,
        color: subject.color,
        done,
        total,
        accuracy: accuracyCount ? Math.round(accuracySum / accuracyCount) : null
      });
    }
  }
  return result;
}

function nextUnitMissing(data, studentId) {
  for (const subject of data.board || []) {
    for (const unit of subject.units || []) {
      const row = (unit.students || []).find((item) => item.code === studentId || item.id === studentId);
      if (!row || row.status === 'not_started') {
        return `${subject.name} · ${unit.title}`;
      }
    }
  }
  return null;
}

const WEEKDAY_LABELS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

function scheduleLabel(group) {
  if (group.schedule) return String(group.schedule);
  const days = Array.isArray(group.schedule_days) ? group.schedule_days : [];
  const parts = days.map((day) => WEEKDAY_LABELS[day]).filter(Boolean);
  const time = group.schedule_start
    ? `${String(group.schedule_start).slice(0, 5)}–${String(group.schedule_end || group.schedule_start).slice(0, 5)}`
    : '';
  return [parts.join(', '), time].filter(Boolean).join(' ') || 'Sin horario';
}

function staffGroupsTabMarkup(data) {
  const isAdmin = data.kind === 'admin';
  const groups = data.groups || [];
  const teachers = (data.profiles || []).filter((profile) => profile.role === 'teacher');

  return `
    ${staffGreetingMarkup()}

    <div class="section-title">
      <div>
        <span class="card-label">Configuración</span>
        <h2>Grupos y horarios</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill info">${groups.length} ${groups.length === 1 ? 'grupo' : 'grupos'}</span>
      </div>
    </div>

    ${isAdmin ? `
      <article class="card group-create-card">
        <div class="card-heading">
          <div><span class="card-label">Alta</span><h2>Nuevo grupo</h2></div>
          <span class="pill">Administración</span>
        </div>
        <p class="dash-hint">Crea el grupo y asigna un profesor. Después podrás ajustar su horario.</p>
        <form class="form form-grid" id="create-group-form">
          <label class="field">
            <span>Nombre del grupo</span>
            <input name="name" autocomplete="off" placeholder="Ej. Grupo C" required>
          </label>
          <label class="field">
            <span>Nivel (opcional)</span>
            <input name="level" autocomplete="off" placeholder="Ej. 1º de bachillerato">
          </label>
          <label class="field">
            <span>Profesor</span>
            <select name="teacher_id" required>
              <option value="">Selecciona un profesor…</option>
              ${teachers.map((teacher) => `
                <option value="${escapeHtml(teacher.id)}">${escapeHtml(teacher.full_name)}</option>
              `).join('')}
            </select>
          </label>
          <label class="field">
            <span>Año escolar</span>
            <input value="${escapeHtml(data.activeYear?.name || data.year?.name || 'Activo')}" disabled>
          </label>
          <div class="row form-grid-actions">
            <button class="btn primary" type="submit">Crear grupo</button>
          </div>
        </form>
      </article>
    ` : ''}

    ${groups.length ? groups.map((group) => {
      const studentCount = (group.students || []).length;
      const initial = String(group.name || 'G').trim().slice(0, 1).toUpperCase();

      return `
        <article class="card group-card" data-group-id="${escapeHtml(group.id)}">
          <div class="group-head">
            <div class="group-identity">
              <span class="group-avatar" aria-hidden="true">${escapeHtml(initial)}</span>
              <div class="group-title">
                <span class="card-label">Grupo</span>
                <h2>${escapeHtml(group.name)}</h2>
                <small>${escapeHtml([group.level, group.teacher_name].filter(Boolean).join(' · ') || 'Sin nivel asignado')}</small>
              </div>
            </div>
            <div class="group-head-pills">
              <span class="pill ${group.active === false ? '' : 'success'}">${group.active === false ? 'Inactivo' : 'Activo'}</span>
            </div>
          </div>

          <div class="group-facts">
            <span class="group-fact"><strong>${studentCount}</strong> ${studentCount === 1 ? 'alumno' : 'alumnos'}</span>
            <span class="group-fact">🕘 ${escapeHtml(scheduleLabel(group))}</span>
          </div>

          <div class="group-config-grid">
            <form class="form group-data-form" data-group-data-form="${escapeHtml(group.id)}">
              <span class="card-label">Datos del grupo</span>
              <label class="field">
                <span>Nombre</span>
                <input name="name" autocomplete="off" value="${escapeHtml(group.name)}" required>
              </label>
              <label class="field">
                <span>Nivel (opcional)</span>
                <input name="level" autocomplete="off" value="${escapeHtml(group.level || '')}" placeholder="Ej. 1º de bachillerato">
              </label>
              <button class="btn primary" type="submit">Guardar datos</button>
            </form>

            <form class="form group-schedule-form" data-group-schedule-form="${escapeHtml(group.id)}">
              <span class="card-label">Horario</span>
              <div class="weekday-picker" role="group" aria-label="Días de la semana">
                ${WEEKDAY_LABELS.map((label, index) => {
                  const checked = Array.isArray(group.schedule_days) && group.schedule_days.includes(index);
                  return `
                    <label class="weekday-chip">
                      <input type="checkbox" name="days" value="${index}" ${checked ? 'checked' : ''}>
                      <span>${label}</span>
                    </label>
                  `;
                }).join('')}
              </div>
              <div class="row">
                <label class="field">
                  <span>Desde</span>
                  <input name="start" type="time" value="${escapeHtml(String(group.schedule_start || '').slice(0, 5))}">
                </label>
                <label class="field">
                  <span>Hasta</span>
                  <input name="end" type="time" value="${escapeHtml(String(group.schedule_end || '').slice(0, 5))}">
                </label>
              </div>
              <button class="btn primary" type="submit">Guardar horario</button>
            </form>

            <div class="group-members-box">
              <div class="exam-policy-head">
                <span class="exam-policy-icon" aria-hidden="true">👥</span>
                <div><strong>Alumnos del grupo</strong><small>Asigna nuevos miembros o quita a los actuales</small></div>
              </div>
              ${studentCount ? `
                <ul class="group-members-list">
                  ${(group.students || []).map((student) => `
                    <li>
                      <span class="group-member-name">
                        <strong>${escapeHtml(student.full_name || 'Alumno')}</strong>
                        <small>${escapeHtml(student.student_code || '—')}</small>
                      </span>
                      <button class="btn ghost btn-mini" type="button" data-group-remove-student="${escapeHtml(student.id)}" data-group-remove-name="${escapeHtml(student.full_name || 'Alumno')}" data-group-remove-group="${escapeHtml(group.name)}">
                        Quitar
                      </button>
                    </li>
                  `).join('')}
                </ul>
              ` : '<p class="muted" style="margin:10px 0"><small>Este grupo no tiene alumnos todavía.</small></p>'}
              <form class="row" data-group-add-student-form="${escapeHtml(group.id)}" style="margin-top:10px;gap:8px;flex-wrap:wrap">
                <select name="student_id" required style="min-width:220px;flex:1">
                  <option value="">Agregar alumno…</option>
                  ${data.students
                    .filter((student) => student.group_id !== group.id)
                    .map((student) => `
                      <option value="${escapeHtml(student.id)}">${escapeHtml(student.full_name || 'Alumno')} (${escapeHtml(student.student_code || '—')})${student.group_name ? ` · hoy en ${escapeHtml(student.group_name)}` : ''}</option>
                    `).join('')}
                </select>
                <button class="btn primary" type="submit">Asignar</button>
              </form>
            </div>
          </div>
        </article>
      `;
    }).join('') : `
      <article class="card wide"><p class="empty-state">Todavía no hay grupos. Crea el primero para iniciar el piloto.</p></article>
    `}
  `;
}

function staffStudentsTabMarkup(data) {
  const students = data.students || [];
  const scoreStudents = new Map(
    (data.overview?.scores?.students || []).map((item) => [item.code, item])
  );
  // Filtro por grupo: todos / por grupo / sin grupo.
  const filterGroups = [...new Set(students.map((student) => student.group_name || 'Sin grupo').filter(Boolean))];
  const activeFilter = state.studentsGroupFilter || 'all';
  const visibleStudents = activeFilter === 'all'
    ? students
    : students.filter((student) => (student.group_name || 'Sin grupo') === activeFilter);
  const groupCount = filterGroups.length;
  const scored = students
    .map((student) => Number(scoreStudents.get(student.student_code)?.score))
    .filter((score) => Number.isFinite(score));
  const average = scored.length
    ? Math.round(scored.reduce((sum, score) => sum + score, 0) / scored.length)
    : null;

  if (!students.length) {
    return `
      <div class="section-title"><div><span class="card-label">Alumnos</span><h2>Grupo</h2></div></div>
      <article class="card wide"><p class="empty-state">Todavía no hay alumnos. Da de alta al primero aquí abajo.</p></article>
      ${staffCreateStudentMarkup(data)}
    `;
  }

  return `
    <div class="section-title">
      <div>
        <span class="card-label">Alumnos</span>
        <h2>${students.length} ${students.length === 1 ? 'alumno inscrito' : 'alumnos inscritos'}</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill info">${groupCount} ${groupCount === 1 ? 'grupo' : 'grupos'}</span>
        <span class="pill ${average == null ? '' : 'success'}">
          ${average == null ? 'Sin promedio' : `Promedio: ${average}`}
        </span>
      </div>
    </div>

    <div class="exam-status-pills" role="group" aria-label="Filtrar alumnos por grupo" style="margin-top:0">
      <button type="button" class="exam-status-pill ${activeFilter === 'all' ? 'active' : ''}" data-students-filter="all">
        Todos <span class="exam-status-count">${students.length}</span>
      </button>
      ${filterGroups.map((groupName) => `
        <button type="button" class="exam-status-pill ${activeFilter === groupName ? 'active' : ''}" data-students-filter="${escapeHtml(groupName)}">
          ${escapeHtml(groupName)} <span class="exam-status-count">${students.filter((student) => (student.group_name || 'Sin grupo') === groupName).length}</span>
        </button>
      `).join('')}
    </div>

    ${visibleStudents.length ? `
    <div class="student-cards" style="margin-top:14px">
      ${visibleStudents.map((student) => {
        const scoreRow = scoreStudents.get(student.student_code) || {};
        const score = scoreRow.score ?? 0;
        const absences = scoreRow.absences ?? 0;
        return `
          <article class="student-card" data-student-id="${escapeHtml(student.id)}">
            <div class="student-card-body">
              <div class="student-card-head">
                <div class="avatar-big">${escapeHtml((student.full_name || 'A').slice(0, 1).toUpperCase())}</div>
                ${scoreRingMarkup(score, { mini: true })}
              </div>
              <div class="student-card-copy">
                <strong>${escapeHtml(student.full_name)}</strong>
                <small><span class="student-code">${escapeHtml(student.student_code)}</span> · ${escapeHtml(student.group_name || 'Sin grupo')}</small>
              </div>
              <div class="student-mini-stats">
                <span class="pill violet">⚡ ${scoreRow.xp ?? 0} XP</span>
                <span class="pill success">📚 ${scoreRow.units_done ?? 0}/${scoreRow.units_total ?? '—'}</span>
                ${scoreRow.accuracy != null ? `<span class="pill info">🎯 ${Math.round(scoreRow.accuracy)}%</span>` : ''}
                <span class="pill ${absences > 0 ? 'danger' : ''}">Faltas: ${absences}</span>
              </div>
            </div>
            <button class="btn ghost student-card-action" data-ficha-toggle="${escapeHtml(student.id)}">Ver ficha completa</button>
          </article>
        `;
      }).join('')}
    </div>
    ` : '<p class="empty-state" style="margin-top:12px">No hay alumnos en este grupo.</p>'}

    ${staffCreateStudentMarkup(data)}
  `;
}

function staffExamTabMarkup(data) {
  const sessions = Array.isArray(data.examSessions) ? data.examSessions : [];
  const groups = Array.isArray(data.groups) ? data.groups : [];
  const globalExamEnabled = Boolean(
    (data.settings || []).find((setting) => setting.key === 'final_exam_spanish_enabled')?.value
  );
  const globalMaxAttempts = Math.max(0, Number(
    (data.settings || []).find((setting) => setting.key === 'final_exam_spanish_max_attempts')?.value
      ?? data.globalMaxAttempts
  ) || 0);
  const completed = sessions.filter((session) => session.status === 'completed');
  const inProgress = sessions.filter((session) => session.status === 'in_progress');

  const effectiveLimit = (groupMax) => {
    const limits = [globalMaxAttempts, Math.max(0, Number(groupMax) || 0)].filter((value) => value > 0);
    return limits.length ? Math.min(...limits) : 0;
  };
  const attemptsText = (value) => (Number(value) > 0 ? Number(value) : '∞');

  const fmtDate = (value) => value
    ? new Date(value).toLocaleString('es-MX', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      })
    : '—';
  const fmtDuration = (value) => {
    const seconds = Math.max(0, Math.round(Number(value || 0) / 1000));
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  };

  // Catálogo de exámenes por materia (hoy solo Español; aquí se agregan las demás).
  const examCatalog = [
    {
      subjectId: 'espanol',
      subjectName: 'Español',
      exams: [
        {
          id: 'final',
          label: 'Examen final',
          title: 'Español',
          color: 'var(--subject-espanol)',
          icon: 'E',
          enabled: globalExamEnabled,
          enabledLabel: globalExamEnabled ? 'Disponible' : 'Desactivado',
          description: 'Preguntas de opción múltiple sobre todo lo visto en el curso.',
          stats: [
            { value: '13', label: 'secciones' },
            { value: '136', label: 'preguntas' },
            { value: '—', label: 'minutos' }
          ],
          preview: true,
          guide: true
        },
        {
          id: 'lectura',
          label: 'Examen',
          title: 'Lectura y comprensión',
          color: '#7c6cff',
          icon: 'L',
          enabled: true,
          enabledLabel: 'Disponible',
          description: '5 lecturas completas y 30 preguntas de comprensión.',
          stats: [
            { value: '5', label: 'secciones' },
            { value: '30', label: 'preguntas' },
            { value: '60', label: 'minutos' }
          ],
          link: './lectura-examen.html',
          cta: 'Contestar examen'
        }
      ]
    },
    {
      subjectId: 'habilidad-verbal',
      subjectName: 'Habilidad Verbal',
      exams: [
        {
          id: 'habilidad',
          label: 'Examen final',
          title: 'Habilidad Verbal',
          color: '#0d9488',
          icon: 'H',
          enabled: true,
          enabledLabel: 'Disponible',
          description: 'Comprensión de lectura y reactivos tipo ECOEMS: analogías, sinónimos y antónimos.',
          stats: [
            { value: '4', label: 'secciones' },
            { value: '30', label: 'preguntas' },
            { value: '40', label: 'minutos' }
          ],
          link: './habilidad-examen.html',
          cta: 'Contestar examen',
          config: false,
          rules: false
        }
      ]
    }
  ];

  const analytics = Array.isArray(state.examAnalytics) ? state.examAnalytics : [];
  const analyticsByKind = (kind) => analytics.filter((row) => row.kind === kind);

  const examConfigMarkup = (exam) => `
    <div class="exam-config-grid">
      <div class="exam-global-box">
        <div class="exam-policy-head">
          <span class="exam-policy-icon" aria-hidden="true">🌐</span>
          <div><strong>Límite global</strong><small>Se aplica a todos los grupos</small></div>
        </div>
        <div class="exam-policy-control">
          <label class="field">
            <span>Intentos permitidos</span>
            <input type="number" min="0" max="999" step="1" data-global-attempts-value value="${globalMaxAttempts}" inputmode="numeric">
          </label>
          <button class="btn primary" type="button" data-save-global-attempts>Guardar límite</button>
        </div>
        <p class="group-exam-note">Ahora: <strong>${attemptsText(globalMaxAttempts)}</strong> ${globalMaxAttempts === 1 ? 'intento global' : 'intentos globales'}.</p>
      </div>
      <div class="exam-groups-box">
        <div class="exam-policy-head">
          <span class="exam-policy-icon" aria-hidden="true">👥</span>
          <div><strong>Por grupo</strong><small>Abre o cierra el examen y fija intentos; nunca supera el tope global</small></div>
        </div>
        ${groups.length ? `
          <div class="exam-group-list">
            ${groups.map((group) => {
              const studentCount = (group.students || []).length;
              const effective = effectiveLimit(group.max_attempts);
              return `
                <div class="exam-group-row">
                  <div class="exam-group-info">
                    <strong>${escapeHtml(group.name)}</strong>
                    <small>${studentCount} ${studentCount === 1 ? 'alumno' : 'alumnos'} · Efectivo: <strong>${attemptsText(effective)}</strong></small>
                  </div>
                  <div class="exam-group-actions">
                    <span class="pill ${group.exam_enabled ? 'success' : ''}">${group.exam_enabled ? 'Habilitado' : 'Bloqueado'}</span>
                    <button class="btn ${group.exam_enabled ? 'ghost' : 'primary'}" type="button" data-toggle-group-exam="${escapeHtml(group.id)}" data-enabled="${group.exam_enabled ? '1' : '0'}">
                      ${group.exam_enabled ? 'Cerrar examen' : 'Abrir examen'}
                    </button>
                    <label class="field">
                      <span>Intentos</span>
                      <input type="number" min="0" max="999" step="1" data-group-attempts-value="${escapeHtml(group.id)}" value="${Math.max(0, Number(group.max_attempts) || 0)}" inputmode="numeric">
                    </label>
                    <button class="btn ghost" type="button" data-save-group-attempts="${escapeHtml(group.id)}">Guardar</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : '<p class="empty-state">Todavía no hay grupos que configurar.</p>'}
      </div>
    </div>
  `;

  const examAnalyticsMarkup = (exam) => {
    const rowsAll = analyticsByKind(exam.id);
    const passing = Number(state.examPassingScore) || 70;
    const scope = state.examScope === 'group' ? 'group' : 'all';
    const scopeGroupId = scope === 'group' ? (state.examScopeGroup || groups[0]?.id) : null;
    const scopeGroup = scope === 'group' ? groups.find((group) => group.id === scopeGroupId) : null;
    const rows = scope === 'group' && scopeGroup
      ? rowsAll.filter((row) => row.groupId === scopeGroup.id)
      : rowsAll;

    const outcomeOf = (row) => {
      if (!row?.sessionId) return 'not_started';
      if (row.status === 'in_progress') return 'in_progress';
      if (row.score == null) return 'cancelled';
      return Number(row.score) >= passing ? 'passed' : 'failed';
    };
    const outcomeOrder = { failed: 0, in_progress: 1, cancelled: 2, passed: 3, not_started: 4 };
    const count = (outcome) => rows.filter((row) => outcomeOf(row) === outcome).length;
    const graded = rows.filter((row) => ['passed', 'failed'].includes(outcomeOf(row)) && row.score != null);
    const average = graded.length
      ? (graded.reduce((sum, row) => sum + Number(row.score), 0) / graded.length).toFixed(1)
      : '—';
    const passRate = graded.length ? Math.round((count('passed') / graded.length) * 100) : null;
    const outcomeMeta = {
      passed: { label: 'Aprobado', tone: 'success', icon: '✓' },
      failed: { label: 'Reprobado', tone: 'danger', icon: '✗' },
      in_progress: { label: 'En curso', tone: 'pill-blue', icon: '⏳' },
      cancelled: { label: 'Cancelado', tone: 'pill-amber', icon: '⚠️' },
      not_started: { label: 'Sin presentar', tone: '', icon: '—' }
    };

    // Desglose por alumno: un renglón = último intento del alumno, con temas calificados.
    const topicOf = (row) => (row.topics || []).map((topic) => {
      const total = Number(topic.total) || 0;
      const correct = Number(topic.correct) || 0;
      const accuracy = total ? Math.round((correct / total) * 100) : 0;
      const priority = accuracy < passing ? 'critical' : accuracy < 85 ? 'reinforce' : 'strong';
      return { ...topic, correct, total, accuracy, priority };
    });
    const details = [...rows]
      .sort((a, b) => {
        const oa = outcomeOrder[outcomeOf(a)] ?? 4;
        const ob = outcomeOrder[outcomeOf(b)] ?? 4;
        if (oa !== ob) return oa - ob;
        return (a.score ?? 101) - (b.score ?? 101);
      })
      .map((row) => {
        const outcome = outcomeOf(row);
        const topics = ['passed', 'failed'].includes(outcome) ? topicOf(row) : [];
        return { row, outcome, topics, toReinforce: topics.filter((topic) => topic.priority !== 'strong') };
      });

    // Temas por reforzar agregados por cohorte (todos / reprobados / aprobados).
    const cohort = state.examTopicCohort === 'failed' || state.examTopicCohort === 'passed' ? state.examTopicCohort : 'all';
    const cohortDetails = details.filter((detail) => {
      if (cohort === 'failed') return detail.outcome === 'failed';
      if (cohort === 'passed') return detail.outcome === 'passed';
      return detail.outcome === 'passed' || detail.outcome === 'failed';
    });
    const topicBuckets = new Map();
    for (const detail of cohortDetails) {
      for (const topic of detail.topics) {
        const entry = topicBuckets.get(topic.sectionKey) || {
          sectionKey: topic.sectionKey,
          sectionTitle: topic.sectionTitle,
          correct: 0,
          total: 0,
          students: 0,
          need: 0
        };
        entry.correct += topic.correct;
        entry.total += topic.total;
        entry.students += 1;
        if (topic.priority !== 'strong') entry.need += 1;
        topicBuckets.set(topic.sectionKey, entry);
      }
    }
    const topics = [...topicBuckets.values()]
      .map((entry) => ({ ...entry, accuracy: entry.total ? Math.round((entry.correct / entry.total) * 100) : 0 }))
      .sort((a, b) => a.accuracy - b.accuracy || b.need - a.need);

    // Filtro de estado en el detalle por alumno.
    const statusFilter = state.examStatusFilter || 'all';
    const filteredDetails = statusFilter === 'all'
      ? details
      : details.filter((detail) => detail.outcome === statusFilter);

    const statusTabs = [
      { key: 'all', label: 'Todos', count: rows.length },
      { key: 'passed', label: 'Aprobados', count: count('passed') },
      { key: 'failed', label: 'Reprobados', count: count('failed') },
      { key: 'in_progress', label: 'En curso', count: count('in_progress') },
      { key: 'cancelled', label: 'Cancelados', count: count('cancelled') },
      { key: 'not_started', label: 'Sin presentar', count: count('not_started') }
    ];

    const cohortEmptyText = cohort === 'failed'
      ? 'No hay alumnos reprobados con desglose en esta vista.'
      : cohort === 'passed'
        ? 'Todavía no hay alumnos aprobados con desglose en esta vista.'
        : 'Aún no hay exámenes calificados con desglose por tema.';

    return `
      <div class="exam-scope-bar">
        <div class="exam-scope-group">
          <span class="muted">Alcance del reporte:</span>
          <div class="exam-seg" role="group" aria-label="Alcance del reporte">
            <button type="button" class="${scope === 'all' ? 'active' : ''}" data-exam-scope="all">Todos los grupos</button>
            <button type="button" class="${scope === 'group' ? 'active' : ''}" data-exam-scope="group">Solo un grupo</button>
          </div>
          ${scope === 'group' ? `
            <select class="exam-scope-select" data-exam-group-scope aria-label="Grupo del reporte">
              ${groups.map((group) => `<option value="${escapeHtml(group.id)}" ${group.id === scopeGroupId ? 'selected' : ''}>${escapeHtml(group.name)}</option>`).join('')}
            </select>
          ` : ''}
        </div>
        <div class="exam-scope-group">
          <span class="muted">Mínimo aprobatorio:</span>
          <div class="exam-seg exam-seg-mono" role="group" aria-label="Mínimo aprobatorio">
            ${[60, 70, 80].map((threshold) => `
              <button type="button" class="${passing === threshold ? 'active' : ''}" data-exam-passing="${threshold}">${threshold}%</button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="dash-stats exam-kpis" style="margin-top:12px">
        <article class="stat-card stat-green">
          <div class="stat-top"><span class="stat-label">Aprobados</span><span class="stat-icon" aria-hidden="true">✓</span></div>
          <div class="stat-num">${count('passed')}</div>
          <p class="stat-note">${passRate != null ? `${passRate}% de evaluados` : 'Sin evaluados'}</p>
        </article>
        <article class="stat-card stat-red">
          <div class="stat-top"><span class="stat-label">Reprobados</span><span class="stat-icon" aria-hidden="true">✗</span></div>
          <div class="stat-num">${count('failed')}</div>
          <p class="stat-note">Menor a ${passing}%</p>
        </article>
        <article class="stat-card stat-blue">
          <div class="stat-top"><span class="stat-label">En curso ahora</span><span class="stat-icon" aria-hidden="true">⏳</span></div>
          <div class="stat-num">${count('in_progress')}</div>
          <p class="stat-note">Contestando</p>
        </article>
        <article class="stat-card stat-amber">
          <div class="stat-top"><span class="stat-label">Cancelados</span><span class="stat-icon" aria-hidden="true">⚠️</span></div>
          <div class="stat-num">${count('cancelled')}</div>
          <p class="stat-note">Por salida / límite</p>
        </article>
        <article class="stat-card stat-gray">
          <div class="stat-top"><span class="stat-label">Sin presentar</span><span class="stat-icon" aria-hidden="true">—</span></div>
          <div class="stat-num">${count('not_started')}</div>
          <p class="stat-note">De ${rows.length} alumnos</p>
        </article>
        <article class="stat-card stat-violet">
          <div class="stat-top"><span class="stat-label">Promedio</span><span class="stat-icon" aria-hidden="true">📈</span></div>
          <div class="stat-num">${average === '—' ? '—' : `${average}%`}</div>
          <p class="stat-note">${graded.length} calificados</p>
        </article>
      </div>

      <div class="card wide" style="margin-top:14px">
        <div class="card-heading">
          <div class="exam-section-title">
            <span class="exam-section-icon" aria-hidden="true">📈</span>
            <div><span class="card-label">Diagnóstico temático</span><h2>Temas por reforzar</h2></div>
          </div>
          <div class="exam-seg" role="group" aria-label="Cohorte del diagnóstico">
            ${[['all', 'Todos'], ['failed', 'Reprobados'], ['passed', 'Aprobados']].map(([key, label]) => `
              <button type="button" class="${cohort === key ? 'active' : ''}" data-exam-cohort="${key}">${label}</button>
            `).join('')}
          </div>
        </div>
        <p class="muted" style="font-size:12px;margin-top:6px">Ordenados del dominio más bajo al más alto para detectar qué repasar con reprobados y con aprobados.</p>
        ${topics.length ? `
          <div class="exam-topic-grid">
            ${topics.map((topic) => {
              const tone = topic.accuracy < passing ? 'danger' : topic.accuracy < 85 ? 'warning' : 'success';
              return `
                <div class="exam-topic-card">
                  <div class="exam-topic-head">
                    <strong>${escapeHtml(topic.sectionTitle)}</strong>
                    <span class="pill ${tone}">${topic.accuracy < passing ? 'Reforzar urgente' : topic.accuracy < 85 ? 'Por mejorar' : 'Dominado'}</span>
                  </div>
                  <div class="exam-topic-bar" aria-hidden="true"><div class="${tone}" style="width:${topic.accuracy}%"></div></div>
                  <div class="exam-topic-meta">
                    <span><strong>${topic.accuracy}%</strong> · ${topic.correct}/${topic.total} aciertos</span>
                    <span>${topic.need} de ${topic.students} ${topic.students === 1 ? 'alumno' : 'alumnos'} por reforzar</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `<p class="empty-state">${cohortEmptyText}</p>`}
      </div>

      <div class="card wide" style="margin-top:14px">
        <div class="card-heading">
          <div><span class="card-label">Detalle por alumno</span><h2>Estado y temas a reforzar</h2></div>
        </div>
        <p class="muted" style="font-size:12px;margin-top:6px">Abre cualquier examen calificado para ver qué temas falló y cómo mejorar su calificación.</p>
        <div class="exam-status-pills">
          ${statusTabs.map((tab) => `
            <button type="button" class="exam-status-pill ${statusFilter === tab.key ? 'active' : ''}" data-exam-status="${tab.key}">
              ${tab.label}<span class="exam-status-count">${tab.count}</span>
            </button>
          `).join('')}
        </div>
        ${filteredDetails.length ? `
          <div class="exam-student-list">
            ${filteredDetails.map((detail) => {
              const { row, outcome, topics: rowTopics, toReinforce } = detail;
              const meta = outcomeMeta[outcome];
              const expanded = state.examExpandedStudent === row.studentId;
              const slowest = [...(row.sectionTimes || [])]
                .filter((section) => Number(section.durationMs) > 0)
                .sort((a, b) => Number(b.durationMs) - Number(a.durationMs))
                .slice(0, 2);
              const scoreText = row.score != null ? `${Number(row.score).toFixed(1)}%` : '';
              const sessionInfo = row.sessionId
                ? ['passed', 'failed'].includes(outcome)
                  ? `${row.correctAnswers}/${row.totalQuestions} aciertos · ⏱ ${fmtDuration(row.durationMs)}`
                  : outcome === 'in_progress'
                    ? `${row.answeredQuestions ?? 0}/${row.totalQuestions ?? '—'} respondidas`
                    : `⏱ ${fmtDuration(row.durationMs)}`
                : 'Aún no inicia un intento';
              const pointsNeeded = outcome === 'failed' && row.score != null
                ? Math.max(0.1, Math.round((passing - Number(row.score)) * 10) / 10)
                : null;
              const adviceText = outcome === 'failed' && pointsNeeded !== null
                ? `Le faltan <strong>${pointsNeeded} puntos</strong> para aprobar (mínimo ${passing}%). Conviene repasar primero los temas marcados en rojo.`
                : toReinforce.length
                  ? `Examen aprobado. Para subir su calificación, puede reforzar <strong>${toReinforce.length} ${toReinforce.length === 1 ? 'tema' : 'temas'}</strong> donde perdió aciertos.`
                  : 'Dominio sobresaliente en todos los temas evaluados.';
              return `
                <div class="exam-student-row">
                  <div class="exam-student-head">
                    <span class="exam-student-status ${meta.tone}" aria-hidden="true">${meta.icon}</span>
                    <span class="exam-student-main">
                      <span class="exam-student-name">
                        <strong>${escapeHtml(row.studentName || 'Alumno')}</strong>
                        ${scope === 'all' ? `<span class="exam-student-badge">${escapeHtml(row.groupName || 'Sin grupo')}</span>` : ''}
                      </span>
                      <small><span class="exam-student-code">${escapeHtml(row.studentCode || '—')}</span> · ${sessionInfo}</small>
                    </span>
                    <span class="exam-student-side">
                      <span class="pill ${meta.tone}">${meta.label}${scoreText ? ` · ${scoreText}` : ''}</span>
                      ${rowTopics.length ? `
                        <button type="button" class="exam-expand-btn ${expanded ? 'open' : ''}" data-exam-student-toggle="${escapeHtml(row.studentId)}" aria-expanded="${expanded ? 'true' : 'false'}">
                          ${expanded ? 'Ocultar temas' : 'Ver temas'}<span class="chev" aria-hidden="true">▾</span>
                        </button>
                      ` : ''}
                    </span>
                  </div>
                  ${toReinforce.length ? `
                    <div class="exam-student-chips">
                      <span class="chips-label">Reforzar:</span>
                      ${toReinforce.slice(0, 2).map((topic) => `
                        <span class="exam-topic-chip ${topic.priority === 'critical' ? 'danger' : 'warning'}">${escapeHtml(topic.sectionTitle)} (${topic.accuracy}%)</span>
                      `).join('')}
                      ${toReinforce.length > 2 ? `<span class="chips-more">+${toReinforce.length - 2} más</span>` : ''}
                    </div>
                  ` : ''}
                  ${expanded && rowTopics.length ? `
                    <div class="exam-student-expand">
                      <div class="exam-advice"><span aria-hidden="true">📖</span><p>${adviceText}</p></div>
                      <div class="exam-topic-mini-grid">
                        ${rowTopics.map((topic) => {
                          const tone = topic.priority === 'critical' ? 'danger' : topic.priority === 'reinforce' ? 'warning' : 'success';
                          const missed = topic.total - topic.correct;
                          return `
                            <div class="exam-topic-mini">
                              <div class="exam-topic-mini-head">
                                <strong>${escapeHtml(topic.sectionTitle)}</strong>
                                <span class="pill ${tone}">${topic.accuracy}%</span>
                              </div>
                              <div class="exam-mini-bar" aria-hidden="true"><div class="${tone}" style="width:${topic.accuracy}%"></div></div>
                              <div class="exam-topic-mini-meta">
                                <span>${topic.correct}/${topic.total} aciertos</span>
                                <span>${missed > 0 ? `${missed} ${missed === 1 ? 'error' : 'errores'}` : 'Sin errores'}</span>
                              </div>
                            </div>
                          `;
                        }).join('')}
                      </div>
                      ${slowest.length ? `
                        <div class="exam-student-chips" style="padding-left:0">
                          <span class="chips-label">⏱ Dónde se tardó más:</span>
                          ${slowest.map((section) => `
                            <span class="exam-topic-chip info">${escapeHtml(section.sectionTitle)} (${fmtDuration(section.durationMs)})</span>
                          `).join('')}
                        </div>
                      ` : ''}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        ` : '<p class="empty-state">No hay alumnos en esta categoría para el filtro seleccionado.</p>'}
      </div>
    `;
  };

  const perStudentRulesMarkup = (exam) => {
    const rows = analyticsByKind(exam.id);
    return `
      <div class="exam-per-student-list">
        ${groups.flatMap((group) => (group.students || []).map((student) => ({
          student,
          groupName: group.name,
          groupAttempts: Math.max(0, Number(group.max_attempts) || 0)
        }))).map(({ student, groupName, groupAttempts }) => {
          const row = rows.find((item) => item.studentId === student.id);
          const completed = sessions.filter((session) => session.student_id === student.id && session.status === 'completed').length;
          const effective = effectiveLimit(groupAttempts);
          const canAnswer = effective === 0 || completed < effective;
          return `
            <div class="exam-per-student-row">
              <div class="exam-per-student-main">
                <strong>${escapeHtml(student.full_name || 'Alumno')}</strong>
                <small>${escapeHtml(student.student_code || '—')} · ${escapeHtml(groupName)}</small>
              </div>
              <span class="pill ${canAnswer ? 'success' : ''}">${canAnswer ? 'Puede contestar' : 'Intentos agotados'}</span>
              <div class="exam-per-student-fields">
                <label class="field"><span>Intentos usados</span><input type="number" disabled value="${completed}"></label>
                <label class="field"><span>Límite (grupo)</span><input type="number" disabled value="${attemptsText(effective)}"></label>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  };

  const subjectAccordionMarkup = examCatalog.map((subject, subjectIndex) => {
    const open = state.examSubjectOpen === subject.subjectId;
    return `
      <article class="card wide exam-subject">
        <button class="exam-subject-head" type="button" data-exam-subject-toggle="${escapeHtml(subject.subjectId)}" aria-expanded="${open ? 'true' : 'false'}">
          <span class="exam-subject-avatar" style="background:${escapeHtml(subject.exams[0]?.color || 'var(--brand)')}">${escapeHtml(String(subject.subjectName).trim().slice(0, 1).toUpperCase())}</span>
          <span class="exam-subject-copy">
            <span class="card-label">Materia ${subjectIndex + 1}</span>
            <h3>${escapeHtml(subject.subjectName)}</h3>
            <small>${subject.exams.length} ${subject.exams.length === 1 ? 'examen' : 'exámenes'} · ${subject.exams.filter((e) => e.enabled).length} activo(s)</small>
          </span>
          <span class="exam-subject-chev ${open ? 'open' : ''}" aria-hidden="true">▾</span>
        </button>
        ${open ? `
        <div class="exam-subject-body">
          ${subject.exams.map((exam) => {
            const examOpen = state.examOpen === `${subject.subjectId}:${exam.id}`;
            const rows = analyticsByKind(exam.id);
            const doneCount = rows.filter((row) => row.status === 'completed').length;
            const rulesOpen = state.examRulesOpen === `${subject.subjectId}:${exam.id}`;
            return `
              <div class="exam-unit-card">
                <button class="exam-unit-head" type="button" data-exam-toggle="${escapeHtml(subject.subjectId)}:${escapeHtml(exam.id)}" aria-expanded="${examOpen ? 'true' : 'false'}">
                  <span class="exam-ref-icon" style="background:${escapeHtml(exam.color)}">${escapeHtml(exam.icon)}</span>
                  <span class="exam-unit-copy">
                    <span class="card-label">${escapeHtml(exam.label)}</span>
                    <h3>${escapeHtml(exam.title)}</h3>
                    <small>${escapeHtml(exam.stats.map((stat) => `${stat.value} ${stat.label}`).join(' · '))}</small>
                  </span>
                  <span class="exam-unit-side">
                    <span class="pill ${exam.enabled ? 'success' : ''}">${escapeHtml(exam.enabledLabel)}</span>
                    ${doneCount ? `<span class="pill info">${doneCount} ${doneCount === 1 ? 'resultado' : 'resultados'}</span>` : ''}
                  </span>
                  <span class="exam-subject-chev ${examOpen ? 'open' : ''}" aria-hidden="true">▾</span>
                </button>
                ${examOpen ? `
                <div class="exam-unit-body">
                  <div class="exam-unit-actions">
                    ${exam.preview ? '<button class="btn ghost" type="button" data-preview-final-exam>Vista previa del banco</button>' : ''}
                    ${exam.link ? `<a class="btn ghost" href="${escapeHtml(exam.link)}" target="_blank" rel="noopener">Abrir examen →</a>` : ''}
                    ${exam.guide ? `<a class="btn ghost" href="${EXAM_GUIDE_URL}" target="_blank" rel="noopener">Guía de estudio</a>` : ''}
                  </div>

                  ${exam.config !== false ? `
                  <div class="exam-unit-section">
                    <div class="exam-unit-section-head">
                      <span class="card-label">Configuración</span>
                      <h4>Intentos de este examen</h4>
                    </div>
                    ${examConfigMarkup(exam)}
                  </div>
                  ` : ''}

                  ${exam.rules !== false ? `
                  <div class="exam-unit-section">
                    <button class="exam-unit-section-head toggle" type="button" data-exam-rules-toggle="${escapeHtml(subject.subjectId)}:${escapeHtml(exam.id)}" aria-expanded="${rulesOpen ? 'true' : 'false'}">
                      <span>
                        <span class="card-label">Reglas por alumno</span>
                        <h4>${rulesOpen ? 'Excepciones individuales' : 'Aplicar excepciones individuales'}</h4>
                      </span>
                      <span class="exam-rules-switch ${rulesOpen ? 'on' : ''}" aria-hidden="true"><span></span></span>
                    </button>
                    ${rulesOpen ? `<div style="margin-top:12px">${perStudentRulesMarkup(exam)}</div>` : '<p class="muted" style="margin-top:8px"><small>Desactivado: todos los alumnos heredan las reglas del grupo. Actívalo para ajustar alumnos en lo individual.</small></p>'}
                  </div>
                  ` : ''}

                  <div class="exam-unit-section">
                    <div class="exam-unit-section-head">
                      <span class="card-label">Resultados</span>
                      <h4>Calificaciones y reforzamiento de este examen</h4>
                    </div>
                    ${examAnalyticsMarkup(exam)}
                  </div>
                </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
        ` : ''}
      </article>
    `;
  }).join('');

  return `
    ${staffGreetingMarkup()}

    <div class="section-title">
      <div>
        <span class="card-label">Evaluación por materias</span>
        <h2>Exámenes finales</h2>
        <p class="muted" style="margin-top:4px">Despliega una materia para ver sus exámenes, configurar intentos y revisar calificaciones, reforzamiento y tiempos por alumno.</p>
      </div>
      <span class="pill violet">🛡 Modo examen supervisado</span>
    </div>

    ${subjectAccordionMarkup}
  `;
}

function staffCreateStudentMarkup(data) {
  const groups = data.groups || [];
  const isAdmin = data.kind === 'admin';

  return `
    <article class="card wide create-student-card">
      <div class="card-heading">
        <div><span class="card-label">Alta</span><h2>Nuevo alumno</h2></div>
        <span class="pill">Cuenta directa</span>
      </div>
      <p class="dash-hint">Crea el acceso del alumno con una contraseña temporal. Podrá cambiarla al entrar.</p>
      <form class="form form-grid" ${isAdmin ? 'id="admin-create-student-form"' : ''} ${!isAdmin ? `data-create-student-group="${escapeHtml(groups[0]?.id || '')}"` : ''}>
        ${isAdmin ? `
          <label class="field">
            <span>Grupo</span>
            <select name="group_id" data-admin-groups required>
              <option value="">Selecciona un grupo…</option>
              ${groups.map((group) => `
                <option value="${escapeHtml(group.id)}">${escapeHtml(group.name)}${group.teacher_name ? ` · ${escapeHtml(group.teacher_name)}` : ''}</option>
              `).join('')}
            </select>
          </label>
        ` : groups.length > 1 ? `
          <label class="field">
            <span>Grupo</span>
            <select name="group_id" data-create-student-group-select required>
              ${groups.map((group) => `
                <option value="${escapeHtml(group.id)}">${escapeHtml(group.name)}</option>
              `).join('')}
            </select>
          </label>
        ` : groups.length === 1 ? `
          <p class="dash-hint" style="margin:0"><strong>Grupo:</strong> ${escapeHtml(groups[0].name)} — el alumno quedará inscrito ahí.</p>
        ` : `
          <p class="dash-hint" style="margin:0">Todavía no tienes grupos. Crea uno en la pestaña Grupos antes de dar de alta alumnos.</p>
        `}
        <label class="field">
          <span>Nombre completo</span>
          <input name="full_name" autocomplete="off" placeholder="Nombre y apellidos" required>
        </label>
        <label class="field">
          <span>Usuario (opcional)</span>
          <input name="username" autocomplete="off" placeholder="Si lo dejas vacío, se genera del nombre">
        </label>
        <label class="field">
          <span>Matrícula (opcional)</span>
          <input name="student_code" autocomplete="off" placeholder="ECO-2027-001">
        </label>
        <label class="field field-wide">
          <span>Contraseña temporal (mín. 12, con mayúscula, minúscula y número)</span>
          <input name="password" type="text" autocomplete="off">
        </label>
        ${passwordChecklistMarkup()}
        <div class="row form-grid-actions">
          <button class="btn primary" type="submit">Dar de alta</button>
        </div>
        <div class="create-student-result" data-create-result="${isAdmin ? 'admin' : 'teacher'}"></div>
      </form>

      <details class="admin-details" ${state.studentInvitation ? 'open' : ''}>
        <summary>Invitar alumno (elige su propia contraseña)</summary>
        <p class="hint">Crea la cuenta y genera un enlace de un solo uso para que el alumno establezca su contraseña. Entrégalo por un canal seguro: vence en 72 h y no se puede reutilizar.</p>
        <form class="form form-grid" data-invite-student-form data-invite-group-default="${escapeHtml(groups[0]?.id || '')}">
          ${isAdmin ? `
            <label class="field">
              <span>Grupo</span>
              <select name="group_id" data-invite-groups required>
                <option value="">Selecciona un grupo…</option>
                ${groups.map((group) => `
                  <option value="${escapeHtml(group.id)}">${escapeHtml(group.name)}${group.teacher_name ? ` · ${escapeHtml(group.teacher_name)}` : ''}</option>
                `).join('')}
              </select>
            </label>
          ` : ''}
          <label class="field">
            <span>Nombre completo</span>
            <input name="full_name" autocomplete="off" placeholder="Nombre y apellidos" required>
          </label>
          <label class="field">
            <span>Usuario (opcional)</span>
            <input name="username" autocomplete="off" placeholder="Si lo dejas vacío, se genera del nombre">
          </label>
          <label class="field">
            <span>Matrícula (opcional)</span>
            <input name="student_code" autocomplete="off" placeholder="ECO-2027-001">
          </label>
          <div class="row form-grid-actions">
            <button class="btn primary" type="submit">Generar invitación</button>
          </div>
          <div class="create-student-result" data-invite-student-result></div>
        </form>
      </details>

      ${invitationMarkup(state.studentInvitation)}
    </article>
  `;
}

function invitationMarkup(invitation) {
  if (!invitation) return '';

  return `
    <div class="answer-box correct" data-student-invitation>
      <strong>Invitación para ${escapeHtml(invitation.fullName)}</strong>
      <p>Comparte este enlace con el alumno o su tutor. Vence en 72 h y solo funciona una vez.</p>
      <label class="field">
        <span>Enlace de invitación</span>
        <input readonly value="${escapeHtml(invitation.redeemUrl)}" data-invitation-url>
      </label>
      <div class="row">
        <button class="btn ghost" type="button" data-copy-invitation>Copiar enlace</button>
        <button class="btn ghost" type="button" data-dismiss-invitation>Ocultar</button>
      </div>
      <p><small>Usuario: ${escapeHtml(invitation.username)} · Matrícula: ${escapeHtml(invitation.studentCode)} · Vence: ${escapeHtml(invitation.expiresAtLabel)}</small></p>
    </div>
  `;
}

function unitVersionId(data, unitId) {
  const unit = (data.publishedUnits || []).find((item) => item.id === unitId);
  if (unit?.versions?.length) return unit.versions[0].id;
  return '';
}

function staffSubjectsTabMarkup(data) {
  const subjects = data.board || [];
  const groups = data.groups || [];
  const groupId = groups.some((group) => group.id === state.subjectsGroupId)
    ? state.subjectsGroupId
    : groups[0]?.id || null;
  const students = data.students || [];
  const assignmentsByUnit = new Map();
  for (const assignment of data.assignments || []) {
    if (assignment.group_id !== groupId) continue;
    if (!assignmentsByUnit.has(assignment.unit_id)) {
      assignmentsByUnit.set(assignment.unit_id, assignment);
    }
  }

  const termOptions = data.terms || [];
  const totalUnits = subjects.reduce((sum, subject) => sum + (subject.units || []).length, 0);
  const totalAssessments = subjects.reduce((sum, subject) => sum + (subject.assessments || []).length, 0);
  const selectedGroup = groups.find((group) => group.id === groupId);

  if (!subjects.length) {
    return `
      <div class="section-title"><div><span class="card-label">Materias</span><h2>Contenido</h2></div></div>
      <article class="card wide"><p class="empty-state">Aún no hay materias activas con contenido.</p></article>
    `;
  }

  return `
    <div class="section-title">
      <div>
        <span class="card-label">Materias</span>
        <h2>Unidades, exámenes y calificaciones</h2>
      </div>
      <div class="section-title-actions subjects-actions">
        ${groups.length > 1 ? `
          <label class="field inline-field subject-group-picker">
            <span>Grupo</span>
            <select data-subjects-group aria-label="Seleccionar grupo">
              ${groups.map((group) => `<option value="${escapeHtml(group.id)}" ${group.id === groupId ? 'selected' : ''}>${escapeHtml(group.name)}</option>`).join('')}
            </select>
          </label>
        ` : selectedGroup ? `<span class="pill">${escapeHtml(selectedGroup.name)}</span>` : ''}
        <span class="pill info">${subjects.length} materias</span>
        <span class="pill">${totalUnits} unidades</span>
        <span class="pill">${totalAssessments} evaluaciones</span>
      </div>
    </div>

    <div class="subject-board">
      ${subjects.map((subject) => {
        const units = subject.units || [];
        const assessments = subject.assessments || [];
        const collapsed = state.collapsedSubjects.has(subject.id);
        const color = subject.color || '#5b8cff';
        const initial = String(subject.name || 'M').trim().slice(0, 1).toUpperCase();
        return `
          <article class="board-subject ${collapsed ? 'collapsed' : ''}" style="--subject-color: ${escapeHtml(color)}; border-left: 5px solid ${escapeHtml(color)}">
            <button class="board-head subject-toggle" type="button" data-subject-toggle="${escapeHtml(subject.id)}" aria-expanded="${collapsed ? 'false' : 'true'}" title="${collapsed ? 'Mostrar' : 'Ocultar'} ${escapeHtml(subject.name)}">
              <span class="chev" aria-hidden="true">▾</span>
              <span class="subject-avatar" style="--subject-color: ${escapeHtml(color)}" aria-hidden="true">${escapeHtml(initial)}</span>
              <span class="subject-identity">
                <span class="subject-name">${escapeHtml(subject.name)}</span>
                <span class="subject-meta">${units.length} ${units.length === 1 ? 'unidad' : 'unidades'} · ${assessments.length} ${assessments.length === 1 ? 'evaluación' : 'evaluaciones'}</span>
              </span>
              <span class="subject-head-pills">
                <span class="pill">${units.length} unidades</span>
                <span class="pill info">${assessments.length} evaluaciones</span>
              </span>
            </button>

            <div class="board-body" data-subject-body="${escapeHtml(subject.id)}">
              <section class="subject-block">
                <div class="subject-block-head">
                  <span class="card-label">Unidades (orden del curso)</span>
                  <span class="pill">${units.length}</span>
                </div>
                <div class="unit-list">
                  ${units.map((unit) => {
                    const assignment = assignmentsByUnit.get(unit.id);
                    const unitStudents = unit.students || [];
                    const groupStudents = students.filter((student) => student.group_id === groupId);
                    const excluded = (assignment?.overrides || []).filter((override) => override.status === 'closed').length;
                    const activeCount = Math.max(0, groupStudents.length - excluded);
                    const versionId = unitVersionId(data, unit.id);
                    return `
                      <div class="board-unit">
                        <span class="unit-number">U${String(unit.num).padStart(2, '0')}</span>
                        <div class="unit-main">
                          <strong>${escapeHtml(unit.title)}</strong>
                          <small>${unit.estimated ? `⏱ ${unit.estimated} min` : 'Sin duración estimada'}</small>
                        </div>
                        <div class="unit-actions">
                          <button class="btn-mini" data-preview-unit="${escapeHtml(unit.id)}:${escapeHtml(versionId)}" title="Ver el contenido como lo ve el alumno">👁 Ver contenido</button>
                          ${assignment && assignment.status === 'active'
                            ? `<span class="pill success">Activa</span>
                               <span class="pill">${activeCount}/${groupStudents.length} alumnos</span>
                               <button class="btn-mini" data-manage-assignment="${escapeHtml(assignment.id)}" data-unit-group="${escapeHtml(groupId)}">Alumnos</button>
                               <button class="btn-mini danger" data-close-assignment="${escapeHtml(assignment.id)}">Cerrar</button>`
                            : assignment && assignment.status === 'closed'
                              ? `<span class="pill pill-red">Cerrada</span>
                                 <button class="btn-mini" data-reopen-assignment="${escapeHtml(assignment.id)}">Reabrir</button>`
                              : groupId
                                ? `<button class="btn-mini primary" data-activate-unit="${escapeHtml(unit.id)}:${escapeHtml(versionId)}" data-unit-group="${escapeHtml(groupId)}">Activar</button>`
                                : '<span class="pill">Sin activar</span>'
                          }
                        </div>
                        <div class="unit-students">
                          ${unitStudents.length ? unitStudents.map((row) => `
                            <span class="student-chip ${row.status === 'completed' || row.status === 'mastered' ? 'done' : row.status === 'in_progress' ? 'progress' : 'todo'}">
                              ${escapeHtml(row.name || row.code)} ${row.status === 'completed' || row.status === 'mastered' ? '✓' : row.status === 'in_progress' ? '…' : '·'}${row.accuracy != null ? ` ${Math.round(row.accuracy)}%` : ''}
                            </span>
                          `).join('') : '<span class="subject-meta">Sin avance registrado</span>'}
                        </div>
                      </div>
                    `;
                  }).join('') || '<p class="subject-empty">Esta materia todavía no tiene unidades publicadas.</p>'}
                </div>
              </section>

              <section class="subject-block">
                <div class="subject-block-head">
                  <span class="card-label">Exámenes y tareas</span>
                  <span class="pill">${assessments.length}</span>
                </div>
                ${assessments.length ? `
                  <div class="assessment-list">
                    ${assessments.map((assessment) => `
                      <div class="assessment-box" data-assessment-box="${escapeHtml(assessment.id)}">
                        <div class="assessment-head">
                          <div>
                            <strong>${escapeHtml(assessment.title)}</strong>
                            <div class="assessment-meta">${escapeHtml(assessmentTypeLabels[assessment.type] || assessment.type)} · sobre ${assessment.max} · ${escapeHtml(assessment.date ? formatDate(String(assessment.date).slice(0, 10)) : 'sin fecha')}</div>
                          </div>
                          <button class="btn-mini" data-toggle-grades="${escapeHtml(assessment.id)}">Calificar</button>
                        </div>
                        <div class="grades-editor hidden" data-grades-editor="${escapeHtml(assessment.id)}">
                          <div class="grades-editor-head"><span>Alumno</span><span>Nota</span><span></span></div>
                          ${students.map((student) => {
                            const grade = (assessment.grades || []).find((item) => item.student === student.student_code);
                            return `
                              <div class="grade-row">
                                <span>${escapeHtml(student.full_name)}</span>
                                <input type="number" step="0.1" min="0" max="${escapeHtml(assessment.max)}" value="${grade ? escapeHtml(grade.score ?? '') : ''}" data-grade-student="${escapeHtml(student.id)}" placeholder="—">
                                <button class="btn-mini primary" data-save-grade="${escapeHtml(assessment.id)}" data-student="${escapeHtml(student.id)}">Guardar</button>
                              </div>
                            `;
                          }).join('')}
                        </div>
                      </div>
                    `).join('')}
                  </div>
                ` : '<p class="subject-empty">Sin exámenes ni tareas en esta materia.</p>'}

                ${groupId ? `
                  <details class="admin-details assessment-create">
                    <summary>+ Nueva evaluación (examen, tarea, proyecto…)</summary>
                    <form class="form form-grid" data-create-assessment="${escapeHtml(subject.id)}" data-group="${escapeHtml(groupId)}">
                      <label class="field field-wide"><span>Nombre</span><input name="name" required placeholder="Examen parcial 1"></label>
                      <label class="field">
                        <span>Tipo</span>
                        <select name="type">
                          ${Object.entries(assessmentTypeLabels).map(([value, label]) => `<option value="${value}">${escapeHtml(label)}</option>`).join('')}
                        </select>
                      </label>
                      <label class="field"><span>Puntaje máximo</span><input name="max_score" type="number" step="0.1" value="10" required></label>
                      <label class="field"><span>Fecha</span><input name="assessment_date" type="date"></label>
                      <label class="field"><span>Trimestre</span>
                        <select name="term_id">${termOptions.map((term) => `<option value="${escapeHtml(term.id)}">${escapeHtml(term.name)}</option>`).join('')}</select>
                      </label>
                      <div class="row form-grid-actions">
                        <button class="btn primary" type="submit">Crear evaluación</button>
                      </div>
                    </form>
                  </details>
                ` : ''}
              </section>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

function staffAttendanceTabMarkup(data) {
  const groups = data.groups || [];
  const students = data.students || [];

  if (!groups.length) {
    return `
      <div class="section-title"><div><span class="card-label">Asistencia</span><h2>Grupos</h2></div></div>
      <article class="card wide"><p class="empty-state">No tienes grupos asignados.</p></article>
    `;
  }

  return `
    <div class="section-title">
      <div>
        <span class="card-label">Asistencia</span>
        <h2>Tomar lista y justificar</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill">Las faltas no afectan calificaciones</span>
      </div>
    </div>

    <div class="dash-stats attendance-stats">
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Tasa de asistencia</span><span class="stat-icon" aria-hidden="true">✅</span></div>
        <div class="stat-num" data-attendance-global-rate>—</div>
        <p class="stat-note">Presentes y retardos sobre lo registrado.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Faltas</span><span class="stat-icon" aria-hidden="true">❌</span></div>
        <div class="stat-num" data-attendance-global-absent>—</div>
        <p class="stat-note">Faltas sin justificante en el historial.</p>
      </article>
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Justificadas</span><span class="stat-icon" aria-hidden="true">✳️</span></div>
        <div class="stat-num" data-attendance-global-excused>—</div>
        <p class="stat-note">Faltas con justificante registrado.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Sesiones</span><span class="stat-icon" aria-hidden="true">🗓️</span></div>
        <div class="stat-num" data-attendance-global-sessions>—</div>
        <p class="stat-note">Días con lista registrada.</p>
      </article>
    </div>

    <div class="attendance-groups">
      ${groups.map((group) => {
        const groupStudents = students.filter((student) => student.group_id === group.id);
        const initial = String(group.name || 'G').trim().slice(0, 1).toUpperCase();
        return `
          <article class="card wide attendance-group-card">
            <div class="attendance-group-head">
              <div class="attendance-group-identity">
                <span class="attendance-group-avatar" aria-hidden="true">${escapeHtml(initial)}</span>
                <div class="attendance-group-copy">
                  <span class="card-label">Grupo</span>
                  <h2>${escapeHtml(group.name)}</h2>
                  <small data-attendance-group-meta="${escapeHtml(group.id)}">${groupStudents.length} ${groupStudents.length === 1 ? 'alumno' : 'alumnos'} · Cargando historial…</small>
                </div>
              </div>
              <div class="attendance-group-actions">
                <button class="btn primary att-open-btn" type="button" data-attendance-open="${escapeHtml(group.id)}">Tomar asistencia</button>
                <button class="btn ghost att-history-btn" type="button" data-history-open="${escapeHtml(group.id)}">Ver historial</button>
              </div>
            </div>
            <div class="attendance-group-summary" data-attendance-group-summary="${escapeHtml(group.id)}">
              <span class="pill">${groupStudents.length} ${groupStudents.length === 1 ? 'alumno' : 'alumnos'}</span>
            </div>
            <div class="attendance-area hidden" data-attendance-area="${escapeHtml(group.id)}"></div>
            <div class="attendance-history hidden" data-history-box="${escapeHtml(group.id)}"></div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

async function hydrateAttendanceSummaries() {
  const dashboard = state.dashboard;
  if (!dashboard || state.staffTab !== 'asistencia') return;

  const groups = dashboard.groups || [];
  const students = dashboard.students || [];
  const groupIds = groups.map((group) => group.id);
  if (!groupIds.length) return;

  const zero = () => ({ present: 0, late: 0, excused: 0, absent: 0, total: 0 });

  try {
    const { data: sessions, error } = await supabase
      .from('attendance_sessions')
      .select('id,group_id,session_date')
      .in('group_id', groupIds)
      .order('session_date', { ascending: false })
      .limit(2000);
    if (error) throw error;

    const sessionGroup = new Map();
    const sessionCountByGroup = new Map();
    const lastDateByGroup = new Map();
    for (const session of sessions || []) {
      sessionGroup.set(session.id, session.group_id);
      sessionCountByGroup.set(session.group_id, (sessionCountByGroup.get(session.group_id) || 0) + 1);
      const current = lastDateByGroup.get(session.group_id);
      if (!current || String(session.session_date) > String(current)) {
        lastDateByGroup.set(session.group_id, session.session_date);
      }
    }

    const statsByGroup = new Map(groupIds.map((id) => [id, zero()]));
    const sessionIds = [...sessionGroup.keys()];
    if (sessionIds.length) {
      const { data: rows, error: rowsError } = await supabase
        .from('attendance')
        .select('session_id,status')
        .in('session_id', sessionIds);
      if (rowsError) throw rowsError;

      for (const row of rows || []) {
        const groupId = sessionGroup.get(row.session_id);
        const entry = statsByGroup.get(groupId);
        if (!entry || entry[row.status] == null) continue;
        entry[row.status] += 1;
        entry.total += 1;
      }
    }

    if (state.staffTab !== 'asistencia') return;

    const avoidSelector = (selector, datasetKey) => new Map(
      [...appRoot.querySelectorAll(selector)].map((el) => [el.dataset[datasetKey], el])
    );
    const metas = avoidSelector('[data-attendance-group-meta]', 'attendanceGroupMeta');
    const summaries = avoidSelector('[data-attendance-group-summary]', 'attendanceGroupSummary');

    const rateOf = (entry) => (entry.total
      ? Math.round(((entry.present + entry.late) * 100) / entry.total)
      : null);

    const totals = zero();
    let totalSessions = 0;

    for (const group of groups) {
      const entry = statsByGroup.get(group.id) || zero();
      const groupStudents = students.filter((student) => student.group_id === group.id);
      const sessionCount = sessionCountByGroup.get(group.id) || 0;
      const lastDate = lastDateByGroup.get(group.id);
      const rate = rateOf(entry);

      totalSessions += sessionCount;
      totals.present += entry.present;
      totals.late += entry.late;
      totals.excused += entry.excused;
      totals.absent += entry.absent;
      totals.total += entry.total;

      const meta = metas.get(group.id);
      if (meta) {
        meta.textContent = `${groupStudents.length} ${groupStudents.length === 1 ? 'alumno' : 'alumnos'} · ${sessionCount} ${sessionCount === 1 ? 'sesión' : 'sesiones'}${lastDate ? ` · Última: ${formatDate(String(lastDate).slice(0, 10))}` : ' · Sin registros'}`;
      }

      const summary = summaries.get(group.id);
      if (summary) {
        summary.innerHTML = rate === null
          ? '<span class="pill">Sin registros todavía</span>'
          : `
            <span class="pill ${rate >= 80 ? 'success' : rate >= 60 ? 'warning' : 'danger'}">📊 ${rate}% asistencia</span>
            <span class="pill pill-green">✅ ${entry.present} presentes</span>
            <span class="pill pill-amber">⏰ ${entry.late} tarde</span>
            <span class="pill pill-blue">✳️ ${entry.excused} justificadas</span>
            <span class="pill pill-red">❌ ${entry.absent} faltas</span>
          `;
      }
    }

    const setStat = (selector, value) => {
      const el = appRoot.querySelector(selector);
      if (el) el.textContent = value;
    };

    const globalRate = rateOf(totals);
    setStat('[data-attendance-global-rate]', globalRate === null ? '—' : `${globalRate}%`);
    setStat('[data-attendance-global-absent]', String(totals.absent));
    setStat('[data-attendance-global-excused]', String(totals.excused));
    setStat('[data-attendance-global-sessions]', String(totalSessions));
  } catch (error) {
    // El resumen es complementario: si falla, las tarjetas siguen funcionando.
  }
}

/* ---------------- Finanzas: pagos y planes ---------------- */

const paymentPlanLabels = {
  semanal: 'Semanal',
  quincenal: 'Quincenal',
  mensual: 'Mensual',
  contado: 'Contado',
  beca: 'Beca',
  otro: 'Otro'
};

const paymentMethodLabels = {
  efectivo: 'Efectivo',
  transferencia: 'Transferencia',
  tarjeta: 'Tarjeta',
  otro: 'Otro'
};

// Los pagos anulados siguen en el historial, pero no cuentan para saldos,
// totales ni "último pago" (la vista SQL `student_billing_status` los excluye).
function paymentsOf(studentId, payments) {
  return (payments || []).filter(
    (payment) => payment.student_id === studentId && payment.status !== 'voided'
  );
}

function paymentsTotal(studentId, payments) {
  return paymentsOf(studentId, payments).reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
}

function paymentsLast(studentId, payments) {
  const list = paymentsOf(studentId, payments)
    .slice()
    .sort((a, b) => String(b.paid_at).localeCompare(String(a.paid_at)));
  return list[0] || null;
}

function money(value) {
  const number = Number(value || 0);
  return number.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
}

function isoDate(value) {
  return value.toISOString().slice(0, 10);
}

// Espejo de `app_billing_period` (0029): periodo natural del plan.
function billingPeriod(plan, value) {
  if (!['semanal', 'quincenal', 'mensual'].includes(plan)) return null;
  const date = new Date(`${value || isoDate(new Date())}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return null;

  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();

  if (plan === 'mensual') {
    return {
      start: isoDate(new Date(Date.UTC(year, month, 1))),
      end: isoDate(new Date(Date.UTC(year, month + 1, 0)))
    };
  }

  if (plan === 'quincenal') {
    if (date.getUTCDate() <= 15) {
      return {
        start: isoDate(new Date(Date.UTC(year, month, 1))),
        end: isoDate(new Date(Date.UTC(year, month, 15)))
      };
    }
    return {
      start: isoDate(new Date(Date.UTC(year, month, 16))),
      end: isoDate(new Date(Date.UTC(year, month + 1, 0)))
    };
  }

  // semanal: lunes a domingo (date_trunc('week') usa lunes).
  const diffToMonday = (date.getUTCDay() + 6) % 7;
  const start = new Date(Date.UTC(year, month, date.getUTCDate() - diffToMonday));
  const end = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate() + 6));
  return { start: isoDate(start), end: isoDate(end) };
}

function paymentStatusLabel(status) {
  if (status === 'voided') return 'Anulado';
  if (status === 'partial') return 'Parcial';
  return 'Pagado';
}

function billingStatusLabel(status) {
  return {
    'al corriente': 'Al corriente',
    parcial: 'Pago parcial',
    pendiente: 'Pendiente',
    vencido: 'Vencido',
    beca: 'Beca',
    manual: 'Plan manual',
    'sin cuota': 'Sin cuota'
  }[status] || 'Pendiente';
}

function staffPaymentsTabMarkup(data) {
  const students = data.students || [];
  const billing = data.billingByStudent || new Map();
  const billingStatus = data.billingStatusByStudent || new Map();
  const payments = data.payments || [];
  const pageCount = Math.max(1, Math.ceil(payments.length / PAGE_SIZE));
  const paymentsPage = Math.min(Math.max(1, state.paymentsPage), pageCount);
  const visiblePayments = payments.slice(
    (paymentsPage - 1) * PAGE_SIZE,
    paymentsPage * PAGE_SIZE
  );

  const now = new Date();
  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  // El historial conserva los anulados, pero el resumen financiero no los cuenta.
  const activePayments = payments.filter((payment) => payment.status !== 'voided');
  const voidedCount = payments.length - activePayments.length;
  const monthPayments = activePayments.filter((payment) => String(payment.paid_at || '').slice(0, 7) === monthKey);
  const monthIncome = monthPayments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
  const totalIncome = activePayments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
  const withPlan = students.filter((student) => billing.has(student.id)).length;

  return `
    <div class="section-title">
      <div>
        <span class="card-label">Finanzas</span>
        <h2>Pagos y planes por alumno</h2>
      </div>
      <span class="pill">${students.length} ${students.length === 1 ? 'alumno' : 'alumnos'}</span>
    </div>

    <div class="pay-summary">
      <article class="card pay-stat pay-stat-violet">
        <span class="pay-stat-icon" aria-hidden="true">📅</span>
        <div>
          <span class="card-label">Este mes (${now.toLocaleDateString('es-MX', { month: 'short' })})</span>
          <h2>${money(monthIncome)}</h2>
          <p class="muted">${monthPayments.length} ${monthPayments.length === 1 ? 'pago' : 'pagos'} registrados</p>
        </div>
      </article>
      <article class="card pay-stat pay-stat-green">
        <span class="pay-stat-icon" aria-hidden="true">💰</span>
        <div>
          <span class="card-label">Ingresos totales</span>
          <h2>${money(totalIncome)}</h2>
          <p class="muted">${voidedCount ? `${voidedCount} ${voidedCount === 1 ? 'pago anulado excluido' : 'pagos anulados excluidos'}` : 'Todo lo registrado en la plataforma'}</p>
        </div>
      </article>
      <article class="card pay-stat pay-stat-blue">
        <span class="pay-stat-icon" aria-hidden="true">🗂️</span>
        <div>
          <span class="card-label">Planes asignados</span>
          <h2>${withPlan}/${students.length}</h2>
          <p class="muted">${[...new Set([...billing.values()].map((row) => row.plan))].length} ${[...new Set([...billing.values()].map((row) => row.plan))].length === 1 ? 'tipo de plan' : 'tipos de plan'}</p>
        </div>
      </article>
    </div>

    <article class="card wide">
      <div class="card-heading">
        <div>
          <span class="card-label">Alumnos</span>
          <h2>Estado de cuentas</h2>
        </div>
      </div>
      ${students.length ? `
        <div class="pay-board">
          ${students.map((student) => {
            const planRow = billing.get(student.id) || {};
            const statusRow = billingStatus.get(student.id) || {};
            const plan = planRow.plan || statusRow.plan || 'mensual';
            const total = paymentsTotal(student.id, payments);
            const last = paymentsLast(student.id, payments);
            const initial = (student.full_name || 'A').trim().slice(0, 1).toUpperCase();
            // La vista ya calcula el periodo y el saldo del periodo vigente;
            // si no hay vista, se muestra el periodo natural del plan.
            const period = statusRow.period_start
              ? { start: statusRow.period_start, end: statusRow.period_end }
              : billingPeriod(plan);
            const balance = statusRow.balance != null ? Number(statusRow.balance) : null;
            const balanceTone = balance == null ? 'is-none' : balance > 0 ? 'is-debt' : balance < 0 ? 'is-credit' : 'is-even';
            const balanceLabel = balance == null ? 'Sin datos' : balance > 0 ? 'Por pagar' : balance < 0 ? 'A favor' : 'Al corriente';
            const paidInPeriod = statusRow.paid != null ? Number(statusRow.paid) : null;
            const lastDate = last ? String(last.paid_at).slice(0, 10) : statusRow.last_paid_at ? String(statusRow.last_paid_at).slice(0, 10) : null;
            const fee = planRow.fee || statusRow.fee;
            return `
              <article class="pay-card">
                <div class="pay-card-head">
                  <span class="pay-avatar" aria-hidden="true">${escapeHtml(initial)}</span>
                  <div class="pay-who">
                    <strong>${escapeHtml(student.full_name)}</strong>
                    <small>${escapeHtml(student.student_code || '')}${student.group_name ? ` · ${escapeHtml(student.group_name)}` : ''}</small>
                  </div>
                  <span class="pill ${billing.has(student.id) ? '' : 'pill-amber'}">${billing.has(student.id) ? escapeHtml(paymentPlanLabels[plan] || plan) : 'Sin plan'}</span>
                </div>
                <p class="pay-card-period">📆 Periodo: ${period && period.start ? `${escapeHtml(formatDate(period.start))} – ${escapeHtml(formatDate(period.end))}` : 'Sin periodo definido'}</p>
                <div class="pay-balance ${balanceTone}">
                  <div>
                    <span class="card-label">Saldo</span>
                    <strong>${balance == null ? '—' : money(Math.abs(balance))}</strong>
                  </div>
                  <span class="pay-balance-tag">${balanceLabel}</span>
                </div>
                <div class="pay-card-body">
                  <div class="pay-metric">
                    <span class="card-label">Cuota</span>
                    <strong>${fee ? money(fee) : '—'}</strong>
                  </div>
                  <div class="pay-metric">
                    <span class="card-label">${paidInPeriod != null ? 'Pagado en el periodo' : 'Pagado acumulado'}</span>
                    <strong class="${(paidInPeriod != null ? paidInPeriod : total) > 0 ? 'pay-good' : ''}">${money(paidInPeriod != null ? paidInPeriod : total)}</strong>
                  </div>
                  <div class="pay-metric">
                    <span class="card-label">Estado</span>
                    <strong class="${statusRow.status === 'al corriente' || statusRow.status === 'beca' ? 'pay-good' : 'pay-last'}">${escapeHtml(billingStatusLabel(statusRow.status))}</strong>
                  </div>
                  <div class="pay-metric">
                    <span class="card-label">Último pago</span>
                    <strong class="pay-last">${lastDate ? escapeHtml(formatDate(lastDate)) : '—'}</strong>
                  </div>
                </div>
                <p class="pay-card-history">Total histórico registrado: ${money(total)}</p>
                <div class="pay-card-actions">
                  <button class="btn primary" data-open-pay-dialog="${escapeHtml(student.id)}" data-pay-mode="payment">💵 Registrar pago</button>
                  <button class="btn ghost" data-open-pay-dialog="${escapeHtml(student.id)}" data-pay-mode="plan">⚙️ Plan</button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      ` : '<p class="empty-state">Todavía no hay alumnos en tus grupos.</p>'}
    </article>

    <article class="card wide">
      <div class="card-heading">
        <div>
          <span class="card-label">Historial</span>
          <h2>Últimos pagos registrados</h2>
        </div>
      </div>
      ${payments.length ? `
        ${paginationMarkup({ total: payments.length, page: paymentsPage, target: 'payments' })}
        <ul class="data-list pay-list">
          ${visiblePayments.map((payment) => {
            const student = students.find((item) => item.id === payment.student_id);
            return `
              <li>
                <div>
                  <strong>${escapeHtml(student?.full_name || 'Alumno')}${payment.receipt_no ? ` · ${escapeHtml(payment.receipt_no)}` : ''}</strong>
                  <small>${escapeHtml(formatDate(String(payment.paid_at).slice(0, 10)))} · ${escapeHtml(paymentMethodLabels[payment.method] || payment.method)}${payment.period_start ? ` · ${escapeHtml(formatDate(payment.period_start))}–${escapeHtml(formatDate(payment.period_end))}` : payment.period ? ` · ${escapeHtml(payment.period)}` : ''}${payment.status === 'voided' && payment.void_reason ? ` · Motivo: ${escapeHtml(payment.void_reason)}` : ''}</small>
                </div>
                <div class="pay-history-actions">
                  <span class="pill ${payment.status === 'voided' ? 'pill-amber' : 'success'}">${money(payment.amount)} · ${escapeHtml(paymentStatusLabel(payment.status))}</span>
                  <button class="btn ghost" data-receipt-payment="${escapeHtml(payment.id)}" aria-label="Descargar recibo ${escapeHtml(payment.receipt_no || payment.id)}">Recibo</button>
                  ${payment.status !== 'voided' ? `<button class="btn ghost" data-void-payment="${escapeHtml(payment.id)}">Anular</button>` : ''}
                </div>
              </li>
            `;
          }).join('')}
        </ul>
      ` : '<p class="empty-state">Aún no hay pagos registrados. Usa "Registrar pago" en cada alumno.</p>'}
    </article>
  `;
}

function payDialogMarkup() {
  const dialog = state.payDialog;
  if (!dialog) return '';

  const data = state.dashboard;
  const student = (data?.students || []).find((item) => item.id === dialog.studentId);
  const planRow = (data?.billingByStudent || new Map()).get(dialog.studentId) || {};
  const today = new Date().toISOString().slice(0, 10);
  const initial = (student?.full_name || 'A').trim().slice(0, 1).toUpperCase();
  const isPlan = dialog.mode === 'plan';

  return `
    <div class="unit-assign-overlay" data-pay-overlay>
      <section class="unit-assign-dialog pay-dialog" role="dialog" aria-modal="true" aria-labelledby="pay-title">
        <button type="button" class="ficha-close" data-pay-close aria-label="Cerrar">✕</button>

        <header class="pay-dialog-head">
          <span class="pay-avatar pay-avatar-lg" aria-hidden="true">${escapeHtml(initial)}</span>
          <div class="pay-who">
            <span class="card-label">${isPlan ? 'Plan de pago' : 'Registrar pago'}</span>
            <h2 id="pay-title">${escapeHtml(student?.full_name || 'Alumno')}</h2>
            <p class="muted">${escapeHtml(student?.student_code || '')}${student?.group_name ? ` · ${escapeHtml(student.group_name)}` : ''}${!isPlan && planRow.plan ? ` · Plan ${escapeHtml(paymentPlanLabels[planRow.plan] || planRow.plan)}` : ''}</p>
          </div>
        </header>

        <form class="form pay-form" data-pay-form>
          ${isPlan ? `
            <div class="pay-plan-grid">
              ${Object.entries(paymentPlanLabels).map(([value, label]) => `
                <button type="button" class="pay-plan-option ${(planRow.plan || 'mensual') === value ? 'selected' : ''}" data-pay-plan="${value}">
                  ${escapeHtml(label)}
                </button>
              `).join('')}
              <input type="hidden" name="plan" value="${escapeHtml(planRow.plan || 'mensual')}">
            </div>
            <label class="field">
              <span>Cuota por periodo (pesos)</span>
              <input name="fee" type="number" min="0" step="0.01" value="${planRow.fee ?? ''}" placeholder="ej. 250">
            </label>
            <label class="field">
              <span>Notas (opcional)</span>
              <textarea name="notes" placeholder="ej. beca del 20%, incluye material…">${escapeHtml(planRow.notes || '')}</textarea>
            </label>
          ` : `
            <label class="field">
              <span>Monto (pesos)</span>
              <div class="pay-amount-wrap">
                <span class="pay-currency">$</span>
                <input name="amount" type="number" min="1" step="0.01" required placeholder="0.00">
              </div>
            </label>
            <label class="field">
              <span>Fecha del pago</span>
              <input name="paid_at" type="date" required value="${today}">
            </label>
            <div class="field">
              <span>Método</span>
              <div class="pay-method-grid">
                ${Object.entries(paymentMethodLabels).map(([value, label], index) => `
                  <button type="button" class="pay-method-option ${index === 0 ? 'selected' : ''}" data-pay-method="${value}">
                    ${escapeHtml(label)}
                  </button>
                `).join('')}
                <input type="hidden" name="method" value="efectivo">
              </div>
            </div>
            <label class="field">
              <span>Concepto (opcional)</span>
              <input name="period" placeholder="ej. semana del 2 nov, noviembre, inscripción">
            </label>
            <label class="field">
              <span>Notas (opcional)</span>
              <textarea name="notes" placeholder="ej. pagó el tutor en efectivo"></textarea>
            </label>
          `}

          <div class="pay-error" data-pay-error hidden></div>

          <footer class="unit-assign-foot">
            <button type="button" class="btn ghost" data-pay-close>Cancelar</button>
            <button type="submit" class="btn primary">${isPlan ? 'Guardar plan' : 'Registrar pago'}</button>
          </footer>
        </form>
      </section>
    </div>
  `;
}

function openPayDialog(studentId, mode) {
  state.payDialog = { studentId, mode, escHandler: null };
  renderPayDialog();
}

function renderPayDialog() {
  document.querySelectorAll('[data-pay-overlay]').forEach((overlay) => overlay.remove());

  if (state.payDialog?.escHandler) {
    state.payDialog.escHandler();
    state.payDialog.escHandler = null;
  }

  const markup = payDialogMarkup();
  if (!markup) {
    document.body.classList.remove('unit-assign-open');
    return;
  }

  document.body.insertAdjacentHTML('beforeend', markup);
  document.body.classList.add('unit-assign-open');

  const overlay = document.querySelector('[data-pay-overlay]');
  const close = () => closePayDialog();

  overlay.querySelectorAll('[data-pay-close]').forEach((button) => {
    button.addEventListener('click', close);
  });
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) close();
  });
  state.payDialog.escHandler = trapDialogFocus(overlay, close);

  const form = overlay.querySelector('[data-pay-form]');
  if (form) form.addEventListener('submit', (event) => savePayDialog(event, form));

  overlay.querySelectorAll('[data-pay-method]').forEach((button) => {
    button.addEventListener('click', () => {
      overlay.querySelectorAll('[data-pay-method]').forEach((item) => item.classList.remove('selected'));
      button.classList.add('selected');
      const input = form?.querySelector('input[name="method"]');
      if (input) input.value = button.dataset.payMethod;
    });
  });

  overlay.querySelectorAll('[data-pay-plan]').forEach((button) => {
    button.addEventListener('click', () => {
      overlay.querySelectorAll('[data-pay-plan]').forEach((item) => item.classList.remove('selected'));
      button.classList.add('selected');
      const input = form?.querySelector('input[name="plan"]');
      if (input) input.value = button.dataset.payPlan;
    });
  });

  requestAnimationFrame(() => {
    overlay.querySelector('[data-pay-close]')?.focus();
  });
}

function closePayDialog() {
  if (state.payDialog?.escHandler) {
    state.payDialog.escHandler();
  }
  state.payDialog = null;
  document.querySelectorAll('[data-pay-overlay]').forEach((overlay) => overlay.remove());
  document.body.classList.remove('unit-assign-open');
}

async function voidPayment(button) {
  const paymentId = button.dataset.voidPayment;
  if (!paymentId || button.disabled) return;

  const reason = window.prompt('Motivo de la anulación (mínimo 3 caracteres):', '');
  if (reason === null) return;

  const trimmed = reason.trim();
  if (trimmed.length < 3) {
    setError('Escribe un motivo de al menos 3 caracteres para anular el pago.');
    return;
  }

  button.disabled = true;
  button.textContent = 'Anulando…';

  const { error } = await supabase.rpc('app_void_payment', {
    p_payment_id: paymentId,
    p_reason: trimmed
  });

  if (error) {
    setError(error.message || 'No se pudo anular el pago.');
    button.disabled = false;
    button.textContent = 'Anular';
    return;
  }

  setNotice('Pago anulado. El historial conserva el registro y el motivo.');
  await loadDashboard(state.profile);
}

// FUN-02: el recibo se arma en el cliente con los datos que RLS ya permitió
// leer. No hay nueva consulta ni se expone `notes` (puede ser información
// interna) en el PDF.
function downloadPaymentReceipt(paymentId) {
  const payment = (state.dashboard?.payments || []).find((item) => item.id === paymentId);
  if (!payment) {
    setError('No se encontró el pago para generar el recibo.');
    return;
  }

  const student = (state.dashboard?.students || []).find((item) => item.id === payment.student_id);
  const planRow = (state.dashboard?.billingByStudent || new Map()).get(payment.student_id) || {};

  downloadReceiptPdf({
    id: payment.id,
    receipt_no: payment.receipt_no,
    paid_at: formatDate(String(payment.paid_at || '').slice(0, 10)),
    amount: money(payment.amount),
    method: paymentMethodLabels[payment.method] || payment.method || '—',
    period_start: payment.period_start ? formatDate(payment.period_start) : '',
    period_end: payment.period_end ? formatDate(payment.period_end) : '',
    period: payment.period,
    status: payment.status,
    student_name: student?.full_name || 'Alumno',
    student_code: student?.student_code || '',
    group_name: student?.group_name || '',
    plan: paymentPlanLabels[planRow.plan] || planRow.plan || '',
    void_reason: payment.void_reason || ''
  });

  setNotice(payment.status === 'voided'
    ? 'Recibo descargado. El documento marca el pago como anulado.'
    : 'Recibo descargado.');
}

async function savePayDialog(event, form) {  event.preventDefault();
  const dialog = state.payDialog;
  if (!dialog) return;

  const data = new FormData(form);
  const submitButton = form.querySelector('button[type="submit"]');
  const errorBox = form.querySelector('[data-pay-error]');
  if (submitButton) submitButton.disabled = true;

  try {
    if (dialog.mode === 'plan') {
      const fee = String(data.get('fee') || '').trim();
      const { error } = await supabase.from('student_billing').upsert({
        student_id: dialog.studentId,
        plan: String(data.get('plan') || 'mensual'),
        fee: fee ? Number(fee) : null,
        notes: String(data.get('notes') || '').trim() || null,
        updated_by: state.profile?.id ?? null,
        updated_at: new Date().toISOString()
      }, { onConflict: 'student_id' });

      if (error) throw error;
      closePayDialog();
      setNotice('Plan de pago guardado.');
    } else {
      const amount = Number(data.get('amount'));
      if (!amount || amount <= 0) throw new Error('Escribe un monto válido.');

      const paidAt = String(data.get('paid_at') || isoDate(new Date()));
      const planRow = (state.dashboard?.billingByStudent || new Map()).get(dialog.studentId) || {};
      const period = billingPeriod(planRow.plan || 'mensual', paidAt);

      const { error } = await supabase.from('payments').insert({
        student_id: dialog.studentId,
        amount,
        paid_at: paidAt,
        method: String(data.get('method') || 'efectivo'),
        period: String(data.get('period') || '').trim() || null,
        notes: String(data.get('notes') || '').trim() || null,
        period_start: period?.start || null,
        period_end: period?.end || null,
        idempotency_key: crypto.randomUUID(),
        recorded_by: state.profile?.id ?? null
      });

      if (error) {
        if (error.code === '23505' || /duplicad|idéntico/i.test(error.message || '')) {
          throw new Error('Ya existe un pago idéntico para ese periodo. Revisa el historial antes de registrarlo otra vez.');
        }
        throw error;
      }
      closePayDialog();
      setNotice('Pago registrado con folio.');
    }

    await loadDashboard(state.profile);
  } catch (error) {
    if (submitButton) submitButton.disabled = false;
    if (errorBox) {
      errorBox.hidden = false;
      errorBox.textContent = error?.message || 'No se pudo guardar.';
    }
  }
}

function taskGenTopicOptions(source) {
  if (source === 'mate') {
    const unidades = [];
    const seen = new Set();
    for (const ex of MATE_BANK) {
      if (!seen.has(ex.unidad)) {
        seen.add(ex.unidad);
        unidades.push(ex);
      }
    }
    return unidades
      .map((ex) => `<option value="${escapeHtml(ex.unidad)}">${escapeHtml(ex.area)} · ${escapeHtml(ex.unidad)}</option>`)
      .join('');
  }
  if (source === 'lectura') {
    return LECTURAS
      .map((lec) => `<option value="${escapeHtml(lec.id)}">${escapeHtml(lec.titulo)}</option>`)
      .join('');
  }
  return HV_SECCIONES
    .map((sec) => `<option value="${escapeHtml(sec.id)}">${escapeHtml(sec.titulo)}</option>`)
    .join('');
}

function taskGenCountOptions(source) {
  const max = source === 'mate' ? 9 : source === 'lectura' ? 6 : 10;
  const preferred = Math.min(5, max);
  let out = '';
  for (let n = 1; n <= max; n++) {
    out += `<option value="${n}" ${n === preferred ? 'selected' : ''}>${n} ${n === 1 ? 'reactivo' : 'reactivos'}</option>`;
  }
  return out;
}

function taskGeneratorMarkup(groups) {
  const source = state.taskGenSource || 'mate';
  const topic = state.taskGenTopic || '';
  return `
    <article class="card wide task-create-card" style="border-color:color-mix(in srgb, var(--brand) 35%, var(--line))">
      <div class="card-heading">
        <div><span class="card-label">Generador</span><h2>Crear tarea desde banco</h2></div>
        <span class="pill violet">⚡ ${MATE_BANK.length} ejercicios de mate · ${LECTURAS.length} lecturas · ${HV_PREGUNTAS.length} reactivos de español</span>
      </div>
      <p class="dash-hint">Elige fuente y tema, genera la lista de ejercicios o preguntas y crea la tarea al instante. Las instrucciones se llenan solas (sin respuestas) y puedes editarlas.</p>
      <form class="form task-form" id="task-generator-form">
        <div class="task-form-grid">
          <label class="field"><span>Fuente</span>
            <select name="gen_source" data-gen-source>
              <option value="mate" ${source === 'mate' ? 'selected' : ''}>📐 Matemáticas por tema</option>
              <option value="lectura" ${source === 'lectura' ? 'selected' : ''}>📚 Lectura de Español</option>
              <option value="quiz" ${source === 'quiz' ? 'selected' : ''}>❓ Cuestionario de Español</option>
            </select>
          </label>
          <label class="field"><span>Tema</span>
            <select name="gen_topic" data-gen-topic>
              <option value="">Elige…</option>
              ${taskGenTopicOptions(source)}
            </select>
          </label>
          <label class="field"><span>Cantidad</span>
            <select name="gen_count" data-gen-count>
              ${taskGenCountOptions(source)}
            </select>
          </label>
          <label class="field"><span>Grupo</span>
            <select name="group_id" required>
              ${groups.map((group) => `<option value="${escapeHtml(group.id)}">${escapeHtml(group.name)}</option>`).join('')}
            </select>
          </label>
        </div>
        <label class="field"><span>Título (se sugiere al generar)</span><input name="gen_title" data-gen-title placeholder="Ej. Práctica de Álgebra (5 ejercicios)"></label>
        <label class="field"><span>Instrucciones generadas (editables)</span><textarea name="gen_instructions" data-gen-instructions rows="9" placeholder="Presiona «Generar vista previa» para llenar los reactivos."></textarea></label>
        <div class="task-form-actions">
          <button class="btn ghost" type="button" data-gen-preview>✨ Generar vista previa</button>
          <button class="btn primary" type="submit">Crear tarea generada</button>
        </div>
      </form>
    </article>
  `;
}

function generateTaskContent(source, topic, count) {
  if (source === 'mate') {
    const items = MATE_BANK.filter((ex) => ex.unidad === topic).slice(0, count);
    const unit = items[0];
    return {
      subjectId: 'matematicas',
      type: 'project',
      title: `Práctica de Matemáticas · ${unit?.unidad || 'ejercicios'} (${items.length})`,
      instructions: `Resuelve los siguientes ${items.length} ejercicios de «${unit?.unidad || ''}» (${unit?.area || ''}). Anota el procedimiento completo en tu cuaderno.\n\n`
        + items.map((ex, i) => `${i + 1}. ${ex.q}`).join('\n\n')
    };
  }
  if (source === 'lectura') {
    const lec = LECTURAS.find((item) => item.id === topic);
    const preguntas = EXAMEN_LECTURAS.filter((q) => q.lecturaId === topic).slice(0, count);
    return {
      subjectId: 'espanol',
      type: 'project',
      title: `Lectura: ${lec?.titulo || 'Lectura'} (${preguntas.length} preguntas)`,
      instructions: `Lee con calma el siguiente texto y responde las preguntas en tu cuaderno.\n\nTEXTO\n─────\n${lec?.texto || ''}\n\nPREGUNTAS\n─────────\n`
        + preguntas.map((q, i) => `${i + 1}. ${q.prompt}\n   A) ${q.options[0]}\n   B) ${q.options[1]}\n   C) ${q.options[2]}\n   D) ${q.options[3]}`).join('\n\n')
    };
  }
  const sec = HV_SECCIONES.find((item) => item.id === topic);
  const items = HV_PREGUNTAS.filter((q) => q.sectionKey === topic).slice(0, count);
  return {
    subjectId: 'espanol',
    type: 'quiz',
    title: `Cuestionario de Español · ${sec?.titulo || 'Habilidad verbal'} (${items.length})`,
    instructions: `Contesta las siguientes ${items.length} preguntas de «${sec?.titulo || ''}».\n\n`
      + items.map((q, i) => `${i + 1}. ${q.prompt}\n   A) ${q.options[0]}\n   B) ${q.options[1]}\n   C) ${q.options[2]}\n   D) ${q.options[3]}`).join('\n\n')
  };
}

async function createGeneratedTask(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const source = String(form.querySelector('[data-gen-source]')?.value || 'mate');
  const topic = String(form.querySelector('[data-gen-topic]')?.value || '');
  const count = Math.max(1, Math.min(20, Number(form.querySelector('[data-gen-count]')?.value || 5)));
  const groupId = String(form.querySelector('select[name="group_id"]')?.value || '');
  const title = String(form.querySelector('[data-gen-title]')?.value || '').trim();
  const instructions = String(form.querySelector('[data-gen-instructions]')?.value || '').trim();

  if (!topic) {
    setError('Elige un tema para generar la tarea.');
    return;
  }
  if (!groupId || !title || !instructions) {
    setError('Presiona «Generar vista previa» y completa el grupo antes de crear la tarea.');
    return;
  }

  const generated = generateTaskContent(source, topic, count);

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Creando…';
  }

  state.error = '';
  state.notice = '';

  const { error } = await supabase.from('tasks').insert({
    group_id: groupId,
    subject_id: generated.subjectId,
    unit_id: null,
    title,
    instructions,
    task_type: generated.type,
    due_at: null,
    max_score: 10,
    created_by: state.profile?.id ?? null
  });

  if (error) {
    setError(error?.message || 'No se pudo crear la tarea.');
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Crear tarea generada';
    }
    return;
  }

  setNotice(`Tarea «${title}» creada desde el banco.`);
  form.querySelector('[data-gen-title]').value = '';
  form.querySelector('[data-gen-instructions]').value = '';
  await refreshStaffTasks();
  await refreshStaffActivity().catch(() => {});
  renderDashboard();
}

function staffTasksTabMarkup(data) {
  const tasks = data.tasks || [];
  const groups = data.groups || [];
  const subjects = data.board || [];
  const units = data.publishedUnits || data.units || [];
  const taskStatusLabels = {
    pending: 'Pendiente',
    submitted: 'Entregada',
    late: 'Tarde'
  };

  const dueLabel = (task) => {
    if (!task.due_at) return 'Sin fecha';
    const due = new Date(task.due_at);
    const late = due.getTime() < Date.now() && (task.submissions || []).some((sub) => sub.status === 'pending');
    const formatted = due.toLocaleDateString('es-MX', { day: '2-digit', month: 'short' });
    return late ? `Venció ${formatted}` : `Entrega ${formatted}`;
  };

  const totals = { submissions: 0, delivered: 0, pending: 0 };
  for (const task of tasks) {
    const submissions = task.submissions || [];
    totals.submissions += submissions.length;
    totals.delivered += submissions.filter((sub) => sub.status === 'submitted' || sub.status === 'late').length;
  }
  totals.pending = Math.max(0, totals.submissions - totals.delivered);
  const deliveryRate = totals.submissions
    ? Math.round((totals.delivered * 100) / totals.submissions)
    : null;

  return `
    <div class="section-title">
      <div>
        <span class="card-label">Tareas</span>
        <h2>Asignar, revisar y calificar</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill ${tasks.length ? 'info' : ''}">${tasks.length} ${tasks.length === 1 ? 'tarea activa' : 'tareas activas'}</span>
      </div>
    </div>

    <div class="dash-stats task-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Tareas activas</span><span class="stat-icon" aria-hidden="true">📝</span></div>
        <div class="stat-num">${tasks.length}</div>
        <p class="stat-note">Asignadas a tus grupos.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Entregadas</span><span class="stat-icon" aria-hidden="true">✅</span></div>
        <div class="stat-num">${totals.delivered}</div>
        <p class="stat-note">A tiempo o con retraso.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Pendientes</span><span class="stat-icon" aria-hidden="true">⏳</span></div>
        <div class="stat-num">${totals.pending}</div>
        <p class="stat-note">Sin marcar como entregadas.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Tasa de entrega</span><span class="stat-icon" aria-hidden="true">📈</span></div>
        <div class="stat-num">${deliveryRate === null ? '—' : `${deliveryRate}%`}</div>
        <p class="stat-note">Sobre ${totals.submissions} ${totals.submissions === 1 ? 'entrega esperada' : 'entregas esperadas'}.</p>
      </article>
    </div>

    <article class="card wide task-create-card">
      <div class="card-heading">
        <div><span class="card-label">Nueva tarea</span><h2>Asignar al grupo</h2></div>
        <span class="pill">Se guarda al instante</span>
      </div>
      <form class="form task-form" id="create-task-form">
        <label class="field field-wide"><span>Título</span><input name="title" required placeholder="Investigación sobre figuras literarias"></label>
        <div class="task-form-grid">
          <label class="field"><span>Grupo</span>
            <select name="group_id" required>
              ${groups.map((group) => `<option value="${escapeHtml(group.id)}">${escapeHtml(group.name)}</option>`).join('')}
            </select>
          </label>
          <label class="field"><span>Materia</span>
            <select name="subject_id" required>
              ${subjects.map((subject) => `<option value="${escapeHtml(subject.id)}">${escapeHtml(subject.name)}</option>`).join('')}
            </select>
          </label>
          <label class="field"><span>Tipo</span>
            <select name="task_type">
              ${Object.entries(assessmentTypeLabels).map(([value, label]) => `<option value="${value}" ${value === 'project' ? 'selected' : ''}>${escapeHtml(label)}</option>`).join('')}
            </select>
          </label>
          <label class="field"><span>Unidad (opcional)</span>
            <select name="unit_id">
              <option value="">Sin unidad</option>
              ${units.map((unit) => `<option value="${escapeHtml(unit.id)}">${escapeHtml(unit.subject_name || unit.subject_id || '')} · ${escapeHtml(unit.title)}</option>`).join('')}
            </select>
          </label>
          <label class="field"><span>Fecha de entrega</span><input name="due_at" type="datetime-local"></label>
          <label class="field"><span>Puntaje máximo</span><input name="max_score" type="number" min="0.1" step="0.1" value="10" required></label>
        </div>
        <label class="field"><span>Instrucciones</span><textarea name="instructions" rows="3" placeholder="Qué debe entregar el alumno, formato y criterios."></textarea></label>
        <div class="task-form-actions">
          <button class="btn primary" type="submit">Crear tarea</button>
        </div>
      </form>
    </article>

    ${taskGeneratorMarkup(groups)}

    <div class="task-list">
      ${tasks.length ? tasks.map((task) => {
        const submissions = task.submissions || [];
        const done = submissions.filter((sub) => sub.status === 'submitted' || sub.status === 'late').length;
        const total = submissions.length;
        const pct = total ? Math.round((done * 100) / total) : 0;
        const pending = Math.max(0, total - done);
        return `
          <article class="task-card" data-task-card="${escapeHtml(task.id)}">
            <div class="task-card-head">
              <div class="task-title-block">
                <span class="task-subject" style="color:${escapeHtml(task.subject_color || 'var(--brand)')}">${escapeHtml(task.subject_name || 'Materia')}</span>
                <h3>${escapeHtml(task.title)}</h3>
                <div class="task-meta">
                  <span class="pill pill-blue">${escapeHtml(task.group_name || 'Grupo')}</span>
                  <span class="pill ${task.due_at && new Date(task.due_at) < new Date() ? 'pill-red' : 'pill-green'}">${escapeHtml(dueLabel(task))}</span>
                  <span class="pill">${escapeHtml(task.max_score)} pts</span>
                  ${task.unit_title ? `<span class="pill">${escapeHtml(task.unit_title)}</span>` : ''}
                </div>
              </div>
              <div class="task-progress">
                <div class="task-progress-copy">
                  <strong data-task-count="${escapeHtml(task.id)}">${done}/${total}</strong>
                  <small>${done === 1 ? 'entregada' : 'entregadas'} · ${pending} ${pending === 1 ? 'pendiente' : 'pendientes'}</small>
                </div>
                <div class="task-progress-bar" role="img" aria-label="${pct}% de entregas">
                  <span style="width:${pct}%"></span>
                </div>
              </div>
            </div>

            ${task.instructions ? `<p class="muted task-instructions">${escapeHtml(task.instructions)}</p>` : ''}

            <div class="task-students">
              ${submissions.length ? submissions.map((sub) => {
                const status = sub.status || 'pending';
                return `
                  <div class="task-student" data-task-row data-task-id="${escapeHtml(task.id)}" data-student-id="${escapeHtml(sub.student_id)}" data-status="${escapeHtml(status)}">
                    <div class="attendance-who">
                      <span class="avatar small">${escapeHtml((sub.name || '?').slice(0, 1).toUpperCase())}</span>
                      <div>
                        <strong>${escapeHtml(sub.name)}</strong>
                        <small>${escapeHtml(sub.code)}</small>
                      </div>
                    </div>
                    <div class="status-seg" role="group" aria-label="Entrega de ${escapeHtml(sub.name)}">
                      ${Object.entries(taskStatusLabels).map(([value, label]) => `
                        <button class="status-btn ${status === value ? 'active' : ''}" type="button" data-task-status="${value}">${escapeHtml(label)}</button>
                      `).join('')}
                    </div>
                    <input class="task-score" type="number" min="0" max="${escapeHtml(task.max_score)}" step="0.1" value="${sub.score ?? ''}" placeholder="Pts" data-task-score aria-label="Puntaje de ${escapeHtml(sub.name)}">
                    <button class="btn-mini primary" type="button" data-save-task-submission>Guardar</button>
                  </div>
                `;
              }).join('') : '<p class="empty-state">Este grupo no tiene alumnos activos.</p>'}
            </div>
          </article>
        `;
      }).join('') : '<article class="card wide"><p class="empty-state">Aún no hay tareas. Crea la primera arriba.</p></article>'}
    </div>
  `;
}

function staffActivityTabMarkup(data) {
  const entries = data.activity || [];
  const filters = [
    ['todo', 'Todo'],
    ['ejercicio', 'Ejercicios'],
    ['unidad', 'Unidades'],
    ['tarea', 'Tareas'],
    ['calificacion', 'Calificaciones'],
    ['observacion', 'Observaciones']
  ];
  const kindLabels = Object.fromEntries(filters.slice(1));

  const counts = { ejercicio: 0, unidad: 0, tarea: 0, calificacion: 0, observacion: 0 };
  for (const entry of entries) {
    if (counts[entry.kind] != null) counts[entry.kind] += 1;
  }

  return `
    <div class="section-title">
      <div>
        <span class="card-label">Actividad</span>
        <h2>Registro de actividades</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill">${entries.length} ${entries.length === 1 ? 'evento reciente' : 'eventos recientes'}</span>
      </div>
    </div>

    <div class="dash-stats activity-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Ejercicios</span><span class="stat-icon" aria-hidden="true">✏️</span></div>
        <div class="stat-num">${counts.ejercicio}</div>
        <p class="stat-note">Intentos correctos e incorrectos.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Unidades</span><span class="stat-icon" aria-hidden="true">🎓</span></div>
        <div class="stat-num">${counts.unidad}</div>
        <p class="stat-note">Unidades completadas por alumnos.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Entregas</span><span class="stat-icon" aria-hidden="true">📤</span></div>
        <div class="stat-num">${counts.tarea}</div>
        <p class="stat-note">Tareas entregadas o actualizadas.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Calificaciones</span><span class="stat-icon" aria-hidden="true">🏅</span></div>
        <div class="stat-num">${counts.calificacion}</div>
        <p class="stat-note">${counts.observacion} ${counts.observacion === 1 ? 'observación registrada' : 'observaciones registradas'}.</p>
      </article>
    </div>

    <article class="card wide activity-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Línea de tiempo</span>
          <h2>Movimientos recientes</h2>
        </div>
        <span class="pill">${entries.length} ${entries.length === 1 ? 'evento' : 'eventos'}</span>
      </div>

      <div class="activity-filters" data-activity-filters>
        ${filters.map(([key, label], index) => `
          <button class="filter-chip ${index === 0 ? 'active' : ''}" type="button" data-activity-filter="${key}">
            ${escapeHtml(label)}
            <span class="filter-count">${key === 'todo' ? entries.length : counts[key] ?? 0}</span>
          </button>
        `).join('')}
      </div>

      <div class="activity-feed" data-activity-feed>
        ${entries.length ? entries.map((entry) => `
          <div class="activity-item kind-${escapeHtml(entry.kind)}" data-activity-kind="${escapeHtml(entry.kind)}">
            <span class="activity-emoji" aria-hidden="true">${escapeHtml(entry.emoji || '•')}</span>
            <div class="activity-body">
              <div class="activity-title-row">
                <strong>${escapeHtml(entry.title || 'Actividad')}</strong>
                <span class="activity-kind">${escapeHtml(kindLabels[entry.kind] || entry.kind || 'Evento')}</span>
              </div>
              <span>${escapeHtml(entry.detail || '')}</span>
              <small>${escapeHtml(entry.name || '')}${entry.student ? ` · ${escapeHtml(entry.student)}` : ''} · ${escapeHtml(formatRelative(entry.ts))}</small>
            </div>
          </div>
        `).join('') : '<p class="empty-state">Todavía no hay actividad registrada. En cuanto haya ejercicios, entregas o calificaciones aparecerán aquí.</p>'}
      </div>
    </article>
  `;
}


function staffVocacionalTabMarkup(data) {
  const profile = state.profile;
  const vocational = testResultFor(profile, 'vocational');
  const vocationalDone = Boolean(vocational?.completed_at);
  const personalityDone = vocational?.personality_result ? 1 : 0;

  return `
    ${staffGreetingMarkup()}

    <div class="section-title">
      <div>
        <span class="card-label">Orientación</span>
        <h2>Taller vocacional</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill ${vocationalDone ? 'success' : ''}">${vocationalDone ? 'Test completado' : 'Test pendiente'}</span>
      </div>
    </div>

    <article class="card wide vocational-hero">
      <span class="vocational-hero-icon" aria-hidden="true">🧭</span>
      <div class="vocational-hero-copy">
        <span class="card-label">Test RIASEC y checklist</span>
        <h2>Catálogo de escuelas, test y guía vocacional</h2>
        <p class="muted">Incluye el test RIASEC de 60 preguntas, comparador de 47 planteles en 12 instituciones (UNAM, IPN, Bachilleres, CONALEP, CBTIS y más) y guía imprimible para acompañar la elección de bachillerato de tus alumnos.</p>
        <div class="vocational-hero-actions">
          <a class="btn primary" href="./vocacional.html">Abrir taller vocacional completo →</a>
        </div>
      </div>
    </article>

    ${vocational ? `
      <article class="card wide vocational-result-card">
        <div class="card-heading">
          <div>
            <span class="card-label">Resultado</span>
            <h2>Test completado</h2>
          </div>
          <small>${escapeHtml(vocational.completed_at || '')}</small>
        </div>

        <div class="vocational-result-body">
          <div class="personality-summary">
            <div class="personality-circle ${personalityDone >= 1 ? 'done' : ''}" title="Personalidad completada"></div>
            <span class="pill ${personalityDone >= 1 ? 'success' : ''}">${personalityDone >= 1 ? 'Completado' : 'Pendiente'}</span>
          </div>

          <div class="vocational-results">
            ${personalityDone
              ? `<p>${escapeHtml(vocational.personality_result || 'Sin resultado')}</p>`
              : '<p class="empty-state">Aún no hay un resultado de personalidad registrado. Completa el taller para verlo aquí.</p>'}
          </div>
        </div>
      </article>
    ` : `
      <article class="card wide">
        <p class="empty-state">Realiza el test vocacional para ver tus resultados aquí. También puedes abrir el taller completo desde el botón de arriba.</p>
      </article>
    `}
  `;
}

function staffTutoresTabMarkup(data) {
  const students = data.students || [];
  const totalGuardians = students.reduce((sum, student) => sum + (student.guardians || []).length, 0);
  const withoutTutor = students.filter((student) => !(student.guardians || []).length).length;
  const coverage = students.length
    ? Math.round(((students.length - withoutTutor) * 100) / students.length)
    : null;

  return `
    <div class="section-title">
      <div>
        <span class="card-label">Tutores</span>
        <h2>Invitaciones por correo y avisos a tutores</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill ${students.length ? 'info' : ''}">${students.length} ${students.length === 1 ? 'alumno' : 'alumnos'}</span>
      </div>
    </div>

    <div class="dash-stats tutor-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Alumnos</span><span class="stat-icon" aria-hidden="true">👥</span></div>
        <div class="stat-num">${students.length}</div>
        <p class="stat-note">Con expediente activo.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Tutores vinculados</span><span class="stat-icon" aria-hidden="true">🔗</span></div>
        <div class="stat-num">${totalGuardians}</div>
        <p class="stat-note">Contactos con correo o WhatsApp.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Sin tutor</span><span class="stat-icon" aria-hidden="true">⚠️</span></div>
        <div class="stat-num">${withoutTutor}</div>
        <p class="stat-note">${withoutTutor === 1 ? 'Alumno pendiente de invitar.' : 'Alumnos pendientes de invitar.'}</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Cobertura</span><span class="stat-icon" aria-hidden="true">📊</span></div>
        <div class="stat-num">${coverage === null ? '—' : `${coverage}%`}</div>
        <p class="stat-note">Alumnos con al menos un tutor.</p>
      </article>
    </div>

    <article class="card wide tutor-card">
      <div class="card-heading">
        <div><span class="card-label">Alumnos</span><h2>Vínculos con tutores</h2></div>
        <span class="pill">${totalGuardians} ${totalGuardians === 1 ? 'vínculo' : 'vínculos'}</span>
      </div>
      ${students.length ? `
        <div class="tutor-list">
          ${students.map((student) => {
            const guardians = student.guardians || [];
            return `
              <div class="tutor-item">
                <div class="tutor-item-head">
                  <div class="tutor-who">
                    <span class="avatar small">${escapeHtml((student.full_name || '?').slice(0, 1).toUpperCase())}</span>
                    <div class="tutor-who-body">
                      <strong>${escapeHtml(student.full_name)}</strong>
                      <small><code>${escapeHtml(student.student_code)}</code> · ${guardians.length} ${guardians.length === 1 ? 'tutor vinculado' : 'tutores vinculados'}</small>
                      <div class="tutor-guardians">
                        ${guardians.length
                          ? guardians.map((guardian) => `<span class="tutor-chip">${escapeHtml(guardian.full_name || 'Tutor')}${guardian.relationship ? ` · ${escapeHtml(guardian.relationship)}` : ''}</span>`).join('')
                          : '<span class="tutor-chip is-empty">Sin tutor vinculado</span>'}
                      </div>
                    </div>
                  </div>
                  <div class="tutor-actions">
                    <button class="btn ghost" type="button" data-invite-toggle="${escapeHtml(student.id)}">Invitar tutor</button>
                    <button class="btn ghost" type="button" data-advise-student="${escapeHtml(student.id)}">Avisar tutor</button>
                    <button class="btn ghost" type="button" data-reissue-invite="${escapeHtml(student.id)}" data-student-name="${escapeHtml(student.full_name)}">Enlace de acceso</button>
                  </div>
                </div>

                <form class="form invite-form hidden" data-invite-form="${escapeHtml(student.id)}" data-student-code="${escapeHtml(student.student_code)}">
                  <div class="tutor-form-grid">
                    <label class="field"><span>Nombre del tutor</span><input name="full_name" required placeholder="Nombre completo"></label>
                    <label class="field"><span>Teléfono (WhatsApp)</span><input name="phone" type="tel" placeholder="52 1 55 1234 5678"></label>
                    <label class="field"><span>Parentesco (opcional)</span><input name="relationship" placeholder="madre, padre…"></label>
                    <label class="field"><span>Correo (opcional)</span><input name="email" type="email" placeholder="Se genera uno interno si se deja vacío"></label>
                  </div>
                  <div class="tutor-form-actions">
                    <button class="btn primary" type="submit">Crear invitación</button>
                    <button class="btn ghost" type="button" data-invite-cancel="${escapeHtml(student.id)}">Cancelar</button>
                  </div>
                </form>
                <div class="invite-result hidden" data-invite-result="${escapeHtml(student.id)}"></div>
                <div class="advise-form hidden" data-advise-form="${escapeHtml(student.id)}"></div>
              </div>
            `;
          }).join('')}
        </div>
      ` : '<p class="empty-state">No hay alumnos. Da de alta primero.</p>'}
    </article>
  `;
}

// Colores fijos por materia (paridad visual con campus-compass):
// Español → violeta, Habilidad Verbal → teal, Matemáticas → azul, Habilidad Matemática → ámbar.
const subjectColorMap = {
  'español': 'var(--subject-espanol)',
  'espanol': 'var(--subject-espanol)',
  'lengua y comunicación': 'var(--subject-espanol)',
  'habilidad verbal': 'var(--subject-verbal)',
  'habilidad verbal y escrita': 'var(--subject-verbal)',
  'matemáticas': 'var(--subject-matematicas)',
  'matematicas': 'var(--subject-matematicas)',
  'habilidad matemática': 'var(--subject-habmat)',
  'habilidad matematica': 'var(--subject-habmat)',
};

function subjectColor(name) {
  const normalized = String(name || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  return subjectColorMap[normalized] || 'var(--brand)';
}

const subjectKeyLabels = {
  espanol: 'Español',
  'habilidad-verbal': 'Habilidad Verbal',
  matematicas: 'Matemáticas',
  'habilidad-matematica': 'Habilidad Matemática'
};

function subjectKey(name) {
  const normalized = String(name || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (['español', 'espanol', 'lengua y comunicación'].includes(normalized)) return 'espanol';
  if (normalized.includes('habilidad verbal')) return 'habilidad-verbal';
  if (['matemáticas', 'matematicas'].includes(normalized)) return 'matematicas';
  if (normalized.includes('habilidad matemática') || normalized.includes('habilidad matematica')) return 'habilidad-matematica';
  return normalized.replace(/\s+/g, '-');
}

function subjectFilterButtons(units) {
  const counts = new Map([['all', units.length]]);
  for (const item of units) {
    const key = subjectKey(item.unit?.subject_name);
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  return ['all', ...Array.from(counts.keys()).filter((key) => key !== 'all')].map((key) => {
    const active = state.subjectFilter === key;
    const label = key === 'all' ? 'Todas' : (subjectKeyLabels[key] || key);
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${active}"
        class="subject-filter-btn ${active ? 'active' : ''}"
        data-subject-filter="${escapeHtml(key)}"
      >${escapeHtml(label)} · ${counts.get(key) || 0}</button>
    `;
  }).join('');
}

function studentPendingMarkup(data) {
  const profile = data.profile || {};
  const pendingUnits = (data.units || [])
    .filter((item) => !['completed', 'mastered'].includes(item.progress?.status))
    .length;
  const finalInProgress = Boolean(data.exam?.inProgress);
  const finalPending = Boolean(data.exam?.enabled) && !finalInProgress && !data.exam?.best;
  const finalRetry = Boolean(data.exam?.enabled) && !finalInProgress && data.exam?.best;
  const lecturaPending = Boolean(data.readingExam?.enabled)
    && !data.readingExam?.inProgressSessionId
    && Number(data.readingExam?.attemptsUsed ?? 0) === 0;
  const lecturaDone = Boolean(data.readingExam?.enabled) && !data.readingExam?.inProgressSessionId && !lecturaPending;
  const hvInProgress = Boolean(data.hvExam?.inProgressSessionId);
  const hvPending = Boolean(data.hvExam?.enabled) && !hvInProgress && data.hvExam?.lastScore == null;
  const hvDone = Boolean(data.hvExam?.enabled) && !hvInProgress && data.hvExam?.lastScore != null;
  const personalityPending = !profile.personality?.completed_at;
  const vocationalPending = !profile.vocational?.completed_at;

  const items = [];
  if (pendingUnits > 0) {
    items.push({ done: false, icon: '📚', text: `Termina ${pendingUnits} ${pendingUnits === 1 ? 'unidad activa pendiente' : 'unidades activas pendientes'} de tu ruta`, href: '#/mis-unidades' });
  } else {
    items.push({ done: true, icon: '📚', text: 'Todas tus unidades activas están terminadas' });
  }
  if (finalInProgress) {
    items.push({ done: false, icon: '🎓', text: 'Continúa tu examen final de Español en curso', href: '#/examenes' });
  } else if (finalPending) {
    items.push({ done: false, icon: '🎓', text: 'Contesta el examen final de Español', href: '#/examenes' });
  } else if (finalRetry) {
    items.push({ done: true, icon: '🎓', text: `Examen final de Español presentado (${Number(data.exam.best.score).toFixed(2)}%)` });
  }
  if (lecturaPending) {
    items.push({ done: false, icon: '📖', text: 'Contesta el examen de Lectura y comprensión', href: './lectura-examen.html' });
  } else if (lecturaDone) {
    items.push({ done: true, icon: '📖', text: 'Lectura y comprensión: ya lo intentaste' });
  }
  if (hvInProgress) {
    items.push({ done: false, icon: '🧠', text: 'Continúa tu examen de Habilidad Verbal en curso', href: './habilidad-examen.html' });
  } else if (hvPending) {
    items.push({ done: false, icon: '🧠', text: 'Contesta el examen de Habilidad Verbal (30 reactivos)', href: './habilidad-examen.html' });
  } else if (hvDone) {
    items.push({ done: true, icon: '🧠', text: `Habilidad Verbal entregada (${Number(data.hvExam.lastScore).toFixed(2)}%)` });
  }
  if (personalityPending) {
    items.push({ done: false, icon: '🧭', text: 'Responde el test de personalidad', href: '#tests' });
  } else {
    items.push({ done: true, icon: '🧭', text: 'Test de personalidad completado' });
  }
  if (vocationalPending) {
    items.push({ done: false, icon: '🎯', text: 'Descubre tu perfil con el test vocacional', href: '#vocacional' });
  } else {
    items.push({ done: true, icon: '🎯', text: 'Test vocacional completado' });
  }

  const pendingCount = items.filter((item) => !item.done).length;

  return `
    <article class="card wide student-pending" style="margin-top:22px">
      <div class="card-heading">
        <div><span class="card-label">Tu pendiente</span><h2>Lo que sigue para ti</h2></div>
        <span class="pill ${pendingCount ? 'pill-amber' : 'success'}">${pendingCount ? `${pendingCount} ${pendingCount === 1 ? 'pendiente' : 'pendientes'}` : 'Todo al día'}</span>
      </div>
      <ul class="pending-list">
        ${items.map((item) => item.done
          ? `<li class="done"><span class="pending-icon" aria-hidden="true">${item.icon}</span><span>${escapeHtml(item.text)}</span><span class="pending-check" aria-label="Hecho">✓</span></li>`
          : `<li><a href="${escapeHtml(item.href)}"><span class="pending-icon" aria-hidden="true">${item.icon}</span><span>${escapeHtml(item.text)}</span><span class="pending-arrow" aria-hidden="true">→</span></a></li>`
        ).join('')}
      </ul>
    </article>
  `;
}

function studentDashboardMarkup(data) {
  if (!data.student) {
    return `
      <article class="card wide">
        <span class="card-label">Mi espacio</span>
        <h2>Sin expediente de alumno</h2>
        <p>Tu cuenta existe, pero aún no está vinculada a un grupo.</p>
      </article>
    `;
  }

  const fullName = state.profile?.full_name || 'Alumno';
  const firstName = fullName.split(' ')[0];
  const initial = fullName.trim().slice(0, 1).toUpperCase();
  const profile = data.profile || {};
  const testsDone = Number(Boolean(profile.personality?.completed_at)) + Number(Boolean(profile.aptitude?.completed_at));
  const stats = data.stats || {};
  const xpTotal = Number(stats.xp_total) || 0;
  const currentStreak = Number(stats.current_streak) || 0;
  const unitsCompleted = Number(stats.units_completed) || 0;
  const groupLine = data.group
    ? [data.group.name, data.group.level, data.group.schedule].filter(Boolean).join(' · ') || 'Grupo sin horario'
    : 'Tu grupo aún no está asignado.';

  const heroStat = (icon, label, value) => `
    <div class="student-hero-stat">
      <div class="student-hero-stat-label">${icon} <span>${escapeHtml(label)}</span></div>
      <div class="student-hero-stat-value">${escapeHtml(value)}</div>
    </div>
  `;

  return `
    <section class="student-hero">
      <div class="student-hero-row">
        <div class="student-hero-copy">
          <span class="kicker">✨ Hola, ${escapeHtml(firstName)}</span>
          <h1>Tu camino al bachillerato</h1>
          <p class="muted">${escapeHtml(groupLine)}</p>
        </div>
        <div class="student-hero-side">
          <div class="student-identity">
            <span class="student-avatar" aria-hidden="true">${escapeHtml(initial)}</span>
            <div class="student-identity-copy">
              <strong>${escapeHtml(fullName)}</strong>
              <small>${escapeHtml(data.student.student_code || '—')}</small>
            </div>
          </div>
          <div class="student-hero-actions">
            <a class="btn primary" href="#/mis-unidades">📚 Continuar curso</a>
            <a class="btn ghost" href="#/examenes">🎓 Ver exámenes</a>
            <a class="btn ghost" href="./curso/">📖 Abrir curso completo</a>
          </div>
        </div>
      </div>
      <div class="student-hero-stats">
        ${heroStat('⚡', 'Experiencia', `${xpTotal.toLocaleString('es-MX')} XP`)}
        ${heroStat('🔥', 'Racha', `${currentStreak} ${currentStreak === 1 ? 'día' : 'días'}`)}
        ${heroStat('✅', 'Terminadas', `${unitsCompleted} de ${data.units.length}`)}
        ${heroStat('📚', 'Activas', `${countLabel(data.activeAssignments, 'unidad activa', 'unidades activas')}`)}
        ${heroStat('🧭', 'Orientación', `${testsDone} de 2 tests`)}
      </div>
    </section>

    ${studentPendingMarkup(data)}

    <section id="mis-unidades" class="scroll-mt">
      <div class="section-title">
        <div>
          <span class="card-label">Tu ruta de aprendizaje</span>
          <h2>Unidades completas, paso a paso</h2>
          <p class="muted" style="margin:4px 0 0">Teoría, ilustraciones, ejemplos, esquemas y práctica dentro de esta misma plataforma.</p>
        </div>
        ${data.units.length ? `<span class="pill info">${countLabel(data.units.length, 'unidad asignada', 'unidades asignadas')}</span>` : ''}
      </div>

      ${data.units.length ? `
        <div class="subject-filter" role="tablist" aria-label="Filtrar unidades por materia">
          ${subjectFilterButtons(data.units)}
        </div>
        <div class="student-unit-grid">
          ${data.units
            .filter((item) => state.subjectFilter === 'all' || subjectKey(item.unit?.subject_name) === state.subjectFilter)
            .map((item) => {
              const status = item.progress?.status || 'not_started';
              const statusLabel = progressLabels[status] || 'Sin empezar';
              const accuracy = item.progress?.best_accuracy != null ? Math.round(item.progress.best_accuracy) : null;
              const attempts = item.progress?.attempts_count || 0;
              const minutes = item.unit?.estimated_minutes;
              const accent = subjectColor(item.unit?.subject_name);
              const done = status === 'completed' || status === 'mastered';
              return `
                <article class="student-unit-card" style="--accent:${accent}">
                  <div class="student-unit-top">
                    <span class="student-unit-subject">${escapeHtml(item.unit?.subject_name || 'Materia')}</span>
                    <span class="pill ${done ? 'success' : status === 'in_progress' ? 'pill-blue' : ''}">${escapeHtml(statusLabel)}</span>
                  </div>
                  <h3>${escapeHtml(item.unit?.title || 'Unidad')}</h3>
                  <div class="student-unit-meta">
                    ${minutes ? `<span class="meta-item">⏱ ${minutes} min</span>` : ''}
                    <span class="meta-item">📘 Lección completa</span>
                    ${accuracy != null ? `<span class="meta-item" style="color:var(--success)">🎯 ${accuracy}% precisión</span>` : ''}
                    ${attempts > 0 ? `<span class="meta-item">🔄 ${attempts} ${attempts === 1 ? 'intento' : 'intentos'}</span>` : ''}
                  </div>
                  ${accuracy != null ? `
                    <div class="student-unit-progress" aria-hidden="true">
                      <div style="width:${Math.max(0, Math.min(100, accuracy))}%"></div>
                    </div>
                  ` : ''}
                  <button class="btn ${done ? 'ghost' : 'primary'}" data-open-unit="${escapeHtml(item.id)}">
                    <span>${done ? 'Repasar lección completa' : 'Abrir lección completa'}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </article>
              `;
            }).join('')}
        </div>
      ` : `<article class="card wide">
          <p class="empty-state empty-state-students">
            <strong>Tu ruta está por comenzar</strong>
            <small>Tus unidades aparecerán aquí en cuanto tu profesor las active. Mientras tanto, puedes explorar la guía de examen y el taller vocacional.</small>
          </p>
        </article>`}
    </section>

    <section id="examenes" class="scroll-mt" style="margin-top:28px">
      <div class="section-title">
        <div>
          <span class="card-label">Evaluación</span>
          <h2>Exámenes finales por materia</h2>
          <p class="muted" style="margin-top:4px">Cada materia tiene sus propios intentos, tiempo y reglas de permanencia.</p>
        </div>
        <span class="pill violet">🛡 Modo examen supervisado</span>
      </div>
      <div class="exam-cards-grid">
        ${examDashboardCard(data.exam)}
        ${lecturaExamStudentCard()}
        ${hvExamStudentCard(data.hvExam)}
      </div>
    </section>

    <section id="herramientas" class="scroll-mt" style="margin-top:28px">
      <div class="section-title">
        <div>
          <span class="card-label">Práctica libre</span>
          <h2>Herramientas de práctica</h2>
          <p class="muted" style="margin-top:4px">Ejercicios para practicar cuando quieras, sin calificación: lectura y matemáticas.</p>
        </div>
        <span class="pill info">Sin límite de intentos</span>
      </div>
      <div class="exam-cards-grid">
        <article class="card exam-card exam-card-ref" style="padding:0;overflow:hidden">
          <div style="height:6px;background:#0284C7"></div>
          <div style="padding:22px 22px 20px">
            <div class="exam-ref-head">
              <div class="exam-ref-identity">
                <span class="exam-ref-icon" style="background:#0284C7">📖</span>
                <div>
                  <span class="card-label">Herramienta</span>
                  <h3 class="exam-ref-title">Lectura y velocidad</h3>
                </div>
              </div>
              <span class="pill success">Disponible</span>
            </div>
            <p class="muted" style="margin-top:16px">Cuatro prácticas para leer más, más rápido y más fluido: retos de dificultad, velocidad palabra por palabra, lectura en voz alta con micrófono y un juego para el salón.</p>
            <div class="exam-ref-footer" style="margin-top:16px">
              <div class="exam-attempts-note">
                <strong>Práctica libre</strong>
                <small>No se guarda calificación · Repite cuantas veces quieras</small>
              </div>
              <div class="exam-card-buttons">
                <a class="btn primary" href="./herramientas-lectura.html">Abrir herramientas →</a>
              </div>
            </div>
          </div>
        </article>

        <article class="card exam-card exam-card-ref" style="padding:0;overflow:hidden">
          <div style="height:6px;background:#2563EB"></div>
          <div style="padding:22px 22px 20px">
            <div class="exam-ref-head">
              <div class="exam-ref-identity">
                <span class="exam-ref-icon" style="background:#2563EB">📐</span>
                <div>
                  <span class="card-label">Herramienta</span>
                  <h3 class="exam-ref-title">Banco de ejercicios de Matemáticas</h3>
                </div>
              </div>
              <span class="pill success">Disponible</span>
            </div>
            <p class="muted" style="margin-top:16px">Ejercicios aleatorios de todos los temas (números, álgebra, estadística y geometría) con su respuesta y el procedimiento explicado paso a paso.</p>
            <div class="exam-ref-footer" style="margin-top:16px">
              <div class="exam-attempts-note">
                <strong>Práctica libre</strong>
                <small>Escribe tu resultado y compruébalo al instante · Sin límite</small>
              </div>
              <div class="exam-card-buttons">
                <a class="btn primary" href="./herramientas-matematicas.html">Abrir banco de ejercicios →</a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>

    ${vocationalDashboardCard()}
    ${studentTestsMarkup(data)}
  `;
}

function testResultFor(profile, kind) {
  const value = kind === 'personality' ? profile?.personality : profile?.aptitude;
  return value && typeof value === 'object' ? value : null;
}

function testIsComplete(profile, kind) {
  const result = testResultFor(profile, kind);
  return Boolean(result?.completed_at);
}

function studentTestsMarkup(data) {
  const profile = data.profile || {};
  const personality = testResultFor(profile, 'personality');
  const vocational = testResultFor(profile, 'vocational');
  const personalityDone = Boolean(personality?.completed_at);
  const vocationalDone = Boolean(vocational?.completed_at);
  const interests = Array.isArray(profile.interests) ? profile.interests : [];
  const aptitudes = Array.isArray(profile.aptitudes) ? profile.aptitudes : [];
  const careers = Array.isArray(profile.career_suggestions) ? profile.career_suggestions : [];
  const topCareers = careers
    .slice(0, 3)
    .map((career) => (typeof career === 'string' ? career : career?.name))
    .filter(Boolean);

  return `
    <article class="card wide student-tests" id="tests" style="scroll-margin-top:90px">
      <div class="card-heading">
        <div>
          <span class="card-label">Mi orientación</span>
          <h2>Conócete y descubre tu camino</h2>
        </div>
        <span class="pill">${personalityDone && vocationalDone ? '2 de 2 completados' : `${Number(personalityDone) + Number(vocationalDone)} de 2 completados`}</span>
      </div>
      <p class="muted">Responde con calma y honestidad. No hay respuestas correctas: tus resultados ayudan a tu profesor a acompañarte mejor.</p>

      <div class="test-grid">
        <div class="test-card ${personalityDone ? 'done' : ''}">
          <span class="test-emoji" aria-hidden="true">🧠</span>
          <div class="test-copy">
            <strong>Test de personalidad</strong>
            <p>15 preguntas sobre tu forma de ser, aprender y convivir.</p>
            <span class="pill ${personalityDone ? 'success' : ''}">${personalityDone ? 'Completado' : 'Pendiente'}</span>
          </div>
          <button class="btn ${personalityDone ? 'ghost' : 'primary'}" data-start-test="personality">${personalityDone ? 'Volver a hacerlo' : 'Comenzar'}</button>
        </div>

        <div class="test-card ${vocationalDone ? 'done' : ''}">
          <span class="test-emoji" aria-hidden="true">🧭</span>
          <div class="test-copy">
            <strong>Test de orientación vocacional</strong>
            <p>Intereses, aptitudes y carreras que podrían encajar contigo.</p>
            <span class="pill ${vocationalDone ? 'success' : ''}">${vocationalDone ? 'Completado' : 'Pendiente'}</span>
          </div>
          <button class="btn ${vocationalDone ? 'ghost' : 'primary'}" data-start-test="vocational">${vocationalDone ? 'Volver a hacerlo' : 'Comenzar'}</button>
        </div>
      </div>

      ${(interests.length || aptitudes.length || topCareers.length) ? `
        <div class="test-summary">
          ${topCareers.length ? `
            <div class="test-summary-block">
              <span class="card-label">Carreras que podrían interesarte</span>
              <div class="ficha-tags">
                ${topCareers.map((career) => `<span class="ficha-tag">🎓 ${escapeHtml(career)}</span>`).join('')}
              </div>
            </div>
          ` : ''}
          ${interests.length ? `
            <div class="test-summary-block">
              <span class="card-label">Tus intereses</span>
              <div class="ficha-tags">
                ${interests.slice(0, 8).map((item) => `<span class="ficha-tag">${escapeHtml(item)}</span>`).join('')}
              </div>
            </div>
          ` : ''}
          ${aptitudes.length ? `
            <div class="test-summary-block">
              <span class="card-label">Tus aptitudes</span>
              <div class="ficha-tags">
                ${aptitudes.slice(0, 8).map((item) => `<span class="ficha-tag">${escapeHtml(item)}</span>`).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      ` : ''}
    </article>
  `;
}

function personalityScores(answers) {
  const sums = {};
  const counts = {};

  for (const question of personalityQuestions) {
    const index = answers[question.id];
    if (index == null) continue;
    const value = question.reverse ? 5 - index : index + 1;
    sums[question.dim] = (sums[question.dim] || 0) + value;
    counts[question.dim] = (counts[question.dim] || 0) + 1;
  }

  const scores = {};
  for (const dimension of Object.keys(personalityDimensionLabels)) {
    const count = counts[dimension] || 0;
    const sum = sums[dimension] || 0;
    scores[dimension] = count
      ? Math.max(0, Math.min(100, Math.round(((sum - count) / Math.max(1, count * 4)) * 100)))
      : 0;
  }
  return scores;
}

function vocationalResult(answers) {
  const tagSet = new Set();
  const selected = {};

  for (const step of vocationalSteps) {
    const labels = Array.isArray(answers[step.id]) ? answers[step.id] : [];
    selected[step.id] = labels;
    for (const label of labels) {
      const option = step.options.find((item) => item.label === label);
      for (const tag of option?.tags || []) tagSet.add(tag);
    }
  }

  const interests = [
    ...new Set([
      ...(answers.series || []),
      ...(answers.subjects || []),
      ...(answers.activities || [])
    ])
  ];
  const aptitudes = [...new Set(answers.aptitudes || [])];
  const workdays = [...new Set(answers.workdays || [])];
  const environment = [...new Set(answers.environment || [])];
  const values = [...new Set(answers.values || [])];
  const future = [...new Set(answers.future || [])];

  const tagFrequency = {};
  for (const career of careerCatalog) {
    for (const tag of career.tags) {
      tagFrequency[tag] = (tagFrequency[tag] || 0) + 1;
    }
  }

  const scored = careerCatalog
    .map((career) => {
      const matches = career.tags.filter((tag) => tagSet.has(tag));
      // Peso por especificidad: un tag compartido por muchas carreras
      // distingue menos que uno poco común. Así el score no se satura a 100%.
      const weight = matches.reduce((sum, tag) => sum + 1 / tagFrequency[tag], 0);
      return { name: career.name, matches, weight };
    })
    .filter((career) => career.matches.length > 0)
    .sort((a, b) => b.weight - a.weight || a.name.localeCompare(b.name));

  const top = scored.slice(0, 8);
  const maxWeight = top[0]?.weight || 1;
  const careerSuggestions = top.map((career) => ({
    name: career.name,
    score: Math.round((career.weight / maxWeight) * 100),
    matches: career.matches
  }));

  return {
    version: 1,
    completed_at: new Date().toISOString(),
    interests,
    aptitudes,
    workdays,
    environment,
    values,
    future,
    tags: [...tagSet],
    career_suggestions: careerSuggestions,
    career_choice: answers.career_choice || null
  };
}

function testTopDimensions(scores) {
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([key]) => key);
}

function testModalStepCount(active) {
  return active.kind === 'personality' ? personalityQuestions.length : vocationalSteps.length + 1;
}

function testModalCurrentQuestion(active) {
  if (active.kind === 'personality') {
    return personalityQuestions[active.step] || null;
  }
  return vocationalSteps[active.step] || null;
}

function testModalOptionsMarkup(active) {
  if (active.kind === 'personality') {
    const question = personalityQuestions[active.step];
    if (!question) return '';
    const selected = active.answers[question.id];

    return `
      <div class="test-scale">
        ${personalityScale.map((item, index) => `
          <button type="button" class="test-option ${selected === index ? 'selected' : ''}" data-test-option="${index}">
            <span aria-hidden="true">${item.emoji}</span>
            <strong>${escapeHtml(item.label)}</strong>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (active.step >= vocationalSteps.length) {
    const result = vocationalResult(active.answers);
    const options = result.career_suggestions.map((career) => career.name);
    const choice = active.answers.career_choice || '';

    return `
      <div class="test-career-grid">
        ${options.map((name) => `
          <button type="button" class="test-option ${choice === name ? 'selected' : ''}" data-test-option="${escapeHtml(name)}">
            <span aria-hidden="true">🎓</span>
            <strong>${escapeHtml(name)}</strong>
          </button>
        `).join('')}
        <button type="button" class="test-option ${choice === 'Aún no lo sé' ? 'selected' : ''}" data-test-option="Aún no lo sé">
          <span aria-hidden="true">🤔</span>
          <strong>Aún no lo sé</strong>
        </button>
      </div>
      ${options.length ? '<p class="hint">Estas carreras salen de tus intereses y aptitudes. Puedes elegir una o decir que aún no lo sabes.</p>' : ''}
    `;
  }

  const step = vocationalSteps[active.step];
  const selected = active.answers[step.id] || [];
  const max = step.id === 'values' ? 3 : null;

  return `
    <div class="test-choice-grid">
      ${step.options.map((option) => `
        <button type="button" class="test-option ${selected.includes(option.label) ? 'selected' : ''}" data-test-option="${escapeHtml(option.label)}">
          <span class="test-check" aria-hidden="true">${selected.includes(option.label) ? '✓' : '+'}</span>
          <strong>${escapeHtml(option.label)}</strong>
        </button>
      `).join('')}
    </div>
    <div class="test-choice-foot">
      <span class="pill">${selected.length} seleccionados${max ? ` · máximo ${max}` : ''}</span>
      <button type="button" class="btn-mini" data-test-clear ${selected.length ? '' : 'hidden'}>Limpiar selección</button>
    </div>
  `;
}

function testResultMarkup(active) {
  const result = active.result || {};
  const payload = active.kind === 'personality' ? result.personality : result.aptitude;
  const profile = state.dashboard?.profile || {};

  if (active.kind === 'personality') {
    const scores = payload?.scores || {};
    const top = testTopDimensions(scores);
    const topLabels = top.map((key) => personalityDimensionLabels[key]?.label).filter(Boolean);

    return `
      <div class="test-result">
        <div class="test-result-hero">
          <span class="test-result-emoji" aria-hidden="true">🧠</span>
          <div>
            <span class="card-label">Test completado</span>
            <h2>Tu perfil de personalidad</h2>
            <p class="muted">${topLabels.length ? `Tus rasgos más marcados son ${topLabels.join(' y ')}.` : 'Gracias por responder con honestidad.'}</p>
          </div>
        </div>

        <div class="test-score-list">
          ${Object.entries(personalityDimensionLabels).map(([key, meta]) => {
            const value = scores[key] ?? 0;
            return `
              <div class="test-score">
                <div class="test-score-head">
                  <span>${meta.emoji} ${escapeHtml(meta.label)}</span>
                  <strong>${value}%</strong>
                </div>
                <div class="ficha-bar" aria-hidden="true">
                  <div class="ficha-bar-fill" style="--bar-color:${value >= 70 ? 'var(--good)' : value >= 40 ? 'var(--brand)' : 'var(--amber)'};--bar-scale:${(value / 100).toFixed(3)}"></div>
                </div>
                <small>${escapeHtml(meta.copy)}</small>
              </div>
            `;
          }).join('')}
        </div>

        <div class="test-result-note">
          <strong>Tu profesor ya puede ver este resultado en tu ficha.</strong>
          <span>Puedes volver a hacer el test cuando quieras; se guardará la versión más reciente.</span>
        </div>

        <div class="test-result-actions">
          <button type="button" class="btn ghost" data-test-retry>Volver a hacerlo</button>
          <button type="button" class="btn primary" data-test-close>Cerrar</button>
        </div>
      </div>
    `;
  }

  const careers = Array.isArray(payload?.career_suggestions) ? payload.career_suggestions : [];
  const interests = Array.isArray(payload?.interests) ? payload.interests : [];
  const aptitudes = Array.isArray(payload?.aptitudes) ? payload.aptitudes : [];
  const choice = payload?.career_choice || profile.career_choice;

  return `
    <div class="test-result">
      <div class="test-result-hero">
        <span class="test-result-emoji" aria-hidden="true">🧭</span>
        <div>
          <span class="card-label">Test completado</span>
          <h2>Tu orientación vocacional</h2>
          <p class="muted">${choice ? `Elegiste ${escapeHtml(choice)} como una carrera que te llama la atención.` : 'Estas son las carreras que mejor combinan con tus respuestas.'}</p>
        </div>
      </div>

      ${careers.length ? `
        <div class="test-career-results">
          <span class="card-label">Carreras sugeridas</span>
          ${careers.map((career) => `
            <div class="test-career-row">
              <div>
                <strong>${escapeHtml(career.name)}</strong>
                <small>${(career.matches || []).map((tag) => escapeHtml(tag)).join(' · ') || 'Coincide con tu perfil'}</small>
              </div>
              <div class="test-career-score">
                <div class="ficha-bar" aria-hidden="true">
                  <div class="ficha-bar-fill" style="--bar-color:var(--brand-2);--bar-scale:${(Math.max(0, Math.min(100, career.score)) / 100).toFixed(3)}"></div>
                </div>
                <strong>${career.score}%</strong>
              </div>
            </div>
          `).join('')}
        </div>
      ` : '<p class="ficha-empty">Todavía no hay suficientes coincidencias. Puedes repetir el test eligiendo más intereses.</p>'}

      <div class="test-tag-columns">
        ${interests.length ? `
          <div class="test-summary-block">
            <span class="card-label">Intereses que elegiste</span>
            <div class="ficha-tags">${interests.map((item) => `<span class="ficha-tag">${escapeHtml(item)}</span>`).join('')}</div>
          </div>
        ` : ''}
        ${aptitudes.length ? `
          <div class="test-summary-block">
            <span class="card-label">Aptitudes que reconociste</span>
            <div class="ficha-tags">${aptitudes.map((item) => `<span class="ficha-tag">${escapeHtml(item)}</span>`).join('')}</div>
          </div>
        ` : ''}
      </div>

      <div class="test-result-note">
        <strong>Tu profesor ya puede ver estos intereses y carreras en tu ficha.</strong>
        <span>Puedes repetir el test si tus gustos cambian.</span>
      </div>

      <div class="test-result-actions">
        <button type="button" class="btn ghost" data-test-retry>Volver a hacerlo</button>
        <button type="button" class="btn primary" data-test-close>Cerrar</button>
      </div>
    </div>
  `;
}

function testModalCanContinue(active) {
  const total = testModalStepCount(active);
  const step = Math.min(active.step, total - 1);

  if (active.kind === 'personality') {
    const question = personalityQuestions[step];
    return question ? active.answers[question.id] != null : false;
  }

  if (step >= vocationalSteps.length) return Boolean(active.answers.career_choice);
  return (active.answers[vocationalSteps[step].id] || []).length > 0;
}

function testModalMarkup() {
  const active = state.activeTest;
  if (!active) return '';

  if (active.saved) {
    return `
      <div class="test-overlay" data-test-overlay>
        <section class="test-dialog" role="dialog" aria-modal="true" aria-labelledby="test-title">
          <button type="button" class="ficha-close" data-test-close aria-label="Cerrar test">✕</button>
          <div class="test-body">${testResultMarkup(active)}</div>
        </section>
      </div>
    `;
  }

  const total = testModalStepCount(active);
  const step = Math.min(active.step, total - 1);
  const progress = Math.round(((step + 1) / total) * 100);
  const question = testModalCurrentQuestion(active);
  const isCareerStep = active.kind === 'vocational' && step >= vocationalSteps.length;
  const title = active.kind === 'personality' ? 'Test de personalidad' : 'Test de orientación vocacional';
  const stepTitle = active.kind === 'personality' ? `Pregunta ${step + 1}` : (isCareerStep ? 'Tu carrera ideal' : vocationalSteps[step].title);
  const prompt = active.kind === 'personality' ? question.text : (isCareerStep ? '¿Cuál de estas carreras te llama más la atención?' : vocationalSteps[step].prompt);
  const help = active.kind === 'personality'
    ? 'Elige la opción que mejor te describa. No hay respuestas buenas o malas.'
    : (isCareerStep ? 'Puedes elegir una carrera o decir que aún no lo sabes.' : vocationalSteps[step].help);

  const canContinue = testModalCanContinue(active);

  return `
    <div class="test-overlay" data-test-overlay>
      <section class="test-dialog" role="dialog" aria-modal="true" aria-labelledby="test-title">
        <button type="button" class="ficha-close" data-test-close aria-label="Cerrar test">✕</button>

        <header class="test-header">
          <div>
            <span class="card-label">${escapeHtml(title)}</span>
            <h2 id="test-title">${escapeHtml(stepTitle)}</h2>
          </div>
          <span class="pill">${step + 1} / ${total}</span>
        </header>

        <div class="test-progress" aria-hidden="true">
          <div class="test-progress-fill" style="width:${progress}%"></div>
        </div>

        <div class="test-body">
          <h3 class="test-prompt">${escapeHtml(prompt)}</h3>
          <p class="test-help">${escapeHtml(help)}</p>
          ${testModalOptionsMarkup(active)}
          <div class="test-error" data-test-error hidden></div>
        </div>

        <footer class="test-footer">
          <button type="button" class="btn ghost" data-test-back ${step === 0 ? 'disabled' : ''}>← Atrás</button>
          <button type="button" class="btn primary" data-test-next aria-disabled="${canContinue ? 'false' : 'true'}" ${canContinue ? '' : 'data-pending="1"'}>
            ${step === total - 1 ? 'Guardar resultados' : 'Siguiente →'}
          </button>
        </footer>
      </section>
    </div>
  `;
}

function bindTestModalEvents() {
  const overlay = document.querySelector('[data-test-overlay]');
  if (!overlay) return;

  const active = state.activeTest;
  if (!active) return;

  const close = () => closeTestModal({ refresh: true });

  overlay.querySelectorAll('[data-test-close]').forEach((button) => {
    button.addEventListener('click', close);
  });

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) close();
  });

  state.activeTest.escHandler = trapDialogFocus(overlay, close);

  if (active.saved) {
    overlay.querySelectorAll('[data-test-retry]').forEach((button) => {
      button.addEventListener('click', () => {
        const kind = active.kind;
        closeTestModal({ silent: true });
        startStudentTest(kind);
      });
    });
    return;
  }

  const scrollDialogTop = () => {
    const dialog = overlay.querySelector('.test-dialog');
    if (dialog) dialog.scrollTop = 0;
  };

  const refreshFooterState = () => {
    const next = overlay.querySelector('[data-test-next]');
    if (!next) return;
    const ok = testModalCanContinue(active);
    next.setAttribute('aria-disabled', ok ? 'false' : 'true');
    if (ok) next.removeAttribute('data-pending');
    else next.setAttribute('data-pending', '1');
  };

  const refreshChoiceFoot = () => {
    const foot = overlay.querySelector('.test-choice-foot');
    if (!foot) return;
    const step = vocationalSteps[active.step];
    if (!step) return;
    const selected = Array.isArray(active.answers[step.id]) ? active.answers[step.id] : [];
    const max = step.id === 'values' ? 3 : null;
    const pill = foot.querySelector('.pill');
    if (pill) pill.textContent = `${selected.length} seleccionados${max ? ` · máximo ${max}` : ''}`;
    const clear = foot.querySelector('[data-test-clear]');
    if (clear) clear.hidden = selected.length === 0;
    refreshFooterState();
  };

  overlay.querySelectorAll('[data-test-option]').forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.testOption;
      const total = testModalStepCount(active);

      // Personalidad: una sola respuesta → avanza automáticamente.
      if (active.kind === 'personality') {
        const question = personalityQuestions[active.step];
        active.answers[question.id] = Number(value);

        if (active.step < total - 1) {
          active.step += 1;
          renderTestModal();
          scrollDialogTop();
        } else {
          saveStudentTest(null);
        }
        return;
      }

      // Carrera (último paso del vocacional): una sola elección → guarda.
      if (active.step >= vocationalSteps.length) {
        active.answers.career_choice = value;
        button.classList.add('selected');
        const errorBox = overlay.querySelector('[data-test-error]');
        if (errorBox) {
          errorBox.hidden = false;
          errorBox.textContent = 'Guardando tus resultados…';
        }
        saveStudentTest(null);
        return;
      }

      // Pasos de selección múltiple: actualiza en el sitio, sin recargar.
      const step = vocationalSteps[active.step];
      const current = Array.isArray(active.answers[step.id]) ? [...active.answers[step.id]] : [];
      const index = current.indexOf(value);
      const max = step.id === 'values' ? 3 : null;

      if (index >= 0) {
        current.splice(index, 1);
      } else if (!max || current.length < max) {
        current.push(value);
      }
      active.answers[step.id] = current;

      const nowSelected = current.includes(value);
      button.classList.toggle('selected', nowSelected);
      const check = button.querySelector('.test-check');
      if (check) check.textContent = nowSelected ? '✓' : '+';
      refreshChoiceFoot();
    });
  });

  const clearButton = overlay.querySelector('[data-test-clear]');
  if (clearButton) {
    clearButton.addEventListener('click', () => {
      const step = vocationalSteps[active.step];
      if (!step) return;
      active.answers[step.id] = [];
      overlay.querySelectorAll('[data-test-option].selected').forEach((button) => {
        button.classList.remove('selected');
        const check = button.querySelector('.test-check');
        if (check) check.textContent = '+';
      });
      refreshChoiceFoot();
    });
  }

  overlay.querySelector('[data-test-back]')?.addEventListener('click', () => {
    if (active.step > 0) {
      active.step -= 1;
      renderTestModal();
      scrollDialogTop();
    }
  });

  overlay.querySelector('[data-test-next]')?.addEventListener('click', async (event) => {
    if (!testModalCanContinue(active)) {
      const errorBox = overlay.querySelector('[data-test-error]');
      if (errorBox) {
        errorBox.hidden = false;
        errorBox.textContent = active.kind === 'personality'
          ? 'Elige una opción antes de continuar.'
          : 'Selecciona al menos una opción antes de continuar.';
      }
      return;
    }

    const total = testModalStepCount(active);
    if (active.step < total - 1) {
      active.step += 1;
      renderTestModal();
      return;
    }
    await saveStudentTest(event.currentTarget);
  });
}

function renderTestModal() {
  document.querySelectorAll('[data-test-overlay]').forEach((overlay) => overlay.remove());

  if (state.activeTest?.escHandler) {
    state.activeTest.escHandler();
    state.activeTest.escHandler = null;
  }

  const markup = testModalMarkup();
  if (!markup) {
    document.body.classList.remove('test-open');
    return;
  }

  document.body.insertAdjacentHTML('beforeend', markup);
  document.body.classList.add('test-open');
  bindTestModalEvents();

  requestAnimationFrame(() => {
    document.querySelector('[data-test-close]')?.focus();
  });
}

function startStudentTest(kind) {
  state.activeTest = {
    kind,
    step: 0,
    answers: {},
    saved: false,
    result: null,
    escHandler: null
  };
  renderTestModal();
}

function closeTestModal({ silent = false, refresh = false } = {}) {
  if (state.activeTest?.escHandler) {
    state.activeTest.escHandler();
  }
  state.activeTest = null;
  document.querySelectorAll('[data-test-overlay]').forEach((overlay) => overlay.remove());
  document.body.classList.remove('test-open');

  if (refresh && !silent) {
    renderDashboard();
  }
}

async function saveStudentTest(button) {
  const active = state.activeTest;
  if (!active || active.saving || button?.disabled) return;

  active.saving = true;

  const errorBox = document.querySelector('[data-test-error]');
  if (errorBox && button) {
    errorBox.hidden = true;
    errorBox.textContent = '';
  }

  let payload;
  if (active.kind === 'personality') {
    const scores = personalityScores(active.answers);
    payload = {
      version: 1,
      completed_at: new Date().toISOString(),
      scores,
      top: testTopDimensions(scores),
      answers: active.answers
    };
  } else {
    payload = vocationalResult(active.answers);
  }

  if (button) {
    button.disabled = true;
    button.textContent = 'Guardando…';
  }

  const { data, error } = await supabase.rpc('app_save_student_test', {
    p_kind: active.kind,
    p_payload: payload
  });

  if (error) {
    active.saving = false;
    if (button) {
      button.disabled = false;
      button.textContent = 'Guardar resultados';
    }
    if (errorBox) {
      errorBox.hidden = false;
      errorBox.textContent = error.message || 'No se pudieron guardar los resultados.';
    }
    return;
  }

  active.saved = true;
  active.result = data || {};
  active.savedAt = new Date().toISOString();

  if (state.dashboard) {
    state.dashboard.profile = state.dashboard.profile || {};
    if (active.kind === 'personality') {
      state.dashboard.profile.personality = payload;
    } else {
      state.dashboard.profile.aptitude = payload;
      state.dashboard.profile.interests = payload.interests;
      state.dashboard.profile.aptitudes = payload.aptitudes;
      state.dashboard.profile.strengths = payload.aptitudes;
      state.dashboard.profile.career_suggestions = payload.career_suggestions;
      if (payload.career_choice) state.dashboard.profile.career_choice = payload.career_choice;
    }
  }

  renderTestModal();
}

function guardianDashboardMarkup(data) {
  const privacy = data.privacy || {};
  const version = privacy.version || PRIVACY_DOCUMENT_VERSION;
  const url = privacy.url || '/privacidad.html';
  const children = data.children || [];
  const pending = data.pending || [];
  const hasConsent = children.length > 0;
  const linkedCount = children.length + pending.length;
  const statusLabel = !linkedCount ? 'Sin vínculos' : (pending.length ? 'Pendiente' : 'Aceptado');
  const statusClass = linkedCount && !pending.length ? 'success' : '';

  return `
    <article class="card wide privacy-gate">
      <div class="card-heading">
        <div>
          <span class="card-label">Privacidad</span>
          <h2>Aviso de privacidad ${escapeHtml(version)}</h2>
        </div>
        <span class="pill ${statusClass}">${statusLabel}</span>
      </div>
      ${linkedCount ? `
        <p>Para consultar la información de tus hijos, lee el aviso y confirma que lo entiendes. Sin ese consentimiento, la plataforma no muestra datos del alumno.</p>
      ` : `
        <p>Cuando la institución vincule a tus hijos, aparecerán aquí. Antes de mostrar sus datos deberás leer y aceptar el aviso de privacidad.</p>
      `}
      <div class="row">
        <a class="btn ghost" href="${escapeHtml(url)}" target="_blank" rel="noopener">Leer el aviso completo</a>
      </div>
      ${pending.length ? `
        <label class="checkbox-field">
          <input type="checkbox" data-consent-ack>
          <span>He leído y entiendo el <a href="${escapeHtml(url)}" target="_blank" rel="noopener">aviso de privacidad</a> ${escapeHtml(version)}.</span>
        </label>
        <ul class="data-list">
          ${pending.map((item) => `
            <li>
              <div>
                <strong>${escapeHtml(item.label)}</strong>
                <small>Sin consentimiento vigente. No se muestran sus datos.</small>
              </div>
              <button class="btn primary" data-consent-student="${escapeHtml(item.id)}" disabled>Aceptar y ver datos</button>
            </li>
          `).join('')}
        </ul>
        <p class="hint">Marca la casilla para habilitar el botón. El consentimiento se registra por alumno.</p>
      ` : linkedCount ? `
        <p class="hint">Consentimiento vigente. Puedes revocarlo cuando quieras desde la lista de tus hijos.</p>
      ` : ''}
    </article>

    ${hasConsent ? `
      <article class="card wide">
        <div class="card-heading">
          <div>
            <span class="card-label">Mis hijos</span>
            <h2>${countLabel(children.length, 'alumno vinculado', 'alumnos vinculados')}</h2>
          </div>
          <span class="pill">Solo lectura</span>
        </div>
        <ul class="data-list">
          ${children.map((child) => {
            const accepted = child.consent_accepted_at
              ? formatDate(String(child.consent_accepted_at).slice(0, 10))
              : '';

            return `
              <li>
                <div>
                  <strong>${escapeHtml(child.full_name)}</strong>
                  <small>${escapeHtml(child.student_code)} · ${escapeHtml(child.group_name)}${accepted ? ` · Consentimiento del ${escapeHtml(accepted)}` : ''}</small>
                </div>
                <button class="btn ghost" data-revoke-consent="${escapeHtml(child.id)}" data-revoke-name="${escapeHtml(child.full_name)}">Revocar consentimiento</button>
              </li>
            `;
          }).join('')}
        </ul>
        <p class="muted"><small>Si revocas el consentimiento, dejaremos de mostrar la información del alumno hasta que vuelvas a aceptar el aviso.</small></p>
      </article>
    ` : ''}

    ${hasConsent ? guardianAcademicsMarkup(data) : ''}

    ${hasConsent ? vocationalDashboardCard() : ''}

    ${hasConsent ? guardianPaymentsMarkup(data) : ''}
  `;
}

function guardianAcademicsMarkup(data) {
  const children = data.children || [];
  const academics = data.academics || new Map();

  return `
    <article class="card wide">
      <div class="card-heading">
        <div>
          <span class="card-label">Seguimiento</span>
          <h2>Avance, calificaciones y tareas</h2>
        </div>
        <span class="pill">Solo lectura</span>
      </div>
      <p class="muted"><small>Ves lo que el personal registra para tus hijos. No puedes editar nada desde aquí.</small></p>
      ${children.map((child) => guardianChildAcademicsMarkup(child, academics.get(child.id) || {})).join('')}
    </article>
  `;
}

function guardianChildAcademicsMarkup(child, academics) {
  const stats = academics.stats || {};
  const progress = academics.progress || [];
  const grades = academics.grades || [];
  const attendance = academics.attendance || [];
  const observations = academics.observations || [];
  const tasks = academics.tasks || [];
  const guidance = academics.guidance || {};

  const attendanceCounts = attendance.reduce((counts, row) => {
    counts[row.status] = (counts[row.status] || 0) + 1;
    return counts;
  }, {});
  const attendanceTotal = attendance.length;
  const attendanceRate = attendanceTotal
    ? Math.round((((attendanceCounts.present || 0) + (attendanceCounts.late || 0)) * 100) / attendanceTotal)
    : null;
  const completed = progress.filter((row) => row.status === 'completed' || row.status === 'mastered').length;
  const inProgress = progress.filter((row) => row.status === 'in_progress').length;
  const pendingTasks = tasks.filter((task) => !task.submission || task.submission.status === 'pending');

  const interests = Array.isArray(guidance.interests) ? guidance.interests : [];
  const aptitudes = Array.isArray(guidance.aptitudes) ? guidance.aptitudes : [];
  const strengths = Array.isArray(guidance.strengths) ? guidance.strengths : [];
  const careers = Array.isArray(guidance.career_suggestions)
    ? guidance.career_suggestions.map((career) => (typeof career === 'string' ? career : career?.name)).filter(Boolean)
    : [];
  const hasGuidance = interests.length || aptitudes.length || strengths.length || careers.length || guidance.career_choice;

  const taskStatusLabel = (task) => {
    if (!task.submission) return 'Sin registrar';
    return { pending: 'Pendiente', submitted: 'Entregada', late: 'Entregada tarde' }[task.submission.status] || 'Pendiente';
  };

  const attendanceLabel = (status) => ({
    present: 'Asistencia',
    late: 'Retardo',
    excused: 'Justificado',
    absent: 'Falta'
  }[status] || status);

  return `
    <section class="guardian-child">
      <div class="guardian-child-head">
        <div>
          <h3>${escapeHtml(child.full_name)}</h3>
          <small>${escapeHtml(child.student_code)} · ${escapeHtml(child.group_name)}</small>
        </div>
        <span class="pill">Solo lectura</span>
      </div>

      <div class="guardian-grid">
        <div class="guardian-block">
          <h4>Avance <span class="guardian-ro">Solo lectura</span></h4>
          <div class="guardian-chips">
            <span class="hero-chip">🎯 ${completed} ${completed === 1 ? 'unidad completada' : 'unidades completadas'}</span>
            <span class="hero-chip">📚 ${inProgress} en curso</span>
            <span class="hero-chip">⚡ ${Number(stats.xp_total || 0)} XP</span>
          </div>
          ${progress.length ? `
            <ul class="data-list compact">
              ${progress.slice(0, 6).map((row) => `
                <li>
                  <div>
                    <strong>${escapeHtml(row.unit_title)}</strong>
                    <small>${escapeHtml(row.subject_name || 'Materia')} · ${escapeHtml(progressLabels[row.status] || row.status)}${row.best_accuracy != null ? ` · ${Math.round(row.best_accuracy)}%` : ''}</small>
                  </div>
                </li>
              `).join('')}
            </ul>
          ` : '<p class="empty-state">Todavía no hay avance registrado.</p>'}
        </div>

        <div class="guardian-block">
          <h4>Calificaciones visibles <span class="guardian-ro">Solo lectura</span></h4>
          ${grades.length ? `
            <ul class="data-list compact">
              ${grades.slice(0, 8).map((row) => `
                <li>
                  <div>
                    <strong>${escapeHtml(row.assessment_name)}</strong>
                    <small>${escapeHtml(row.subject_name || 'Materia')}${row.assessment_date ? ` · ${escapeHtml(formatDate(row.assessment_date))}` : ''}</small>
                  </div>
                  <span class="pill ${row.score != null ? 'success' : ''}">${row.score != null ? `${row.score}/${row.max_score ?? '—'}` : 'Pendiente'}</span>
                </li>
              `).join('')}
            </ul>
          ` : '<p class="empty-state">Aún no hay calificaciones marcadas como visibles para la familia.</p>'}
        </div>

        <div class="guardian-block">
          <h4>Asistencia <span class="guardian-ro">Solo lectura</span></h4>
          ${attendanceTotal ? `
            <div class="guardian-chips">
              <span class="hero-chip">✅ ${attendanceRate}% de asistencia</span>
              ${Object.entries(attendanceCounts).map(([status, count]) => `<span class="hero-chip">${escapeHtml(attendanceLabel(status))}: ${count}</span>`).join('')}
            </div>
            <ul class="data-list compact">
              ${attendance.slice(0, 6).map((row) => `
                <li>
                  <div>
                    <strong>${row.session_date ? escapeHtml(formatDate(row.session_date)) : 'Sesión'}</strong>
                    <small>${escapeHtml(row.topic || 'Sin tema registrado')}${row.minutes_late ? ` · ${row.minutes_late} min tarde` : ''}</small>
                  </div>
                  <span class="pill ${row.status === 'absent' ? 'pill-amber' : ''}">${escapeHtml(attendanceLabel(row.status))}</span>
                </li>
              `).join('')}
            </ul>
          ` : '<p class="empty-state">Aún no hay registros de asistencia.</p>'}
        </div>

        <div class="guardian-block">
          <h4>Tareas <span class="guardian-ro">Solo lectura</span></h4>
          ${tasks.length ? `
            <div class="guardian-chips">
              <span class="hero-chip">📝 ${pendingTasks.length} pendientes</span>
            </div>
            <ul class="data-list compact">
              ${tasks.slice(0, 6).map((task) => `
                <li>
                  <div>
                    <strong>${escapeHtml(task.title)}</strong>
                    <small>${escapeHtml(task.subject_name || 'Materia')}${task.due_at ? ` · entrega ${escapeHtml(formatDate(String(task.due_at).slice(0, 10)))}` : ''}</small>
                  </div>
                  <span class="pill ${task.submission?.status === 'submitted' ? 'success' : task.submission?.status === 'late' ? 'pill-amber' : ''}">${escapeHtml(taskStatusLabel(task))}${task.submission?.score != null ? ` · ${task.submission.score}/${task.max_score ?? '—'}` : ''}</span>
                </li>
              `).join('')}
            </ul>
          ` : '<p class="empty-state">Aún no hay tareas asignadas.</p>'}
        </div>

        <div class="guardian-block wide">
          <h4>Observaciones para la familia <span class="guardian-ro">Solo lectura</span></h4>
          ${observations.length ? `
            <ul class="data-list compact">
              ${observations.slice(0, 6).map((row) => `
                <li>
                  <div>
                    <strong>${escapeHtml(row.category || 'Observación')}</strong>
                    <small>${escapeHtml(formatDate(String(row.created_at).slice(0, 10)))}</small>
                    <p>${escapeHtml(row.body)}</p>
                  </div>
                </li>
              `).join('')}
            </ul>
          ` : '<p class="empty-state">No hay observaciones visibles para la familia.</p>'}
        </div>

        <div class="guardian-block wide">
          <h4>Orientación vocacional <span class="guardian-ro">Solo lectura</span></h4>
          <p class="hint">Resumen orientativo, no diagnóstico. Las notas internas de orientación quedan reservadas al personal docente.</p>
          ${hasGuidance ? `
            ${guidance.career_choice ? `<p><strong>Carrera de interés:</strong> ${escapeHtml(guidance.career_choice)}</p>` : ''}
            ${interests.length ? `<p><strong>Intereses:</strong> ${interests.map((item) => escapeHtml(item)).join(' · ')}</p>` : ''}
            ${aptitudes.length ? `<p><strong>Aptitudes:</strong> ${aptitudes.map((item) => escapeHtml(item)).join(' · ')}</p>` : ''}
            ${strengths.length ? `<p><strong>Fortalezas:</strong> ${strengths.map((item) => escapeHtml(item)).join(' · ')}</p>` : ''}
            ${careers.length ? `<p><strong>Carreras sugeridas:</strong> ${careers.slice(0, 6).map((item) => escapeHtml(item)).join(' · ')}</p>` : ''}
          ` : '<p class="empty-state">El alumno todavía no ha completado los test de orientación.</p>'}
        </div>
      </div>
    </section>
  `;
}

function guardianPaymentsMarkup(data) {
  const billing = data.billingByStudent || new Map();
  const billingStatus = data.billingStatusByStudent || new Map();

  return `
    <article class="card wide">
      <div class="card-heading">
        <div>
          <span class="card-label">Cuentas</span>
          <h2>Plan y pagos de tus hijos</h2>
        </div>
        <span class="pill">Solo lectura</span>
      </div>
      ${data.children.map((child) => {
        const planRow = billing.get(child.id) || {};
        const statusRow = billingStatus.get(child.id) || {};
        const plan = planRow.plan || statusRow.plan || 'mensual';
        const total = paymentsTotal(child.id, data.payments);
        const last = paymentsLast(child.id, data.payments);
        const recent = paymentsOf(child.id, data.payments)
          .slice()
          .sort((a, b) => String(b.paid_at).localeCompare(String(a.paid_at)))
          .slice(0, 3);
        const period = statusRow.period_start
          ? { start: statusRow.period_start, end: statusRow.period_end }
          : billingPeriod(plan);
        const balance = statusRow.balance != null ? Number(statusRow.balance) : null;
        const balanceTone = balance == null ? 'is-none' : balance > 0 ? 'is-debt' : balance < 0 ? 'is-credit' : 'is-even';
        const balanceLabel = balance == null ? 'Sin datos' : balance > 0 ? 'Por pagar' : balance < 0 ? 'A favor' : 'Al corriente';

        return `
          <div class="guardian-pay">
            <div class="guardian-pay-head">
              <div>
                <strong>${escapeHtml(child.full_name)}</strong>
                <small>${escapeHtml(child.student_code)}</small>
              </div>
              <div class="pay-cells">
                <span class="pill">${escapeHtml(paymentPlanLabels[plan] || plan)}${planRow.fee ? ` · ${money(planRow.fee)}` : ''}</span>
                ${statusRow.status ? `<span class="pill ${statusRow.status === 'al corriente' || statusRow.status === 'beca' ? 'success' : 'pill-amber'}">${escapeHtml(billingStatusLabel(statusRow.status))}</span>` : ''}
                <span class="pill ${total > 0 ? 'success' : ''}">Pagado: ${money(total)}</span>
                ${last ? `<span class="pill">Último pago: ${escapeHtml(formatDate(String(last.paid_at).slice(0, 10)))}</span>` : '<span class="pill">Sin pagos registrados</span>'}
              </div>
            </div>
            <p class="muted pay-card-period"><small>📆 Periodo: ${period && period.start ? `${escapeHtml(formatDate(period.start))} – ${escapeHtml(formatDate(period.end))}` : 'Sin periodo definido'}</small></p>
            <div class="pay-balance pay-balance-compact ${balanceTone}">
              <div>
                <span class="card-label">Saldo del periodo</span>
                <strong>${balance == null ? '—' : money(Math.abs(balance))}</strong>
              </div>
              <span class="pay-balance-tag">${balanceLabel}</span>
            </div>
            <p class="muted"><small>Total histórico registrado: ${money(total)} · Los pagos anulados no se contabilizan.</small></p>
            ${recent.length ? `
              <ul class="data-list">
                ${recent.map((payment) => `
                  <li>
                    <div>
                      <strong>${money(payment.amount)}${payment.receipt_no ? ` · ${escapeHtml(payment.receipt_no)}` : ''}</strong>
                      <small>${escapeHtml(formatDate(String(payment.paid_at).slice(0, 10)))} · ${escapeHtml(paymentMethodLabels[payment.method] || payment.method)}${payment.period_start ? ` · ${escapeHtml(formatDate(payment.period_start))}–${escapeHtml(formatDate(payment.period_end))}` : ''}${payment.status === 'voided' ? ' · Anulado' : ''}</small>
                    </div>
                    <div class="pay-history-actions">
                      <span class="pill ${payment.status === 'voided' ? 'pill-amber' : 'success'}">${escapeHtml(paymentStatusLabel(payment.status))}</span>
                      <button class="btn ghost" data-receipt-payment="${escapeHtml(payment.id)}" aria-label="Descargar recibo ${escapeHtml(payment.receipt_no || payment.id)}">Recibo</button>
                    </div>
                  </li>
                `).join('')}
              </ul>
            ` : ''}
            ${planRow.notes ? `<p class="muted"><small>📝 ${escapeHtml(planRow.notes)}</small></p>` : ''}
            <p class="muted"><small>¿Algo no cuadra? Escribe a la institución para revisar tu estado de cuenta.</small></p>
          </div>
        `;
      }).join('')}
    </article>
  `;
}

function dashboardDataMarkup(profile) {
  if (state.dashboardError) {
    return `
      <article class="card wide">
        <span class="card-label">Panel</span>
        <h2>No se pudo cargar</h2>
        <p>${escapeHtml(state.dashboardError)}</p>
      </article>
    `;
  }

  if (!state.dashboard) {
    return `
      <article class="card wide">
        <span class="card-label">Panel</span>
        <h2>Cargando datos…</h2>
        <p>Estamos consultando tu grupo y tu avance.</p>
      </article>
    `;
  }

  if (state.dashboard.kind === 'admin') return adminDashboardMarkup(state.dashboard);
  if (state.dashboard.kind === 'teacher') return staffShellMarkup(state.dashboard);
  if (state.dashboard.kind === 'guardian') return guardianDashboardMarkup(state.dashboard);
  return studentDashboardMarkup(state.dashboard);
}

function dashboardMarkup(profile) {
  // Para el personal, el panel del staff ES el dashboard completo:
  // un solo header, la barra lateral de página y el contenido por sección.
  if (profile.role === 'admin' || profile.role === 'teacher') {
    return staffShellMarkup(state.dashboard);
  }

  // El panel del alumno ya tiene su propio hero y encabezado. Evitamos
  // duplicar el saludo genérico y las tarjetas de conexión/rol.
  if (profile.role === 'student') {
    return `
      <div class="shell">
        ${headerMarkup()}
        <main id="main-content" tabindex="-1" class="dashboard">
          ${alertMarkup()}
          <div class="dashboard-data dashboard-data-solo">
            ${dashboardDataMarkup(profile)}
          </div>
          <div class="row end">
            <button class="btn ghost" id="logout-btn">Cerrar sesión</button>
          </div>
        </main>
        ${privacyFooterMarkup()}
      </div>
    `;
  }

  const role = roleLabels[profile.role] || 'Usuario';
  const name = profile.full_name || profile.username || profile.email || 'Sin nombre';
  const identifier = profile.username
    ? `@${profile.username}`
    : profile.email || 'Sin identificador';

  return `
    <div class="shell">
      ${headerMarkup()}
      <main id="main-content" tabindex="-1" class="dashboard">
        <section class="welcome">
          <div>
            <span class="kicker">Sesión activa</span>
            <h1>Hola, ${escapeHtml(name.split(' ')[0])}</h1>
            <p class="muted">${escapeHtml(roleCopy[profile.role] || 'Tu cuenta está conectada.')}</p>
          </div>
          <div class="identity">
            <span class="avatar">${escapeHtml(name.slice(0, 1).toUpperCase())}</span>
            <div>
              <strong>${escapeHtml(name)}</strong>
              <small>${escapeHtml(role)} · ${escapeHtml(identifier)}</small>
            </div>
          </div>
        </section>

        ${alertMarkup()}

        <div class="grid">
          <article class="card">
            <span class="card-label">Conexión</span>
            <h2>Supabase conectado</h2>
            <p>La sesión y el perfil se cargaron desde la base. Entorno: <strong>${escapeHtml(appEnv)}</strong>.</p>
            <span class="pill success">Operativo</span>
          </article>

          <article class="card">
            <span class="card-label">Rol</span>
            <h2>${escapeHtml(role)}</h2>
            <p>${escapeHtml(roleCopy[profile.role] || '')}</p>
            <span class="pill">${escapeHtml(profile.role)}</span>
          </article>
        </div>

        <div class="dashboard-data">
          ${dashboardDataMarkup(profile)}
        </div>

        <div class="row end">
          <button class="btn ghost" id="logout-btn">Cerrar sesión</button>
        </div>
      </main>
      ${privacyFooterMarkup()}
    </div>
  `;
}

// FUN-09: la misma interfaz para todos los listados: total, ventana visible
// y controles con aria-label para lectores de pantalla.
function paginationMarkup({ total, page, target, pageSize = PAGE_SIZE }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), pages);
  const from = total ? (current - 1) * pageSize + 1 : 0;
  const to = Math.min(current * pageSize, total);

  return `
    <div class="pagination" aria-label="Paginación">
      <span>Mostrando ${to - from + 1} de ${total} · filas ${from}–${to}</span>
      <div class="row">
        <button class="btn-mini" data-pagination="${escapeHtml(target)}" data-page="${current - 1}" ${current <= 1 ? 'disabled' : ''} aria-label="Página anterior">← Anterior</button>
        <span aria-live="polite">Página ${current} de ${pages}</span>
        <button class="btn-mini" data-pagination="${escapeHtml(target)}" data-page="${current + 1}" ${current >= pages ? 'disabled' : ''} aria-label="Página siguiente">Siguiente →</button>
      </div>
    </div>
  `;
}

function textBlock(value) {
  return escapeHtml(value).replaceAll('\n', '<br>');
}

function progressText(progress) {
  return progressLabels[progress?.status] || 'Sin empezar';
}

function optionClass(index, result) {
  if (!result) return '';
  if (index === result.correct_index) return 'correct';
  if (index === result.selected_index && !result.is_correct) return 'incorrect';
  return '';
}

function questionMarkup(question, result, attributes) {
  const options = Array.isArray(question.options) ? question.options : [];
  const answerAttributes = attributes.exerciseKey
    ? `data-answer-kind="exercise" data-answer-key="${escapeHtml(attributes.exerciseKey)}"`
    : `data-answer-kind="quiz" data-answer-part="${escapeHtml(attributes.part)}" data-answer-key="${escapeHtml(attributes.questionKey)}"`;
  const resultKey = attributes.exerciseKey
    ? `exercise:${attributes.exerciseKey}`
    : `quiz:${attributes.part}:${attributes.questionKey}`;
  const readOnly = attributes.disabled || Boolean(state.unitView?.preview);

  return `
    <article class="card wide question-card">
      <span class="card-label">${escapeHtml(attributes.title || 'Pregunta')}</span>
      <h2>${escapeHtml(question.prompt || 'Pregunta')}</h2>
      <div class="options">
        ${options.map((option, index) => `
          <button class="option-btn ${optionClass(index, result)}"
            ${answerAttributes}
            data-answer-index="${index}"
            ${readOnly ? 'disabled' : ''}>
            ${escapeHtml(option)}
          </button>
        `).join('')}
      </div>
      ${result ? `
        <div class="answer-box ${result.is_correct ? 'correct' : 'incorrect'}">
          <strong>${result.is_correct ? 'Correcto' : 'Todavía no'}</strong>
          ${result.explanation ? `<p>${escapeHtml(result.explanation)}</p>` : ''}
          <div class="answer-foot">
            <small>Intento ${result.attempt_no || 1}</small>
            <button class="btn-mini" data-retry-question="${escapeHtml(resultKey)}">↺ Reintentar</button>
          </div>
        </div>
      ` : ''}
    </article>
  `;
}

function sectionMarkup(section, results) {
  const key = String(section.key || '');

  if (section.type === 'exercise') {
    return questionMarkup(section, results[`exercise:${key}`], {
      title: 'Ejercicio',
      exerciseKey: key
    });
  }

  const type = section.type === 'example' ? 'Ejemplo' : 'Lección';

  return `
    <article class="card wide unit-section">
      <span class="card-label">${type}</span>
      <h2>${escapeHtml(section.title || 'Sección')}</h2>
      <p class="unit-body">${textBlock(section.body || '')}</p>
    </article>
  `;
}

function flashcardMarkup(exercise, result) {
  const key = String(exercise.key || '');
  const answered = Boolean(result);
  const preview = Boolean(state.unitView?.preview);

  return `
    <article class="card wide question-card">
      <span class="card-label">Ejercicio ${escapeHtml(key.replace('ej-', ''))}</span>
      <h2>${escapeHtml(exercise.prompt || 'Ejercicio')}</h2>
      ${exercise.figure ? `<div class="figure">${escapeHtml(exercise.figure)}</div>` : ''}
      <button class="btn ghost reveal-btn" data-reveal="${escapeHtml(key)}">Ver respuesta</button>
      <div class="flashcard-answer hidden" data-flashcard-answer="${escapeHtml(key)}">
        <p class="unit-body"><strong>Respuesta:</strong> ${escapeHtml(exercise.answer || '')}</p>
        ${(exercise.steps || []).length ? `
          <ol class="steps">
            ${exercise.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
          </ol>
        ` : ''}
        ${(exercise.acceptedAnswers || []).length ? `
          <p class="muted"><small>También vale: ${exercise.acceptedAnswers.map(escapeHtml).join(' · ')}</small></p>
        ` : ''}
        ${preview ? '' : `
          <div class="row">
            <button class="btn primary" data-answer-kind="flashcard"
              data-answer-key="${escapeHtml(key)}" data-answer-text="${escapeHtml(exercise.answer)}"
              ${answered ? 'disabled' : ''}>Lo acerté</button>
            <button class="btn ghost" data-answer-kind="flashcard"
              data-answer-key="${escapeHtml(key)}" data-answer-text="x"
              ${answered ? 'disabled' : ''}>Todavía no</button>
          </div>
        `}
      </div>
      ${result ? `
        <div class="answer-box ${result.is_correct ? 'correct' : 'incorrect'}">
          <strong>${result.is_correct ? 'Correcto' : 'Todavía no'}</strong>
          ${result.explanation ? `<p>${escapeHtml(result.explanation)}</p>` : ''}
          <small>Intento ${result.attempt_no || 1}</small>
        </div>
      ` : ''}
    </article>
  `;
}

function unitSectionHead(icon, label, title) {
  return `
    <div class="unit-ref-head">
      <span class="unit-ref-icon" aria-hidden="true">${icon}</span>
      <div>
        <span class="card-label">${escapeHtml(label)}</span>
        <h2>${escapeHtml(title)}</h2>
      </div>
    </div>
  `;
}

// Secciones de contenido estilo campus-compass (UnitLesson).
function unitContentSections(content) {
  const theory = Array.isArray(content.theory) ? content.theory : [];
  const guides = Array.isArray(content.guides) ? content.guides : [];
  const examples = Array.isArray(content.examples) ? content.examples : [];
  const mistakes = Array.isArray(content.commonMistakes) ? content.commonMistakes : [];
  const exercises = Array.isArray(content.exercises) ? content.exercises : [];
  const chapter = content.chapter && typeof content.chapter === 'object' ? content.chapter : null;
  const hook = content.unit?.hook || '';
  const truco = content.unit?.truco || '';
  const sections = [];

  const intro = chapter?.intro;
  const llave = chapter?.llave;
  if (hook || intro || llave) {
    sections.push({
      id: 'unit-empezar',
      icon: '💡',
      label: 'Para empezar',
      title: intro?.t || 'Antes de empezar',
      html: `
        ${hook ? `
          <div class="unit-intro-panel">
            <p class="unit-intro-text">${textBlock(hook)}</p>
            ${intro?.items?.length ? `
              <div class="unit-intro-items">
                ${intro.items.map((item) => `<span class="pill info">${escapeHtml(String(item))}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        ` : ''}
        ${!hook && intro?.p1 ? `<p class="unit-body">${textBlock(intro.p1)}</p>` : ''}
        ${!hook && intro?.p2 ? `<p class="unit-body">${textBlock(intro.p2)}</p>` : ''}
        ${!hook && intro?.items?.length ? `
          <ul class="steps">
            ${intro.items.map((item) => `<li>${escapeHtml(String(item))}</li>`).join('')}
          </ul>
        ` : ''}
        ${llave ? `
          <div class="unit-key-question">
            <span class="unit-key-prompt">${escapeHtml(llave.p || 'Pregunta clave')}</span>
            <p class="unit-key-q">“${escapeHtml(llave.q || '')}”</p>
            ${llave.nota ? `<p class="unit-key-note">${escapeHtml(llave.nota)}</p>` : ''}
          </div>
        ` : ''}
      `
    });
  }

  const bloques = chapter?.bloques || [];
  if (theory.length || bloques.length) {
    sections.push({
      id: 'unit-teoria',
      icon: '📘',
      label: 'Aprende paso a paso',
      title: 'Teoría esencial',
      html: `
        ${theory.length ? `
          <div class="unit-theory-grid">
            ${theory.map((item, index) => {
              const theoryItem = typeof item === 'string'
                ? { title: `Idea ${index + 1}`, body: item }
                : { title: item.title || `Idea ${index + 1}`, body: item.body || item.text || '' };
              return `
                <article class="unit-paso-card">
                  <span class="unit-paso-label mono">PASO ${String(index + 1).padStart(2, '0')}</span>
                  <h3>${escapeHtml(theoryItem.title)}</h3>
                  <p>${textBlock(theoryItem.body)}</p>
                </article>
              `;
            }).join('')}
          </div>
        ` : ''}
        ${bloques.map((bloque) => `
          <div class="unit-block-sub">
            <h3 class="unit-sub-title">${escapeHtml(bloque.nombre || 'Bloque')}</h3>
            ${bloque.intro ? `<p class="unit-body">${textBlock(bloque.intro)}</p>` : ''}
            <div class="unit-block-cards">
              ${(bloque.cards || []).map((card) => `
                <article class="unit-block-card">
                  <div class="unit-block-card-head">
                    ${card.emoji ? `<span class="unit-card-emoji" aria-hidden="true">${escapeHtml(card.emoji)}</span>` : ''}
                    <div>
                      <h4>${escapeHtml(card.titulo || card.title || '')}</h4>
                      ${card.color ? `<span class="muted"><small>${escapeHtml(card.color)}</small></span>` : ''}
                    </div>
                  </div>
                  ${card.hace || card.description ? `<p>${textBlock(card.hace || card.description)}</p>` : ''}
                  ${card.pista || card.hint ? `<p class="unit-card-hint">${escapeHtml(card.pista || card.hint)}</p>` : ''}
                  ${card.muestra ? `
                    <p class="unit-card-muestra">${escapeHtml(card.muestra)}</p>
                  ` : ''}
                  ${(card.ejemplos || []).length ? `
                    <ul class="unit-card-ejemplos">
                      ${card.ejemplos.map((example) => `<li>✓ ${escapeHtml(String(example))}</li>`).join('')}
                    </ul>
                  ` : ''}
                </article>
              `).join('')}
            </div>
          </div>
        `).join('')}
      `
    });
  }

  const mapa = chapter?.mapa || [];
  if (mapa.length) {
    sections.push({
      id: 'unit-mapa',
      icon: '🕸️',
      label: 'Esquema visual',
      title: 'Mapa mental para recordar',
      html: `
        <div class="unit-map-grid">
          ${mapa.map((map) => `
            <article class="unit-map-card">
              <div class="unit-map-title">${escapeHtml(map.t || 'Mapa')}</div>
              <div class="unit-map-nodes">
                ${(map.r || []).map((pair) => {
                  const question = Array.isArray(pair) ? pair[0] : String(pair);
                  const answer = Array.isArray(pair) ? pair[1] : '';
                  return `
                    <div class="unit-map-node">
                      <span class="unit-map-q">${escapeHtml(String(question))}</span>
                      <span class="unit-map-arrow" aria-hidden="true">→</span>
                      <span class="unit-map-a">${escapeHtml(String(answer))}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            </article>
          `).join('')}
        </div>
      `
    });
  }

  if (examples.length) {
    sections.push({
      id: 'unit-ejemplos',
      icon: '🎯',
      label: 'Observa el procedimiento',
      title: 'Ejemplos resueltos',
      html: `
        <div class="unit-example-list">
          ${examples.map((example, index) => `
            <article class="unit-example-card">
              <div class="unit-example-head">
                <span class="mono muted">EJEMPLO ${index + 1}</span>
                <strong>${escapeHtml(example.prompt || 'Ejemplo')}</strong>
              </div>
              <div class="unit-example-body">
                <ol class="unit-example-steps">
                  ${(example.steps || []).map((step) => `<li>${escapeHtml(String(step))}</li>`).join('')}
                </ol>
                ${example.result ? `
                  <div class="unit-example-result">✓ ${escapeHtml(example.result)}</div>
                ` : ''}
              </div>
            </article>
          `).join('')}
        </div>
      `
    });
  }

  const trucos = chapter?.trucos;
  const tablas = [];
  if (trucos?.columnas?.length) tablas.push({ title: trucos.columnas, rows: trucos.filas });
  if (trucos?.modos_columnas?.length) tablas.push({ title: trucos.modos_columnas, rows: trucos.modos_filas });
  if (truco || (trucos && (tablas.length || trucos.formula?.length || trucos.ojo?.length))) {
    sections.push({
      id: 'unit-trucos',
      icon: '🧠',
      label: 'Compara y diferencia',
      title: trucos?.ojo_t || 'Trucos para el examen',
      html: `
        ${truco ? `<div class="unit-intro-panel"><p class="unit-intro-text">${textBlock(truco)}</p></div>` : ''}
        ${tablas.map((tabla) => `
          <div class="unit-tips-table-wrap">
            <table class="unit-tips-table">
              <thead><tr>${(tabla.title || []).map((column) => `<th>${escapeHtml(String(column))}</th>`).join('')}</tr></thead>
              <tbody>
                ${(tabla.rows || []).map((row) => `
                  <tr>${(row || []).map((cell, index) => `<td class="${index === 0 ? 'strong-cell' : ''}">${escapeHtml(String(cell))}</td>`).join('')}</tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `).join('')}
        ${(trucos?.formula || []).length ? `
          <div class="unit-card-pills" style="margin-top:12px">
            ${trucos.formula.map((formula) => `<span class="pill info">${escapeHtml(String(formula))}</span>`).join('')}
          </div>
        ` : ''}
        ${(trucos?.ojo || []).length ? `
          <div class="unit-ojos-grid">
            ${trucos.ojo.map((item) => `
              <article class="unit-ojo-card">
                <strong>${escapeHtml(item.f || '')}</strong>
                <p>${escapeHtml(item.ej || '')}</p>
              </article>
            `).join('')}
          </div>
        ` : ''}
      `
    });
  }

  if (guides.length || exercises.length) {
    sections.push({
      id: 'unit-practica',
      icon: '✍️',
      label: 'Aplica lo aprendido',
      title: 'Práctica guiada',
      html: `
        ${guides.length ? `
          <ul class="unit-guides-grid">
            ${guides.map((guide) => `
              <li><span aria-hidden="true">📋</span> ${escapeHtml(typeof guide === 'string' ? guide : (guide.body || guide.text || ''))}</li>
            `).join('')}
          </ul>
        ` : ''}
        ${exercises.map((exercise) => flashcardMarkup(exercise, state.unitResults[`exercise:${exercise.key}`])).join('')}
      `
    });
  }

  if (mistakes.length) {
    sections.push({
      id: 'unit-errores',
      icon: '⚠️',
      label: 'Antes de terminar',
      title: 'Errores comunes que debes evitar',
      html: `
        <div class="unit-mistake-grid">
          ${mistakes.map((mistake) => `
            <article class="unit-mistake-card">
              <h3>${escapeHtml(mistake.title || 'Cuidado')}</h3>
              <p>${textBlock(mistake.detail || '')}</p>
            </article>
          `).join('')}
        </div>
      `
    });
  }

  return sections;
}

function quizBlockMarkup(content, results) {
  const quiz = Array.isArray(content.quiz) ? content.quiz : [];
  const reto = content.reto && typeof content.reto === 'object' ? content.reto : null;

  return ['capitulo', 'tipo', 'reto'].map((part) => {
    const label = quizPartLabels[part] || 'Quiz';
    const questions = part === 'reto'
      ? (reto ? [reto] : [])
      : quiz.filter((question) => (question.part || 'tipo') === part);
    if (!questions.length) return '';

    return `
      <div class="unit-quiz-part">
        <h3 class="unit-sub-title">${escapeHtml(label)}</h3>
        <div class="unit-content-grid">
          ${questions.map((question) => {
            const key = String(question.key || '');
            return questionMarkup(question, results[`quiz:${part}:${key}`], {
              title: label,
              part,
              questionKey: key
            });
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function unitMarkup(unitView) {
  if (!unitView) return '';

  if (unitView.loading) {
    return `
      <div class="shell">
        ${headerMarkup()}
        <main id="main-content" tabindex="-1" class="dashboard unit-page">
          <div class="unit-topbar">
            <button class="btn ghost" id="back-btn" type="button">← Volver a mis unidades</button>
            <span class="unit-topbar-note">Cargando contenido</span>
          </div>
          <header class="unit-hero" style="--unit-accent:var(--brand)">
            <div class="unit-hero-grid">
              <div class="unit-hero-copy">
                <span class="kicker">Unidad activa</span>
                <h1>Abriendo unidad…</h1>
                <p class="unit-hero-objective">Estamos cargando el contenido y tu avance.</p>
              </div>
            </div>
          </header>
          <div class="unit-block unit-loading">
            <div class="spinner" aria-hidden="true"></div>
            <p>Cargando…</p>
          </div>
        </main>
      </div>
    `;
  }

  const assignment = unitView.assignment || {};
  const unit = unitView.unit || {};
  const content = unitView.version?.content || {};
  const preview = Boolean(unitView.preview);
  const hasSections = Array.isArray(content.sections) && content.sections.length > 0;
  const progress = unitView.progress;
  const isDone = progress?.status === 'completed' || progress?.status === 'mastered';
  const objective = Array.isArray(content.unit?.objective)
    ? content.unit.objective[0]
    : (content.unit?.objective || '');
  const estimated = unit?.estimated_minutes || content.unit?.estimatedMinutes;
  const subject = unit?.subject_name || content.unit?.subjectKey || 'Materia';
  const accent = subjectColor(subject);
  const statusLabel = progressText(progress);
  const initial = String(unit?.title || subject || 'U').trim().slice(0, 1).toUpperCase();
  const canComplete = unitView.requirements ? unitView.requirements.can_complete : true;
  const maxAttempts = unitView.quizPolicy?.max_attempts;
  const attemptCopy = maxAttempts === 0
    ? 'sin límite de intentos'
    : (Number.isInteger(maxAttempts) && maxAttempts > 0
      ? `${maxAttempts} intentos por pregunta`
      : '');

  const theory = Array.isArray(content.theory) ? content.theory : [];
  const guides = Array.isArray(content.guides) ? content.guides : [];
  const examples = Array.isArray(content.examples) ? content.examples : [];
  const mistakes = Array.isArray(content.commonMistakes) ? content.commonMistakes : [];
  const exercises = Array.isArray(content.exercises) ? content.exercises : [];
  const quiz = Array.isArray(content.quiz) ? content.quiz : [];
  const chapterBlocks = Array.isArray(content.chapter?.bloques) ? content.chapter.bloques.length : 0;
  const sectionCount = hasSections
    ? content.sections.length
    : (
      (content.unit?.hook ? 1 : 0) + theory.length + (content.unit?.truco ? 1 : 0)
      + guides.length + examples.length + mistakes.length + chapterBlocks
    );
  const quizCount = quiz.length + (content.reto ? 1 : 0);
  const practiceCount = hasSections
    ? content.sections.filter((section) => section.type === 'exercise').length
    : exercises.length;
  const hasContent = hasSections || sectionCount > 0 || practiceCount > 0;
  const contentSections = hasSections
    ? [{
        id: 'unit-contenido',
        icon: '📘',
        label: 'Contenido',
        title: 'Aprende paso a paso',
        html: `<div class="unit-content-grid">${content.sections.map((section) => sectionMarkup(section, state.unitResults)).join('')}</div>`
      }]
    : unitContentSections(content);
  const startTarget = contentSections.length
    ? contentSections[0].id
    : (quizCount > 0 ? 'unit-evaluacion' : '');

  const indexItems = [];
  if (assignment.instructions) indexItems.push(['unit-indicaciones', 'Indicaciones']);
  for (const section of contentSections) indexItems.push([section.id, section.label]);
  if (quizCount > 0) indexItems.push(['unit-evaluacion', 'Evaluación']);
  if (unitView.requirements) indexItems.push(['unit-requisitos', 'Requisitos']);

  return `
    <div class="shell">
      ${headerMarkup()}
      <main id="main-content" tabindex="-1" class="dashboard unit-page">
        <div class="unit-topbar">
          <button class="btn ghost" id="back-btn" type="button">${preview ? '← Volver a materias' : '← Volver a mis unidades'}</button>
          <span class="unit-topbar-note">${escapeHtml(subject)}${estimated ? ` · ${escapeHtml(String(estimated))} min` : ''}</span>
        </div>

        <header class="unit-hero" style="--unit-accent:${accent}">
          <div class="unit-hero-grid">
            <div class="unit-hero-copy">
              <div class="unit-hero-badges">
                ${preview
                  ? '<span class="pill violet">👁 Vista previa · solo lectura</span>'
                  : `<span class="pill ${isDone ? 'success' : progress?.status === 'in_progress' ? 'pill-blue' : ''}">${escapeHtml(statusLabel)}</span>`}
                ${estimated ? `<span class="pill">⏱ ${escapeHtml(String(estimated))} min</span>` : ''}
                ${unitView.version?.version ? `<span class="pill">Versión ${escapeHtml(String(unitView.version.version))}</span>` : ''}
              </div>
              <span class="kicker">${escapeHtml(subject)} · ${preview ? 'Vista previa del profesor' : 'Unidad activa'}</span>
              <h1>${escapeHtml(unit?.title || 'Unidad')}</h1>
              <p class="unit-hero-objective">${escapeHtml(objective || 'Contenido de la unidad.')}</p>
              <div class="unit-hero-chips">
                ${sectionCount ? `<span class="hero-chip">📚 ${sectionCount} ${sectionCount === 1 ? 'bloque' : 'bloques'}</span>` : ''}
                ${practiceCount ? `<span class="hero-chip">✍️ ${practiceCount} ${practiceCount === 1 ? 'ejercicio' : 'ejercicios'}</span>` : ''}
                ${quizCount ? `<span class="hero-chip">🎯 ${quizCount} ${quizCount === 1 ? 'pregunta' : 'preguntas'}</span>` : ''}
              </div>
            </div>
            <div class="unit-hero-aside">
              <span class="unit-hero-avatar" aria-hidden="true">${escapeHtml(initial)}</span>
              <div class="unit-hero-progress">
                <span class="card-label">${preview ? 'Modo de vista previa' : 'Tu avance'}</span>
                <strong>${preview ? 'Así lo ve el alumno' : escapeHtml(statusLabel)}</strong>
                <small>${preview ? 'El contenido, los ejemplos y las preguntas se muestran tal cual los recibe el alumno. Nada de lo que hagas aquí se guarda.' : (isDone ? 'Unidad completada. Puedes repasar cuando quieras.' : 'Avanza a tu ritmo y completa los requisitos al final.')}</small>
              </div>
            </div>
          </div>
          ${(hasContent || quizCount > 0) ? `
            <div class="unit-hero-actions">
              <button class="btn primary" type="button" data-unit-scroll="${startTarget}">
                ${hasContent ? 'Comenzar la lección' : 'Ir a la evaluación'}
              </button>
            </div>
          ` : ''}
        </header>

        ${alertMarkup()}

        <div class="unit-layout">
          <div class="unit-main">
            ${assignment.instructions ? `
              <section class="unit-block" id="unit-indicaciones">
                <div class="unit-block-head">
                  <div>
                    <span class="card-label">Indicaciones</span>
                    <h2>Lo que pide tu profesor</h2>
                  </div>
                </div>
                <p class="unit-body">${textBlock(assignment.instructions)}</p>
              </section>
            ` : ''}

            ${hasContent ? `
              ${contentSections.map((section) => `
                <section class="unit-block unit-ref-section" id="${escapeHtml(section.id)}">
                  ${unitSectionHead(section.icon, section.label, section.title)}
                  ${section.html}
                </section>
              `).join('')}
            ` : ''}

            ${quizCount > 0 ? `
              <section class="unit-block" id="unit-evaluacion">
                <div class="unit-block-head">
                  <div>
                    <span class="card-label">Evaluación</span>
                    <h2>Comprueba tu comprensión</h2>
                  </div>
                  <span class="pill pill-blue">${quizCount} ${quizCount === 1 ? 'pregunta' : 'preguntas'}</span>
                </div>
                <div class="unit-content-grid">${quizBlockMarkup(content, state.unitResults)}</div>
                ${attemptCopy ? `<p class="hint">Política de intentos: ${escapeHtml(attemptCopy)}.</p>` : ''}
              </section>
            ` : ''}

            ${!hasContent && quizCount === 0 ? `
              <section class="unit-block">
                <p class="empty-state">Esta versión todavía no tiene contenido ni ejercicios.</p>
              </section>
            ` : ''}

            ${unitView.requirements ? `
              <section class="unit-block unit-requirement-block" id="unit-requisitos" role="status" aria-live="polite">
                <div class="unit-block-head">
                  <div>
                    <span class="card-label">Requisitos de completado</span>
                    <h2>Para terminar la unidad</h2>
                  </div>
                  <span class="pill ${canComplete ? 'success' : 'warning'}">${canComplete ? 'Cumplidos' : 'Pendientes'}</span>
                </div>
                <p>${escapeHtml(unitView.requirements.message)}</p>
                <small class="muted">Mínimo ${escapeHtml(String(unitView.requirements.rules?.min_exercises_pct ?? 60))} % de ejercicios y ${escapeHtml(String(unitView.requirements.rules?.min_quiz_accuracy ?? 70))} % de precisión en el quiz.</small>
              </section>
            ` : ''}
          </div>

          <aside class="unit-index" aria-label="Índice de la unidad">
            <span class="card-label">Índice de la unidad</span>
            <nav class="unit-index-nav">
              ${indexItems.map(([id, label], index) => `
                <button type="button" data-unit-scroll="${id}">
                  <span class="unit-index-num">${index + 1}</span>
                  ${escapeHtml(label)}
                </button>
              `).join('')}
            </nav>
            <div class="unit-index-status">
              <div class="unit-index-row"><span>Estado</span><strong>${preview ? 'Vista previa' : escapeHtml(statusLabel)}</strong></div>
              ${practiceCount ? `<div class="unit-index-row"><span>Práctica</span><strong>${practiceCount}</strong></div>` : ''}
              ${quizCount ? `<div class="unit-index-row"><span>Preguntas</span><strong>${quizCount}</strong></div>` : ''}
              ${estimated ? `<div class="unit-index-row"><span>Duración</span><strong>${escapeHtml(String(estimated))} min</strong></div>` : ''}
            </div>
            <button class="btn ghost" type="button" data-unit-back>Volver al panel</button>
          </aside>
        </div>

        <div class="unit-actions">
          <button class="btn ghost" type="button" data-unit-back>Volver al panel</button>
          ${preview
            ? '<span class="pill violet">👁 Vista previa del profesor · las respuestas no se guardan</span>'
            : `<button class="btn primary" id="complete-unit-btn" type="button" ${isDone || !canComplete ? 'disabled' : ''}>
                ${isDone ? 'Unidad completada' : (canComplete ? 'Marcar como completada' : 'Faltan requisitos')}
              </button>`}
        </div>
      </main>
    </div>
  `;
}
function renderUnit() {
  appRoot.innerHTML = unitMarkup(state.unitView);

  const backButton = appRoot.querySelector('#back-btn');
  if (backButton) backButton.addEventListener('click', closeUnit);

  appRoot.querySelectorAll('[data-unit-back]').forEach((button) => {
    button.addEventListener('click', closeUnit);
  });

  appRoot.querySelectorAll('[data-unit-scroll]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = appRoot.querySelector(`#${button.dataset.unitScroll}`);
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const completeButton = appRoot.querySelector('#complete-unit-btn');
  if (completeButton) completeButton.addEventListener('click', completeUnit);

  appRoot.querySelectorAll('[data-answer-key]').forEach((button) => {
    button.addEventListener('click', answerQuestion);
  });

  appRoot.querySelectorAll('[data-retry-question]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.retryQuestion;
      if (!key) return;
      delete state.unitResults[key];
      renderUnit();
    });
  });

  appRoot.querySelectorAll('[data-reveal]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.reveal;
      const panel = appRoot.querySelector(`[data-flashcard-answer="${key}"]`);
      if (panel) {
        panel.classList.toggle('hidden');
        button.textContent = panel.classList.contains('hidden')
          ? 'Ver respuesta'
          : 'Ocultar respuesta';
      }
    });
  });

  wireThemeToggle();
}

function closeUnit() {
  state.view = 'dashboard';
  state.unitView = null;
  state.unitResults = {};
  state.error = '';
  state.notice = '';
  renderDashboard();
  loadDashboard(state.profile);
}

async function openUnit(assignmentId) {
  const item = (state.dashboard?.units || []).find((unit) => unit.id === assignmentId);
  if (!item) return;

  state.view = 'unit';
  state.unitResults = {};
  state.error = '';
  state.notice = '';
  state.unitView = {
    assignment: item,
    unit: item.unit,
    version: null,
    progress: item.progress,
    requirements: null,
    quizPolicy: null,
    loading: true
  };
  renderUnit();

  try {
    const [versionRes, startRes, requirementsRes, policyRes] = await Promise.all([
      supabase
        .from('unit_versions')
        .select('content,version')
        .eq('id', item.unit_version_id)
        .maybeSingle(),
      supabase.rpc('app_start_unit', { p_assignment_id: item.id }),
      supabase.rpc('app_unit_requirements', { p_assignment_id: item.id }),
      supabase.rpc('app_quiz_policy')
    ]);

    assertNoError(versionRes.error);
    assertNoError(startRes.error);
    assertNoError(requirementsRes.error);
    assertNoError(policyRes.error);
    if (state.view !== 'unit' || state.unitView?.assignment.id !== item.id) return;

    state.unitView = {
      assignment: item,
      unit: item.unit,
      version: versionRes.data,
      progress: startRes.data || item.progress,
      requirements: requirementsRes.data,
      quizPolicy: policyRes.data,
      loading: false
    };
  } catch (error) {
    if (state.view !== 'unit' || state.unitView?.assignment.id !== item.id) return;
    console.error('open_unit_error', error?.message || error);
    setError(`No se pudo abrir la unidad. ${error?.message || ''}`.trim());
    state.unitView = { ...state.unitView, loading: false };
  }

  renderUnit();
}

async function openUnitPreview(unitId, versionId) {
  if (!unitId || !versionId) return;

  state.view = 'unit';
  state.unitResults = {};
  state.error = '';
  state.notice = '';
  state.unitView = {
    preview: true,
    assignment: { id: `preview:${unitId}`, instructions: '' },
    unit: { id: unitId, title: 'Unidad' },
    version: null,
    progress: null,
    requirements: null,
    quizPolicy: null,
    loading: true
  };
  renderUnit();

  try {
    const [versionRes, unitRes] = await Promise.all([
      supabase
        .from('unit_versions')
        .select('content,version')
        .eq('id', versionId)
        .maybeSingle(),
      supabase
        .from('units')
        .select('id,title,subject_id,estimated_minutes')
        .eq('id', unitId)
        .maybeSingle()
    ]);

    assertNoError(versionRes.error);
    assertNoError(unitRes.error);
    if (state.view !== 'unit' || !state.unitView?.preview) return;

    const unitData = unitRes.data || { id: unitId, title: 'Unidad' };
    const subject = (state.dashboard?.subjects || []).find((item) => item.id === unitData.subject_id);

    state.unitView = {
      preview: true,
      assignment: state.unitView.assignment,
      unit: { ...unitData, subject_name: subject?.name || 'Materia' },
      version: versionRes.data,
      progress: null,
      requirements: null,
      quizPolicy: null,
      loading: false
    };
  } catch (error) {
    if (state.view !== 'unit' || !state.unitView?.preview) return;
    console.error('unit_preview_error', error?.message || error);
    setError(`No se pudo abrir la vista previa. ${error?.message || ''}`.trim());
    state.unitView = { ...state.unitView, loading: false };
  }

  renderUnit();
}

async function refreshUnitRequirements() {
  const unitView = state.unitView;
  if (!unitView || unitView.loading) return;

  const { data, error } = await supabase.rpc('app_unit_requirements', {
    p_assignment_id: unitView.assignment.id
  });

  if (error) return;
  if (state.view !== 'unit' || state.unitView?.assignment.id !== unitView.assignment.id) return;

  state.unitView = { ...state.unitView, requirements: data };
  renderUnit();
}

async function answerQuestion(event) {
  const button = event.currentTarget;
  const unitView = state.unitView;
  if (!unitView || unitView.loading || button.disabled || unitView.preview) return;

  const kind = button.dataset.answerKind;
  const key = button.dataset.answerKey;
  const part = button.dataset.answerPart || 'reto';
  const resultKey = kind === 'exercise' || kind === 'flashcard'
    ? `exercise:${key}`
    : `quiz:${part}:${key}`;

  if (!key) return;

  if (kind === 'flashcard') {
    state.error = '';
    state.notice = '';
    button.disabled = true;

    try {
      const { data, error } = await supabase.rpc('app_record_exercise_attempt', {
        p_assignment_id: unitView.assignment.id,
        p_exercise_key: key,
        p_answer: { text: button.dataset.answerText || 'x' },
        p_duration_ms: null
      });

      if (error) throw error;
      if (state.view !== 'unit' || state.unitView?.assignment.id !== unitView.assignment.id) return;

      state.unitResults[resultKey] = data;
      if (data.progress) state.unitView.progress = data.progress;
    } catch {
      if (state.view !== 'unit' || state.unitView?.assignment.id !== unitView.assignment.id) return;
      setError('No se pudo guardar tu respuesta. Revisa la conexión e intenta de nuevo.');
    }

    renderUnit();
    return;
  }

  const index = Number(button.dataset.answerIndex);
  if (Number.isNaN(index)) return;

  state.error = '';
  state.notice = '';
  button.disabled = true;

  try {
    const { data, error } = kind === 'exercise'
      ? await supabase.rpc('app_record_exercise_attempt', {
          p_assignment_id: unitView.assignment.id,
          p_exercise_key: key,
          p_answer: { index },
          p_duration_ms: null
        })
      : await supabase.rpc('app_submit_quiz_answer', {
          p_assignment_id: unitView.assignment.id,
          p_part: part,
          p_question_key: key,
          p_selected_index: index
        });

    if (error) throw error;
    if (state.view !== 'unit' || state.unitView?.assignment.id !== unitView.assignment.id) return;

    state.unitResults[resultKey] = { ...data, selected_index: index };
    if (data.progress) state.unitView.progress = data.progress;
  } catch {
    if (state.view !== 'unit' || state.unitView?.assignment.id !== unitView.assignment.id) return;
    setError('No se pudo guardar tu respuesta. Revisa la conexión e intenta de nuevo.');
  }

  renderUnit();
  void refreshUnitRequirements();
}

async function completeUnit() {
  const unitView = state.unitView;
  if (!unitView || unitView.loading || unitView.preview) return;

  const button = appRoot.querySelector('#complete-unit-btn');
  if (button) {
    button.disabled = true;
    button.textContent = 'Guardando…';
  }

  state.error = '';
  state.notice = '';

  const { data, error } = await supabase.rpc('app_complete_unit', {
    p_assignment_id: unitView.assignment.id
  });

  if (error) {
    // DB-04/FUN-05: el servidor devuelve qué falta; no ocultamos el motivo.
    setError(error.message || 'No se pudo completar la unidad. Revisa la conexión e intenta de nuevo.');
    renderUnit();
    return;
  }

  if (state.view !== 'unit' || state.unitView?.assignment.id !== unitView.assignment.id) return;
  state.unitView.progress = data;
  setNotice('Unidad marcada como completada.');
  renderUnit();
}

/* ---------------- Activar unidad y elegir alumnos ---------------- */

function unitAssignStudents(groupId, assignment) {
  const group = (state.dashboard?.groups || []).find((item) => item.id === groupId);
  const closedIds = new Set(
    (assignment?.overrides || [])
      .filter((override) => override.status === 'closed')
      .map((override) => override.student_id)
  );

  return (group?.students || []).map((student) => ({
    id: student.id,
    full_name: student.full_name || 'Alumno sin nombre',
    student_code: student.student_code || '',
    selected: !closedIds.has(student.id)
  }));
}

function openUnitAssignDialog({ mode, unitId, versionId, groupId, assignmentId = null }) {
  const data = state.dashboard;
  const assignment = assignmentId
    ? (data?.assignments || []).find((item) => item.id === assignmentId)
    : null;

  const resolvedGroupId = groupId || assignment?.group_id;
  const resolvedUnitId = unitId || assignment?.unit_id;
  const resolvedVersionId = versionId || assignment?.unit_version_id;
  const group = (data?.groups || []).find((item) => item.id === resolvedGroupId);

  if (!group || !resolvedUnitId) {
    setError('No se pudo identificar la unidad o el grupo.');
    return;
  }

  const unit = (data?.publishedUnits || []).find((item) => item.id === resolvedUnitId);
  const students = unitAssignStudents(resolvedGroupId, assignment);

  state.unitAssign = {
    mode,
    unitId: resolvedUnitId,
    versionId: resolvedVersionId || unitVersionId(data, resolvedUnitId),
    groupId: resolvedGroupId,
    assignmentId,
    unitTitle: unit?.title || 'Unidad',
    groupName: group.name,
    students,
    closesAt: assignment?.closes_at ? String(assignment.closes_at).slice(0, 10) : '',
    saving: false,
    escHandler: null
  };

  renderUnitAssignDialog();
}

function unitAssignDialogMarkup() {
  const active = state.unitAssign;
  if (!active) return '';

  const selectedCount = active.students.filter((student) => student.selected).length;
  const allSelected = selectedCount === active.students.length;
  const noneSelected = selectedCount === 0;

  return `
    <div class="unit-assign-overlay" data-unit-assign-overlay>
      <section class="unit-assign-dialog" role="dialog" aria-modal="true" aria-labelledby="unit-assign-title">
        <button type="button" class="ficha-close" data-unit-assign-close aria-label="Cerrar">✕</button>

        <header class="unit-assign-head">
          <span class="card-label">${active.mode === 'activate' ? 'Activar unidad' : 'Alumnos de la unidad'}</span>
          <h2 id="unit-assign-title">${escapeHtml(active.unitTitle)}</h2>
          <p class="muted">${escapeHtml(active.groupName)} · elige a qué alumnos se activa esta unidad.</p>
        </header>

        <div class="unit-assign-toolbar">
          <span class="pill ${selectedCount ? 'success' : 'pill-red'}">${selectedCount}/${active.students.length} alumnos seleccionados</span>
          <div class="row">
            <button type="button" class="btn-mini" data-unit-assign-all ${allSelected ? 'disabled' : ''}>Todos</button>
            <button type="button" class="btn-mini" data-unit-assign-none ${noneSelected ? 'disabled' : ''}>Ninguno</button>
          </div>
        </div>

        ${active.students.length ? `
          <div class="unit-assign-list">
            ${active.students.map((student) => `
              <label class="unit-assign-row ${student.selected ? 'selected' : ''}">
                <input type="checkbox" data-unit-assign-student="${escapeHtml(student.id)}" ${student.selected ? 'checked' : ''}>
                <span class="unit-assign-avatar" aria-hidden="true">${escapeHtml((student.full_name || 'A').trim().slice(0, 1).toUpperCase())}</span>
                <span class="unit-assign-name">
                  <strong>${escapeHtml(student.full_name)}</strong>
                  <small>${escapeHtml(student.student_code || 'Sin matrícula')}</small>
                </span>
                <span class="unit-assign-state">${student.selected ? 'Incluido' : 'Excluido'}</span>
              </label>
            `).join('')}
          </div>
        ` : '<p class="ficha-empty">Este grupo todavía no tiene alumnos.</p>'}

        <label class="field unit-assign-date">
          <span>Fecha de cierre (opcional)</span>
          <input type="date" data-unit-assign-closes value="${escapeHtml(active.closesAt)}">
          <small class="hint">Si la dejas vacía, la unidad quedará abierta hasta que la cierres.</small>
        </label>

        <div class="unit-assign-error" data-unit-assign-error hidden></div>

        <footer class="unit-assign-foot">
          <button type="button" class="btn ghost" data-unit-assign-close>Cancelar</button>
          <button type="button" class="btn primary" data-unit-assign-save ${selectedCount ? '' : 'disabled'}>
            ${active.mode === 'activate' ? `Activar para ${selectedCount} ${selectedCount === 1 ? 'alumno' : 'alumnos'}` : 'Guardar cambios'}
          </button>
        </footer>
      </section>
    </div>
  `;
}

function bindUnitAssignDialog() {
  const overlay = document.querySelector('[data-unit-assign-overlay]');
  const active = state.unitAssign;
  if (!overlay || !active) return;

  const close = () => closeUnitAssignDialog();

  overlay.querySelectorAll('[data-unit-assign-close]').forEach((button) => {
    button.addEventListener('click', close);
  });

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) close();
  });

  active.escHandler = trapDialogFocus(overlay, close);

  overlay.querySelectorAll('[data-unit-assign-student]').forEach((input) => {
    input.addEventListener('change', () => {
      const student = active.students.find((item) => item.id === input.dataset.unitAssignStudent);
      if (student) student.selected = input.checked;
      renderUnitAssignDialog();
    });
  });

  overlay.querySelector('[data-unit-assign-all]')?.addEventListener('click', () => {
    active.students.forEach((student) => { student.selected = true; });
    renderUnitAssignDialog();
  });

  overlay.querySelector('[data-unit-assign-none]')?.addEventListener('click', () => {
    active.students.forEach((student) => { student.selected = false; });
    renderUnitAssignDialog();
  });

  const closesInput = overlay.querySelector('[data-unit-assign-closes]');
  if (closesInput) {
    closesInput.addEventListener('change', () => {
      active.closesAt = closesInput.value;
    });
  }

  overlay.querySelector('[data-unit-assign-save]')?.addEventListener('click', (event) => {
    saveUnitAssignment(event.currentTarget);
  });
}

function renderUnitAssignDialog() {
  document.querySelectorAll('[data-unit-assign-overlay]').forEach((overlay) => overlay.remove());

  if (state.unitAssign?.escHandler) {
    state.unitAssign.escHandler();
    state.unitAssign.escHandler = null;
  }

  const markup = unitAssignDialogMarkup();
  if (!markup) {
    document.body.classList.remove('unit-assign-open');
    return;
  }

  document.body.insertAdjacentHTML('beforeend', markup);
  document.body.classList.add('unit-assign-open');
  bindUnitAssignDialog();

  requestAnimationFrame(() => {
    document.querySelector('[data-unit-assign-close]')?.focus();
  });
}

function closeUnitAssignDialog() {
  if (state.unitAssign?.escHandler) {
    state.unitAssign.escHandler();
  }
  state.unitAssign = null;
  document.querySelectorAll('[data-unit-assign-overlay]').forEach((overlay) => overlay.remove());
  document.body.classList.remove('unit-assign-open');
}

async function saveUnitAssignment(button) {
  const active = state.unitAssign;
  if (!active || active.saving) return;

  const selected = active.students.filter((student) => student.selected);
  if (!selected.length) return;

  const errorBox = document.querySelector('[data-unit-assign-error]');
  const resetButton = () => {
    active.saving = false;
    if (button) {
      button.disabled = false;
      button.textContent = active.mode === 'activate'
        ? `Activar para ${selected.length} ${selected.length === 1 ? 'alumno' : 'alumnos'}`
        : 'Guardar cambios';
    }
  };

  if (errorBox) {
    errorBox.hidden = true;
    errorBox.textContent = '';
  }

  active.saving = true;
  if (button) {
    button.disabled = true;
    button.textContent = 'Guardando…';
  }

  const closesAt = active.closesAt ? `${active.closesAt}T23:59:59` : null;

  try {
    let assignmentId = active.assignmentId;

    if (active.mode === 'activate') {
      if (!active.versionId) throw new Error('La unidad no tiene una versión publicada.');

      const { data, error } = await supabase
        .from('unit_assignments')
        .insert({
          group_id: active.groupId,
          unit_id: active.unitId,
          unit_version_id: active.versionId,
          status: 'active',
          visible: true,
          opens_at: new Date().toISOString(),
          closes_at: closesAt,
          created_by: state.profile?.id ?? null
        })
        .select('id')
        .single();

      if (error) throw error;
      assignmentId = data.id;
    } else {
      const { error } = await supabase
        .from('unit_assignments')
        .update({ closes_at: closesAt })
        .eq('id', assignmentId);

      if (error) throw error;
    }

    const excluded = active.students.filter((student) => !student.selected);
    if (excluded.length) {
      const rows = excluded.map((student) => ({
        assignment_id: assignmentId,
        student_id: student.id,
        status: 'closed',
        created_by: state.profile?.id ?? null
      }));

      const { error } = await supabase
        .from('student_unit_overrides')
        .upsert(rows, { onConflict: 'assignment_id,student_id' });

      if (error) throw error;
    }

    if (active.mode === 'manage' && selected.length) {
      const { error } = await supabase
        .from('student_unit_overrides')
        .update({ status: 'active' })
        .eq('assignment_id', assignmentId)
        .in('student_id', selected.map((student) => student.id));

      if (error) throw error;
    }

    const count = selected.length;
    closeUnitAssignDialog();
    setNotice(active.mode === 'activate'
      ? `Unidad activada para ${count} ${count === 1 ? 'alumno' : 'alumnos'}.`
      : 'Alumnos de la unidad actualizados.');
    await loadDashboard(state.profile);
  } catch (error) {
    resetButton();
    if (errorBox) {
      errorBox.hidden = false;
      errorBox.textContent = error?.message || 'No se pudo guardar la activación.';
    }
  }
}

function activateUnitCard(button) {
  const [unitId, versionId] = String(button.dataset.activateUnit || '').split(':');
  const groupId = button.dataset.unitGroup
    || button.closest('[data-group-id]')?.dataset.groupId
    || state.subjectsGroupId;

  if (!unitId || !versionId || !groupId || button.disabled) {
    setError('No se pudo identificar la unidad o el grupo.');
    return;
  }

  state.error = '';
  state.notice = '';
  openUnitAssignDialog({ mode: 'activate', unitId, versionId, groupId });
}

function manageUnitAssignment(button) {
  const assignmentId = button.dataset.manageAssignment;
  const groupId = button.dataset.unitGroup;
  if (!assignmentId || button.disabled) return;

  state.error = '';
  state.notice = '';
  openUnitAssignDialog({ mode: 'manage', assignmentId, groupId });
}

async function setAssignmentStatus(button, status) {
  const assignmentId = button.dataset.closeAssignment || button.dataset.reopenAssignment;
  if (!assignmentId || button.disabled) return;

  const isReopen = status === 'active';

  state.error = '';
  state.notice = '';
  button.disabled = true;
  button.textContent = isReopen ? 'Reabriendo…' : 'Cerrando…';

  try {
    const { error } = await supabase
      .from('unit_assignments')
      .update({
        status,
        ...(isReopen ? { closes_at: null, opens_at: new Date().toISOString() } : {})
      })
      .eq('id', assignmentId);

    if (error) throw error;

    setNotice(isReopen ? 'Unidad reabierta. Los alumnos pueden continuar.' : 'Unidad cerrada. El progreso de los alumnos se conserva.');
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || `No se pudo ${isReopen ? 'reabrir' : 'cerrar'} la unidad.`);
    button.disabled = false;
    button.textContent = isReopen ? 'Reabrir' : 'Cerrar';
  }
}

/* ---------------- Ficha completa del alumno (ventana emergente) ---------------- */

function fichaCsv(value) {
  return Array.isArray(value) ? value.filter(Boolean).map(careerName).join(', ') : '';
}

function careerName(value) {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && value.name) return value.name;
  return '';
}

function careerNames(value) {
  return Array.isArray(value) ? value.map(careerName).filter(Boolean) : [];
}

// Recalcula el score de las carreras con la misma fórmula de especificidad
// que usa el test, para mostrar porcentajes diferenciados incluso con
// resultados guardados antes de la mejora.
function careerDisplayScores(careers) {
  const list = (Array.isArray(careers) ? careers : [])
    .map((career) => ({
      name: typeof career === 'string' ? career : career?.name,
      matches: Array.isArray(career?.matches) ? career.matches.map(String) : []
    }))
    .filter((career) => Boolean(career.name));

  const tagFrequency = {};
  for (const career of careerCatalog) {
    for (const tag of career.tags) {
      tagFrequency[tag] = (tagFrequency[tag] || 0) + 1;
    }
  }

  const weighted = list
    .map((career) => ({
      ...career,
      weight: career.matches.reduce((sum, tag) => sum + 1 / (tagFrequency[tag] || 1), 0)
    }))
    .sort((a, b) => b.weight - a.weight || a.name.localeCompare(b.name));

  const maxWeight = weighted[0]?.weight || 1;

  return weighted.map((career) => ({
    name: career.name,
    matches: career.matches,
    score: Math.round((career.weight / maxWeight) * 100)
  }));
}

function fichaJson(value) {
  if (value && typeof value === 'object') return JSON.stringify(value, null, 1);
  return typeof value === 'string' ? value : '';
}

function fichaLoadingMarkup(text) {
  return `<div class="ficha-loading"><span class="spinner" aria-hidden="true"></span><span>${escapeHtml(text)}</span></div>`;
}

function fichaStatMarkup(icon, value, label, tone, key) {
  return `
    <div class="ficha-stat ${escapeHtml(tone || '')}">
      <span class="ficha-stat-icon" aria-hidden="true">${icon}</span>
      <div class="ficha-stat-copy">
        <strong data-ficha-stat="${escapeHtml(key)}">${escapeHtml(value)}</strong>
        <small data-ficha-stat-label="${escapeHtml(key)}">${escapeHtml(label)}</small>
      </div>
    </div>
  `;
}

function scoreRingMarkup(score, { mini = false, hidden = false } = {}) {
  const value = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);
  const ringClass = mini ? 'score-ring' : 'ficha-ring';
  const center = mini
    ? `<strong>${value}</strong>`
    : `<div class="ficha-ring-center"><strong>${value}</strong><small>/100</small></div>`;

  return `
    <div class="${ringClass} ${scoreRingClass(value)}" ${hidden ? 'aria-hidden="true"' : `role="img" aria-label="Score general ${value} de 100"`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle class="ring-track" cx="50" cy="50" r="${radius}" />
        <circle class="ring-fill" cx="50" cy="50" r="${radius}" style="--dash:${circumference.toFixed(2)};--offset:${offset.toFixed(2)}" />
      </svg>
      ${center}
    </div>
  `;
}

function fichaSubjectProgressMarkup(perSubject) {
  if (!perSubject.length) {
    return '<p class="ficha-empty">Sin avance registrado todavía. Cuando empiece una unidad aparecerá aquí.</p>';
  }

  return `
    <div class="ficha-subject-list">
      ${perSubject.map((item) => {
        const pct = item.total ? Math.round((item.done / item.total) * 100) : 0;
        return `
          <div class="ficha-subject">
            <div class="ficha-subject-head">
              <strong>${escapeHtml(item.subject)}</strong>
              <span>${item.done}/${item.total} · ${pct}%</span>
            </div>
            <div class="ficha-bar" aria-hidden="true">
              <div class="ficha-bar-fill" style="--bar-color:${escapeHtml(item.color || 'var(--brand)')};--bar-scale:${(pct / 100).toFixed(3)}"></div>
            </div>
            <div class="ficha-subject-meta">
              ${item.accuracy != null ? `🎯 ${item.accuracy}% precisión` : 'Sin precisión registrada'}
              · ${item.done === item.total ? 'materia completa' : `${item.total - item.done} por completar`}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function fichaNextStepMarkup(missing) {
  if (!missing) {
    return `
      <article class="ficha-card ficha-focus ficha-focus-done">
        <span class="card-label">Siguiente paso</span>
        <h3>🎉 ¡Al día!</h3>
        <p class="card-sub">No le falta ninguna unidad por empezar. Aprovecha para reforzar las materias con menor precisión.</p>
      </article>
    `;
  }

  return `
    <article class="ficha-card ficha-focus">
      <span class="card-label">Siguiente paso</span>
      <h3>⏭️ ${escapeHtml(missing)}</h3>
      <p class="card-sub">Recomendación: abrir esta unidad en la siguiente sesión y revisar los ejercicios con menor precisión.</p>
      <span class="ficha-focus-chip">Enfoque sugerido</span>
    </article>
  `;
}

function fichaSubjectNameMap(data) {
  return new Map((data.board || []).map((subject) => [subject.id, subject.name]));
}

function subjectProgressFromDetail(data, detail) {
  const units = Array.isArray(detail?.units) ? detail.units : [];
  if (!units.length) return null;
  const subjectNames = fichaSubjectNameMap(data);
  const subjectColors = new Map((data.board || []).map((subject) => [subject.id, subject.color || '#5b8cff']));
  const bySubject = new Map();
  for (const unit of units) {
    const id = unit.subject || 'unknown';
    const name = subjectNames.get(id) || String(id);
    if (!bySubject.has(id)) {
      bySubject.set(id, { subject: name, color: subjectColors.get(id) || '#5b8cff', done: 0, total: 0, accuracySum: 0, accuracyCount: 0 });
    }
    const row = bySubject.get(id);
    row.total += 1;
    if (unit.status === 'completed' || unit.status === 'mastered') row.done += 1;
    if (unit.accuracy != null) {
      row.accuracySum += Number(unit.accuracy);
      row.accuracyCount += 1;
    }
  }
  return [...bySubject.values()].map((row) => ({
    subject: row.subject,
    color: row.color,
    done: row.done,
    total: row.total,
    accuracy: row.accuracyCount ? Math.round(row.accuracySum / row.accuracyCount) : null
  }));
}

function fichaUnitsMarkup(data, detail) {
  const units = Array.isArray(detail?.units) ? detail.units : [];
  const subjectNames = fichaSubjectNameMap(data);

  if (!units.length) {
    return '<p class="ficha-empty">Este alumno no tiene unidades asignadas.</p>';
  }

  return `
    <div class="ficha-unit-list">
      ${units.map((unit) => {
        const status = unit.status || 'not_started';
        const tone = status === 'completed' || status === 'mastered' ? 'success' : status === 'in_progress' ? 'pill-blue' : '';
        return `
          <div class="ficha-unit-row">
            <div class="ficha-unit-main">
              <strong>${escapeHtml(unit.unit || 'Unidad')}</strong>
              <small>${escapeHtml(subjectNames.get(unit.subject) || 'Materia')} · ${unit.attempts || 0} intentos${unit.accuracy != null ? ` · 🎯 ${Math.round(unit.accuracy)}%` : ''}</small>
            </div>
            <span class="pill ${tone}">${escapeHtml(progressLabels[status] || status)}</span>
            <small class="ficha-unit-when">${unit.last ? escapeHtml(formatRelative(unit.last)) : 'Sin actividad'}</small>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function fichaActivityMarkup(data, student, detail) {
  const detailRecent = Array.isArray(detail?.recent) ? detail.recent : [];
  const overviewRecent = (data.overview?.recent || [])
    .filter((item) => item.student === student.student_code)
    .map((item) => ({
      ts: item.ts,
      kind: item.kind === 'completed' ? 'unidad' : 'ejercicio',
      text: item.text,
      ok: item.ok
    }));

  const merged = [...detailRecent, ...overviewRecent]
    .filter((item) => item.ts)
    .sort((a, b) => new Date(b.ts) - new Date(a.ts))
    .slice(0, 10);

  if (!merged.length) {
    return '<p class="ficha-empty">Sin actividad registrada todavía.</p>';
  }

  return `
    <div class="ficha-timeline">
      ${merged.map((item) => {
        const emoji = item.kind === 'quiz' ? '🧠' : item.kind === 'unidad' ? '📚' : '✏️';
        return `
          <div class="ficha-timeline-item">
            <span class="ficha-timeline-dot ${item.ok ? 'ok' : 'bad'}" aria-hidden="true">${item.ok ? '✓' : '✗'}</span>
            <div class="ficha-timeline-copy">
              <strong>${escapeHtml(item.text)}</strong>
              <small>${escapeHtml(formatRelative(item.ts))}</small>
            </div>
            <span class="ficha-timeline-emoji" aria-hidden="true">${emoji}</span>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function fichaTagGroupMarkup(label, values) {
  const list = Array.isArray(values) ? values.map(careerName).filter(Boolean) : [];
  if (!list.length) return '';

  return `
    <div class="ficha-tag-group">
      <span class="card-label">${escapeHtml(label)}</span>
      <div class="ficha-tags">
        ${list.map((value) => `<span class="ficha-tag">${escapeHtml(value)}</span>`).join('')}
      </div>
    </div>
  `;
}

function fichaTestResultsMarkup(profile) {
  const personality = profile.personality && typeof profile.personality === 'object' ? profile.personality : null;
  const vocational = profile.aptitude && typeof profile.aptitude === 'object' ? profile.aptitude : null;
  const personalityDone = Boolean(personality?.completed_at);
  const vocationalDone = Boolean(vocational?.completed_at);
  const scores = personality?.scores || {};
  const careers = Array.isArray(vocational?.career_suggestions) ? vocational.career_suggestions : [];
  const interests = Array.isArray(vocational?.interests) ? vocational.interests : [];

  return `
    <div class="ficha-test-results">
      <article class="ficha-card">
        <div class="ficha-card-head">
          <div>
            <h3>🧠 Test de personalidad</h3>
            <p class="card-sub">${personalityDone ? `Respondido ${escapeHtml(formatRelative(personality.completed_at))}` : 'El alumno todavía no ha respondido este test.'}</p>
          </div>
          <span class="pill ${personalityDone ? 'success' : ''}">${personalityDone ? 'Completado' : 'Pendiente'}</span>
        </div>
        ${personalityDone ? `
          <div class="test-score-list">
            ${Object.entries(personalityDimensionLabels).map(([key, meta]) => {
              const value = Number(scores[key] ?? 0);
              return `
                <div class="test-score">
                  <div class="test-score-head">
                    <span>${meta.emoji} ${escapeHtml(meta.label)}</span>
                    <strong>${value}%</strong>
                  </div>
                  <div class="ficha-bar" aria-hidden="true">
                    <div class="ficha-bar-fill" style="--bar-color:${value >= 70 ? 'var(--good)' : value >= 40 ? 'var(--brand)' : 'var(--amber)'};--bar-scale:${(Math.max(0, Math.min(100, value)) / 100).toFixed(3)}"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : '<p class="ficha-empty">Cuando lo complete, aquí verás sus rasgos principales.</p>'}
      </article>

      <article class="ficha-card">
        <div class="ficha-card-head">
          <div>
            <h3>🧭 Orientación vocacional</h3>
            <p class="card-sub">${vocationalDone ? `Respondido ${escapeHtml(formatRelative(vocational.completed_at))}` : 'El alumno todavía no ha respondido este test.'}</p>
          </div>
          <span class="pill ${vocationalDone ? 'success' : ''}">${vocationalDone ? 'Completado' : 'Pendiente'}</span>
        </div>
        ${vocationalDone ? `
          ${careers.length ? `
            <div class="test-career-results">
              ${careerDisplayScores(careers).slice(0, 6).map((career) => `
                  <div class="test-career-row">
                    <div>
                      <strong>${escapeHtml(career.name)}</strong>
                      <small>${career.matches.map((tag) => escapeHtml(tag)).join(' · ') || 'Coincide con su perfil'}</small>
                    </div>
                    <div class="test-career-score">
                      <div class="ficha-bar" aria-hidden="true">
                        <div class="ficha-bar-fill" style="--bar-color:var(--brand-2);--bar-scale:${(Math.max(0, Math.min(100, career.score)) / 100).toFixed(3)}"></div>
                      </div>
                      <strong>${career.score}%</strong>
                    </div>
                  </div>
                `).join('')}
            </div>
          ` : ''}
          ${interests.length ? `
            <div class="test-summary-block">
              <span class="card-label">Intereses detectados</span>
              <div class="ficha-tags">${interests.slice(0, 12).map((item) => `<span class="ficha-tag">${escapeHtml(item)}</span>`).join('')}</div>
            </div>
          ` : ''}
        ` : '<p class="ficha-empty">Cuando lo complete, aquí verás sus intereses y carreras sugeridas.</p>'}
      </article>
    </div>
  `;
}

function fichaProfilePanelMarkup(student, profile) {
  const tagGroups = [
    ['Carreras sugeridas', profile.career_suggestions],
    ['Intereses', profile.interests],
    ['Aptitudes', profile.aptitudes],
    ['Fortalezas', profile.strengths],
    ['Áreas a trabajar', profile.weaknesses]
  ].map(([label, values]) => fichaTagGroupMarkup(label, values)).filter(Boolean).join('');

  return `
    <div class="ficha-profile-summary">
      <div class="ficha-profile-career">
        <span class="card-label">Meta vocacional</span>
        <h3>${escapeHtml(profile.career_choice || 'Aún sin definir')}</h3>
        <p class="card-sub">${profile.career_choice ? 'Carrera objetivo registrada para orientar su ruta.' : 'Define la carrera que quiere estudiar para personalizar el acompañamiento.'}</p>
      </div>
      ${tagGroups ? `<div class="ficha-tag-groups">${tagGroups}</div>` : '<p class="ficha-empty">Todavía no hay intereses ni aptitudes registradas.</p>'}
    </div>

    ${fichaTestResultsMarkup(profile)}

    <form class="form ficha-profile-form" data-save-profile="${escapeHtml(student.id)}">
      <div class="ficha-form-grid">
        <label class="field"><span>Carrera que quiere</span><input name="career_choice" value="${escapeHtml(profile.career_choice || '')}" placeholder="ej. Medicina"></label>
        <label class="field"><span>Áreas a trabajar (separadas por coma)</span><input name="weaknesses" value="${escapeHtml(fichaCsv(profile.weaknesses))}" placeholder="organización, ansiedad…"></label>
        <label class="field wide"><span>Notas de orientación vocacional</span><textarea name="vocational_notes" placeholder="Acuerdos, seguimiento y observaciones de orientación…">${escapeHtml(profile.vocational_notes || '')}</textarea></label>
      </div>
      <p class="hint">🔒 Carreras sugeridas, intereses, aptitudes y fortalezas salen de los tests del alumno; no se editan a mano.</p>
      <div class="ficha-form-actions">
        <button class="btn primary" type="submit">Guardar perfil profesional</button>
      </div>
    </form>
  `;
}

function fichaObservationsPanelMarkup(student) {
  return `
    <div class="ficha-observations-layout">
      <article class="ficha-card">
        <div class="ficha-card-head">
          <div><h3>✍️ Nueva observación</h3><p class="card-sub">Registra acuerdos, avances o situaciones a dar seguimiento.</p></div>
        </div>
        <form class="form" data-add-observation="${escapeHtml(student.id)}">
          <div class="ficha-form-grid">
            <label class="field">
              <span>Categoría</span>
              <select name="category">
                <option value="">General</option>
                <option value="académico">Académico</option>
                <option value="conducta">Conducta</option>
                <option value="emocional">Emocional</option>
                <option value="vocacional">Vocacional</option>
                <option value="asistencia">Asistencia</option>
              </select>
            </label>
            <label class="field">
              <span>Visible para</span>
              <select name="visibility">
                <option value="internal">Solo personal</option>
                <option value="family">Personal y tutor</option>
              </select>
            </label>
            <label class="field wide"><span>Observación</span><textarea name="body" required placeholder="Escribe la observación…"></textarea></label>
          </div>
          <div class="ficha-form-actions">
            <button class="btn primary" type="submit">Agregar observación</button>
          </div>
        </form>
      </article>

      <article class="ficha-card">
        <div class="ficha-card-head">
          <div><h3>📝 Historial</h3><p class="card-sub">Observaciones internas y compartidas con el tutor.</p></div>
        </div>
        <div data-observations-list="${escapeHtml(student.id)}">${fichaLoadingMarkup('Cargando observaciones…')}</div>
      </article>
    </div>
  `;
}

function studentFichaMarkup(data, student, detail = null) {
  const profile = data.studentProfiles?.get(student.id) || {};
  const perSubject = subjectProgressForStudent(data, student.student_code);
  const missing = nextUnitMissing(data, student.student_code);
  const scoreRow = (data.overview?.scores?.students || []).find((item) => item.code === student.student_code) || {};
  const stats = detail?.stats || {};
  const score = Number(scoreRow.score ?? 0);
  const xp = Number(stats.xp ?? scoreRow.xp ?? student.stats?.xp_total ?? 0);
  const streak = Number(stats.streak ?? student.stats?.current_streak ?? 0);
  const bestStreak = Number(stats.best ?? student.stats?.best_streak ?? 0);
  const unitsDone = Number(stats.units ?? scoreRow.units_done ?? student.stats?.units_completed ?? 0);
  const unitsTotal = Number(scoreRow.units_total ?? data.overview?.published_units_total ?? 0);
  const accuracy = stats.accuracy ?? scoreRow.accuracy ?? null;
  const absences = Number(scoreRow.absences ?? 0);
  const last = stats.last || student.stats?.last_activity_date || null;
  const initial = (student.full_name || 'A').trim().slice(0, 1).toUpperCase();
  const status = student.status || 'active';
  const statusLabel = status === 'active' ? 'Activa' : status === 'inactive' ? 'Inactiva' : status;

  return `
    <div class="ficha-overlay" data-ficha-overlay>
      <section class="ficha-dialog" role="dialog" aria-modal="true" aria-labelledby="ficha-title" data-ficha-dialog="${escapeHtml(student.id)}" data-detail-loaded="${detail ? '1' : '0'}">
        <button type="button" class="ficha-close" data-ficha-close aria-label="Cerrar ficha">✕</button>

        <header class="ficha-hero">
          <div class="ficha-hero-main">
            <div class="ficha-avatar" aria-hidden="true">${escapeHtml(initial)}</div>
            <div class="ficha-identity">
              <span class="ficha-eyebrow">Ficha del alumno</span>
              <h2 id="ficha-title">${escapeHtml(student.full_name || 'Alumno sin nombre')}</h2>
              <div class="ficha-meta">
                <span class="ficha-chip">🎓 ${escapeHtml(student.student_code || '—')}</span>
                <span class="ficha-chip">👥 ${escapeHtml(student.group_name || 'Sin grupo')}</span>
                <span class="ficha-chip ${status === 'active' ? 'success' : ''}">${escapeHtml(statusLabel)}</span>
              </div>
            </div>
          </div>
          <div class="ficha-score">
            ${scoreRingMarkup(score)}
            <span>Score general</span>
            <small data-ficha-last>${last ? `Última actividad ${escapeHtml(formatRelative(last))}` : 'Sin actividad registrada'}</small>
          </div>
        </header>

        <div class="ficha-stat-grid">
          ${fichaStatMarkup('⚡', xp.toLocaleString('es-MX'), 'XP acumulados', 'violet', 'xp')}
          ${fichaStatMarkup('🔥', streak, bestStreak ? `Racha actual · récord ${bestStreak}` : 'Racha actual', 'amber', 'streak')}
          ${fichaStatMarkup('📚', unitsTotal ? `${unitsDone}/${unitsTotal}` : unitsDone, 'Unidades completadas', 'blue', 'units')}
          ${fichaStatMarkup('🎯', accuracy != null ? `${Math.round(accuracy)}%` : '—', 'Precisión en ejercicios', 'green', 'accuracy')}
          ${fichaStatMarkup('🗓️', absences, 'Faltas registradas', absences ? 'red' : 'green', 'absences')}
        </div>

        <nav class="ficha-tabs" role="tablist" aria-label="Secciones de la ficha">
          <button type="button" class="ficha-tab active" data-ficha-tab="resumen" role="tab" aria-selected="true" aria-controls="ficha-panel-resumen">📊 Avance</button>
          <button type="button" class="ficha-tab" data-ficha-tab="perfil" role="tab" aria-selected="false" aria-controls="ficha-panel-perfil">🧭 Perfil profesional</button>
          <button type="button" class="ficha-tab" data-ficha-tab="observaciones" role="tab" aria-selected="false" aria-controls="ficha-panel-observaciones">📝 Observaciones</button>
        </nav>

        <div class="ficha-body">
          <section class="ficha-panel" data-ficha-panel="resumen" id="ficha-panel-resumen" role="tabpanel">
            <div class="ficha-overview-grid">
              <article class="ficha-card">
                <div class="ficha-card-head">
                  <div><h3>📚 Cómo va por materia</h3><p class="card-sub">Avance sobre las unidades publicadas de cada materia.</p></div>
                </div>
                <div data-ficha-subjects>${fichaSubjectProgressMarkup(perSubject)}</div>
              </article>

              ${fichaNextStepMarkup(missing)}

              <article class="ficha-card ficha-span-2">
                <div class="ficha-card-head">
                  <div><h3>🧩 Unidades asignadas</h3><p class="card-sub">Estatus, intentos y precisión por unidad.</p></div>
                </div>
                <div data-ficha-units>${detail ? fichaUnitsMarkup(data, detail) : fichaLoadingMarkup('Cargando unidades…')}</div>
              </article>

              <article class="ficha-card ficha-span-2">
                <div class="ficha-card-head">
                  <div><h3>🕒 Actividad reciente</h3><p class="card-sub">Últimos ejercicios y quizzes registrados.</p></div>
                </div>
                <div data-ficha-activity>${detail ? fichaActivityMarkup(data, student, detail) : fichaLoadingMarkup('Cargando actividad…')}</div>
              </article>
            </div>
          </section>

          <section class="ficha-panel hidden" data-ficha-panel="perfil" id="ficha-panel-perfil" role="tabpanel">
            <div data-ficha-profile-panel>${fichaProfilePanelMarkup(student, profile)}</div>
          </section>

          <section class="ficha-panel hidden" data-ficha-panel="observaciones" id="ficha-panel-observaciones" role="tabpanel">
            ${fichaObservationsPanelMarkup(student)}
          </section>
        </div>
      </section>
    </div>
  `;
}

function showFichaToast(message, kind = 'ok') {
  const dialog = document.querySelector('.ficha-dialog');
  if (!dialog) {
    if (kind === 'error') setError(message);
    else setNotice(message);
    return;
  }

  let toast = document.querySelector('[data-ficha-toast]');
  if (!toast) {
    toast = document.createElement('div');
    toast.dataset.fichaToast = '';
    document.body.appendChild(toast);
  }

  toast.className = `ficha-toast ${kind}`;
  toast.textContent = message;
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => toast.remove(), 4200);
}

function bindFichaProfileForm(studentId, scope = document) {
  const form = scope.querySelector(`[data-save-profile="${studentId}"]`);
  if (form) form.addEventListener('submit', (event) => saveStudentProfile(event, studentId));
}

function bindFichaEvents(studentId) {
  const overlay = document.querySelector('[data-ficha-overlay]');
  if (!overlay) return;

  const close = () => closeStudentFicha();

  overlay.querySelectorAll('[data-ficha-close]').forEach((button) => {
    button.addEventListener('click', close);
  });

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) close();
  });

  overlay.querySelectorAll('[data-ficha-tab]').forEach((button) => {
    button.addEventListener('click', () => {
      const tab = button.dataset.fichaTab;
      overlay.querySelectorAll('[data-ficha-tab]').forEach((item) => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });
      overlay.querySelectorAll('[data-ficha-panel]').forEach((panel) => {
        panel.classList.toggle('hidden', panel.dataset.fichaPanel !== tab);
      });
    });
  });

  bindFichaProfileForm(studentId, overlay);

  const observationForm = overlay.querySelector(`[data-add-observation="${studentId}"]`);
  if (observationForm) observationForm.addEventListener('submit', (event) => addObservation(event, studentId));

  state.fichaEscHandler = trapDialogFocus(overlay, close);

  loadObservations(studentId);
}

function closeStudentFicha({ silent = false } = {}) {
  const overlay = document.querySelector('[data-ficha-overlay]');
  if (overlay) overlay.remove();
  document.querySelectorAll('[data-ficha-toast]').forEach((toast) => toast.remove());

  document.body.classList.remove('ficha-open');

  if (state.fichaEscHandler) {
    // El helper ya devuelve el foco al disparador; no lo duplicamos aquí.
    state.fichaEscHandler();
    state.fichaEscHandler = null;
  }

  const trigger = state.fichaTrigger;
  state.fichaStudentId = null;
  state.fichaTrigger = null;

  if (!silent && trigger?.isConnected) trigger.focus();
}

function openStudentFicha(studentId, button = null) {
  const data = state.dashboard;
  const student = (data?.students || []).find((item) => item.id === studentId);
  if (!student) return;

  closeStudentFicha({ silent: true });
  state.fichaStudentId = studentId;
  state.fichaTrigger = button;

  document.body.insertAdjacentHTML('beforeend', studentFichaMarkup(data, student));
  document.body.classList.add('ficha-open');

  bindFichaEvents(studentId);
  loadFichaDetail(studentId);

  requestAnimationFrame(() => {
    document.querySelector('[data-ficha-close]')?.focus();
  });
}

function applyStudentDetail(data, student, detail) {
  const dialog = [...document.querySelectorAll('[data-ficha-dialog]')]
    .find((item) => item.dataset.fichaDialog === student.id);
  if (!dialog) return;

  const stats = detail?.stats || {};
  const scoreRow = (data.overview?.scores?.students || []).find((item) => item.code === student.student_code) || {};
  const unitsTotal = Number(scoreRow.units_total ?? data.overview?.published_units_total ?? 0);

  const setStat = (key, value) => {
    const element = dialog.querySelector(`[data-ficha-stat="${key}"]`);
    if (element) element.textContent = value;
  };
  const setStatLabel = (key, value) => {
    const element = dialog.querySelector(`[data-ficha-stat-label="${key}"]`);
    if (element) element.textContent = value;
  };

  setStat('xp', Number(stats.xp ?? scoreRow.xp ?? 0).toLocaleString('es-MX'));
  setStat('streak', String(stats.streak ?? 0));
  if (stats.best != null) setStatLabel('streak', `Racha actual · récord ${stats.best}`);
  setStat('units', unitsTotal ? `${stats.units ?? 0}/${unitsTotal}` : String(stats.units ?? 0));
  setStat('accuracy', stats.accuracy != null ? `${Math.round(stats.accuracy)}%` : '—');

  const last = dialog.querySelector('[data-ficha-last]');
  if (last) {
    last.textContent = stats.last ? `Última actividad ${formatRelative(stats.last)}` : 'Sin actividad registrada';
  }

  const subjectBox = dialog.querySelector('[data-ficha-subjects]');
  if (subjectBox) {
    const perSubject = subjectProgressFromDetail(data, detail);
    if (perSubject) subjectBox.innerHTML = fichaSubjectProgressMarkup(perSubject);
  }

  const unitsBox = dialog.querySelector('[data-ficha-units]');
  if (unitsBox) unitsBox.innerHTML = fichaUnitsMarkup(data, detail);

  const activityBox = dialog.querySelector('[data-ficha-activity]');
  if (activityBox) activityBox.innerHTML = fichaActivityMarkup(data, student, detail);

  dialog.dataset.detailLoaded = '1';
}

async function loadFichaDetail(studentId) {
  const { data, error } = await supabase.rpc('app_student_detail', { p_student_id: studentId });

  const dialog = [...document.querySelectorAll('[data-ficha-dialog]')]
    .find((item) => item.dataset.fichaDialog === studentId);
  if (!dialog) return;

  if (error || !data) {
    const message = `No se pudo cargar el detalle: ${error?.message || 'error'}`;
    const unitsBox = dialog.querySelector('[data-ficha-units]');
    const activityBox = dialog.querySelector('[data-ficha-activity]');
    if (unitsBox) unitsBox.innerHTML = `<p class="ficha-empty">${escapeHtml(message)}</p>`;
    if (activityBox) activityBox.innerHTML = `<p class="ficha-empty">${escapeHtml(message)}</p>`;
    return;
  }

  const student = (state.dashboard?.students || []).find((item) => item.id === studentId);
  if (!student) return;

  applyStudentDetail(state.dashboard, student, data);
}

async function saveStudentProfile(event, studentId) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);

  const split = (value) => String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const parseJson = (value) => {
    const text = String(value || '').trim();
    if (!text) return {};
    try {
      const parsed = JSON.parse(text);
      return parsed && typeof parsed === 'object' ? parsed : { nota: text };
    } catch {
      return { nota: text };
    }
  };

  const payload = {
    student_id: studentId,
    career_choice: String(data.get('career_choice') || '').trim() || null,
    weaknesses: split(data.get('weaknesses')),
    vocational_notes: String(data.get('vocational_notes') || '').trim() || null,
    updated_at: new Date().toISOString()
  };

  // Los campos derivados de los tests (carreras sugeridas, intereses,
  // aptitudes, fortalezas) solo se incluyen si el formulario los expone,
  // para no borrar resultados guardados por los tests del alumno.
  if (data.has('career_suggestions')) payload.career_suggestions = split(data.get('career_suggestions'));
  if (data.has('interests')) payload.interests = split(data.get('interests'));
  if (data.has('aptitudes')) payload.aptitudes = split(data.get('aptitudes'));
  if (data.has('strengths')) payload.strengths = split(data.get('strengths'));

  // Los tests se guardan con app_save_student_test. Solo incluirlos si el
  // formulario los expone para no borrar resultados ya guardados.
  if (data.has('personality')) payload.personality = parseJson(data.get('personality'));
  if (data.has('aptitude')) payload.aptitude = parseJson(data.get('aptitude'));

  state.error = '';
  state.notice = '';

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;

  const { error } = await supabase.from('student_profiles').upsert(payload, { onConflict: 'student_id' });

  if (submitButton) submitButton.disabled = false;

  if (error) {
    showFichaToast(error?.message || 'No se pudo guardar el perfil profesional.', 'error');
    return;
  }

  if (state.dashboard?.studentProfiles) {
    const previous = state.dashboard.studentProfiles.get(studentId) || {};
    state.dashboard.studentProfiles.set(studentId, { ...previous, ...payload });
  }

  const panel = document.querySelector('[data-ficha-profile-panel]');
  const student = (state.dashboard?.students || []).find((item) => item.id === studentId);
  if (panel && student && state.dashboard?.studentProfiles) {
    panel.innerHTML = fichaProfilePanelMarkup(student, state.dashboard.studentProfiles.get(studentId) || {});
    bindFichaProfileForm(studentId, panel);
  }

  showFichaToast('Perfil profesional guardado.', 'ok');
}

async function loadObservations(studentId) {
  const list = document.querySelector(`[data-observations-list="${studentId}"]`);
  if (!list) return;

  const { data, error } = await supabase
    .from('observations')
    .select('id,category,body,visibility,created_at,author_id')
    .eq('student_id', studentId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false });

  if (error || !data?.length) {
    list.innerHTML = error
      ? `<p class="ficha-empty">No se pudieron cargar las observaciones: ${escapeHtml(error.message || 'error')}</p>`
      : '<p class="ficha-empty">Sin observaciones todavía. La primera que registres aparecerá aquí.</p>';
    return;
  }

  list.innerHTML = `
    <div class="ficha-observation-list">
      ${data.map((item) => `
        <article class="ficha-observation">
          <div class="ficha-observation-head">
            <span class="ficha-chip">${escapeHtml(item.category || 'General')}</span>
            <span class="ficha-chip ${item.visibility === 'family' ? 'success' : ''}">${item.visibility === 'family' ? '👨‍👩‍👧 Tutor' : '🔒 Interno'}</span>
            <small>${escapeHtml(formatRelative(item.created_at))}</small>
          </div>
          <p>${escapeHtml(item.body)}</p>
        </article>
      `).join('')}
    </div>
  `;
}

async function addObservation(event, studentId) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);

  const category = String(data.get('category') || '').trim();
  const body = String(data.get('body') || '').trim();
  const visibility = String(data.get('visibility') || 'internal');

  if (!body) return;

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;

  state.error = '';
  state.notice = '';

  const { error } = await supabase.from('observations').insert({
    student_id: studentId,
    author_id: state.profile?.id ?? null,
    category: category || null,
    body,
    visibility
  });

  if (error) {
    showFichaToast(error?.message || 'No se pudo guardar la observación.', 'error');
    if (submitButton) submitButton.disabled = false;
    return;
  }

  form.reset();
  if (submitButton) submitButton.disabled = false;
  await loadObservations(studentId);
  showFichaToast('Observación guardada.', 'ok');
}

async function saveGrade(button) {
  const assessmentId = button.dataset.saveGrade;
  const studentId = button.dataset.student;
  const box = button.closest('.assessment-box');
  const input = box?.querySelector(`[data-grade-student="${studentId}"]`);

  if (!assessmentId || !studentId || !input || button.disabled) return;

  const raw = input.value.trim();
  const score = raw === '' ? null : Number(raw);

  if (score !== null && (Number.isNaN(score) || score < 0)) {
    setError('El puntaje debe ser un número válido.');
    return;
  }

  state.error = '';
  state.notice = '';
  button.disabled = true;
  button.textContent = '…';

  const { error } = await supabase.from('grades').upsert({
    assessment_id: assessmentId,
    student_id: studentId,
    score,
    status: score === null ? 'pending' : 'recorded',
    recorded_by: state.profile?.id ?? null,
    recorded_at: new Date().toISOString()
  }, { onConflict: 'assessment_id,student_id' });

  if (error) {
    setError(error?.message || 'No se pudo guardar la calificación.');
    button.disabled = false;
    button.textContent = 'Guardar';
    return;
  }

  setNotice('Calificación guardada.');
  button.disabled = false;
  button.textContent = 'Guardar';
}

async function createAssessment(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);

  const subjectId = form.dataset.createAssessment;
  const groupId = form.dataset.group;
  const name = String(data.get('name') || '').trim();
  const type = String(data.get('type') || 'other');
  const maxScore = Number(data.get('max_score') || 0);
  const assessmentDate = String(data.get('assessment_date') || '').trim() || null;
  let termId = String(data.get('term_id') || '');

  if (!name || !maxScore || maxScore <= 0 || !groupId) {
    setError('Completa nombre, puntaje máximo y grupo.');
    return;
  }

  if (!termId) {
    termId = state.dashboard?.terms?.[0]?.id;
  }

  if (!termId) {
    setError('No hay un trimestre configurado para esta evaluación.');
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;

  state.error = '';
  state.notice = '';

  const { error } = await supabase.from('assessments').insert({
    group_id: groupId,
    subject_id: subjectId,
    term_id: termId,
    name,
    type,
    max_score: maxScore,
    assessment_date: assessmentDate,
    created_by: state.profile?.id ?? null
  });

  if (error) {
    setError(error?.message?.includes('duplicate') || error?.code === '23505'
      ? 'Ya existe una evaluación con ese nombre en la materia.'
      : error?.message || 'No se pudo crear la evaluación.');
    if (submitButton) submitButton.disabled = false;
    return;
  }

  setNotice('Evaluación creada. Ahora puedes calificar a cada alumno.');
  await loadDashboard(state.profile);
}

async function createTask(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);

  const groupId = String(data.get('group_id') || '');
  const subjectId = String(data.get('subject_id') || '');
  const unitId = String(data.get('unit_id') || '').trim();
  const title = String(data.get('title') || '').trim();
  const instructions = String(data.get('instructions') || '').trim();
  const taskType = String(data.get('task_type') || 'project');
  const maxScore = Number(data.get('max_score') || 0);
  const dueRaw = String(data.get('due_at') || '').trim();

  if (!groupId || !subjectId || !title || !maxScore || maxScore <= 0) {
    setError('Completa grupo, materia, título y puntaje máximo.');
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Creando…';
  }

  state.error = '';
  state.notice = '';

  const { error } = await supabase.from('tasks').insert({
    group_id: groupId,
    subject_id: subjectId,
    unit_id: unitId || null,
    title,
    instructions: instructions || null,
    task_type: taskType,
    due_at: dueRaw ? new Date(dueRaw).toISOString() : null,
    max_score: maxScore,
    created_by: state.profile?.id ?? null
  });

  if (error) {
    setError(error?.message || 'No se pudo crear la tarea.');
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Crear tarea';
    }
    return;
  }

  setNotice('Tarea creada. Ya puedes registrar entregas y calificaciones.');
  await refreshStaffTasks();
  await refreshStaffActivity().catch(() => {});
  renderDashboard();
}

async function refreshStaffTasks() {
  const { data, error } = await supabase.rpc('app_staff_tasks');
  if (error) throw error;
  if (state.dashboard) state.dashboard.tasks = (data || {}).tasks || [];
}

async function refreshStaffActivity() {
  const { data, error } = await supabase.rpc('app_activity_log', { p_limit: 80 });
  if (error) throw error;
  if (state.dashboard) state.dashboard.activity = (data || {}).entries || [];
}

async function saveTaskSubmission(button) {
  const row = button.closest('[data-task-row]');
  if (!row) return;

  const taskId = row.dataset.taskId;
  const studentId = row.dataset.studentId;
  const status = row.dataset.status || 'pending';
  const scoreInput = row.querySelector('[data-task-score]');
  const rawScore = String(scoreInput?.value || '').trim();
  const score = rawScore === '' ? null : Number(rawScore);
  const maxScore = Number(scoreInput?.max || 0);

  if (score !== null && Number.isNaN(score)) {
    setError('El puntaje debe ser un número.');
    return;
  }
  if (score !== null && maxScore && score > maxScore) {
    setError(`El puntaje no puede superar ${maxScore}.`);
    return;
  }

  button.disabled = true;
  const original = button.textContent;
  button.textContent = '…';
  state.error = '';
  state.notice = '';

  const submittedAt = status === 'pending' ? null : new Date().toISOString();

  const { error } = await supabase.from('task_submissions').upsert({
    task_id: taskId,
    student_id: studentId,
    status,
    score,
    submitted_at: submittedAt,
    recorded_by: state.profile?.id ?? null,
    updated_at: new Date().toISOString()
  }, { onConflict: 'task_id,student_id' });

  if (error) {
    setError(error?.message || 'No se pudo guardar la entrega.');
    button.disabled = false;
    button.textContent = original;
    return;
  }

  const task = (state.dashboard?.tasks || []).find((item) => item.id === taskId);
  if (task) {
    const submission = (task.submissions || []).find((item) => item.student_id === studentId);
    if (submission) {
      submission.status = status;
      submission.score = score;
      submission.submitted_at = submittedAt;
      submission.updated_at = new Date().toISOString();
    }
    const done = (task.submissions || []).filter((item) => item.status === 'submitted' || item.status === 'late').length;
    const counter = appRoot.querySelector(`[data-task-count="${taskId}"]`);
    if (counter) counter.textContent = `${done}/${(task.submissions || []).length} entregadas`;
  }

  await refreshStaffActivity().catch(() => {});

  button.disabled = false;
  button.textContent = '✓ Guardado';
  window.setTimeout(() => {
    button.textContent = original;
  }, 1600);
}

function dashboardGroupStudents(groupId) {
  const dashboard = state.dashboard;
  if (!dashboard) return [];
  const group = (dashboard.groups || []).find((item) => item.id === groupId);
  if (Array.isArray(group?.students) && group.students.length) return group.students;
  return (dashboard.students || []).filter((student) => student.group_id === groupId);
}

async function openAttendanceHistory(groupId, button) {
  const box = appRoot.querySelector(`[data-history-box="${groupId}"]`);
  if (!box) return;

  if (!box.classList.contains('hidden')) {
    box.classList.add('hidden');
    button.textContent = 'Ver historial';
    return;
  }

  box.classList.remove('hidden');
  button.textContent = 'Ocultar historial';
  box.innerHTML = '<div class="spinner" aria-hidden="true"></div>';

  const students = dashboardGroupStudents(groupId);

  const { data: sessions, error: sessionsError } = await supabase
    .from('attendance_sessions')
    .select('id,session_date')
    .eq('group_id', groupId)
    .order('session_date', { ascending: false })
    .limit(12);

  if (sessionsError || !sessions?.length) {
    box.innerHTML = '<p class="empty-state">Todavía no hay sesiones de asistencia registradas.</p>';
    return;
  }

  const sessionIds = sessions.map((session) => session.id);
  const { data: rows, error: rowsError } = await supabase
    .from('attendance')
    .select('session_id,student_id,status')
    .in('session_id', sessionIds);

  if (rowsError) {
    box.innerHTML = '<p class="empty-state">No se pudo cargar el historial.</p>';
    return;
  }

  const statusEmoji = { present: '✅', late: '⏰', excused: '✳️', absent: '❌' };
  const byStudent = new Map();
  for (const student of students) {
    byStudent.set(student.id, { name: student.full_name, code: student.student_code, cells: new Map(), absences: 0 });
  }
  for (const row of rows || []) {
    const entry = byStudent.get(row.student_id);
    if (!entry) continue;
    entry.cells.set(row.session_id, row.status);
    if (row.status === 'absent') entry.absences += 1;
  }

  box.innerHTML = `
    <table class="attendance-history-table">
      <thead>
        <tr>
          <th>Alumno</th>
          ${sessions.map((session) => `<th>${escapeHtml(formatDate(String(session.session_date).slice(0, 10)))}</th>`).join('')}
          <th>Faltas</th>
        </tr>
      </thead>
      <tbody>
        ${[...byStudent.values()].map((entry) => `
          <tr>
            <td><strong>${escapeHtml(entry.name)}</strong><div class="muted"><small>${escapeHtml(entry.code)}</small></div></td>
            ${sessions.map((session) => `<td>${statusEmoji[entry.cells.get(session.id)] || '·'}</td>`).join('')}
            <td>${entry.absences}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
    <p class="muted"><small>✅ presente · ⏰ tarde · ✳️ justificado · ❌ falta · · sin registro</small></p>
  `;
}

function renderDashboard() {
  closeStudentFicha({ silent: true });
  closeTestModal({ silent: true });
  closeUnitAssignDialog();
  closePayDialog();
  appRoot.innerHTML = dashboardMarkup(state.profile);

  appRoot.querySelector('#logout-btn').addEventListener('click', signOut);

  const openStudentExam = (options = {}) => openFinalExam(appRoot, {
    onClose: () => {
      renderDashboard();
      loadDashboard(state.profile);
    },
    ...options
  });

  appRoot.querySelectorAll('[data-open-final-exam]').forEach((button) => {
    button.addEventListener('click', () => openStudentExam());
  });

  appRoot.querySelectorAll('[data-resume-final-exam]').forEach((button) => {
    button.addEventListener('click', () => openStudentExam({ resume: true }));
  });

  appRoot.querySelectorAll('[data-preview-final-exam]').forEach((button) => {
    button.addEventListener('click', () => {
      openFinalExam(appRoot, { preview: true, onClose: renderDashboard });
    });
  });

  appRoot.querySelectorAll('[data-exam-passing]').forEach((button) => {
    button.addEventListener('click', () => {
      const value = Number(button.dataset.examPassing);
      if (!Number.isFinite(value)) return;
      state.examPassingScore = value;
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-exam-scope]').forEach((button) => {
    button.addEventListener('click', () => {
      state.examScope = button.dataset.examScope === 'group' ? 'group' : 'all';
      if (state.examScope === 'all') state.examScopeGroup = '';
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-exam-group-scope]').forEach((select) => {
    select.addEventListener('change', () => {
      state.examScopeGroup = select.value;
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-exam-cohort]').forEach((button) => {
    button.addEventListener('click', () => {
      state.examTopicCohort = button.dataset.examCohort;
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-exam-status]').forEach((button) => {
    button.addEventListener('click', () => {
      state.examStatusFilter = button.dataset.examStatus;
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-exam-student-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.examStudentToggle;
      state.examExpandedStudent = state.examExpandedStudent === key ? '' : key;
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-exam-subject-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      state.examSubjectOpen = state.examSubjectOpen === button.dataset.examSubjectToggle ? '' : button.dataset.examSubjectToggle;
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-exam-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.examToggle;
      state.examOpen = state.examOpen === key ? '' : key;
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-exam-rules-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.examRulesToggle;
      state.examRulesOpen = state.examRulesOpen === key ? '' : key;
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-open-unit]').forEach((button) => {
    button.addEventListener('click', () => openUnit(button.dataset.openUnit));
  });

  appRoot.querySelectorAll('[data-preview-unit]').forEach((button) => {
    button.addEventListener('click', () => {
      const [unitId, versionId] = String(button.dataset.previewUnit).split(':');
      openUnitPreview(unitId, versionId);
    });
  });

  appRoot.querySelectorAll('[data-subject-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      state.subjectFilter = button.dataset.subjectFilter || 'all';
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-consent-ack]').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      appRoot.querySelectorAll('[data-consent-student]').forEach((button) => {
        button.disabled = !checkbox.checked;
      });
    });
  });

  appRoot.querySelectorAll('[data-consent-student]').forEach((button) => {
    button.addEventListener('click', () => acceptConsent(button.dataset.consentStudent, button));
  });

  appRoot.querySelectorAll('[data-revoke-consent]').forEach((button) => {
    button.addEventListener('click', () => {
      revokeConsent(button.dataset.revokeConsent, button.dataset.revokeName || '', button);
    });
  });

  appRoot.querySelectorAll('[data-invite-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const form = appRoot.querySelector(`[data-invite-form="${button.dataset.inviteToggle}"]`);
      if (form) form.classList.toggle('hidden');
    });
  });

  appRoot.querySelectorAll('[data-invite-cancel]').forEach((button) => {
    button.addEventListener('click', () => {
      const form = appRoot.querySelector(`[data-invite-form="${button.dataset.inviteCancel}"]`);
      if (form) form.classList.add('hidden');
    });
  });

  appRoot.querySelectorAll('[data-invite-form]').forEach((form) => {
    form.addEventListener('submit', inviteGuardian);
  });

  appRoot.querySelectorAll('[data-staff-tab]').forEach((button) => {
    button.addEventListener('click', () => {
      state.staffTab = button.dataset.staffTab;
      state.error = '';
      state.notice = '';
      setRoute(STAFF_TAB_ROUTES[state.staffTab] || state.staffTab);
      renderDashboard();
      if (state.staffTab === 'examen') {
        fetchExamAnalytics().then(() => {
          if (state.staffTab === 'examen') renderDashboard();
        });
      }
      if (state.staffTab === 'dashboard') {
        fetchPracticeLogs().then(() => {
          if (state.staffTab === 'dashboard') renderDashboard();
        });
      }
    });
  });

  appRoot.querySelectorAll('[data-pagination]').forEach((button) => {
    button.addEventListener('click', () => {
      const page = Number(button.dataset.page);
      if (!Number.isFinite(page) || page < 1) return;
      if (button.dataset.pagination === 'payments') state.paymentsPage = page;
      renderDashboard();
      appRoot.querySelector('[data-pagination]')?.scrollIntoView({ block: 'nearest' });
    });
  });

  appRoot.querySelectorAll('[data-ficha-toggle]').forEach((button) => {
    button.addEventListener('click', () => openStudentFicha(button.dataset.fichaToggle, button));
  });

  appRoot.querySelectorAll('[data-toggle-grades]').forEach((button) => {
    button.addEventListener('click', () => {
      const editor = appRoot.querySelector(`[data-grades-editor="${button.dataset.toggleGrades}"]`);
      if (editor) editor.classList.toggle('hidden');
    });
  });

  appRoot.querySelectorAll('[data-save-grade]').forEach((button) => {
    button.addEventListener('click', () => saveGrade(button));
  });

  appRoot.querySelectorAll('[data-create-assessment]').forEach((form) => {
    form.addEventListener('submit', createAssessment);
  });

  appRoot.querySelectorAll('[data-history-open]').forEach((button) => {
    button.addEventListener('click', () => openAttendanceHistory(button.dataset.historyOpen, button));
  });

  const createTeacherForm = appRoot.querySelector('#create-teacher-form');
  if (createTeacherForm) createTeacherForm.addEventListener('submit', createTeacher);

  const createGroupForm = appRoot.querySelector('#create-group-form');
  if (createGroupForm) createGroupForm.addEventListener('submit', createGroup);

  appRoot.querySelectorAll('[data-group-schedule-form]').forEach((form) => {
    form.addEventListener('submit', (event) => saveGroupSchedule(event, form.dataset.groupScheduleForm));
  });

  appRoot.querySelectorAll('[data-group-data-form]').forEach((form) => {
    form.addEventListener('submit', (event) => saveGroupData(event, form.dataset.groupDataForm));
  });

  appRoot.querySelectorAll('[data-students-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      state.studentsGroupFilter = button.dataset.studentsFilter;
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-group-add-student-form]').forEach((form) => {
    form.addEventListener('submit', (event) => assignStudentToGroup(event, form.dataset.groupAddStudentForm));
  });

  appRoot.querySelectorAll('[data-group-remove-student]').forEach((button) => {
    button.addEventListener('click', () => removeStudentFromGroup(button));
  });

  appRoot.querySelectorAll('[data-toggle-group-exam]').forEach((button) => {
    button.addEventListener('click', () => toggleGroupExam(button));
  });

  appRoot.querySelectorAll('[data-save-group-attempts]').forEach((button) => {
    button.addEventListener('click', () => saveGroupAttempts(button));
  });

  appRoot.querySelector('[data-save-global-attempts]')?.addEventListener('click', (event) => {
    saveGlobalAttempts(event.currentTarget);
  });

  appRoot.querySelectorAll('[data-invite-student-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      const select = form.querySelector('[data-invite-groups]');
      const groupId = select?.value || form.dataset.inviteGroupDefault || '';
      issueStudentLinkToken(event, groupId);
    });
  });

  appRoot.querySelectorAll('[data-copy-invitation]').forEach((button) => {
    button.addEventListener('click', async () => {
      const input = button.closest('[data-student-invitation]')?.querySelector('[data-invitation-url]');
      if (!input) return;

      try {
        await navigator.clipboard.writeText(input.value);
        button.textContent = 'Copiado ✓';
        setTimeout(() => {
          button.textContent = 'Copiar enlace';
        }, 2000);
      } catch {
        input.select();
        button.textContent = 'Copia manual';
      }
    });
  });

  appRoot.querySelectorAll('[data-dismiss-invitation]').forEach((button) => {
    button.addEventListener('click', () => {
      state.studentInvitation = null;
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-reset-student]').forEach((button) => {
    button.addEventListener('click', () => resetStudentPassword(button.dataset.resetStudent, button));
  });

  appRoot.querySelectorAll('[data-reissue-invite]').forEach((button) => {
    button.addEventListener('click', () => reissueStudentInvitation(button.dataset.reissueInvite, button));
  });

  appRoot.querySelectorAll('[data-toggle-user]').forEach((button) => {
    button.addEventListener('click', () => toggleUserActive(button));
  });

  appRoot.querySelectorAll('[data-ban-account]').forEach((button) => {
    button.addEventListener('click', () => banExternalAccount(button));
  });

  appRoot.querySelectorAll('[data-save-setting]').forEach((button) => {
    button.addEventListener('click', () => saveSetting(button.dataset.saveSetting, button));
  });

  appRoot.querySelectorAll('[data-resolve-request]').forEach((button) => {
    button.addEventListener('click', () => resolveDataRequest(button));
  });

  appRoot.querySelectorAll('[data-create-student-group]').forEach((form) => {
    form.addEventListener('submit', (event) => createStudent(event, form.dataset.createStudentGroup));
  });

  // Checklist de contraseña en vivo (qué cumple y qué falta).
  appRoot.querySelectorAll('[data-password-checklist]').forEach((list) => {
    const form = list.closest('form');
    const input = form?.querySelector('input[name="password"]');
    if (!input) return;
    const update = () => {
      const value = String(input.value || '');
      const checks = {
        length: value.length >= 12,
        upper: /[A-Z]/.test(value),
        lower: /[a-z]/.test(value),
        number: /\d/.test(value)
      };
      list.querySelectorAll('[data-req]').forEach((item) => {
        item.classList.toggle('ok', Boolean(checks[item.dataset.req]));
      });
    };
    input.addEventListener('input', update);
    update();
  });

  const adminCreateStudentForm = appRoot.querySelector('#admin-create-student-form');
  if (adminCreateStudentForm) {
    adminCreateStudentForm.addEventListener('submit', (event) => {
      const select = adminCreateStudentForm.querySelector('[data-admin-groups]');
      createStudent(event, select?.value);
    });
  }

  appRoot.querySelectorAll('[data-advise-student]').forEach((button) => {
    button.addEventListener('click', () => renderAdviseForm(button.dataset.adviseStudent));
  });

  appRoot.querySelectorAll('[data-attendance-open]').forEach((button) => {
    button.addEventListener('click', () => openAttendance(button.dataset.attendanceOpen));
  });

  appRoot.querySelectorAll('[data-attendance-close]').forEach((button) => {
    button.addEventListener('click', () => {
      const area = appRoot.querySelector(`[data-attendance-area="${button.dataset.attendanceClose}"]`);
      if (area) area.classList.add('hidden');
      button.style.display = 'none';
      const openButton = appRoot.querySelector(`[data-attendance-open="${button.dataset.attendanceClose}"]`);
      if (openButton) openButton.style.display = '';
    });
  });

  appRoot.querySelectorAll('[data-student-detail]').forEach((button) => {
    button.addEventListener('click', () => openStudentFicha(button.dataset.studentDetail, button));
  });

  appRoot.querySelectorAll('[data-start-test]').forEach((button) => {
    button.addEventListener('click', () => startStudentTest(button.dataset.startTest));
  });

  appRoot.querySelectorAll('[data-activate-unit]').forEach((button) => {
    button.addEventListener('click', () => activateUnitCard(button));
  });

  appRoot.querySelectorAll('[data-manage-assignment]').forEach((button) => {
    button.addEventListener('click', () => manageUnitAssignment(button));
  });

  appRoot.querySelectorAll('[data-open-pay-dialog]').forEach((button) => {
    button.addEventListener('click', () => openPayDialog(button.dataset.openPayDialog, button.dataset.payMode || 'payment'));
  });

  appRoot.querySelectorAll('[data-void-payment]').forEach((button) => {
    button.addEventListener('click', () => voidPayment(button));
  });

  appRoot.querySelectorAll('[data-receipt-payment]').forEach((button) => {
    button.addEventListener('click', () => downloadPaymentReceipt(button.dataset.receiptPayment));
  });

  const subjectsGroupSelect = appRoot.querySelector('[data-subjects-group]');
  if (subjectsGroupSelect) {
    subjectsGroupSelect.addEventListener('change', () => {
      state.subjectsGroupId = subjectsGroupSelect.value;
      renderDashboard();
    });
  }

  appRoot.querySelectorAll('[data-close-assignment]').forEach((button) => {
    button.addEventListener('click', () => setAssignmentStatus(button, 'closed'));
  });

  appRoot.querySelectorAll('[data-reopen-assignment]').forEach((button) => {
    button.addEventListener('click', () => setAssignmentStatus(button, 'active'));
  });

  const sidebarToggle = appRoot.querySelector('#sidebar-toggle');
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      localStorage.setItem('ecoems_sidebar', state.sidebarCollapsed ? 'collapsed' : 'open');
      const shell = appRoot.querySelector('.staff-app');
      if (shell) shell.classList.toggle('collapsed', state.sidebarCollapsed);
      const expanded = !state.sidebarCollapsed;
      sidebarToggle.setAttribute('aria-expanded', String(expanded));
      sidebarToggle.title = expanded ? 'Ocultar menú' : 'Mostrar menú';
      const emoji = sidebarToggle.querySelector('.nav-emoji');
      const text = sidebarToggle.querySelector('.nav-text');
      if (emoji) emoji.textContent = expanded ? '«' : '»';
      if (text) text.textContent = expanded ? 'Ocultar menú' : 'Mostrar menú';
    });
  }

  appRoot.querySelectorAll('[data-subject-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const subjectId = button.dataset.subjectToggle;
      toggleCollapsedSubject(subjectId);
      const card = button.closest('.board-subject');
      if (!card) return;
      const collapsed = state.collapsedSubjects.has(subjectId);
      card.classList.toggle('collapsed', collapsed);
      button.setAttribute('aria-expanded', String(!collapsed));
    });
  });

  appRoot.querySelectorAll('[data-activity-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.activityFilter;
      appRoot.querySelectorAll('[data-activity-filter]').forEach((item) => {
        item.classList.toggle('active', item === button);
      });
      appRoot.querySelectorAll('[data-activity-kind]').forEach((item) => {
        item.classList.toggle('hidden', filter !== 'todo' && item.dataset.activityKind !== filter);
      });
    });
  });

  const createTaskForm = appRoot.querySelector('#create-task-form');
  if (createTaskForm) createTaskForm.addEventListener('submit', createTask);

  const taskGeneratorForm = appRoot.querySelector('#task-generator-form');
  if (taskGeneratorForm) taskGeneratorForm.addEventListener('submit', createGeneratedTask);

  appRoot.querySelectorAll('[data-gen-source]').forEach((select) => {
    select.addEventListener('change', () => {
      state.taskGenSource = select.value;
      state.taskGenTopic = '';
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-gen-preview]').forEach((button) => {
    button.addEventListener('click', () => {
      const form = button.closest('#task-generator-form');
      if (!form) return;
      const source = String(form.querySelector('[data-gen-source]')?.value || 'mate');
      const topic = String(form.querySelector('[data-gen-topic]')?.value || '');
      const count = Math.max(1, Math.min(20, Number(form.querySelector('[data-gen-count]')?.value || 5)));
      if (!topic) {
        setError('Elige un tema para generar la tarea.');
        return;
      }
      const generated = generateTaskContent(source, topic, count);
      const titleInput = form.querySelector('[data-gen-title]');
      const instructionsInput = form.querySelector('[data-gen-instructions]');
      if (titleInput) titleInput.value = generated.title;
      if (instructionsInput) instructionsInput.value = generated.instructions;
      state.error = '';
      state.notice = '';
      setNotice('Vista previa generada. Revisa y edita antes de crear la tarea.');
    });
  });

  appRoot.querySelectorAll('[data-task-status]').forEach((button) => {
    button.addEventListener('click', () => {
      const row = button.closest('[data-task-row]');
      if (!row) return;
      row.dataset.status = button.dataset.taskStatus;
      row.querySelectorAll('[data-task-status]').forEach((item) => {
        item.classList.toggle('active', item === button);
      });
    });
  });

  appRoot.querySelectorAll('[data-save-task-submission]').forEach((button) => {
    button.addEventListener('click', () => saveTaskSubmission(button));
  });

  wireThemeToggle();

  if (state.staffTab === 'asistencia') {
    hydrateAttendanceSummaries();
  }
}

async function createGroup(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);

  const name = String(data.get('name') || '').trim();
  const level = String(data.get('level') || '').trim();
  const teacherId = String(data.get('teacher_id') || '').trim();
  const yearId = state.dashboard?.activeYear?.id || state.dashboard?.year?.id;

  if (!name || !teacherId || !yearId) {
    setError('Completa el nombre, el profesor y asegúrate de tener un año escolar activo.');
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Creando…';
  }

  state.error = '';
  state.notice = '';

  try {
    const { error } = await supabase.from('groups').insert({
      academic_year_id: yearId,
      name,
      level: level || null,
      teacher_id: teacherId,
      active: true
    });

    if (error) throw error;

    setNotice(`Grupo ${name} creado. Ahora puedes configurar su horario.`);
    form.reset();
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || 'No se pudo crear el grupo.');
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Crear grupo';
    }
  }
}

async function assignStudentToGroup(event, groupId) {
  event.preventDefault();
  const form = event.currentTarget;
  const studentId = String(form.querySelector('select[name="student_id"]')?.value || '').trim();

  if (!studentId) {
    setError('Selecciona un alumno para asignar al grupo.');
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Asignando…';
  }

  state.error = '';
  state.notice = '';

  try {
    const { error } = await supabase.rpc('app_group_assign_student', {
      p_group_id: groupId,
      p_student_id: studentId
    });

    if (error) throw error;

    setNotice('Alumno asignado al grupo.');
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || 'No se pudo asignar al alumno.');
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Asignar';
    }
  }
}

async function removeStudentFromGroup(button) {
  const studentId = button.dataset.groupRemoveStudent;
  const studentName = button.dataset.groupRemoveName || 'el alumno';
  const groupName = button.dataset.groupRemoveGroup || 'este grupo';

  if (!studentId || button.disabled) return;
  if (!window.confirm(`¿Quitar a ${studentName} de ${groupName}? Quedará sin grupo y podrás asignarlo a otro desde aquí.`)) return;

  state.error = '';
  state.notice = '';
  button.disabled = true;
  button.textContent = 'Quitando…';

  try {
    const { error } = await supabase.rpc('app_group_unassign_student', {
      p_student_id: studentId
    });

    if (error) throw error;

    setNotice(`${studentName} quedó sin grupo.`);
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || 'No se pudo quitar al alumno del grupo.');
    button.disabled = false;
    button.textContent = 'Quitar';
  }
}

async function saveGroupData(event, groupId) {
  event.preventDefault();
  const form = event.currentTarget;
  const name = String(form.querySelector('input[name="name"]')?.value || '').trim();
  const level = String(form.querySelector('input[name="level"]')?.value || '').trim();

  if (!name) {
    setError('El nombre del grupo no puede quedar vacío.');
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Guardando…';
  }

  state.error = '';
  state.notice = '';

  try {
    const { error } = await supabase.rpc('app_update_group', {
      p_group_id: groupId,
      p_name: name,
      p_level: level || null
    });

    if (error) throw error;

    setNotice(`Grupo ${name} actualizado.`);
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || 'No se pudo actualizar el grupo.');
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Guardar datos';
    }
  }
}

async function saveGroupSchedule(event, groupId) {
  event.preventDefault();
  const form = event.currentTarget;
  const days = [...form.querySelectorAll('input[name="days"]:checked')]
    .map((input) => Number(input.value))
    .sort((a, b) => a - b);
  const start = form.querySelector('input[name="start"]')?.value || null;
  const end = form.querySelector('input[name="end"]')?.value || null;

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Guardando…';
  }

  state.error = '';
  state.notice = '';

  try {
    const { error } = await supabase.rpc('app_set_group_schedule', {
      p_group_id: groupId,
      p_schedule_days: days,
      p_schedule_start: start,
      p_schedule_end: end
    });

    if (error) throw error;

    setNotice('Horario del grupo guardado.');
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || 'No se pudo guardar el horario.');
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Guardar horario';
    }
  }
}

async function toggleGroupExam(button) {
  const groupId = button.dataset.toggleGroupExam;
  const enabled = button.dataset.enabled !== '1';
  if (!groupId || button.disabled) return;

  state.error = '';
  state.notice = '';
  button.disabled = true;
  button.textContent = 'Guardando…';

  try {
    const { error } = await supabase.rpc('app_upsert_group_exam_config', {
      p_group_id: groupId,
      p_exam_enabled: enabled
    });

    if (error) throw error;

    setNotice(enabled
      ? 'Examen activado para este grupo.'
      : 'Examen desactivado para este grupo.');
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || 'No se pudo actualizar el examen del grupo.');
    button.disabled = false;
    button.textContent = enabled ? 'Activar para este grupo' : 'Desactivar para este grupo';
  }
}

async function saveGlobalAttempts(button) {
  const input = appRoot.querySelector('[data-global-attempts-value]');
  if (!input || button.disabled) return;

  const maxAttempts = Number(input.value);
  if (!Number.isInteger(maxAttempts) || maxAttempts < 0 || maxAttempts > 999) {
    setError('Los intentos deben ser un número entero entre 0 (ilimitado) y 999.');
    return;
  }

  state.error = '';
  state.notice = '';
  button.disabled = true;
  button.textContent = 'Guardando…';

  try {
    const { error } = await supabase.rpc('app_set_final_exam_max_attempts', {
      p_max_attempts: maxAttempts
    });
    if (error) throw error;

    setNotice(maxAttempts
      ? `Límite global guardado: ${maxAttempts} intentos.`
      : 'Límite global guardado: ilimitado.');
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || 'No se pudo guardar el límite global de intentos.');
    button.disabled = false;
    button.textContent = 'Guardar límite global';
  }
}

async function saveGroupAttempts(button) {
  const groupId = button.dataset.saveGroupAttempts;
  const input = appRoot.querySelector(`[data-group-attempts-value="${groupId}"]`);
  if (!groupId || !input || button.disabled) return;

  const maxAttempts = Number(input.value);
  if (!Number.isInteger(maxAttempts) || maxAttempts < 0 || maxAttempts > 999) {
    setError('Los intentos deben ser un número entero entre 0 (ilimitado) y 999.');
    return;
  }

  state.error = '';
  state.notice = '';
  button.disabled = true;
  button.textContent = 'Guardando…';

  try {
    const { error } = await supabase.rpc('app_set_group_exam_attempts', {
      p_group_id: groupId,
      p_max_attempts: maxAttempts
    });
    if (error) throw error;

    setNotice(maxAttempts
      ? `Intentos del grupo guardados: ${maxAttempts}.`
      : 'Intentos del grupo guardados: ilimitados.');
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || 'No se pudieron guardar los intentos del grupo.');
    button.disabled = false;
    button.textContent = 'Guardar intentos';
  }
}

async function createTeacher(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);

  const fullName = String(data.get('full_name') || '').trim();
  const email = String(data.get('email') || '').trim().toLowerCase();
  const password = String(data.get('password') || '');

  if (
    !fullName ||
    !email ||
    password.length < 12 ||
    !/[a-z]/.test(password) ||
    !/[A-Z]/.test(password) ||
    !/\d/.test(password)
  ) {
    setError('Completa los datos: nombre, correo y contraseña de al menos 12 caracteres con mayúscula, minúscula y número.');
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Creando…';

  state.error = '';
  state.notice = '';

  try {
    const { data: result, error } = await supabase.functions.invoke('admin-create-teacher', {
      body: { full_name: fullName, email, password }
    });

    if (error) throw error;
    if (!result?.ok) throw new Error(result?.error || 'No se pudo crear el profesor');

    setNotice(`Profesor ${result.profile.full_name} creado. Entrégale el correo y la contraseña.`);
    form.reset();
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || 'No se pudo crear el profesor.');
    submitButton.disabled = false;
    submitButton.textContent = 'Crear profesor';
  }
}

async function resetStudentPassword(studentId, button) {
  if (!studentId || button.disabled) return;

  state.error = '';
  state.notice = '';
  button.disabled = true;
  button.textContent = 'Generando…';

  try {
    const { data: result, error } = await supabase.functions.invoke('admin-reset-student-password', {
      body: { student_id: studentId }
    });

    if (error) throw error;
    if (!result?.temporary_password) throw new Error(result?.error || 'No se pudo restablecer la contraseña');

    const name = button.dataset.studentName || result.username || 'el alumno';
    setNotice(`Contraseña temporal de ${name} (${result.username}): ${result.temporary_password}. Entrégala una sola vez.`);
    button.disabled = false;
    button.textContent = 'Nueva contraseña';
  } catch (error) {
    setError(error?.message || 'No se pudo restablecer la contraseña.');
    button.disabled = false;
    button.textContent = 'Nueva contraseña';
  }
}

async function toggleUserActive(button) {
  const userId = button.dataset.toggleUser;
  const currentlyActive = button.dataset.active === '1';

  if (!userId || button.disabled) return;

  const targetName = button.closest('li')?.querySelector('strong')?.textContent || 'usuario';

  if (!currentlyActive && !window.confirm(`¿Activar la cuenta de ${targetName}?`)) return;
  if (currentlyActive && !window.confirm(`¿Desactivar la cuenta de ${targetName}? Perderá el acceso de inmediato.`)) return;

  state.error = '';
  state.notice = '';
  button.disabled = true;

  try {
    const { data: result, error } = await supabase.functions.invoke('deactivate-user', {
      body: { user_id: userId, active: !currentlyActive }
    });

    if (error) throw error;
    if (!result?.ok) throw new Error(result?.error || 'No se pudo actualizar la cuenta');

    setNotice(`Cuenta de ${targetName} ${result.active ? 'activada' : 'desactivada'}.`);
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || 'No se pudo actualizar la cuenta.');
    button.disabled = false;
  }
}

async function banExternalAccount(button) {
  const userId = button.dataset.banAccount;
  const ban = button.dataset.ban === '1';

  if (!userId || button.disabled) return;

  const email = button.closest('li')?.querySelector('strong')?.textContent || 'la cuenta';

  if (!window.confirm(
    ban
      ? `¿Bloquear ${email}? No podrá iniciar sesión con esa cuenta.`
      : `¿Desbloquear ${email}? Volverá a poder iniciar sesión (seguirá sin ver contenido hasta que se vincule).`
  )) return;

  state.error = '';
  state.notice = '';
  button.disabled = true;

  try {
    const { data: result, error } = await supabase.rpc('app_ban_account', {
      p_user_id: userId,
      p_ban: ban
    });

    if (error) throw error;
    if (!result?.ok) throw new Error(result?.error || 'No se pudo actualizar la cuenta');

    setNotice(`Cuenta ${email} ${ban ? 'bloqueada' : 'desbloqueada'}.`);
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || 'No se pudo actualizar la cuenta.');
    button.disabled = false;
  }
}

async function saveSetting(key, button) {
  const input = appRoot.querySelector(`[data-setting-value="${key}"]`);
  if (!input || button.disabled) return;

  let value;
  try {
    value = JSON.parse(input.value);
  } catch {
    setError(`El valor de ${key} debe ser JSON válido.`);
    return;
  }

  state.error = '';
  state.notice = '';
  button.disabled = true;
  button.textContent = 'Guardando…';

  try {
    const { error } = await supabase
      .from('settings')
      .upsert({ key, value, updated_by: state.profile?.id ?? null });

    if (error) throw error;

    setNotice(`Configuración ${key} guardada.`);
    button.disabled = false;
    button.textContent = 'Guardar';
  } catch (error) {
    setError(error?.message || `No se pudo guardar ${key}.`);
    button.disabled = false;
    button.textContent = 'Guardar';
  }
}

function passwordChecklistMarkup() {
  return `
    <ul class="password-checklist" data-password-checklist aria-label="Requisitos de la contraseña">
      <li data-req="length">Mínimo 12 caracteres</li>
      <li data-req="upper">Una mayúscula</li>
      <li data-req="lower">Una minúscula</li>
      <li data-req="number">Un número</li>
    </ul>
  `;
}

function showCreateFormError(form, message) {
  const box = form.querySelector('[data-create-result]');
  if (box) {
    box.innerHTML = `
      <div class="answer-box incorrect">
        <strong>No se pudo dar de alta</strong>
        <p>${escapeHtml(message)}</p>
      </div>
    `;
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

async function createStudent(event, groupId) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);

  const fullName = String(data.get('full_name') || '').trim();
  const username = String(data.get('username') || '').trim().toLowerCase();
  const password = String(data.get('password') || '');
  const studentCode = String(data.get('student_code') || '').trim().toUpperCase();

  // El profesor puede elegir grupo si tiene más de uno; si no, usa el fijo.
  const groupSelect = form.querySelector('[data-create-student-group-select]');
  const finalGroupId = groupSelect?.value || groupId;

  if (!finalGroupId) {
    const message = 'Selecciona un grupo para el alumno. Si no tienes grupos, crea uno primero.';
    showCreateFormError(form, message);
    setError(message);
    return;
  }

  if (!fullName) {
    const message = 'Escribe el nombre completo del alumno.';
    showCreateFormError(form, message);
    setError(message);
    return;
  }

  if (
    password.length < 12 ||
    !/[a-z]/.test(password) ||
    !/[A-Z]/.test(password) ||
    !/\d/.test(password)
  ) {
    const message = 'La contraseña temporal debe tener 12+ caracteres con mayúscula, minúscula y número. El usuario se genera del nombre si lo dejas vacío.';
    showCreateFormError(form, message);
    setError(message);
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Dando de alta…';
  }

  state.error = '';
  state.notice = '';

  try {
    const resultBox = form.querySelector('[data-create-result]');
    const { data: result, error } = await supabase.functions.invoke('admin-create-student', {
      body: {
        full_name: fullName,
        username: username || null,
        password,
        group_id: finalGroupId,
        student_code: studentCode || null
      }
    });

    if (error) throw error;
    if (!result?.ok) throw new Error(result?.error || 'No se pudo dar de alta al alumno');

    if (resultBox) {
      resultBox.innerHTML = `
        <div class="answer-box correct">
          <strong>Alumno dado de alta</strong>
          <p>Usuario: <b>${escapeHtml(result.access.username)}</b><br>
          Contraseña temporal: <b>${escapeHtml(password)}</b><br>
          <small>Entrégaselas una vez. En su primer ingreso, el alumno deberá crear su propia contraseña.</small></p>
        </div>
      `;
    }

    setNotice(`Alumno ${result.student?.student_code || username} dado de alta en el grupo.`);
    form.reset();
    await loadDashboard(state.profile);
  } catch (error) {
    const message = error?.message || 'No se pudo dar de alta al alumno.';
    showCreateFormError(form, message);
    setError(message);
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Dar de alta';
    }
  }
}

function buildRedeemUrl(token) {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('link_token', token);
  return url.toString();
}

function invitationExpiryLabel(value) {
  const date = new Date(value || '');
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' });
}

async function issueStudentLinkToken(event, groupId) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);

  const fullName = String(data.get('full_name') || '').trim();
  const username = String(data.get('username') || '').trim().toLowerCase();
  const studentCode = String(data.get('student_code') || '').trim().toUpperCase();

  if (!groupId) {
    setError('Selecciona un grupo para el alumno.');
    return;
  }

  if (!fullName) {
    setError('Escribe el nombre completo del alumno.');
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Generando…';
  }

  state.error = '';
  state.notice = '';
  state.studentInvitation = null;

  try {
    const { data: result, error } = await supabase.functions.invoke('issue-student-link-token', {
      body: {
        full_name: fullName,
        username: username || null,
        group_id: groupId,
        student_code: studentCode || null
      }
    });

    if (error) throw error;
    if (!result?.ok) throw new Error(result?.error || 'No se pudo generar la invitación');

    const token = result.invitation?.token;
    if (!token) throw new Error('La invitación llegó sin token.');

    const redeemUrl = buildRedeemUrl(token);

    state.studentInvitation = {
      fullName,
      username: result.access?.username || '',
      studentCode: result.student?.student_code || studentCode || '',
      redeemUrl,
      expiresAtLabel: invitationExpiryLabel(result.invitation?.expires_at)
    };

    setNotice(`Invitación generada para ${fullName}. Comparte el enlace; vence en 72 h.`);
    await loadDashboard(state.profile);
  } catch (error) {
    setError(await functionErrorMessage(error, 'No se pudo generar la invitación.'));
    renderDashboard();
  }
}

async function reissueStudentInvitation(studentId, button) {
  if (!studentId || button.disabled) return;

  state.error = '';
  state.notice = '';
  button.disabled = true;
  button.textContent = 'Generando…';

  try {
    const { data: result, error } = await supabase.functions.invoke('issue-student-link-token', {
      body: { student_id: studentId }
    });

    if (error) throw error;
    if (!result?.ok) throw new Error(result?.error || 'No se pudo generar el enlace');

    const token = result.invitation?.token;
    if (!token) throw new Error('La invitación llegó sin token.');

    const redeemUrl = buildRedeemUrl(token);
    const fullName = result.access?.full_name || button.dataset.studentName || 'el alumno';
    const username = result.access?.username || '';

    state.studentInvitation = {
      fullName,
      username,
      studentCode: result.student?.student_code || '',
      redeemUrl,
      expiresAtLabel: invitationExpiryLabel(result.invitation?.expires_at)
    };

    state.staffTab = 'alumnos';
    setNotice(`Enlace de acceso generado para ${fullName}. Compártelo; vence en 72 h.`);
    await loadDashboard(state.profile);
  } catch (error) {
    setError(await functionErrorMessage(error, 'No se pudo generar el enlace de acceso.'));
    button.disabled = false;
    button.textContent = 'Enlace de acceso';
  }
}

function renderAdviseForm(studentId) {
  const box = appRoot.querySelector(`[data-advise-form="${studentId}"]`);
  if (!box) return;

  const group = (state.dashboard?.groups || []).find((item) =>
    item.students.some((student) => student.id === studentId)
  );
  const student = group?.students.find((item) => item.id === studentId);
  const guardians = student?.guardians || [];

  box.classList.toggle('hidden');
  if (box.classList.contains('hidden')) return;

  if (!guardians.length) {
    box.innerHTML = '<p class="empty-state">Este alumno no tiene tutores vinculados. Usa "Invitar tutor" primero.</p>';
    return;
  }

  box.innerHTML = `
    <span class="card-label">Aviso para ${escapeHtml(student?.full_name || 'el alumno')}</span>
    <select data-advise-guardian>
      ${guardians.map((guardian) => `
        <option value="${escapeHtml(guardian.id)}" data-phone="${escapeHtml(guardian.phone || '')}">
          ${escapeHtml(guardian.full_name)}${guardian.relationship ? ` (${escapeHtml(guardian.relationship)})` : ''}
        </option>
      `).join('')}
    </select>
    <textarea data-advise-body rows="3" placeholder="Escribe el aviso que quieres enviar…"></textarea>
    <div class="row">
      <button class="btn primary" data-advise-send="${escapeHtml(studentId)}">Enviar por WhatsApp</button>
      <button class="btn ghost" data-advise-close="${escapeHtml(studentId)}">Cerrar</button>
    </div>
  `;

  box.querySelector('[data-advise-send]').addEventListener('click', () => sendAdvise(studentId, student));
  box.querySelector('[data-advise-close]').addEventListener('click', () => box.classList.add('hidden'));
}

async function sendAdvise(studentId, student) {
  const box = appRoot.querySelector(`[data-advise-form="${studentId}"]`);
  if (!box) return;

  const select = box.querySelector('[data-advise-guardian]');
  const textarea = box.querySelector('[data-advise-body]');
  const option = select?.selectedOptions?.[0];

  const guardianId = select?.value;
  const phone = option?.dataset?.phone || '';
  const guardianName = option?.textContent?.trim() || 'el tutor';
  const body = String(textarea?.value || '').trim();

  if (!body) {
    setError('Escribe el aviso que quieres enviar.');
    return;
  }

  if (!phone) {
    setError('El tutor no tiene teléfono registrado. Edita su ficha o comparte el aviso por otro medio.');
    return;
  }

  const subject = `Aviso sobre ${student?.full_name || 'el alumno'}`;

  try {
    const { error: insertError } = await supabase.from('guardian_messages').insert({
      student_id: studentId,
      guardian_id: guardianId,
      channel: 'whatsapp',
      subject,
      body,
      status: 'sent',
      sent_at: new Date().toISOString()
    });

    if (insertError) throw insertError;

    const waMessage = [
      `Hola ${guardianName} 👋`,
      subject + ':',
      body
    ].join('\n');

    window.open(`https://wa.me/${phone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(waMessage)}`, '_blank', 'noopener');
    setNotice('Aviso registrado. Se abrió WhatsApp para enviarlo.');
    box.classList.add('hidden');
    await loadDashboard(state.profile);
  } catch (error) {
    setError(error?.message || 'No se pudo registrar el aviso.');
  }
}

async function openAttendance(groupId, dateValue) {
  const area = appRoot.querySelector(`[data-attendance-area="${groupId}"]`);
  if (!area) return;

  const openButton = appRoot.querySelector(`[data-attendance-open="${groupId}"]`);

  if (!area.classList.contains('hidden') && !dateValue) {
    area.classList.add('hidden');
    area.innerHTML = '';
    if (openButton) openButton.style.display = '';
    return;
  }

  const students = dashboardGroupStudents(groupId);
  if (!students.length) {
    setError('El grupo no tiene alumnos.');
    return;
  }

  area.classList.remove('hidden');
  area.innerHTML = '<div class="spinner" aria-hidden="true"></div>';
  if (openButton) openButton.style.display = 'none';

  state.error = '';
  state.notice = '';

  const today = new Date().toISOString().slice(0, 10);
  await loadAttendanceArea(groupId, students, area, dateValue || today);
}

async function loadAttendanceArea(groupId, students, area, date) {
  try {
    let { data: session, error } = await supabase
      .from('attendance_sessions')
      .select('id,session_date')
      .eq('group_id', groupId)
      .eq('session_date', date)
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle();

    if (error) throw error;

    if (!session) {
      const created = await supabase
        .from('attendance_sessions')
        .insert({ group_id: groupId, session_date: date, created_by: state.profile?.id ?? null })
        .select('id,session_date')
        .single();

      if (created.error) throw created.error;
      session = created.data;
    }

    const rows = await supabase
      .from('attendance')
      .select('student_id,status')
      .eq('session_id', session.id);

    if (rows.error) throw rows.error;

    const statusByStudent = new Map((rows.data || []).map((row) => [row.student_id, row.status]));
    const today = new Date().toISOString().slice(0, 10);

    area.innerHTML = `
      <div class="attendance-toolbar">
        <label class="attendance-date">
          <span>Fecha</span>
          <input type="date" value="${escapeHtml(date)}" max="${escapeHtml(today)}" data-attendance-date>
        </label>
        <div class="attendance-bulk">
          <button class="btn-mini" type="button" data-attendance-all="present">Todos presentes</button>
          <button class="btn-mini" type="button" data-attendance-all="absent">Todos ausentes</button>
        </div>
        <button class="btn-mini ghost" type="button" data-attendance-dismiss>Listo</button>
      </div>
      <div class="attendance-summary" data-attendance-summary></div>
      <ul class="attendance-list">
        ${students.map((student) => {
          const status = statusByStudent.get(student.id) || 'present';
          return `
            <li class="attendance-row" data-attendance-row data-student-id="${escapeHtml(student.id)}" data-status="${escapeHtml(status)}">
              <div class="attendance-who">
                <span class="avatar small">${escapeHtml((student.full_name || '?').slice(0, 1).toUpperCase())}</span>
                <div>
                  <strong>${escapeHtml(student.full_name)}</strong>
                  <small>${escapeHtml(student.student_code)}</small>
                </div>
              </div>
              <div class="status-seg" role="group" aria-label="Estado de ${escapeHtml(student.full_name)}">
                ${Object.entries(attendanceLabels).map(([value, label]) => `
                  <button class="status-btn ${status === value ? 'active' : ''}" type="button" data-att-status="${value}">${escapeHtml(label)}</button>
                `).join('')}
              </div>
            </li>
          `;
        }).join('')}
      </ul>
      <div class="row end attendance-actions">
        <span class="muted" data-attendance-save-note><small>Los cambios se guardan por fecha.</small></span>
        <button class="btn primary" data-attendance-save="${escapeHtml(session.id)}" data-attendance-group="${escapeHtml(groupId)}">Guardar asistencia</button>
      </div>
    `;

    wireAttendanceArea(area, groupId, students);
    updateAttendanceSummary(area);
  } catch (error) {
    area.innerHTML = `<p class="empty-state">No se pudo cargar la asistencia: ${escapeHtml(error?.message || 'error')}</p>`;
  }
}

function wireAttendanceArea(area, groupId, students) {
  const dateInput = area.querySelector('[data-attendance-date]');
  if (dateInput) {
    dateInput.addEventListener('change', () => {
      const date = dateInput.value || new Date().toISOString().slice(0, 10);
      area.innerHTML = '<div class="spinner" aria-hidden="true"></div>';
      loadAttendanceArea(groupId, students, area, date);
    });
  }

  area.querySelectorAll('[data-att-status]').forEach((button) => {
    button.addEventListener('click', () => {
      const row = button.closest('[data-attendance-row]');
      if (!row) return;
      row.dataset.status = button.dataset.attStatus;
      row.querySelectorAll('[data-att-status]').forEach((item) => {
        item.classList.toggle('active', item === button);
      });
      updateAttendanceSummary(area);
    });
  });

  area.querySelectorAll('[data-attendance-all]').forEach((button) => {
    button.addEventListener('click', () => {
      const status = button.dataset.attendanceAll;
      area.querySelectorAll('[data-attendance-row]').forEach((row) => {
        row.dataset.status = status;
        row.querySelectorAll('[data-att-status]').forEach((item) => {
          item.classList.toggle('active', item.dataset.attStatus === status);
        });
      });
      updateAttendanceSummary(area);
    });
  });

  const dismiss = area.querySelector('[data-attendance-dismiss]');
  if (dismiss) {
    dismiss.addEventListener('click', () => {
      area.classList.add('hidden');
      area.innerHTML = '';
      const openButton = appRoot.querySelector(`[data-attendance-open="${groupId}"]`);
      if (openButton) openButton.style.display = '';
    });
  }

  const saveButton = area.querySelector('[data-attendance-save]');
  if (saveButton) {
    saveButton.addEventListener('click', () => saveAttendance(saveButton.dataset.attendanceSave, groupId, saveButton, area));
  }
}

function updateAttendanceSummary(area) {
  const summary = area.querySelector('[data-attendance-summary]');
  if (!summary) return;
  const counts = { present: 0, late: 0, excused: 0, absent: 0 };
  area.querySelectorAll('[data-attendance-row]').forEach((row) => {
    const status = row.dataset.status || 'present';
    if (counts[status] != null) counts[status] += 1;
  });
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
  summary.innerHTML = `
    <span class="pill pill-green">${counts.present} presentes</span>
    <span class="pill pill-amber">${counts.late} tarde</span>
    <span class="pill">${counts.excused} justificados</span>
    <span class="pill pill-red">${counts.absent} faltas</span>
    <span class="pill pill-blue">${total} alumnos</span>
  `;
}

async function saveAttendance(sessionId, groupId, button, area) {
  if (!area) return;

  button.disabled = true;
  button.textContent = 'Guardando…';
  state.error = '';
  state.notice = '';

  try {
    const rows = [...area.querySelectorAll('[data-attendance-row]')];
    const upserts = rows.map((row) =>
      supabase.from('attendance').upsert({
        session_id: sessionId,
        student_id: row.dataset.studentId,
        status: row.dataset.status || 'present',
        recorded_by: state.profile?.id ?? null
      }, { onConflict: 'session_id,student_id' })
    );

    const results = await Promise.all(upserts);
    const firstError = results.find((result) => result.error)?.error;
    if (firstError) throw firstError;

    const note = area.querySelector('[data-attendance-save-note]');
    if (note) {
      const time = new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
      note.innerHTML = `<small>Guardado a las ${escapeHtml(time)} · ${rows.length} alumnos.</small>`;
    }
    button.disabled = false;
    button.textContent = 'Guardar asistencia';
  } catch (error) {
    setError(error?.message || 'No se pudo guardar la asistencia.');
    button.disabled = false;
    button.textContent = 'Guardar asistencia';
  }
}

async function inviteGuardian(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const studentId = form.dataset.inviteForm;
  const studentCode = String(form.dataset.studentCode || 'alumno').toLowerCase();
  const data = new FormData(form);

  const fullName = String(data.get('full_name') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const relationship = String(data.get('relationship') || '').trim();
  const email = String(data.get('email') || '').trim().toLowerCase()
    || `tutor.${studentCode}@tutores.ecoems.mx`;

  if (!fullName) return;

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Creando…';
  }

  state.error = '';
  state.notice = '';

  try {
    const { data: result, error } = await supabase.functions.invoke('invite-guardian', {
      body: {
        student_id: studentId,
        full_name: fullName,
        phone: phone || null,
        relationship: relationship || null,
        email
      }
    });

    if (error) throw error;
    if (!result?.ok) throw new Error(result?.error || 'No se pudo crear la invitación');

    form.classList.add('hidden');

    const box = appRoot.querySelector(`[data-invite-result="${studentId}"]`);
    if (box) {
      box.classList.remove('hidden');
      box.innerHTML = `
        <span class="card-label">Invitación enviada · ${escapeHtml(fullName)}</span>
        <p>${escapeHtml(result.message || `Correo encolado para ${result.email || 'el tutor'}.`)}</p>
        <p class="hint">El enlace de acceso viaja en el correo, no en esta pantalla ni en un chat. Si caduca, vuelve a generarlo con el mismo botón.</p>
      `;
    }
  } catch (error) {
    setError(error?.message || 'No se pudo crear la invitación. Revisa la conexión.');
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Crear invitación';
    }
  }
}

async function acceptConsent(studentId, button) {
  if (!studentId || button.disabled) return;

  const acknowledged = Boolean(appRoot.querySelector('[data-consent-ack]')?.checked);
  if (!acknowledged) {
    setError('Marca la casilla “He leído y entiendo” antes de aceptar el aviso de privacidad.');
    return;
  }

  state.error = '';
  state.notice = '';
  button.disabled = true;
  button.textContent = 'Enviando…';

  const documentVersion = state.dashboard?.privacy?.version || PRIVACY_DOCUMENT_VERSION;

  try {
    const { data, error } = await supabase.functions.invoke('guardian-consent', {
      body: {
        student_id: studentId,
        document_version: documentVersion,
        accepted: true,
        acknowledged: true
      }
    });

    if (error) throw error;
    if (data?.status !== 'accepted') {
      throw new Error(data?.error || 'No se pudo registrar el consentimiento');
    }

    state.notice = 'Consentimiento registrado. Gracias por confiar en nosotros.';
    await loadDashboard(state.profile);
  } catch (error) {
    setError(await functionErrorMessage(error, 'No se pudo registrar el consentimiento. Revisa la conexión e intenta de nuevo.'));
    button.disabled = false;
    button.textContent = 'Aceptar y ver datos';
  }
}

async function revokeConsent(studentId, name, button) {
  if (!studentId || button.disabled) return;

  const label = name ? `a ${name}` : 'a este alumno';
  const confirmed = typeof window.confirm === 'function'
    ? window.confirm(`¿Revocar el consentimiento ${label}? Dejarás de ver su información hasta que vuelvas a aceptar el aviso de privacidad.`)
    : false;

  if (!confirmed) return;

  state.error = '';
  state.notice = '';
  button.disabled = true;
  button.textContent = 'Revocando…';

  try {
    const { data, error } = await supabase.functions.invoke('guardian-consent', {
      body: {
        student_id: studentId,
        revoke: true,
        confirm: true
      }
    });

    if (error) throw error;
    if (data?.status !== 'revoked') {
      throw new Error(data?.error || 'No se pudo revocar el consentimiento');
    }

    state.notice = 'Consentimiento revocado. La información del alumno ya no se muestra.';
    await loadDashboard(state.profile);
  } catch (error) {
    setError(await functionErrorMessage(error, 'No se pudo revocar el consentimiento. Intenta de nuevo.'));
    button.disabled = false;
    button.textContent = 'Revocar consentimiento';
  }
}

async function signOut() {
  await supabase.auth.signOut();
  clearLocalSessionData();
  applyTheme();
  state.session = null;
  state.profile = null;
  state.dashboard = null;
  state.dashboardError = '';
  state.error = '';
  state.notice = '';
  state.mode = 'student';
  lastSessionToken = null;
  renderLogin();
}

export function initApp(root) {
  if (!root) return;
  appRoot = root;

  applyTheme();

  if (!isConfigured) {
    renderConfig();
    return;
  }

  // SEC-02: enlace de invitación de alumno. Se atiende antes de restaurar
  // cualquier sesión para no mezclar el panel del staff con el canje.
  const incomingLinkToken = new URLSearchParams(window.location.search).get('link_token');
  if (incomingLinkToken) {
    supabase.auth.signOut().catch(() => {});
    renderLinkRedemption(incomingLinkToken);
    return;
  }

  renderLoading();

  // PRIV-06: delegación global porque el pie de privacidad aparece en varias
  // vistas (login, panel, auditoría y cambio de contraseña).
  document.addEventListener('click', (event) => {
    if (event.target.closest('#data-request-btn')) openDataRequest();
  });

  window.addEventListener('hashchange', openDeepLink);

  supabase.auth.getSession().then(({ data }) => {
    if (data.session) handleSession(data.session);
    else renderLogin();
  });

  supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT') {
      clearLocalSessionData();
      applyTheme();
      state.session = null;
      state.profile = null;
      state.dashboard = null;
      state.dashboardError = '';
      state.view = 'dashboard';
      state.unitView = null;
      state.unitResults = {};
      lastSessionToken = null;
      renderLogin();
      return;
    }

    if (event === 'PASSWORD_RECOVERY' && session) {
      // FUN-06: el enlace de Supabase ya trae una sesión válida; pedimos la
      // contraseña nueva antes de mostrar el panel.
      void (async () => {
        await handleSession(session);
        if (!state.profile) return;
        state.passwordRecovery = true;
        state.view = 'change-password';
        renderChangePassword();
      })();
      return;
    }

    if (session && (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED')) {
      handleSession(session);
    }
  });
}
