// Examen final de Español y guía de estudio.
//
// El examen solo se puede iniciar si `final_exam_spanish_enabled` está en true
// (migración 0041). La guía es una página estática imprimible y siempre está
// disponible: se estudia en casa desde el primer día.
//
// Las respuestas, el puntaje y los tiempos los calcula el servidor mediante
// app_start_final_exam / app_answer_final_exam / app_finish_final_exam.
// app_resume_final_exam permite continuar la sesión in_progress sin crear otro
// intento ni borrar lo ya contestado.

import { supabase } from '../lib/supabase.js';

export const EXAM_GUIDE_URL = './guia-examen-espanol.html';

const APP_BASE = import.meta.env.BASE_URL || '/';
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function formatTime(ms) {
  const total = Math.max(0, Math.round(Number(ms || 0) / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString('es-MX', {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });
}

// La ausencia de la migración 0041 no debe romper el panel del alumno.
export async function fetchExamSummary() {
  const empty = {
    available: false, enabled: false, last: null, sessions: [], best: null,
    inProgress: null, status: null, maxAttempts: 0, attemptsUsed: 0,
    attemptsRemaining: null
  };
  if (!supabase) return empty;
  try {
    const [statusRes, sessionsRes] = await Promise.all([
      supabase.rpc('app_effective_final_exam_status'),
      supabase
        .from('final_exam_sessions')
        .select('id,started_at,finished_at,status,score,correct_answers,total_questions,answered_questions')
        .order('started_at', { ascending: false })
        .limit(200)
    ]);
    // Entornos todavía sin la migración 0044 conservan el flag global.
    if (statusRes.error) {
      const legacyRes = await supabase.rpc('app_final_exam_status');
      if (legacyRes.error) throw legacyRes.error;
      statusRes.data = legacyRes.data;
    }
    if (sessionsRes.error) throw sessionsRes.error;

    const status = statusRes.data || {};
    const sessions = Array.isArray(sessionsRes.data) ? sessionsRes.data : [];
    const completed = sessions.filter((session) => session?.status === 'completed');
    const inProgress = sessions.find((session) => session?.status === 'in_progress') || null;
    // El mejor intento es el de mayor puntaje; si hay empate, el más reciente.
    const best = completed
      .filter((session) => session.score != null)
      .reduce((top, session) => (
        !top || Number(session.score) > Number(top.score) ? session : top
      ), null);

    const maxAttempts = Math.max(0, Number(status.maxAttempts ?? 0) || 0);
    const attemptsUsed = Number.isFinite(Number(status.attemptsUsed))
      ? Number(status.attemptsUsed)
      : completed.length;
    const attemptsRemaining = status.attemptsRemaining == null
      ? (maxAttempts > 0 ? Math.max(maxAttempts - attemptsUsed, 0) : null)
      : Math.max(0, Number(status.attemptsRemaining) || 0);

    return {
      available: true,
      status,
      enabled: Boolean(status.enabled),
      last: sessions[0] || null,
      sessions,
      best,
      inProgress,
      maxAttempts,
      attemptsUsed,
      attemptsRemaining
    };
  } catch {
    return empty;
  }
}

export function examDashboardCard(summary) {
  if (!summary?.available) return '';

  const enabled = Boolean(summary.enabled);
  const lastCompleted = (summary.sessions || []).find((session) => session?.status === 'completed') || null;
  const inProgress = summary.inProgress;
  const best = summary.best;
  const maxAttempts = Number(summary.maxAttempts) || 0;
  const attemptsUsed = Number(summary.attemptsUsed) || 0;
  const exhausted = maxAttempts > 0 && Number(summary.attemptsRemaining) <= 0;
  const status = summary.status || {};
  const sections = status.sections ?? 13;
  const questions = status.questions ?? 136;
  const remaining = maxAttempts > 0 ? Math.max(0, maxAttempts - attemptsUsed) : null;

  const toneFor = (score) => (Number(score) >= 70 ? 'success' : Number(score) >= 60 ? 'warning' : 'danger');
  const banners = [
    inProgress
      ? {
          tone: 'warning',
          html: `Tienes un examen en curso desde ${esc(formatDate(inProgress.started_at))}. Tus respuestas siguen guardadas.`
        }
      : null,
    lastCompleted
      ? {
          tone: toneFor(lastCompleted.score),
          html: `Último resultado: <strong>${Number(lastCompleted.score).toFixed(2)}%</strong> · ${lastCompleted.correct_answers}/${lastCompleted.total_questions} aciertos`
        }
      : null
  ].filter(Boolean);

  const buttonLabel = !enabled
    ? 'No disponible'
    : exhausted
      ? 'Intentos agotados'
      : inProgress
        ? 'Continuar examen'
        : attemptsUsed
          ? 'Nuevo intento'
          : 'Contestar examen';
  const buttonDisabled = !enabled || (exhausted && !inProgress) ? 'disabled' : '';

  return `
    <article class="card exam-card exam-card-ref" style="padding:0;overflow:hidden">
      <div style="height:6px;background:var(--subject-espanol)"></div>
      <div style="padding:22px 22px 20px">
        <div class="exam-ref-head">
          <div class="exam-ref-identity">
            <span class="exam-ref-icon" style="background:var(--subject-espanol)">E</span>
            <div>
              <span class="card-label">Examen final</span>
              <h3 class="exam-ref-title">Español</h3>
            </div>
          </div>
          <span class="pill ${enabled ? 'success' : ''}">${enabled ? 'Disponible' : 'Desactivado'}</span>
        </div>
        <p class="muted" style="margin-top:16px">${enabled
          ? '13 secciones con temas vistos en desorden. Tus respuestas, aciertos y tiempos quedan registrados en el servidor.'
          : 'El examen se abrirá cuando se active oficialmente. Mientras tanto, ya puedes estudiar con la guía.'}</p>
        <div class="exam-ref-stats">
          <div class="exam-ref-stat"><div class="exam-ref-stat-value">${sections}</div><div class="exam-ref-stat-label">secciones</div></div>
          <div class="exam-ref-stat"><div class="exam-ref-stat-value">${questions}</div><div class="exam-ref-stat-label">preguntas</div></div>
          <div class="exam-ref-stat"><div class="exam-ref-stat-value">—</div><div class="exam-ref-stat-label">minutos</div></div>
        </div>
        ${banners.map((banner) => `
          <div class="exam-result-banner tone-${banner.tone}" style="margin-top:12px">
            ${banner.tone === 'success' ? '🏅' : banner.tone === 'warning' ? '⏱' : '⚠️'} ${banner.html}
          </div>
        `).join('')}
        <div class="exam-ref-footer">
          <div class="exam-attempts-note">
            ${maxAttempts > 0
              ? `<strong>${attemptsUsed} de ${maxAttempts} ${maxAttempts === 1 ? 'intento usado' : 'intentos usados'}</strong>`
              : '<strong>Intentos ilimitados</strong>'}
            <small>Aviso al salir de pantalla completa · Pantalla completa al contestar</small>
          </div>
          <div class="exam-card-buttons">
            ${inProgress
              ? '<button class="btn primary" data-resume-final-exam>Continuar examen →</button>'
              : `<button class="btn primary" data-open-final-exam ${buttonDisabled}>🔒 ${buttonLabel}</button>`}
            <a class="btn ghost" href="${EXAM_GUIDE_URL}" target="_blank" rel="noopener">Guía</a>
          </div>
        </div>
      </div>
    </article>
  `;
}

export function lecturaExamStudentCard() {
  return `
    <article class="card exam-card exam-card-ref" style="padding:0;overflow:hidden">
      <div style="height:6px;background:#7c6cff"></div>
      <div style="padding:22px 22px 20px">
        <div class="exam-ref-head">
          <div class="exam-ref-identity">
            <span class="exam-ref-icon" style="background:#7c6cff">L</span>
            <div>
              <span class="card-label">Examen final</span>
              <h3 class="exam-ref-title">Lectura y comprensión</h3>
            </div>
          </div>
          <span class="pill success">Disponible</span>
        </div>
        <p class="muted" style="margin-top:16px">Lee con calma cinco textos completos (cuento, divulgación, opinión, crónica y texto cultural) y responde 30 preguntas de comprensión. Al final verás tu puntaje y la explicación de cada respuesta.</p>
        <div class="exam-ref-stats">
          <div class="exam-ref-stat"><div class="exam-ref-stat-value">5</div><div class="exam-ref-stat-label">secciones</div></div>
          <div class="exam-ref-stat"><div class="exam-ref-stat-value">30</div><div class="exam-ref-stat-label">preguntas</div></div>
          <div class="exam-ref-stat"><div class="exam-ref-stat-value">60</div><div class="exam-ref-stat-label">minutos</div></div>
        </div>
        <div class="exam-ref-footer">
          <div class="exam-attempts-note">
            <strong>Intentos ilimitados</strong>
            <small>Práctica de comprensión lectora · Se guarda tu resultado</small>
          </div>
          <div class="exam-card-buttons">
            <a class="btn primary" href="./lectura-examen.html">Contestar examen</a>
          </div>
        </div>
      </div>
    </article>
  `;
}

// Último resultado de Habilidad Verbal para la tarjeta del alumno.
export async function fetchHvExamSummary() {
  const empty = {
    available: false, enabled: false, inProgressSessionId: null,
    lastScore: null, lastCorrectAnswers: null, lastTotalQuestions: null,
    lastFinishedAt: null, attemptsUsed: 0, maxAttempts: 0
  };
  if (!supabase) return empty;
  try {
    const { data, error } = await supabase.rpc('app_effective_hv_exam_status');
    if (error || !data) return empty;
    return {
      available: true,
      enabled: Boolean(data.enabled),
      inProgressSessionId: data.inProgressSessionId || null,
      lastScore: data.lastScore != null ? Number(data.lastScore) : null,
      lastCorrectAnswers: data.lastCorrectAnswers,
      lastTotalQuestions: data.lastTotalQuestions,
      lastFinishedAt: data.lastFinishedAt,
      attemptsUsed: Number(data.attemptsUsed ?? 0) || 0,
      maxAttempts: Math.max(0, Number(data.maxAttempts ?? 0) || 0)
    };
  } catch {
    return empty;
  }
}

// Estado del examen de lectura para el pendiente del alumno.
export async function fetchReadingExamSummary() {
  const empty = {
    available: false, enabled: false, inProgressSessionId: null,
    attemptsUsed: 0, maxAttempts: 0
  };
  if (!supabase) return empty;
  try {
    const { data, error } = await supabase.rpc('app_effective_reading_exam_status');
    if (error || !data) return empty;
    return {
      available: true,
      enabled: Boolean(data.enabled),
      inProgressSessionId: data.inProgressSessionId || null,
      attemptsUsed: Number(data.attemptsUsed ?? 0) || 0,
      maxAttempts: Math.max(0, Number(data.maxAttempts ?? 0) || 0)
    };
  } catch {
    return empty;
  }
}

export function hvExamStudentCard(summary = {}) {
  const hasResult = summary?.lastScore != null;
  const toneFor = (score) => (Number(score) >= 70 ? 'success' : Number(score) >= 60 ? 'warning' : 'danger');
  const banner = hasResult
    ? {
        tone: toneFor(summary.lastScore),
        html: `Último resultado: <strong>${Number(summary.lastScore).toFixed(2)}%</strong> · ${summary.lastCorrectAnswers}/${summary.lastTotalQuestions} aciertos`
      }
    : null;

  return `
    <article class="card exam-card exam-card-ref" style="padding:0;overflow:hidden">
      <div style="height:6px;background:#0d9488"></div>
      <div style="padding:22px 22px 20px">
        <div class="exam-ref-head">
          <div class="exam-ref-identity">
            <span class="exam-ref-icon" style="background:#0d9488">H</span>
            <div>
              <span class="card-label">Examen final</span>
              <h3 class="exam-ref-title">Habilidad Verbal</h3>
            </div>
          </div>
          <span class="pill success">Disponible</span>
        </div>
        <p class="muted" style="margin-top:16px">Comprensión de lectura con textos breves y reactivos tipo ECOEMS: analogías, sinónimos y antónimos. 30 preguntas con puntaje y explicación de cada respuesta.</p>
        <div class="exam-ref-stats">
          <div class="exam-ref-stat"><div class="exam-ref-stat-value">4</div><div class="exam-ref-stat-label">secciones</div></div>
          <div class="exam-ref-stat"><div class="exam-ref-stat-value">30</div><div class="exam-ref-stat-label">preguntas</div></div>
          <div class="exam-ref-stat"><div class="exam-ref-stat-value">40</div><div class="exam-ref-stat-label">minutos</div></div>
        </div>
        ${banner ? `
          <div class="exam-result-banner tone-${banner.tone}" style="margin-top:12px">
            ${banner.tone === 'success' ? '🏅' : banner.tone === 'warning' ? '⏱' : '⚠️'} ${banner.html}
          </div>
        ` : ''}
        <div class="exam-ref-footer">
          <div class="exam-attempts-note">
            <strong>${hasResult ? 'Resultado guardado' : 'Intentos ilimitados'}</strong>
            <small>${hasResult ? `Entregado el ${esc(formatDate(summary.lastFinishedAt))}` : 'Formato ECOEMS · 16 reactivos tipo examen · Se guarda tu resultado'}</small>
          </div>
          <div class="exam-card-buttons">
            <a class="btn primary" href="./habilidad-examen.html">${hasResult ? 'Volver a intentar' : 'Contestar examen'}</a>
          </div>
        </div>
      </div>
    </article>
  `;
}

let exam = null;

export function openFinalExam(root, { onClose, preview = false, resume = false } = {}) {
  cleanupExam();
  exam = {
    root,
    onClose,
    preview,
    resume,
    loading: false,
    view: 'intro',
    error: '',
    status: null,
    summary: null,
    sessionId: null,
    sections: [],
    questions: [],
    index: 0,
    answers: new Map(),
    questionStart: 0,
    result: null,
    startedAt: 0,
    sessionStart: 0,
    timerId: null,
    away: false,
    pendingFinish: false,
    guardsWired: false
  };
  render();
  if (resume && !preview) {
    void resumeExam();
  } else {
    refreshStatus();
  }
}

function cleanupExam() {
  if (!exam) return;
  stopTimer();
  if (exam.guardsWired) {
    document.removeEventListener('fullscreenchange', onFullscreenChange);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('blur', onWindowBlur);
  }
}

function startTimer() {
  stopTimer();
  exam.timerId = setInterval(() => {
    const chip = exam?.root?.querySelector('#exam-timer');
    if (chip) chip.textContent = formatTime(performance.now() - exam.sessionStart);
  }, 1000);
}

function stopTimer() {
  if (exam?.timerId) {
    clearInterval(exam.timerId);
    exam.timerId = null;
  }
}

function updateAway(isAway) {
  if (!exam || exam.view !== 'question') return;
  exam.away = isAway;
  exam.root.querySelectorAll('.exam-away').forEach((overlay) => {
    overlay.classList.toggle('hidden', !isAway);
  });
}

function onFullscreenChange() {
  updateAway(!document.fullscreenElement);
}

function onVisibilityChange() {
  updateAway(document.hidden);
}

function onWindowBlur() {
  updateAway(true);
}

function wireExamGuards() {
  if (!exam || exam.guardsWired || exam.preview) return;
  exam.guardsWired = true;
  document.addEventListener('fullscreenchange', onFullscreenChange);
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('blur', onWindowBlur);
}

function requestExamFullscreen() {
  try {
    if (!document.fullscreenElement) void document.documentElement.requestFullscreen?.();
  } catch {
    // Algunos navegadores exigen gesto directo; la vista sigue funcionando sin pantalla completa.
  }
}

async function refreshStatus() {
  if (!exam || exam.preview) return;
  const summary = await fetchExamSummary();
  if (!exam || exam.view !== 'intro') return;
  exam.summary = summary;
  exam.status = summary.status;
  if (!summary.enabled) exam.error = 'El examen todavía no está activo. Puedes seguir estudiando con la guía.';
  render();
}

function shell(content) {
  const examChrome = exam.view === 'question' && !exam.preview
    ? `
      <span class="exam-timer mono" id="exam-timer" role="timer" aria-label="Tiempo de sesión">00:00</span>
      <button class="btn ghost exam-fullscreen-btn" id="exam-fullscreen" type="button" aria-label="Entrar a pantalla completa" title="Pantalla completa">⛶</button>
    `
    : '';

  return `
    <div class="shell">
      <header class="top">
        <a class="brand" href="${APP_BASE}" aria-label="ECOEMS inicio">
          <span class="brand-mark">E</span>
          <span>ECOEMS <small>Plataforma</small></span>
        </a>
        <div class="top-actions">
          ${examChrome}
          <button class="btn ghost" id="exam-back">← Volver al panel</button>
        </div>
      </header>
      <main id="main-content" tabindex="-1" class="dashboard exam-main">
        ${exam.error ? `<div class="alert error" role="alert">${esc(exam.error)}</div>` : ''}
        ${content}
      </main>
    </div>
  `;
}

function render() {
  if (!exam) return;
  if (exam.view !== 'question') stopTimer();
  const content = exam.view === 'question'
    ? questionMarkup()
    : exam.view === 'results'
      ? resultsMarkup()
      : introMarkup();

  exam.root.innerHTML = shell(content);
  exam.root.querySelector('#exam-back')?.addEventListener('click', () => {
    if (!exam.preview && exam.view === 'question' && !exam.pendingFinish && !exam.pendingExit) {
      exam.pendingExit = true;
      render();
      return;
    }
    cleanupExam();
    exam.onClose?.();
  });
  exam.root.querySelector('#exam-fullscreen')?.addEventListener('click', requestExamFullscreen);
  exam.root.querySelectorAll('[data-exam-action]').forEach((button) => {
    button.addEventListener('click', () => handleAction(button.dataset.examAction, button.dataset));
  });
  if (exam.view === 'question') wireExamGuards();
}

function introMarkup() {
  const status = exam.status;
  const summary = exam.summary || {};
  const enabled = Boolean(status?.enabled);
  const sections = status?.sections ?? 13;
  const questions = status?.questions ?? 136;
  const preview = exam.preview;
  const maxAttempts = Number(summary.maxAttempts ?? status?.maxAttempts ?? 0) || 0;
  const attemptsUsed = Number(summary.attemptsUsed ?? status?.attemptsUsed ?? 0) || 0;
  const exhausted = !preview && maxAttempts > 0
    && Number(summary.attemptsRemaining ?? status?.attemptsRemaining ?? 0) <= 0;
  const best = summary.best;
  const inProgress = summary.inProgress;

  return `
    <article class="card wide exam-intro">
      <span class="card-label">${preview ? 'Vista previa del profesorado' : 'Evaluación final'}</span>
      <h1>Examen final de Español${preview ? ' · vista previa' : ''}</h1>
      <p class="muted">${preview
        ? 'El banco real que contestan los alumnos, sin crear sesión ni registrar respuestas.'
        : 'Una evaluación completa de todos los temas vistos en la materia.'}</p>
      <div class="exam-facts">
        <div><strong>${sections}</strong><small>secciones (temas vistos)</small></div>
        <div><strong>${questions}</strong><small>preguntas del banco</small></div>
        <div><strong>${preview ? '✓' : '∞'}</strong><small>${preview ? 'clave visible al terminar' : 'tiempo libre por respuesta'}</small></div>
      </div>
      ${preview || maxAttempts <= 0 ? '' : `
        <p class="muted"><small>Intentos: <strong>${attemptsUsed} de ${maxAttempts}</strong>${best ? ` · Mejor resultado: <strong>${Number(best.score).toFixed(2)}%</strong>` : ''}${exhausted ? ' · Ya completaste todos tus intentos.' : ''}</small></p>
      `}
      ${inProgress && !preview ? `
        <p class="exam-last-result">Tienes un intento en curso con <strong>${Number(inProgress.answered_questions) || 0}</strong> respuestas guardadas. Puedes continuar donde lo dejaste sin perder lo contestado.</p>
      ` : ''}
      ${preview ? `
        <ul class="exam-rules">
          <li>Ves las mismas preguntas y el mismo orden aleatorio por sección que usa el alumno.</li>
          <li>Al terminar se muestran aciertos, respuestas correctas y explicaciones.</li>
          <li>Esta revisión <strong>no crea sesión, no guarda respuestas y no aparece en resultados</strong>.</li>
        </ul>
      ` : `
        <ul class="exam-rules">
          <li>Las secciones aparecen en <strong>orden distinto</strong> al que se vieron en clase; cada una corresponde a un tema.</li>
          <li>Se mide el tiempo de <strong>cada pregunta</strong> y de <strong>cada sección</strong>.</li>
          <li>No verás si acertaste hasta terminar: el puntaje se calcula en el servidor.</li>
          <li>Si recargas o sales, puedes continuar el mismo intento desde el panel; no se crea uno nuevo.</li>
        </ul>
      `}
      <div class="row exam-intro-actions">
        ${inProgress && !preview
          ? `<button class="btn primary" data-exam-action="resume" ${exam.loading ? 'disabled' : ''}>${exam.loading ? 'Continuando…' : 'Continuar examen →'}</button>`
          : exhausted
            ? '<button class="btn primary" disabled>Ya usaste todos tus intentos</button>'
            : preview || enabled
              ? `<button class="btn primary" data-exam-action="start">${preview ? 'Ver el examen →' : 'Comenzar examen →'}</button>`
              : '<button class="btn primary" disabled>Examen pendiente de activación</button>'}
        <a class="btn ghost" href="${EXAM_GUIDE_URL}" target="_blank" rel="noopener">📖 Estudiar con la guía</a>
      </div>
      ${preview || enabled ? '' : '<p class="muted"><small>Cuando se active, regresa aquí y podrás contestarlo en la plataforma. La guía ya está lista para estudiar en casa.</small></p>'}
    </article>
  `;
}

function sectionFor(question) {
  return exam.sections.find((section) => section.key === question.sectionKey);
}

function questionMarkup() {
  const question = exam.questions[exam.index];
  if (!question) return resultsMarkup();
  const section = sectionFor(question);
  const answeredInSection = exam.questions.filter((q) =>
    q.sectionKey === question.sectionKey && exam.answers.get(q.id)?.selected != null
  ).length;
  const sectionTotal = exam.questions.filter((q) => q.sectionKey === question.sectionKey).length;
  const selected = exam.answers.get(question.id)?.selected;
  const totalAnswered = exam.questions.filter((q) => exam.answers.get(q.id)?.selected != null).length;
  const unanswered = exam.questions.length - totalAnswered;

  return `
    <div class="exam-layout">
      <aside class="exam-aside">
        <span class="card-label">Navegador</span>
        <div class="exam-navigator" role="navigation" aria-label="Ir a pregunta">
          ${exam.questions.map((item, i) => {
            const answered = exam.answers.get(item.id)?.selected != null;
            return `
              <button
                type="button"
                data-exam-action="jump"
                data-index="${i}"
                class="${i === exam.index ? 'current' : ''} ${answered ? 'answered' : ''}"
                aria-label="Pregunta ${i + 1}${answered ? ' respondida' : ''}"
              >${i + 1}</button>
            `;
          }).join('')}
        </div>
        <span class="card-label">Secciones</span>
        <ol class="exam-section-list">
          ${exam.sections.map((item) => {
            const total = exam.questions.filter((q) => q.sectionKey === item.key).length;
            const done = exam.questions.filter((q) => q.sectionKey === item.key && exam.answers.get(q.id)?.selected != null).length;
            const first = exam.questions.findIndex((q) => q.sectionKey === item.key);
            return `
              <li>
                <button data-exam-action="jump" data-index="${first}" class="${item.key === question.sectionKey ? 'active' : ''}">
                  <span>${esc(item.title)}</span>
                  <small>${done}/${total} · ${formatTime(sectionTime(item.key))}</small>
                </button>
              </li>
            `;
          }).join('')}
        </ol>
      </aside>

      <section class="card exam-question">
        <div class="exam-progress-top">
          <span>Pregunta ${exam.index + 1} de ${exam.questions.length}</span>
          <span>Sección ${section?.order ?? '—'} · ${esc(section?.title || 'Tema')} (${answeredInSection}/${sectionTotal})</span>
          <span class="pill ${selected != null ? 'success' : ''}">${selected != null ? 'Respondida' : 'Sin responder'}</span>
        </div>
        <progress class="exam-progress" max="${exam.questions.length}" value="${totalAnswered}"></progress>
        <h2>${esc(question.prompt)}</h2>
        <div class="exam-options">
          ${(question.options || []).map((option, i) => `
            <button class="exam-option ${selected === i ? 'selected' : ''}" data-exam-action="answer" data-option="${i}">
              <span class="exam-letter">${LETTERS[i] || i + 1}</span>
              <span>${esc(option)}</span>
            </button>
          `).join('')}
        </div>
        <div class="answer-foot exam-nav">
          <button class="btn ghost" data-exam-action="prev" ${exam.index === 0 ? 'disabled' : ''}>← Anterior</button>
          <span class="muted"><small>${totalAnswered} contestadas${unanswered ? ` · ${unanswered} por contestar` : ''}</small></span>
          ${exam.index === exam.questions.length - 1
            ? '<button class="btn primary" data-exam-action="finish">Terminar examen ✓</button>'
            : '<button class="btn primary" data-exam-action="next">Siguiente →</button>'}
        </div>
      </section>
    </div>

    ${exam.preview ? '' : `
      <div class="exam-away ${exam.away ? '' : 'hidden'}" aria-hidden="${exam.away ? 'false' : 'true'}">
        <div class="exam-away-card">
          <span class="exam-away-icon" aria-hidden="true">👀</span>
          <strong>Regresa al modo examen</strong>
          <p>Saliste de la ventana o de pantalla completa. El examen sigue activo: vuelve y continúa donde estabas.</p>
        </div>
      </div>

      ${exam.pendingExit ? `
        <div class="exam-confirm-overlay">
          <div class="exam-confirm" role="alertdialog" aria-modal="true" aria-labelledby="exam-confirm-title">
            <span class="exam-confirm-icon" aria-hidden="true">🚪</span>
            <strong id="exam-confirm-title">¿Salir del examen?</strong>
            <p>Tu sesión quedará abierta y podrás continuarla después desde el panel. El tiempo medido de la pregunta actual se conserva.</p>
            <div class="exam-confirm-actions">
              <button class="btn ghost" data-exam-action="cancel-exit">Seguir contestando</button>
              <button class="btn danger" data-exam-action="confirm-exit">Salir del examen</button>
            </div>
          </div>
        </div>
      ` : ''}

      ${exam.pendingFinish ? `
        <div class="exam-confirm-overlay">
          <div class="exam-confirm" role="alertdialog" aria-modal="true" aria-labelledby="exam-finish-title">
            <span class="exam-confirm-icon" aria-hidden="true">📝</span>
            <strong id="exam-finish-title">${unanswered ? `Todavía hay ${unanswered} ${unanswered === 1 ? 'pregunta sin contestar' : 'preguntas sin contestar'}` : 'Terminar examen'}</strong>
            <p>${unanswered ? '¿Terminar de todos modos? Las preguntas sin respuesta contarán como incorrectas.' : 'Tu puntaje se calculará en el servidor con todo lo contestado.'}</p>
            <div class="exam-confirm-actions">
              <button class="btn ghost" data-exam-action="cancel-finish">Seguir contestando</button>
              <button class="btn primary" data-exam-action="confirm-finish">${unanswered ? 'Terminar de todos modos' : 'Terminar examen ✓'}</button>
            </div>
          </div>
        </div>
      ` : ''}
    `}
  `;
}

function sectionTime(sectionKey) {
  let total = 0;
  for (const question of exam.questions) {
    if (question.sectionKey !== sectionKey) continue;
    total += exam.answers.get(question.id)?.elapsed || 0;
    if (question.id === exam.questions[exam.index]?.id) {
      total += Math.max(0, Math.round(performance.now() - exam.questionStart));
    }
  }
  return total;
}

async function handleAction(action, dataset) {
  if (action === 'start') return startExam();
  if (action === 'resume') return resumeExam();
  if (action === 'answer') return selectOption(Number(dataset.option));
  if (action === 'next') return goTo(exam.index + 1);
  if (action === 'prev') return goTo(exam.index - 1);
  if (action === 'jump') return goTo(Number(dataset.index));
  if (action === 'finish') {
    if (exam.pendingFinish) return;
    exam.pendingFinish = true;
    return render();
  }
  if (action === 'cancel-finish') {
    exam.pendingFinish = false;
    return render();
  }
  if (action === 'confirm-finish') {
    exam.pendingFinish = false;
    return doFinishExam();
  }
  if (action === 'cancel-exit') {
    exam.pendingExit = false;
    return render();
  }
  if (action === 'confirm-exit') {
    cleanupExam();
    return exam.onClose?.();
  }
  if (action === 'retry') return openFinalExam(exam.root, { onClose: exam.onClose, preview: exam.preview });
}

async function startExam() {
  exam.error = '';
  if (!exam.preview) requestExamFullscreen();
  if (!supabase) {
    exam.error = 'La plataforma no está conectada a la base de datos.';
    return render();
  }
  const { data, error } = await supabase.rpc(
    exam.preview ? 'app_preview_final_exam' : 'app_start_final_exam'
  );
  if (error) {
    exam.error = error.message || 'No se pudo iniciar el examen.';
    return render();
  }

  exam.sessionId = exam.preview ? null : data.sessionId;
  exam.questions = data.questions || [];
  exam.sections = data.sections || [];
  exam.startedAt = Date.now();
  exam.answers = new Map();
  exam.index = 0;
  exam.view = 'question';
  exam.error = '';
  exam.questionStart = performance.now();
  exam.sessionStart = performance.now();
  render();
  startTimer();
}

async function resumeExam() {
  if (!exam || exam.preview || exam.loading) return;
  exam.loading = true;
  exam.error = '';
  render();
  requestExamFullscreen();

  try {
    if (!supabase) throw new Error('La plataforma no está conectada a la base de datos.');
    const { data, error } = await supabase.rpc('app_resume_final_exam');
    if (error) throw error;
    if (!data?.sessionId) throw new Error('No se pudo recuperar el examen en curso.');

    const answers = new Map((Array.isArray(data.answers) ? data.answers : []).map((item) => [
      Number(item.questionId),
      {
        selected: item.selected == null ? null : Number(item.selected),
        elapsed: Math.max(0, Number(item.elapsed) || 0)
      }
    ]));

    exam.sessionId = data.sessionId;
    exam.questions = Array.isArray(data.questions) ? data.questions : [];
    exam.sections = Array.isArray(data.sections) ? data.sections : [];
    exam.answers = answers;
    if (!exam.questions.length) throw new Error('El examen en curso no tiene preguntas. Vuelve al panel e inténtalo de nuevo.');

    const next = exam.questions.findIndex((question) => answers.get(Number(question.id))?.selected == null);
    exam.index = next >= 0 ? next : exam.questions.length - 1;
    const started = Date.parse(data.startedAt);
    exam.startedAt = Number.isFinite(started) ? started : Date.now();
    exam.result = null;
    exam.view = 'question';
    exam.questionStart = performance.now();
    exam.sessionStart = performance.now();
    exam.error = '';
  } catch (error) {
    const message = error?.message || 'No se pudo continuar el examen.';
    exam.view = 'intro';
    await refreshStatus();
    exam.error = message;
  } finally {
    exam.loading = false;
    render();
    if (exam.view === 'question') startTimer();
  }
}

function accumulateTime() {
  const question = exam.questions[exam.index];
  if (!question) return;
  const elapsed = Math.max(0, Math.round(performance.now() - exam.questionStart));
  const current = exam.answers.get(question.id) || { selected: null, elapsed: 0 };
  current.elapsed += elapsed;
  exam.answers.set(question.id, current);
  exam.questionStart = performance.now();
}

async function selectOption(option) {
  const question = exam.questions[exam.index];
  if (!question || !Number.isInteger(option)) return;
  const current = exam.answers.get(question.id) || { selected: null, elapsed: 0 };
  const previous = current.selected;
  const elapsed = Math.max(0, Math.round(performance.now() - exam.questionStart));
  exam.questionStart = performance.now();

  exam.answers.set(question.id, { selected: option, elapsed: current.elapsed + elapsed });
  exam.root.querySelectorAll('.exam-option').forEach((button) => {
    button.classList.toggle('selected', Number(button.dataset.option) === option);
  });
  if (exam.preview) return;

  const { error } = await supabase.rpc('app_answer_final_exam', {
    p_session_id: exam.sessionId,
    p_question_id: question.id,
    p_selected_index: option,
    p_duration_ms: current.elapsed + elapsed
  });

  if (error) {
    exam.answers.set(question.id, { selected: previous, elapsed: current.elapsed });
    exam.error = error.message || 'No se pudo guardar la respuesta; vuelve a intentarlo.';
    render();
  } else {
    exam.root.querySelector('.exam-question')?.querySelectorAll('.exam-option').forEach((button) => {
      button.classList.toggle('selected', Number(button.dataset.option) === option);
    });
  }
}

function goTo(index) {
  if (index < 0 || index >= exam.questions.length) return;
  accumulateTime();
  exam.index = index;
  exam.error = '';
  render();
  exam.root.querySelector('.exam-question h2')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

async function doFinishExam() {
  accumulateTime();
  if (exam.preview) {
    exam.result = previewResult();
    exam.view = 'results';
    exam.error = '';
    render();
    return;
  }

  const { data, error } = await supabase.rpc('app_finish_final_exam', {
    p_session_id: exam.sessionId
  });
  if (error) {
    exam.error = error.message || 'No se pudo terminar el examen.';
    return render();
  }

  exam.result = data;
  exam.view = 'results';
  exam.error = '';
  render();
}

// La vista previa se califica en el navegador solo para mostrar la clave al
// profesorado. Nunca se envía ni se guarda: el examen real se califica en
// servidor mediante app_finish_final_exam.
function previewResult() {
  const answers = exam.questions.map((question) => {
    const answer = exam.answers.get(question.id) || { selected: null, elapsed: 0 };
    const correctIndex = Number(question.correctIndex);
    return {
      id: question.id,
      prompt: question.prompt,
      selectedIndex: answer.selected ?? null,
      correctIndex,
      isCorrect: answer.selected === correctIndex,
      durationMs: answer.elapsed || 0,
      explanation: question.explanation || ''
    };
  });

  const correct = answers.filter((answer) => answer.isCorrect).length;
  const total = answers.length;
  const sections = exam.sections.map((section) => {
    const items = exam.questions
      .map((question, index) => ({ question, answer: answers[index] }))
      .filter((item) => item.question.sectionKey === section.key);
    return {
      num: section.order ?? section.num,
      title: section.title,
      correct: items.filter((item) => item.answer.isCorrect).length,
      total: items.length,
      answered: items.filter((item) => item.answer.selectedIndex != null).length,
      timeMs: items.reduce((sum, item) => sum + item.answer.durationMs, 0)
    };
  });

  return {
    sessionId: 'Vista previa · no guardada',
    score: total ? Math.round((correct * 10000) / total) / 100 : 0,
    correct,
    total,
    answered: answers.filter((answer) => answer.selectedIndex != null).length,
    durationMs: answers.reduce((sum, answer) => sum + answer.durationMs, 0),
    sections,
    answers
  };
}

function resultsMarkup() {
  const result = exam.result;
  if (!result) return introMarkup();
  const wallClock = Date.now() - exam.startedAt;
  const score = Number(result.score || 0);
  const tone = score >= 70 ? 'good' : score >= 60 ? 'fair' : 'bad';

  return `
    <article class="card wide exam-result">
      ${exam.preview ? '<p class="pill">Vista previa: nada se guardó en la base ni en el panel de resultados.</p>' : ''}
      <div class="exam-result-head">
        <div>
          <span class="card-label">${exam.preview ? 'Revisión del profesorado' : 'Resultado'}</span>
          <h1>Examen final de Español</h1>
          <p class="muted">Sesión ${esc(result.sessionId)} · terminado ${esc(formatDate(new Date()))}</p>
        </div>
        <div class="exam-score ${tone}">
          <strong>${score.toFixed(2)}%</strong>
          <small>${result.correct}/${result.total} aciertos</small>
        </div>
      </div>

      <div class="exam-facts">
        <div><strong>${formatTime(wallClock)}</strong><small>tiempo total de la sesión</small></div>
        <div><strong>${formatTime(result.durationMs)}</strong><small>tiempo contestando</small></div>
        <div><strong>${result.answered}/${result.total}</strong><small>respuestas registradas</small></div>
      </div>

      <h2>Desglose por sección</h2>
      <div class="exam-table-wrap">
        <table class="exam-table">
          <thead><tr><th>#</th><th>Tema</th><th>Aciertos</th><th>Tiempo</th></tr></thead>
          <tbody>
            ${(result.sections || []).map((section) => `
              <tr>
                <td>${section.num}</td>
                <td>${esc(section.title)}</td>
                <td>${section.correct}/${section.total}</td>
                <td>${formatTime(section.timeMs)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <h2>Revisión de respuestas</h2>
      <div class="exam-review">
        ${(result.answers || []).map((answer, i) => `
          <details class="exam-review-item ${answer.isCorrect ? 'ok' : 'wrong'}">
            <summary>
              <span>${i + 1}. ${esc(answer.prompt)}</span>
              <span class="pill ${answer.isCorrect ? 'success' : 'pill-amber'}">${answer.isCorrect ? 'Correcta' : 'Incorrecta'} · ${formatTime(answer.durationMs)}</span>
            </summary>
            <p>Tu respuesta: <strong>${answer.selectedIndex == null ? 'Sin responder' : esc(LETTERS[answer.selectedIndex] || answer.selectedIndex + 1)}</strong> · Correcta: <strong>${esc(LETTERS[answer.correctIndex] || answer.correctIndex + 1)}</strong></p>
            ${answer.explanation ? `<p class="muted">${esc(answer.explanation)}</p>` : ''}
          </details>
        `).join('')}
      </div>

      <div class="row exam-result-actions">
        <button class="btn ghost" data-exam-action="retry">Volver al inicio</button>
        <a class="btn ghost" href="${EXAM_GUIDE_URL}" target="_blank" rel="noopener">📖 Repasar con la guía</a>
      </div>
    </article>
  `;
}
