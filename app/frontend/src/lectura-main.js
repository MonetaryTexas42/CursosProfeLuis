// Previsualización del segundo examen de Español (lectura y comprensión).
// Vista de revisión docente: muestra lecturas + preguntas interactivas con clave.

import {
  EXAMEN_LECTURAS,
  EXAMEN_LECTURA_META,
  LECTURAS,
  LECTURA_MAP
} from './ui/lectura-exam-data.js';

const app = document.querySelector('#app');
const LETTERS = ['A', 'B', 'C', 'D'];

const state = {
  answers: new Map(),
  revealed: new Map()
};

function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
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

function readingMarkup(lectura) {
  return `
    <article class="card wide lec-reading" id="${esc(lectura.id)}">
      <div class="lec-reading-head">
        <div>
          <span class="card-label">${esc(lectura.tipo)}</span>
          <h2>${esc(lectura.titulo)}</h2>
        </div>
        <span class="pill violet">${esc(lectura.autor)}</span>
      </div>
      <div class="lec-texto">
        ${esc(lectura.texto).replaceAll('\n\n', '<br><br>')}
      </div>
    </article>
  `;
}

function questionMarkup(question) {
  const lectura = LECTURA_MAP[question.lecturaId] || {};
  const selected = state.answers.get(question.id);
  const revealed = state.revealed.get(question.id) || false;
  const answered = selected != null;
  const number = EXAMEN_LECTURAS.indexOf(question) + 1;

  return `
    <article class="card wide lec-question" id="q-${esc(question.id)}">
      <div class="lec-question-head">
        <span class="lec-question-num mono">P${String(number).padStart(2, '0')}</span>
        <div>
          <span class="card-label">Lectura: ${esc(lectura.titulo || '')}</span>
          <h3>${esc(question.prompt)}</h3>
        </div>
        <span class="pill ${answered ? 'success' : ''}">${answered ? 'Respondida' : 'Sin responder'}</span>
      </div>
      <div class="lec-options">
        ${question.options.map((option, index) => {
          const isSelected = selected === index;
          const correctClass = revealed ? (index === question.correctIndex ? 'correct' : (isSelected && index !== question.correctIndex ? 'incorrect' : '')) : '';
          return `
            <button type="button"
              class="lec-option ${isSelected ? 'selected' : ''} ${correctClass}"
              data-answer="${question.id}" data-option="${index}"
              ${revealed ? 'disabled' : ''}>
              <span class="exam-letter">${LETTERS[index]}</span>
              <span>${esc(option)}</span>
              ${revealed && index === question.correctIndex ? '<span class="lec-check" aria-label="Correcta">✓</span>' : ''}
            </button>
          `;
        }).join('')}
      </div>
      <div class="lec-answer-foot">
        <button type="button" class="btn ghost lec-reveal" data-reveal="${question.id}" ${revealed || !answered ? 'disabled' : ''}>
          ${revealed ? 'Clave mostrada' : 'Mostrar clave'}
        </button>
        <button type="button" class="btn ghost lec-reset" data-reset="${question.id}" ${answered || revealed ? '' : 'disabled'}>
          ↺ Reiniciar
        </button>
      </div>
      ${revealed ? `
        <div class="lec-explanation">
          <span class="card-label">Explicación</span>
          <p>${esc(question.explanation)}</p>
        </div>
      ` : ''}
    </article>
  `;
}

function render() {
  const answeredCount = EXAMEN_LECTURAS.filter((question) => state.answers.has(question.id)).length;

  app.innerHTML = `
    <div class="shell">
      ${headerMarkup()}
      <main id="main-content" tabindex="-1" class="dashboard lec-page">
        <section class="student-hero lec-hero">
          <div class="student-hero-row">
            <div class="student-hero-copy">
              <span class="kicker">Disponible para alumnos · Práctica de comprensión lectora</span>
              <h1>${esc(EXAMEN_LECTURA_META.titulo)}</h1>
              <p class="muted">${esc(EXAMEN_LECTURA_META.descripcion)}</p>
            </div>
            <div class="student-hero-side">
              <div class="student-hero-actions">
                <button class="btn ghost" id="lec-print">🖨 Imprimir / PDF</button>
              </div>
            </div>
          </div>
          <div class="student-hero-stats">
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">📚 <span>Lecturas</span></div>
              <div class="student-hero-stat-value">${EXAMEN_LECTURA_META.lecturas}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">❓ <span>Preguntas</span></div>
              <div class="student-hero-stat-value">${EXAMEN_LECTURA_META.preguntas}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">✅ <span>Respondidas</span></div>
              <div class="student-hero-stat-value">${answeredCount} de ${EXAMEN_LECTURA_META.preguntas}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">⏱ <span>Tiempo sugerido</span></div>
              <div class="student-hero-stat-value">${EXAMEN_LECTURA_META.minutosSugeridos} min</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">🛡 <span>Modalidad</span></div>
              <div class="student-hero-stat-value">Supervisado</div>
            </div>
          </div>
        </section>

        <div class="section-title">
          <div>
            <span class="card-label">Lecturas</span>
            <h2>Cinco textos para leer con calma</h2>
          </div>
          <span class="pill info">Un cuento · Un texto de divulgación · Un artículo de opinión · Una crónica · Un texto cultural</span>
        </div>
        ${LECTURAS.map(readingMarkup).join('')}

        <div class="section-title">
          <div>
            <span class="card-label">Preguntas</span>
            <h2>Treinta reactivos de opción múltiple</h2>
          </div>
          <span class="pill violet">6 por lectura</span>
        </div>
        ${EXAMEN_LECTURAS.map(questionMarkup).join('')}

        <article class="card wide lec-note">
          <span class="card-label">Nota</span>
          <p>Este examen ya está disponible para que los alumnos lo practiquen aquí. Si más adelante quieres que cuente como calificación oficial (con intentos, tiempo y registro en el panel), se puede integrar al banco del examen final con la misma política de intentos y modo supervisado.</p>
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
      if (state.revealed.get(id)) return;
      state.answers.set(id, option);
      render();
    });
  });

  app.querySelectorAll('[data-reveal]').forEach((button) => {
    button.addEventListener('click', () => {
      state.revealed.set(button.dataset.reveal, true);
      render();
    });
  });

  app.querySelectorAll('[data-reset]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.reset;
      state.answers.delete(id);
      state.revealed.delete(id);
      render();
    });
  });

  app.querySelector('#lec-print')?.addEventListener('click', () => window.print());
}

render();
