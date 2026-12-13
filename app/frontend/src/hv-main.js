// Examen de Habilidad Verbal (ECOEMS).
// Modo oficial (con sesión en BD, guarda respuestas) cuando el alumno inicia sesión;
// modo práctica local como respaldo.

import { supabase } from './lib/supabase.js';
import { HV_META, HV_PREGUNTAS, HV_SECCIONES } from './ui/hv-exam-data.js';

const app = document.querySelector('#app');
const LETTERS = ['A', 'B', 'C', 'D'];

const state = {
  answers: new Map(),      // questionKey -> optionIndex
  revealed: new Map(),
  graded: false,           // modo práctica: calificado
  // oficial
  mode: 'local',           // 'local' | 'official'
  sessionId: null,
  questionIds: new Map(),  // questionKey -> server question id (bigint)
  startedAt: null,
  official: { loading: true, available: false, enabled: false, inProgress: null, error: '', status: null }
};

function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

async function loadOfficialStatus() {
  if (!supabase) { state.official.loading = false; return; }
  try {
    const { data: authData } = await supabase.auth.getSession();
    if (!authData?.session) { state.official.loading = false; return; }
    const [statusRes, resumeRes] = await Promise.all([
      supabase.rpc('app_effective_hv_exam_status'),
      supabase.rpc('app_resume_hv_exam')
    ]);
    if (statusRes.error) { state.official.loading = false; return; }
    state.official.status = statusRes.data;
    state.official.available = true;
    state.official.enabled = Boolean(statusRes.data?.enabled);
    state.official.inProgress = resumeRes.error ? null : resumeRes.data;
  } catch (_e) {
    state.official.loading = false;
  } finally {
    state.official.loading = false;
  }
}

function hydrateFromSession(payload) {
  state.mode = 'official';
  state.sessionId = payload.sessionId;
  state.startedAt = payload.startedAt ? new Date(payload.startedAt).getTime() : Date.now();
  state.answers = new Map();
  state.questionIds = new Map();
  for (const sec of payload.sections || []) {
    for (const q of sec.questions || []) {
      state.questionIds.set(q.key, q.id);
      if (q.selectedIndex != null) state.answers.set(q.key, Number(q.selectedIndex));
    }
  }
}

async function startOfficial() {
  if (!supabase) return;
  state.official.error = '';
  try {
    const { data, error } = await supabase.rpc('app_start_hv_exam');
    if (error) throw error;
    hydrateFromSession(data);
    render();
  } catch (e) {
    state.official.error = e?.message || 'No se pudo iniciar el examen.';
    render();
  }
}

async function resumeOfficial() {
  const p = state.official.inProgress;
  if (!p) return;
  hydrateFromSession(p);
  render();
}

async function finishOfficial() {
  if (!supabase || !state.sessionId) return;
  state.official.error = '';
  render();
  try {
    const { data, error } = await supabase.rpc('app_finish_hv_exam', { p_session_id: state.sessionId });
    if (error) throw error;
    for (const sec of data.sections || []) {
      for (const q of sec.questions || []) {
        state.revealed.set(q.key, true);
        const local = HV_PREGUNTAS.find((x) => x.id === q.key);
        if (local) local._correctIndex = q.correctIndex;
        if (local) local._explanation = q.explanation || local.explanation;
        if (q.selectedIndex != null) state.answers.set(q.key, Number(q.selectedIndex));
      }
    }
    state.official.result = data;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (e) {
    state.official.error = e?.message || 'No se pudo entregar el examen.';
    render();
  }
}

async function recordOfficialAnswer(questionKey, optionIndex) {
  if (!supabase || !state.sessionId) return;
  const qid = state.questionIds.get(questionKey);
  if (!qid) return;
  const durationMs = Math.max(0, Date.now() - (state.startedAt || Date.now()));
  try {
    await supabase.rpc('app_answer_hv_exam', {
      p_session_id: state.sessionId,
      p_question_id: qid,
      p_selected_index: optionIndex,
      p_duration_ms: Math.min(durationMs, 2147483647)
    });
  } catch (_e) {
    // no romper la experiencia local
  }
}

function headerMarkup() {
  return `
    <header class="top">
      <a class="brand" href="./" aria-label="ECOEMS inicio">
        <span class="brand-mark">E</span>
        <span>ECOEMS <small>Plataforma</small></span>
      </a>
      <div class="top-actions">
        <a class="btn ghost" href="./">← Volver al panel</a>
      </div>
    </header>
  `;
}

function sectionHeadMarkup(section) {
  return `
    <div class="section-title hv-section-head" id="sec-${esc(section.id)}">
      <div>
        <span class="card-label">Sección ${section.num} de ${HV_SECCIONES.length}</span>
        <h2>${esc(section.titulo)}</h2>
      </div>
      <span class="pill info">${section.preguntas} reactivos</span>
    </div>
  `;
}

function questionMarkup(question) {
  const selected = state.answers.get(question.id);
  const answered = selected != null;
  const official = state.mode === 'official';
  const finished = Boolean(state.official.result);
  const showResult = official ? finished : state.graded;
  const correctIndex = (question._correctIndex != null) ? question._correctIndex : question.correctIndex;
  const explanation = question._explanation || question.explanation;

  return `
    <article class="card wide lec-question" id="q-${esc(question.id)}">
      <div class="lec-question-head">
        <span class="lec-question-num mono">P${String(HV_PREGUNTAS.indexOf(question) + 1).padStart(2, '0')}</span>
        <div>
          <span class="card-label">${esc(question.sectionTitle)}</span>
          <h3>${esc(question.prompt)}</h3>
        </div>
        <span class="pill ${answered ? 'success' : ''}">${answered ? 'Respondida' : 'Sin responder'}</span>
      </div>
      ${question.texto ? `
        <div class="hv-texto">
          ${esc(question.texto).replaceAll('\n\n', '<br><br>')}
        </div>
      ` : ''}
      <div class="lec-options">
        ${question.options.map((option, index) => {
          const isSelected = selected === index;
          const correctClass = showResult ? (index === correctIndex ? 'correct' : (isSelected && index !== correctIndex ? 'incorrect' : '')) : '';
          return `
            <button type="button"
              class="lec-option ${isSelected ? 'selected' : ''} ${correctClass}"
              data-answer="${question.id}" data-option="${index}"
              ${showResult ? 'disabled' : ''}>
              <span class="exam-letter">${LETTERS[index]}</span>
              <span>${esc(option)}</span>
              ${showResult && index === correctIndex ? '<span class="lec-check" aria-label="Correcta">✓</span>' : ''}
            </button>
          `;
        }).join('')}
      </div>
      ${showResult ? `
        <div class="lec-explanation">
          <span class="card-label">Explicación</span>
          <p><strong>Correcta: ${LETTERS[correctIndex]}</strong> — ${esc(explanation)}</p>
        </div>
      ` : (official ? `<p class="muted" style="margin-top:10px"><small>Tu respuesta se guarda automáticamente. Al entregar verás la calificación y la explicación.</small></p>` : '')}
    </article>
  `;
}

function render() {
  const answeredCount = HV_PREGUNTAS.filter((question) => state.answers.has(question.id)).length;

  app.innerHTML = `
    <div class="shell">
      ${headerMarkup()}
      <main id="main-content" tabindex="-1" class="dashboard lec-page">
        <section class="student-hero lec-hero">
          <div class="student-hero-row">
            <div class="student-hero-copy">
              <span class="kicker">${state.mode === 'official' ? 'Examen oficial · Se guarda tu avance' : 'Disponible para alumnos · Formato ECOEMS'}</span>
              <h1>${esc(HV_META.titulo)}</h1>
              <p class="muted">${esc(HV_META.descripcion)}</p>
            </div>
            <div class="student-hero-side">
              <div class="student-hero-actions">
                <button class="btn ghost" id="hv-print">🖨 Imprimir / PDF</button>
              </div>
            </div>
          </div>
          <div class="student-hero-stats">
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">📚 <span>Secciones</span></div>
              <div class="student-hero-stat-value">${HV_META.secciones}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">❓ <span>Preguntas</span></div>
              <div class="student-hero-stat-value">${HV_META.preguntas}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">🎯 <span>Tipo examen ECOEMS</span></div>
              <div class="student-hero-stat-value">${HV_META.tipoExamen}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">✅ <span>Respondidas</span></div>
              <div class="student-hero-stat-value">${answeredCount} de ${HV_META.preguntas}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">⏱ <span>Tiempo sugerido</span></div>
              <div class="student-hero-stat-value">${HV_META.minutosSugeridos} min</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">🛡 <span>Modalidad</span></div>
              <div class="student-hero-stat-value">Supervisado</div>
            </div>
          </div>
        </section>

        ${state.official.loading ? '' : `
          ${state.mode === 'official' ? `
            <article class="card wide lec-note" style="margin-top:14px">
              <span class="card-label">Modo oficial</span>
              <p><strong>Tus respuestas se están guardando.</strong> ${state.official.result ? `Examen entregado. Puntaje: <strong>${Number(state.official.result.score).toFixed(2)}%</strong> (${state.official.result.correctAnswers}/${state.official.result.totalQuestions} aciertos).` : 'Cuando termines, presiona “Entregar examen” para ver tu calificación.'}</p>
              ${state.official.error ? `<p class="notice" style="margin-top:8px">${esc(state.official.error)}</p>` : ''}
            </article>
          ` : (state.official.available && state.official.enabled ? `
            <article class="card wide lec-note" style="margin-top:14px">
              <span class="card-label">Examen oficial</span>
              <p>Este examen ya está aprobado. Si lo inicias con tu cuenta, tus respuestas y tu resultado quedarán registrados para tu profesor.</p>
              <div class="row" style="margin-top:10px;gap:10px;flex-wrap:wrap">
                ${state.official.inProgress
                  ? `<button class="btn primary" id="hv-resume-official">Continuar examen →</button>`
                  : `<button class="btn primary" id="hv-start-official">Iniciar examen oficial →</button>`}
                <span class="muted"><small>También puedes practicar abajo sin guardar (modo práctica).</small></span>
              </div>
              ${!state.official.inProgress && state.official.status?.lastScore != null ? `
                <div class="exam-result-banner tone-${Number(state.official.status.lastScore) >= 70 ? 'success' : Number(state.official.status.lastScore) >= 60 ? 'warning' : 'danger'}" style="margin-top:12px">
                  ${Number(state.official.status.lastScore) >= 70 ? '🏅' : '⏱'} Tu último resultado: <strong>${Number(state.official.status.lastScore).toFixed(2)}%</strong> (${state.official.status.lastCorrectAnswers}/${state.official.status.lastTotalQuestions} aciertos).
                </div>
              ` : ''}
              ${state.official.error ? `<p class="notice" style="margin-top:8px">${esc(state.official.error)}</p>` : ''}
            </article>
          ` : '')}
        `}

        ${state.mode !== 'official' && state.graded ? (() => {
          const total = HV_PREGUNTAS.length;
          const correct = HV_PREGUNTAS.filter((q) => state.answers.get(q.id) === q.correctIndex).length;
          const pct = ((correct / total) * 100).toFixed(2);
          return `
            <article class="card wide lec-note" style="margin-top:14px">
              <span class="card-label">Resultado</span>
              <p><strong>Tu calificación:</strong> ${pct}% (${correct}/${total} aciertos).</p>
            </article>
          `;
        })() : ''}

        ${HV_SECCIONES.map((section) => `
          ${sectionHeadMarkup(section)}
          ${HV_PREGUNTAS.filter((q) => q.sectionKey === section.id).map(questionMarkup).join('')}
        `).join('')}

        ${state.mode === 'official' && !state.official.result ? `
        <article class="card wide lec-note">
          <span class="card-label">Entregar</span>
          <p>Cuando hayas respondido todas las preguntas, entrega tu examen para ver tu calificación y la explicación de cada respuesta.</p>
          <div class="row" style="margin-top:10px">
            <button class="btn primary" id="hv-finish-official">Entregar examen</button>
          </div>
        </article>
        ` : ''}

        ${state.mode !== 'official' ? `
        <article class="card wide lec-note">
          <span class="card-label">${state.graded ? 'Resultado' : 'Calificar'}</span>
          ${state.graded ? (() => {
            const total = HV_PREGUNTAS.length;
            const correct = HV_PREGUNTAS.filter((q) => state.answers.get(q.id) === q.correctIndex).length;
            const pct = ((correct / total) * 100).toFixed(2);
            return `<p><strong>Calificación:</strong> ${pct}% (${correct}/${total} aciertos). Revisa abajo la explicación de cada pregunta.</p>
              <div class="row" style="margin-top:10px"><button class="btn ghost" id="hv-reset-all">Reiniciar examen</button></div>`;
          })() : `
            <p>Cuando termines, presiona <strong>Calificar</strong> para ver tu puntaje y la explicación de cada respuesta.</p>
            <div class="row" style="margin-top:10px">
              <button class="btn primary" id="hv-grade">Calificar examen</button>
            </div>
          `}
        </article>
        ` : ''}

        <article class="card wide lec-note">
          <span class="card-label">Nota</span>
          <p>${state.mode === 'official' ? 'Tus respuestas quedaron registradas en tu cuenta. Tu profesor puede ver tu resultado en el panel.' : 'Modo práctica: puedes intentarlo las veces que quieras. Si inicias sesión como alumno, también podrás contestarlo en modo oficial para que tu profesor vea tu resultado.'}</p>
        </article>
      </main>
    </div>
  `;

  wireEvents();
}

function wireEvents() {
  app.querySelectorAll('[data-answer]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.answer;
      const option = Number(button.dataset.option);
      const official = state.mode === 'official';
      const finished = Boolean(state.official.result);
      if (official && finished) return;
      if (!official && state.graded) return;
      state.answers.set(id, option);
      if (official) recordOfficialAnswer(id, option);
      render();
    });
  });

  app.querySelector('#hv-print')?.addEventListener('click', () => window.print());
  app.querySelector('#hv-start-official')?.addEventListener('click', startOfficial);
  app.querySelector('#hv-resume-official')?.addEventListener('click', resumeOfficial);
  app.querySelector('#hv-finish-official')?.addEventListener('click', () => {
    const answered = HV_PREGUNTAS.filter((q) => state.answers.has(q.id)).length;
    const missing = HV_PREGUNTAS.length - answered;
    const msg = missing > 0
      ? `Te faltan ${missing} pregunta(s) por responder. ¿Quieres entregar de todas formas?`
      : '¿Entregar examen? Podrás ver tu calificación y la explicación de cada respuesta.';
    if (window.confirm(msg)) finishOfficial();
  });
  app.querySelector('#hv-grade')?.addEventListener('click', () => {
    const answered = HV_PREGUNTAS.filter((q) => state.answers.has(q.id)).length;
    const missing = HV_PREGUNTAS.length - answered;
    if (missing > 0 && !window.confirm(`Te faltan ${missing} pregunta(s). ¿Calificar de todas formas?`)) return;
    state.graded = true;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  app.querySelector('#hv-reset-all')?.addEventListener('click', () => {
    state.answers = new Map();
    state.graded = false;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

(async function boot() {
  render();
  await loadOfficialStatus();
  if (state.official.inProgress) {
    // hay sesión en curso: reanudar automáticamente para no perder avance
    hydrateFromSession(state.official.inProgress);
  }
  render();
})();
