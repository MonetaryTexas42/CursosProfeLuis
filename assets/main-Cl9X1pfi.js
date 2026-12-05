import"./styles-C-ef61hT.js";import{a as e,i as t,n,o as r,r as i,s as a}from"./vocational-DcBmOC1L.js";var o=612,s=792,c=56;function l(e){return String(e??``).split(``).map(e=>e.codePointAt(0)<=255?e:`?`).join(``)}function u(e){return l(e).replace(/\\/g,`\\\\`).replace(/\(/g,`\\(`).replace(/\)/g,`\\)`).replace(/[\r\n]+/g,` `).trim()}function d(e){let t=0;for(let n=0;n<e.length;n++)t+=e.charCodeAt(n)<=255?1:2;return t}function f(e){let t=new Uint8Array(d(e)),n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<=255?t[n++]=i:(t[n++]=63,i>65535&&(t[n++]=63))}return t}function p(e,t,n,{size:r=11,bold:i=!1,x:a=c}={}){e.push(`BT /${i?`F2`:`F1`} ${r} Tf 1 0 0 1 ${a} ${n} Tm (${u(t)}) Tj ET`)}function m(e,t){e.push(`0.6 w ${c} ${t} m 556 ${t} l S`)}function h(e,t,n,r){p(e,t,r,{size:9,bold:!0}),p(e,n,r-15,{size:11})}function g(e){let t=e||{},n=t.status===`voided`,r=[];p(r,`ECOEMS`,722,{size:22,bold:!0}),p(r,`Recibo de pago`,696,{size:13}),n&&p(r,`PAGO ANULADO`,670,{size:14,bold:!0}),m(r,656),h(r,`FOLIO`,t.receipt_no||t.id||`SIN FOLIO`,628),h(r,`ALUMNO`,t.student_name||`—`,582),h(r,`CODIGO Y GRUPO`,`${t.student_code||`—`}${t.group_name?` · ${t.group_name}`:``}`,536),h(r,`FECHA DE PAGO`,t.paid_at||`—`,490),h(r,`METODO`,t.method||`—`,444),h(r,`PERIODO CUBIERTO`,t.period_start||t.period?`${t.period_start||t.period}${t.period_end?` — ${t.period_end}`:``}`:`No especificado`,398),h(r,`PLAN`,t.plan||`No especificado`,352),h(r,`ESTADO`,n?`Anulado`:`Pagado`,306),n&&t.void_reason&&h(r,`MOTIVO DE ANULACION`,t.void_reason,260),m(r,250),p(r,`Importe pagado`,226,{size:12,bold:!0}),p(r,l(t.amount||`—`),226,{size:16,bold:!0,x:420}),m(r,208),p(r,`Documento generado por la plataforma ECOEMS. Conserve este recibo para sus registros.`,176,{size:9}),p(r,`Folio: ${t.receipt_no||t.id||`SIN FOLIO`}`,158,{size:9});let i=r.join(`
`)+`
`,a=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${o} ${s}] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>`,`<< /Length ${d(i)} >>\nstream\n${i}endstream`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>`],c=`%PDF-1.4
%âãÏÓ
`,u=[0];a.forEach((e,t)=>{u[t+1]=d(c),c+=`${t+1} 0 obj\n${e}\nendobj\n`});let g=d(c),_=a.length+1;c+=`xref\n0 ${_}\n0000000000 65535 f\r\n`;for(let e=1;e<_;e++)c+=`${String(u[e]).padStart(10,`0`)} 00000 n\r\n`;return c+=`trailer\n<< /Size ${_} /Root 1 0 R >>\nstartxref\n${g}\n%%EOF\n`,f(c)}function _(e){return`recibo-${String(e?.receipt_no||e?.id||`recibo`).replace(/[^A-Za-z0-9._-]+/g,`-`).replace(/^-+|-+$/g,``)||`ecoems`}.pdf`}function v(e){let t=new Blob([g(e)],{type:`application/pdf`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=_(e),document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}var y=`./guia-examen-espanol.html`,b=`/CursosProfeLuis/`,x=[`A`,`B`,`C`,`D`,`E`,`F`];function S(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function C(e){let t=Math.max(0,Math.round(Number(e||0)/1e3)),n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function w(e){if(!e)return`—`;let t=new Date(e);return Number.isNaN(t.getTime())?`—`:t.toLocaleString(`es-MX`,{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}async function T(){let e={available:!1,enabled:!1,last:null,sessions:[],best:null,inProgress:null,status:null,maxAttempts:0,attemptsUsed:0,attemptsRemaining:null};if(!r)return e;try{let[e,t]=await Promise.all([r.rpc(`app_effective_final_exam_status`),r.from(`final_exam_sessions`).select(`id,started_at,finished_at,status,score,correct_answers,total_questions,answered_questions`).order(`started_at`,{ascending:!1}).limit(200)]);if(e.error){let t=await r.rpc(`app_final_exam_status`);if(t.error)throw t.error;e.data=t.data}if(t.error)throw t.error;let n=e.data||{},i=Array.isArray(t.data)?t.data:[],a=i.filter(e=>e?.status===`completed`),o=i.find(e=>e?.status===`in_progress`)||null,s=a.filter(e=>e.score!=null).reduce((e,t)=>!e||Number(t.score)>Number(e.score)?t:e,null),c=Math.max(0,Number(n.maxAttempts??0)||0),l=Number.isFinite(Number(n.attemptsUsed))?Number(n.attemptsUsed):a.length,u=n.attemptsRemaining==null?c>0?Math.max(c-l,0):null:Math.max(0,Number(n.attemptsRemaining)||0);return{available:!0,status:n,enabled:!!n.enabled,last:i[0]||null,sessions:i,best:s,inProgress:o,maxAttempts:c,attemptsUsed:l,attemptsRemaining:u}}catch{return e}}function E(e){if(!e?.available)return``;let t=!!e.enabled,n=(e.sessions||[]).find(e=>e?.status===`completed`)||null,r=e.inProgress,i=e.best,a=Number(e.maxAttempts)||0,o=Number(e.attemptsUsed)||0,s=a>0&&Number(e.attemptsRemaining)<=0,c=e.status||{},l=c.sections??13,u=c.questions??136,d=a>0?Math.max(0,a-o):null,f=e=>Number(e)>=70?`success`:Number(e)>=60?`warning`:`danger`,p=[r?{tone:`warning`,html:`Tienes un examen en curso desde ${S(w(r.started_at))}. Tus respuestas siguen guardadas.`}:null,n?{tone:f(n.score),html:`Último resultado: <strong>${Number(n.score).toFixed(2)}%</strong> · ${n.correct_answers}/${n.total_questions} aciertos <small>${S(w(n.finished_at))}</small>`}:null,i&&i!==n?{tone:f(i.score),html:`Mejor resultado: <strong>${Number(i.score).toFixed(2)}%</strong> · ${i.correct_answers}/${i.total_questions} aciertos <small>${S(w(i.finished_at))}</small>`}:null].filter(Boolean),m=t?s?`🔒 Intentos agotados`:r?`Continuar examen →`:o?`Nuevo intento →`:`Contestar examen →`:`🔒 No disponible`,h=!t||s&&!r?`disabled`:``;return`
    <article class="card wide exam-card">
      <div class="exam-card-head">
        <div class="exam-card-identity">
          <span class="exam-card-icon" aria-hidden="true">E</span>
          <div>
            <span class="card-label">Examen final</span>
            <h2>Español</h2>
          </div>
        </div>
        <div class="exam-card-pills">
          <span class="pill violet">🛡 Modo examen supervisado</span>
          <span class="pill ${t?`success`:`pill-amber`}">${t?`Disponible`:`Aún no activado`}</span>
        </div>
      </div>
      <p class="muted">${t?`13 secciones con temas vistos en desorden. Tus respuestas, aciertos y tiempos quedan registrados en el servidor.`:`El examen se abrirá cuando se active oficialmente. Mientras tanto, ya puedes estudiar con la guía.`}</p>
      <div class="exam-facts">
        <div><strong>${l}</strong><small>secciones (temas vistos)</small></div>
        <div><strong>${u}</strong><small>preguntas del banco</small></div>
        <div><strong>${a>0?`${o}/${a}`:`∞`}</strong><small>${a>0?`intentos usados`:`intentos disponibles`}</small></div>
      </div>
      ${p.map(e=>`
        <div class="exam-result-banner tone-${e.tone}">
          ${e.tone===`success`?`🏅`:e.tone===`warning`?`⏱`:`⚠️`} ${e.html}
        </div>
      `).join(``)}
      <div class="row exam-card-actions">
        <div class="exam-attempts-note">
          ${d==null?`<strong>Intentos ilimitados</strong>`:`<strong>${d===0&&!r?`Sin intentos restantes`:`Te quedan ${d} ${d===1?`intento`:`intentos`}`}</strong>`}
          <small>Se mide el tiempo por pregunta y por sección · Pantalla completa al contestar</small>
        </div>
        <div class="exam-card-buttons">
          ${r?`<button class="btn primary" data-resume-final-exam>Continuar examen →</button>`:`<button class="btn primary" data-open-final-exam ${h}>${m}</button>`}
          <a class="btn ghost" href="${y}" target="_blank" rel="noopener">📖 Guía de examen (imprimir)</a>
        </div>
      </div>
    </article>
  `}function D(){return`
    <article class="card wide exam-card lec-draft-card" style="margin-top:14px">
      <div class="exam-card-head">
        <div class="exam-card-identity">
          <span class="exam-card-icon lec-draft-icon" aria-hidden="true">📖</span>
          <div>
            <span class="card-label">Próximamente · Segundo examen de Español</span>
            <h2>Lectura y comprensión</h2>
          </div>
        </div>
        <div class="exam-card-pills">
          <span class="pill violet">5 lecturas largas</span>
          <span class="pill info">30 preguntas</span>
          <span class="pill pill-amber">En preparación</span>
        </div>
      </div>
      <p class="muted">Un examen con lecturas completas: un cuento, un texto de divulgación, un artículo de opinión, una crónica y un texto cultural. Se abrirá cuando tu profesor lo active.</p>
      <div class="exam-facts">
        <div><strong>5</strong><small>lecturas</small></div>
        <div><strong>30</strong><small>preguntas</small></div>
        <div><strong>60</strong><small>minutos sugeridos</small></div>
      </div>
      <div class="row exam-card-actions">
        <div class="exam-attempts-note">
          <strong>Disponible pronto</strong>
          <small>Mientras tanto, sigue practicando con la guía y tus unidades de Español.</small>
        </div>
        <div class="exam-card-buttons">
          <button class="btn ghost" disabled>🔒 En preparación</button>
        </div>
      </div>
    </article>
  `}var O=null;function k(e,{onClose:t,preview:n=!1,resume:r=!1}={}){A(),O={root:e,onClose:t,preview:n,resume:r,loading:!1,view:`intro`,error:``,status:null,summary:null,sessionId:null,sections:[],questions:[],index:0,answers:new Map,questionStart:0,result:null,startedAt:0,sessionStart:0,timerId:null,away:!1,pendingFinish:!1,guardsWired:!1},F(),r&&!n?fe():P()}function A(){O&&(ee(),O.guardsWired&&(document.removeEventListener(`fullscreenchange`,M),document.removeEventListener(`visibilitychange`,ne),window.removeEventListener(`blur`,N)))}function j(){ee(),O.timerId=setInterval(()=>{let e=O?.root?.querySelector(`#exam-timer`);e&&(e.textContent=C(performance.now()-O.sessionStart))},1e3)}function ee(){O?.timerId&&(clearInterval(O.timerId),O.timerId=null)}function te(e){O&&O.view===`question`&&(O.away=e,O.root.querySelectorAll(`.exam-away`).forEach(t=>{t.classList.toggle(`hidden`,!e)}))}function M(){te(!document.fullscreenElement)}function ne(){te(document.hidden)}function N(){te(!0)}function re(){!O||O.guardsWired||O.preview||(O.guardsWired=!0,document.addEventListener(`fullscreenchange`,M),document.addEventListener(`visibilitychange`,ne),window.addEventListener(`blur`,N))}function ie(){try{document.fullscreenElement||document.documentElement.requestFullscreen?.()}catch{}}async function P(){if(!O||O.preview)return;let e=await T();O&&O.view===`intro`&&(O.summary=e,O.status=e.status,e.enabled||(O.error=`El examen todavía no está activo. Puedes seguir estudiando con la guía.`),F())}function ae(e){return`
    <div class="shell">
      <header class="top">
        <a class="brand" href="${b}" aria-label="ECOEMS inicio">
          <span class="brand-mark">E</span>
          <span>ECOEMS <small>Plataforma</small></span>
        </a>
        <div class="top-actions">
          ${O.view===`question`&&!O.preview?`
      <span class="exam-timer mono" id="exam-timer" role="timer" aria-label="Tiempo de sesión">00:00</span>
      <button class="btn ghost exam-fullscreen-btn" id="exam-fullscreen" type="button" aria-label="Entrar a pantalla completa" title="Pantalla completa">⛶</button>
    `:``}
          <button class="btn ghost" id="exam-back">← Volver al panel</button>
        </div>
      </header>
      <main id="main-content" tabindex="-1" class="dashboard exam-main">
        ${O.error?`<div class="alert error" role="alert">${S(O.error)}</div>`:``}
        ${e}
      </main>
    </div>
  `}function F(){if(!O)return;O.view!==`question`&&ee();let e=O.view===`question`?ce():O.view===`results`?ve():oe();O.root.innerHTML=ae(e),O.root.querySelector(`#exam-back`)?.addEventListener(`click`,()=>{!O.preview&&O.view===`question`&&!O.pendingFinish&&!O.pendingExit?(O.pendingExit=!0,F()):(A(),O.onClose?.())}),O.root.querySelector(`#exam-fullscreen`)?.addEventListener(`click`,ie),O.root.querySelectorAll(`[data-exam-action]`).forEach(e=>{e.addEventListener(`click`,()=>ue(e.dataset.examAction,e.dataset))}),O.view===`question`&&re()}function oe(){let e=O.status,t=O.summary||{},n=!!e?.enabled,r=e?.sections??13,i=e?.questions??136,a=O.preview,o=Number(t.maxAttempts??e?.maxAttempts??0)||0,s=Number(t.attemptsUsed??e?.attemptsUsed??0)||0,c=!a&&o>0&&Number(t.attemptsRemaining??e?.attemptsRemaining??0)<=0,l=t.best,u=t.inProgress;return`
    <article class="card wide exam-intro">
      <span class="card-label">${a?`Vista previa del profesorado`:`Evaluación final`}</span>
      <h1>Examen final de Español${a?` · vista previa`:``}</h1>
      <p class="muted">${a?`El banco real que contestan los alumnos, sin crear sesión ni registrar respuestas.`:`Una evaluación completa de todos los temas vistos en la materia.`}</p>
      <div class="exam-facts">
        <div><strong>${r}</strong><small>secciones (temas vistos)</small></div>
        <div><strong>${i}</strong><small>preguntas del banco</small></div>
        <div><strong>${a?`✓`:`∞`}</strong><small>${a?`clave visible al terminar`:`tiempo libre por respuesta`}</small></div>
      </div>
      ${a||o<=0?``:`
        <p class="muted"><small>Intentos: <strong>${s} de ${o}</strong>${l?` · Mejor resultado: <strong>${Number(l.score).toFixed(2)}%</strong>`:``}${c?` · Ya completaste todos tus intentos.`:``}</small></p>
      `}
      ${u&&!a?`
        <p class="exam-last-result">Tienes un intento en curso con <strong>${Number(u.answered_questions)||0}</strong> respuestas guardadas. Puedes continuar donde lo dejaste sin perder lo contestado.</p>
      `:``}
      ${a?`
        <ul class="exam-rules">
          <li>Ves las mismas preguntas y el mismo orden aleatorio por sección que usa el alumno.</li>
          <li>Al terminar se muestran aciertos, respuestas correctas y explicaciones.</li>
          <li>Esta revisión <strong>no crea sesión, no guarda respuestas y no aparece en resultados</strong>.</li>
        </ul>
      `:`
        <ul class="exam-rules">
          <li>Las secciones aparecen en <strong>orden distinto</strong> al que se vieron en clase; cada una corresponde a un tema.</li>
          <li>Se mide el tiempo de <strong>cada pregunta</strong> y de <strong>cada sección</strong>.</li>
          <li>No verás si acertaste hasta terminar: el puntaje se calcula en el servidor.</li>
          <li>Si recargas o sales, puedes continuar el mismo intento desde el panel; no se crea uno nuevo.</li>
        </ul>
      `}
      <div class="row exam-intro-actions">
        ${u&&!a?`<button class="btn primary" data-exam-action="resume" ${O.loading?`disabled`:``}>${O.loading?`Continuando…`:`Continuar examen →`}</button>`:c?`<button class="btn primary" disabled>Ya usaste todos tus intentos</button>`:a||n?`<button class="btn primary" data-exam-action="start">${a?`Ver el examen →`:`Comenzar examen →`}</button>`:`<button class="btn primary" disabled>Examen pendiente de activación</button>`}
        <a class="btn ghost" href="${y}" target="_blank" rel="noopener">📖 Estudiar con la guía</a>
      </div>
      ${a||n?``:`<p class="muted"><small>Cuando se active, regresa aquí y podrás contestarlo en la plataforma. La guía ya está lista para estudiar en casa.</small></p>`}
    </article>
  `}function se(e){return O.sections.find(t=>t.key===e.sectionKey)}function ce(){let e=O.questions[O.index];if(!e)return ve();let t=se(e),n=O.questions.filter(t=>t.sectionKey===e.sectionKey&&O.answers.get(t.id)?.selected!=null).length,r=O.questions.filter(t=>t.sectionKey===e.sectionKey).length,i=O.answers.get(e.id)?.selected,a=O.questions.filter(e=>O.answers.get(e.id)?.selected!=null).length,o=O.questions.length-a;return`
    <div class="exam-layout">
      <aside class="exam-aside">
        <span class="card-label">Navegador</span>
        <div class="exam-navigator" role="navigation" aria-label="Ir a pregunta">
          ${O.questions.map((e,t)=>{let n=O.answers.get(e.id)?.selected!=null;return`
              <button
                type="button"
                data-exam-action="jump"
                data-index="${t}"
                class="${t===O.index?`current`:``} ${n?`answered`:``}"
                aria-label="Pregunta ${t+1}${n?` respondida`:``}"
              >${t+1}</button>
            `}).join(``)}
        </div>
        <span class="card-label">Secciones</span>
        <ol class="exam-section-list">
          ${O.sections.map(t=>{let n=O.questions.filter(e=>e.sectionKey===t.key).length,r=O.questions.filter(e=>e.sectionKey===t.key&&O.answers.get(e.id)?.selected!=null).length;return`
              <li>
                <button data-exam-action="jump" data-index="${O.questions.findIndex(e=>e.sectionKey===t.key)}" class="${t.key===e.sectionKey?`active`:``}">
                  <span>${S(t.title)}</span>
                  <small>${r}/${n} · ${C(le(t.key))}</small>
                </button>
              </li>
            `}).join(``)}
        </ol>
      </aside>

      <section class="card exam-question">
        <div class="exam-progress-top">
          <span>Pregunta ${O.index+1} de ${O.questions.length}</span>
          <span>Sección ${t?.order??`—`} · ${S(t?.title||`Tema`)} (${n}/${r})</span>
          <span class="pill ${i==null?``:`success`}">${i==null?`Sin responder`:`Respondida`}</span>
        </div>
        <progress class="exam-progress" max="${O.questions.length}" value="${a}"></progress>
        <h2>${S(e.prompt)}</h2>
        <div class="exam-options">
          ${(e.options||[]).map((e,t)=>`
            <button class="exam-option ${i===t?`selected`:``}" data-exam-action="answer" data-option="${t}">
              <span class="exam-letter">${x[t]||t+1}</span>
              <span>${S(e)}</span>
            </button>
          `).join(``)}
        </div>
        <div class="answer-foot exam-nav">
          <button class="btn ghost" data-exam-action="prev" ${O.index===0?`disabled`:``}>← Anterior</button>
          <span class="muted"><small>${a} contestadas${o?` · ${o} por contestar`:``}</small></span>
          ${O.index===O.questions.length-1?`<button class="btn primary" data-exam-action="finish">Terminar examen ✓</button>`:`<button class="btn primary" data-exam-action="next">Siguiente →</button>`}
        </div>
      </section>
    </div>

    ${O.preview?``:`
      <div class="exam-away ${O.away?``:`hidden`}" aria-hidden="${O.away?`false`:`true`}">
        <div class="exam-away-card">
          <span class="exam-away-icon" aria-hidden="true">👀</span>
          <strong>Regresa al modo examen</strong>
          <p>Saliste de la ventana o de pantalla completa. El examen sigue activo: vuelve y continúa donde estabas.</p>
        </div>
      </div>

      ${O.pendingExit?`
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
      `:``}

      ${O.pendingFinish?`
        <div class="exam-confirm-overlay">
          <div class="exam-confirm" role="alertdialog" aria-modal="true" aria-labelledby="exam-finish-title">
            <span class="exam-confirm-icon" aria-hidden="true">📝</span>
            <strong id="exam-finish-title">${o?`Todavía hay ${o} ${o===1?`pregunta sin contestar`:`preguntas sin contestar`}`:`Terminar examen`}</strong>
            <p>${o?`¿Terminar de todos modos? Las preguntas sin respuesta contarán como incorrectas.`:`Tu puntaje se calculará en el servidor con todo lo contestado.`}</p>
            <div class="exam-confirm-actions">
              <button class="btn ghost" data-exam-action="cancel-finish">Seguir contestando</button>
              <button class="btn primary" data-exam-action="confirm-finish">${o?`Terminar de todos modos`:`Terminar examen ✓`}</button>
            </div>
          </div>
        </div>
      `:``}
    `}
  `}function le(e){let t=0;for(let n of O.questions)n.sectionKey===e&&(t+=O.answers.get(n.id)?.elapsed||0,n.id===O.questions[O.index]?.id&&(t+=Math.max(0,Math.round(performance.now()-O.questionStart))));return t}async function ue(e,t){if(e===`start`)return de();if(e===`resume`)return fe();if(e===`answer`)return me(Number(t.option));if(e===`next`)return he(O.index+1);if(e===`prev`)return he(O.index-1);if(e===`jump`)return he(Number(t.index));if(e===`finish`)return O.pendingFinish?void 0:(O.pendingFinish=!0,F());if(e===`cancel-finish`)return O.pendingFinish=!1,F();if(e===`confirm-finish`)return O.pendingFinish=!1,ge();if(e===`cancel-exit`)return O.pendingExit=!1,F();if(e===`confirm-exit`)return A(),O.onClose?.();if(e===`retry`)return k(O.root,{onClose:O.onClose,preview:O.preview})}async function de(){if(O.error=``,O.preview||ie(),!r)return O.error=`La plataforma no está conectada a la base de datos.`,F();let{data:e,error:t}=await r.rpc(O.preview?`app_preview_final_exam`:`app_start_final_exam`);if(t)return O.error=t.message||`No se pudo iniciar el examen.`,F();O.sessionId=O.preview?null:e.sessionId,O.questions=e.questions||[],O.sections=e.sections||[],O.startedAt=Date.now(),O.answers=new Map,O.index=0,O.view=`question`,O.error=``,O.questionStart=performance.now(),O.sessionStart=performance.now(),F(),j()}async function fe(){if(!(!O||O.preview||O.loading)){O.loading=!0,O.error=``,F(),ie();try{if(!r)throw Error(`La plataforma no está conectada a la base de datos.`);let{data:e,error:t}=await r.rpc(`app_resume_final_exam`);if(t)throw t;if(!e?.sessionId)throw Error(`No se pudo recuperar el examen en curso.`);let n=new Map((Array.isArray(e.answers)?e.answers:[]).map(e=>[Number(e.questionId),{selected:e.selected==null?null:Number(e.selected),elapsed:Math.max(0,Number(e.elapsed)||0)}]));if(O.sessionId=e.sessionId,O.questions=Array.isArray(e.questions)?e.questions:[],O.sections=Array.isArray(e.sections)?e.sections:[],O.answers=n,!O.questions.length)throw Error(`El examen en curso no tiene preguntas. Vuelve al panel e inténtalo de nuevo.`);let i=O.questions.findIndex(e=>n.get(Number(e.id))?.selected==null);O.index=i>=0?i:O.questions.length-1;let a=Date.parse(e.startedAt);O.startedAt=Number.isFinite(a)?a:Date.now(),O.result=null,O.view=`question`,O.questionStart=performance.now(),O.sessionStart=performance.now(),O.error=``}catch(e){let t=e?.message||`No se pudo continuar el examen.`;O.view=`intro`,await P(),O.error=t}finally{O.loading=!1,F(),O.view===`question`&&j()}}}function pe(){let e=O.questions[O.index];if(!e)return;let t=Math.max(0,Math.round(performance.now()-O.questionStart)),n=O.answers.get(e.id)||{selected:null,elapsed:0};n.elapsed+=t,O.answers.set(e.id,n),O.questionStart=performance.now()}async function me(e){let t=O.questions[O.index];if(!t||!Number.isInteger(e))return;let n=O.answers.get(t.id)||{selected:null,elapsed:0},i=n.selected,a=Math.max(0,Math.round(performance.now()-O.questionStart));if(O.questionStart=performance.now(),O.answers.set(t.id,{selected:e,elapsed:n.elapsed+a}),O.root.querySelectorAll(`.exam-option`).forEach(t=>{t.classList.toggle(`selected`,Number(t.dataset.option)===e)}),O.preview)return;let{error:o}=await r.rpc(`app_answer_final_exam`,{p_session_id:O.sessionId,p_question_id:t.id,p_selected_index:e,p_duration_ms:n.elapsed+a});o?(O.answers.set(t.id,{selected:i,elapsed:n.elapsed}),O.error=o.message||`No se pudo guardar la respuesta; vuelve a intentarlo.`,F()):O.root.querySelector(`.exam-question`)?.querySelectorAll(`.exam-option`).forEach(t=>{t.classList.toggle(`selected`,Number(t.dataset.option)===e)})}function he(e){e<0||e>=O.questions.length||(pe(),O.index=e,O.error=``,F(),O.root.querySelector(`.exam-question h2`)?.scrollIntoView({block:`start`,behavior:`smooth`}))}async function ge(){if(pe(),O.preview){O.result=_e(),O.view=`results`,O.error=``,F();return}let{data:e,error:t}=await r.rpc(`app_finish_final_exam`,{p_session_id:O.sessionId});if(t)return O.error=t.message||`No se pudo terminar el examen.`,F();O.result=e,O.view=`results`,O.error=``,F()}function _e(){let e=O.questions.map(e=>{let t=O.answers.get(e.id)||{selected:null,elapsed:0},n=Number(e.correctIndex);return{id:e.id,prompt:e.prompt,selectedIndex:t.selected??null,correctIndex:n,isCorrect:t.selected===n,durationMs:t.elapsed||0,explanation:e.explanation||``}}),t=e.filter(e=>e.isCorrect).length,n=e.length,r=O.sections.map(t=>{let n=O.questions.map((t,n)=>({question:t,answer:e[n]})).filter(e=>e.question.sectionKey===t.key);return{num:t.order??t.num,title:t.title,correct:n.filter(e=>e.answer.isCorrect).length,total:n.length,answered:n.filter(e=>e.answer.selectedIndex!=null).length,timeMs:n.reduce((e,t)=>e+t.answer.durationMs,0)}});return{sessionId:`Vista previa · no guardada`,score:n?Math.round(t*1e4/n)/100:0,correct:t,total:n,answered:e.filter(e=>e.selectedIndex!=null).length,durationMs:e.reduce((e,t)=>e+t.durationMs,0),sections:r,answers:e}}function ve(){let e=O.result;if(!e)return oe();let t=Date.now()-O.startedAt,n=Number(e.score||0),r=n>=70?`good`:n>=60?`fair`:`bad`;return`
    <article class="card wide exam-result">
      ${O.preview?`<p class="pill">Vista previa: nada se guardó en la base ni en el panel de resultados.</p>`:``}
      <div class="exam-result-head">
        <div>
          <span class="card-label">${O.preview?`Revisión del profesorado`:`Resultado`}</span>
          <h1>Examen final de Español</h1>
          <p class="muted">Sesión ${S(e.sessionId)} · terminado ${S(w(new Date))}</p>
        </div>
        <div class="exam-score ${r}">
          <strong>${n.toFixed(2)}%</strong>
          <small>${e.correct}/${e.total} aciertos</small>
        </div>
      </div>

      <div class="exam-facts">
        <div><strong>${C(t)}</strong><small>tiempo total de la sesión</small></div>
        <div><strong>${C(e.durationMs)}</strong><small>tiempo contestando</small></div>
        <div><strong>${e.answered}/${e.total}</strong><small>respuestas registradas</small></div>
      </div>

      <h2>Desglose por sección</h2>
      <div class="exam-table-wrap">
        <table class="exam-table">
          <thead><tr><th>#</th><th>Tema</th><th>Aciertos</th><th>Tiempo</th></tr></thead>
          <tbody>
            ${(e.sections||[]).map(e=>`
              <tr>
                <td>${e.num}</td>
                <td>${S(e.title)}</td>
                <td>${e.correct}/${e.total}</td>
                <td>${C(e.timeMs)}</td>
              </tr>
            `).join(``)}
          </tbody>
        </table>
      </div>

      <h2>Revisión de respuestas</h2>
      <div class="exam-review">
        ${(e.answers||[]).map((e,t)=>`
          <details class="exam-review-item ${e.isCorrect?`ok`:`wrong`}">
            <summary>
              <span>${t+1}. ${S(e.prompt)}</span>
              <span class="pill ${e.isCorrect?`success`:`pill-amber`}">${e.isCorrect?`Correcta`:`Incorrecta`} · ${C(e.durationMs)}</span>
            </summary>
            <p>Tu respuesta: <strong>${e.selectedIndex==null?`Sin responder`:S(x[e.selectedIndex]||e.selectedIndex+1)}</strong> · Correcta: <strong>${S(x[e.correctIndex]||e.correctIndex+1)}</strong></p>
            ${e.explanation?`<p class="muted">${S(e.explanation)}</p>`:``}
          </details>
        `).join(``)}
      </div>

      <div class="row exam-result-actions">
        <button class="btn ghost" data-exam-action="retry">Volver al inicio</button>
        <a class="btn ghost" href="${y}" target="_blank" rel="noopener">📖 Repasar con la guía</a>
      </div>
    </article>
  `}var ye={admin:`Administrador`,teacher:`Profesor`,student:`Alumno`,guardian:`Tutor`},be={admin:`Administra usuarios, contenido y configuración del piloto.`,teacher:`Activa unidades, registra asistencia y da seguimiento a tu grupo.`,student:`Tus unidades activas aparecerán aquí cuando el profesor las abra.`,guardian:`Aquí verás el avance de tus hijos cuando la cuenta esté vinculada.`},xe={not_started:`Sin empezar`,in_progress:`En progreso`,completed:`Completada`,mastered:`Dominada`},Se={tipo:`Práctica`,reto:`Reto`,capitulo:`Capítulo`},Ce=`v3-2026`,we=`v9-grupos`,Te=20,Ee={dashboard:`📊 Dashboard`,grupos:`🏫 Grupos`,alumnos:`👥 Alumnos`,examen:`🎓 Exámenes`,materias:`📚 Materias`,asistencia:`📅 Asistencia`,pagos:`💳 Pagos`,tareas:`📝 Tareas`,actividad:`📈 Actividad`,tutores:`💬 Tutores`,usuarios:`🛠️ Usuarios`,contenido:`🗂️ Contenido`,auditoria:`🧾 Auditoría`,configuracion:`⚙️ Configuración`},De={present:`Presente`,late:`Tarde`,excused:`Justificado`,absent:`Falta`},Oe={diagnostic:`Diagnóstico`,quiz:`Examen corto`,exam:`Examen`,project:`Tarea / Proyecto`,participation:`Participación`,other:`Otra`},ke={apertura:{label:`Apertura a la experiencia`,emoji:`💡`,copy:`Curiosidad, imaginación y ganas de aprender cosas nuevas.`},responsabilidad:{label:`Responsabilidad`,emoji:`🎯`,copy:`Constancia, orden y cumplimiento de tus metas.`},extraversion:{label:`Extraversión`,emoji:`🗣️`,copy:`Energía social y facilidad para conectar con otras personas.`},amabilidad:{label:`Amabilidad`,emoji:`🤝`,copy:`Empatía, respeto y ganas de colaborar.`},estabilidad:{label:`Estabilidad emocional`,emoji:`🌊`,copy:`Calma y manejo de la presión en momentos difíciles.`}},Ae=[{id:`p1`,dim:`apertura`,text:`Me gusta probar cosas nuevas y aprender temas distintos.`},{id:`p2`,dim:`apertura`,text:`Soy imaginativo/a y disfruto crear ideas, historias o proyectos.`},{id:`p3`,dim:`apertura`,reverse:!0,text:`Prefiero quedarme con las rutinas de siempre antes que probar novedades.`},{id:`p4`,dim:`responsabilidad`,text:`Cumplo mis tareas aunque no tenga muchas ganas.`},{id:`p5`,dim:`responsabilidad`,text:`Organizo mi tiempo y mis materiales con anticipación.`},{id:`p6`,dim:`responsabilidad`,reverse:!0,text:`Dejo las cosas para el último momento.`},{id:`p7`,dim:`extraversion`,text:`Disfruto hablar con gente nueva y hacer amigos.`},{id:`p8`,dim:`extraversion`,text:`Me siento con energía cuando estoy en grupo.`},{id:`p9`,dim:`extraversion`,reverse:!0,text:`Prefiero quedarme callado/a en reuniones grandes.`},{id:`p10`,dim:`amabilidad`,text:`Escucho y ayudo cuando alguien tiene un problema.`},{id:`p11`,dim:`amabilidad`,reverse:!0,text:`Me cuesta ponerme en el lugar de los demás.`},{id:`p12`,dim:`amabilidad`,text:`Trato con respeto a quienes piensan distinto a mí.`},{id:`p13`,dim:`estabilidad`,text:`Me recupero rápido cuando algo me sale mal.`},{id:`p14`,dim:`estabilidad`,reverse:!0,text:`Me preocupo mucho por cosas que todavía no pasan.`},{id:`p15`,dim:`estabilidad`,text:`Mantengo la calma en situaciones de presión.`}],je=[{label:`Nada`,emoji:`😐`},{label:`Poco`,emoji:`🙂`},{label:`A veces`,emoji:`😌`},{label:`Bastante`,emoji:`😄`},{label:`Mucho`,emoji:`🤩`}],I=[{id:`series`,title:`Contenido que disfrutas`,prompt:`¿Qué series, películas o videos sueles ver?`,help:`Elige todo lo que de verdad ves. Tus gustos nos ayudan a detectar áreas de interés.`,options:[{label:`Novelas y K-dramas`,tags:[`personas`,`emociones`]},{label:`Series de policías, crimen o misterio`,tags:[`análisis`,`lógica`,`justicia`]},{label:`Anime`,tags:[`creatividad`,`arte`]},{label:`Ciencia ficción y fantasía`,tags:[`ciencia`,`tecnología`,`creatividad`]},{label:`Documentales de naturaleza`,tags:[`ciencia`,`naturaleza`]},{label:`Documentales de historia`,tags:[`historia`,`cultura`]},{label:`Deportes`,tags:[`deporte`,`equipo`,`salud`]},{label:`Comedia`,tags:[`creatividad`,`personas`]},{label:`Drama`,tags:[`personas`,`emociones`]},{label:`Terror o suspenso`,tags:[`análisis`,`creatividad`]},{label:`Caricaturas`,tags:[`arte`,`creatividad`]},{label:`Reality shows`,tags:[`personas`,`actualidad`]},{label:`Superhéroes`,tags:[`justicia`,`creatividad`]},{label:`Videos de YouTube`,tags:[`actualidad`,`tecnología`]},{label:`Podcasts`,tags:[`cultura`,`actualidad`]},{label:`Videojuegos`,tags:[`tecnología`,`lógica`]},{label:`Contenido de cocina`,tags:[`cocina`,`creatividad`]},{label:`Música y conciertos`,tags:[`música`,`arte`]},{label:`Moda y belleza`,tags:[`diseño`,`creatividad`]},{label:`Tecnología y gadgets`,tags:[`tecnología`,`ciencia`]}]},{id:`subjects`,title:`Materias favoritas`,prompt:`¿Qué materias de la escuela disfrutas o se te dan mejor?`,help:`Piensa en las clases que más te gustan, aunque no seas el mejor de tu grupo.`,options:[{label:`Español y Literatura`,tags:[`lectura`,`escritura`]},{label:`Matemáticas`,tags:[`cálculo`,`lógica`]},{label:`Física y Química`,tags:[`ciencia`,`experimentos`]},{label:`Biología`,tags:[`ciencia`,`naturaleza`]},{label:`Historia`,tags:[`historia`,`cultura`]},{label:`Geografía`,tags:[`naturaleza`,`cultura`]},{label:`Inglés u otros idiomas`,tags:[`idiomas`,`cultura`]},{label:`Computación`,tags:[`tecnología`,`lógica`]},{label:`Artes`,tags:[`arte`,`creatividad`]},{label:`Música`,tags:[`música`,`arte`]},{label:`Educación física`,tags:[`deporte`,`salud`]},{label:`Civismo o Ética`,tags:[`sociedad`,`debate`]},{label:`Tecnología o taller`,tags:[`manualidades`,`construcción`]}]},{id:`activities`,title:`Actividades favoritas`,prompt:`¿Qué actividades disfrutas hacer en tu tiempo libre o en la escuela?`,help:`Marca todas las que realmente disfrutes, no las que creas que deberías elegir.`,options:[{label:`Leer`,tags:[`lectura`,`cultura`]},{label:`Escribir`,tags:[`escritura`,`creatividad`]},{label:`Resolver problemas matemáticos`,tags:[`cálculo`,`lógica`]},{label:`Hacer experimentos`,tags:[`ciencia`,`experimentos`]},{label:`Dibujar o diseñar`,tags:[`arte`,`diseño`]},{label:`Tocar un instrumento o cantar`,tags:[`música`,`arte`]},{label:`Hacer deporte`,tags:[`deporte`,`salud`]},{label:`Bailar`,tags:[`arte`,`deporte`]},{label:`Ayudar a otras personas`,tags:[`ayudar`,`empatía`]},{label:`Usar computadoras o programar`,tags:[`tecnología`,`lógica`]},{label:`Jugar videojuegos`,tags:[`tecnología`,`lógica`]},{label:`Cuidar plantas o animales`,tags:[`naturaleza`,`animales`]},{label:`Cocinar`,tags:[`cocina`,`creatividad`]},{label:`Armar o reparar cosas`,tags:[`manualidades`,`construcción`]},{label:`Debatir`,tags:[`debate`,`sociedad`]},{label:`Organizar eventos`,tags:[`organización`,`liderazgo`]},{label:`Aprender idiomas`,tags:[`idiomas`,`cultura`]},{label:`Vender o emprender`,tags:[`negocios`,`emprendimiento`]}]},{id:`aptitudes`,title:`Aptitudes`,prompt:`¿En qué te sientes bueno/a o crees que destacas?`,help:`Piensa en lo que profesores, familiares o amigos te han reconocido.`,options:[{label:`Cálculo mental`,tags:[`cálculo`]},{label:`Comprensión de lectura`,tags:[`lectura`]},{label:`Escritura`,tags:[`escritura`]},{label:`Memorizar`,tags:[`memoria`]},{label:`Creatividad`,tags:[`creatividad`]},{label:`Comunicación`,tags:[`comunicación`]},{label:`Liderazgo`,tags:[`liderazgo`]},{label:`Organización`,tags:[`organización`]},{label:`Tecnología`,tags:[`tecnología`]},{label:`Deporte`,tags:[`deporte`]},{label:`Música`,tags:[`música`]},{label:`Dibujo o arte`,tags:[`arte`]},{label:`Empatía`,tags:[`empatía`]},{label:`Resolver conflictos`,tags:[`sociedad`,`empatía`]},{label:`Manualidades`,tags:[`manualidades`]},{label:`Análisis de datos`,tags:[`datos`,`análisis`]}]},{id:`workdays`,title:`Un día de trabajo`,prompt:`¿Qué te gustaría hacer en un día de trabajo?`,help:`Imagina tu rutina ideal. Elige las actividades que más te emocionen.`,options:[{label:`Atender y ayudar personas`,tags:[`ayudar`,`personas`]},{label:`Resolver problemas con números`,tags:[`cálculo`,`análisis`]},{label:`Crear diseños o contenido`,tags:[`creatividad`,`diseño`]},{label:`Construir o reparar cosas`,tags:[`construcción`,`manualidades`]},{label:`Investigar y experimentar`,tags:[`ciencia`,`experimentos`]},{label:`Vender o negociar`,tags:[`negocios`,`comunicación`]},{label:`Enseñar o capacitar`,tags:[`comunicación`,`personas`]},{label:`Organizar equipos o eventos`,tags:[`organización`,`liderazgo`]},{label:`Cuidar animales`,tags:[`animales`,`naturaleza`]},{label:`Cuidar la salud de personas`,tags:[`salud`,`ayudar`]},{label:`Programar o crear apps`,tags:[`tecnología`,`lógica`]},{label:`Escribir historias o noticias`,tags:[`escritura`,`lectura`]},{label:`Defender causas o personas`,tags:[`justicia`,`debate`]},{label:`Cocinar o preparar alimentos`,tags:[`cocina`,`creatividad`]},{label:`Producir música o videos`,tags:[`música`,`creatividad`]},{label:`Entrenar o competir`,tags:[`deporte`,`salud`]}]},{id:`environment`,title:`Ambiente de trabajo`,prompt:`¿Cómo te imaginas trabajando en el futuro?`,help:`Puedes elegir varios ambientes. No hay respuestas correctas o incorrectas.`,options:[{label:`Solo/a`,tags:[`autonomía`]},{label:`En equipo`,tags:[`equipo`]},{label:`Al aire libre`,tags:[`naturaleza`]},{label:`En oficina`,tags:[`organización`]},{label:`En laboratorio`,tags:[`experimentos`]},{label:`Con personas`,tags:[`personas`]},{label:`Con animales`,tags:[`animales`]},{label:`Con números y datos`,tags:[`datos`,`cálculo`]},{label:`Con tecnología`,tags:[`tecnología`]},{label:`Creando cosas`,tags:[`creatividad`,`diseño`]},{label:`Ayudando a la comunidad`,tags:[`ayudar`,`sociedad`]},{label:`Liderando proyectos`,tags:[`liderazgo`]}]},{id:`values`,title:`Lo que valoras`,prompt:`¿Qué es lo más importante para ti en un futuro trabajo?`,help:`Elige hasta tres opciones que más te importen.`,options:[{label:`Ayudar a los demás`,tags:[`ayudar`]},{label:`Creatividad`,tags:[`creatividad`]},{label:`Estabilidad económica`,tags:[`estabilidad`]},{label:`Libertad`,tags:[`autonomía`]},{label:`Aprender siempre`,tags:[`ciencia`,`cultura`]},{label:`Liderar`,tags:[`liderazgo`]},{label:`Impacto social`,tags:[`sociedad`]},{label:`Trabajo seguro`,tags:[`estabilidad`]},{label:`Reconocimiento`,tags:[`liderazgo`]},{label:`Tiempo libre`,tags:[`bienestar`]}]},{id:`future`,title:`Tu futuro`,prompt:`¿Cómo te imaginas en el futuro?`,help:`Elige las escenas que más te gustaría vivir dentro de unos años.`,options:[{label:`Ayudando a mi comunidad`,tags:[`ayudar`,`sociedad`]},{label:`Con mi propio negocio`,tags:[`negocios`,`liderazgo`]},{label:`Viviendo de mi arte`,tags:[`arte`,`creatividad`]},{label:`Siendo reconocido en mi profesión`,tags:[`liderazgo`]},{label:`Viajando por mi trabajo`,tags:[`idiomas`,`actualidad`]},{label:`Trabajando con tecnología`,tags:[`tecnología`]},{label:`En un hospital o laboratorio`,tags:[`salud`,`ciencia`]},{label:`En una oficina`,tags:[`organización`,`negocios`]},{label:`Al aire libre`,tags:[`naturaleza`,`deporte`]},{label:`Dando clases`,tags:[`comunicación`,`personas`]},{label:`En un juzgado o despacho`,tags:[`justicia`,`debate`]},{label:`Con estabilidad económica`,tags:[`estabilidad`]}]}],Me=[{name:`Medicina`,tags:[`salud`,`ciencia`,`ayudar`,`personas`]},{name:`Enfermería`,tags:[`salud`,`ayudar`,`personas`,`equipo`]},{name:`Psicología`,tags:[`personas`,`emociones`,`ayudar`,`ciencia`]},{name:`Nutrición`,tags:[`salud`,`ciencia`,`ayudar`,`bienestar`]},{name:`Veterinaria`,tags:[`animales`,`salud`,`ciencia`,`naturaleza`]},{name:`Biología`,tags:[`ciencia`,`naturaleza`,`experimentos`,`análisis`]},{name:`Química`,tags:[`ciencia`,`experimentos`,`análisis`,`cálculo`]},{name:`Física`,tags:[`ciencia`,`cálculo`,`análisis`,`tecnología`]},{name:`Matemáticas`,tags:[`cálculo`,`análisis`,`datos`,`lógica`]},{name:`Ingeniería en sistemas`,tags:[`tecnología`,`cálculo`,`lógica`,`datos`]},{name:`Ciencia de datos`,tags:[`datos`,`cálculo`,`tecnología`,`análisis`]},{name:`Ingeniería civil`,tags:[`cálculo`,`construcción`,`naturaleza`,`organización`]},{name:`Ingeniería mecánica`,tags:[`cálculo`,`construcción`,`tecnología`,`manualidades`]},{name:`Ingeniería industrial`,tags:[`cálculo`,`organización`,`negocios`,`liderazgo`]},{name:`Arquitectura`,tags:[`arte`,`construcción`,`creatividad`,`diseño`]},{name:`Diseño gráfico`,tags:[`arte`,`creatividad`,`tecnología`,`diseño`]},{name:`Animación y videojuegos`,tags:[`arte`,`tecnología`,`creatividad`,`lógica`]},{name:`Diseño de modas`,tags:[`diseño`,`arte`,`creatividad`,`actualidad`]},{name:`Comunicación`,tags:[`escritura`,`personas`,`creatividad`,`actualidad`]},{name:`Periodismo`,tags:[`escritura`,`lectura`,`actualidad`,`sociedad`]},{name:`Derecho`,tags:[`lectura`,`debate`,`sociedad`,`justicia`]},{name:`Criminología`,tags:[`justicia`,`análisis`,`sociedad`,`lógica`]},{name:`Administración`,tags:[`organización`,`liderazgo`,`negocios`,`datos`]},{name:`Contaduría`,tags:[`cálculo`,`organización`,`datos`,`negocios`]},{name:`Docencia`,tags:[`ayudar`,`personas`,`comunicación`,`lectura`]},{name:`Trabajo social`,tags:[`ayudar`,`sociedad`,`personas`,`empatía`]},{name:`Gastronomía`,tags:[`cocina`,`creatividad`,`manualidades`,`emprendimiento`]},{name:`Música`,tags:[`música`,`arte`,`creatividad`,`disciplina`]},{name:`Artes escénicas`,tags:[`arte`,`creatividad`,`personas`,`comunicación`]},{name:`Ciencias del deporte`,tags:[`deporte`,`salud`,`equipo`,`disciplina`]},{name:`Turismo`,tags:[`personas`,`idiomas`,`organización`,`actualidad`]},{name:`Mercadotecnia`,tags:[`creatividad`,`negocios`,`personas`,`actualidad`]},{name:`Relaciones internacionales`,tags:[`idiomas`,`sociedad`,`debate`,`actualidad`]},{name:`Ciencias políticas`,tags:[`sociedad`,`debate`,`actualidad`,`liderazgo`]},{name:`Historia`,tags:[`historia`,`cultura`,`lectura`,`sociedad`]},{name:`Literatura`,tags:[`lectura`,`escritura`,`cultura`,`creatividad`]},{name:`Lenguas extranjeras`,tags:[`idiomas`,`cultura`,`comunicación`,`lectura`]}],L={mode:`student`,session:null,profile:null,dashboard:null,dashboardError:``,view:`dashboard`,unitView:null,unitResults:{},error:``,notice:``,staffTab:`dashboard`,paymentsPage:1,sidebarCollapsed:localStorage.getItem(`ecoems_sidebar`)===`collapsed`,collapsedSubjects:Fe(),fichaStudentId:null,fichaTrigger:null,fichaEscHandler:null,unitAssign:null,payDialog:null,subjectsGroupId:null,activeTest:null,subjectFilter:`all`,loading:!0,pendingLoginUsername:``,studentInvitation:null,passwordRecovery:!1},R=null,z=null,Ne=null,Pe=null;function B(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function Fe(){try{let e=JSON.parse(localStorage.getItem(`ecoems_collapsed_subjects`)||`[]`);return new Set(Array.isArray(e)?e:[])}catch{return new Set}}function Ie(){localStorage.setItem(`ecoems_collapsed_subjects`,JSON.stringify([...L.collapsedSubjects]))}function Le(e){L.collapsedSubjects.has(e)?L.collapsedSubjects.delete(e):L.collapsedSubjects.add(e),Ie()}function Re(e){let[t,...n]=String(e).split(` `);return{emoji:t,text:n.join(` `)}}var ze=[`ecoems_nav_open`,`ecoems_sidebar_off`,`curso_comipems_v1`,`curso_ecoems_alumnos_v1`,`curso_ecoems_pagos_v1`,`curso_ecoems_asistencia_v1`,`curso_ecoems_plan_v1`,`curso_ecoems_perfiles_v1`,`curso_ecoems_entregas_v1`,`lectura_reto_v1`,`mate_reto_v1`];function Be(){let e=new Set;for(let t=0;t<localStorage.length;t+=1){let n=localStorage.key(t);n&&n.startsWith(`ecoems_`)&&e.add(n)}for(let t of ze)e.add(t);for(let t of e)localStorage.removeItem(t);L.sidebarCollapsed=!1,L.collapsedSubjects=new Set}function V(e){L.error=e,L.notice=``}function H(e){L.notice=e,L.error=``}function Ve(e,t){if(!e)return()=>{};let n=document.activeElement,r=`a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])`,i=n=>{if(n.key===`Escape`){n.preventDefault(),t();return}if(n.key!==`Tab`)return;let i=[...e.querySelectorAll(r)].filter(e=>e.offsetParent!==null||e===document.activeElement);if(!i.length)return;let a=i[0],o=i[i.length-1];n.shiftKey&&document.activeElement===a?(n.preventDefault(),o.focus()):!n.shiftKey&&document.activeElement===o&&(n.preventDefault(),a.focus())};return document.addEventListener(`keydown`,i),requestAnimationFrame(()=>{(e.querySelector(`[autofocus]`)||e.querySelector(r))?.focus()}),()=>{document.removeEventListener(`keydown`,i),n?.isConnected&&typeof n.focus==`function`&&n.focus()}}function He(){if(!L.error&&!L.notice)return``;let e=!!L.error,t=e?`error`:`notice`,n=L.error||L.notice;return`<div class="alert ${t}" role="${e?`alert`:`status`}" aria-live="${e?`assertive`:`polite`}">${B(n)}</div>`}function U(){return`
    <header class="top">
      <a class="brand" href="/" aria-label="ECOEMS inicio">
        <span class="brand-mark">E</span>
        <span class="brand-copy">ECOEMS <small>Plataforma</small></span>
      </a>
      <div class="top-actions">
        <span class="env-pill">${B(i)}</span>
        <span class="env-pill" title="Versión del build">${B(we)}</span>
        <button class="theme-toggle" id="theme-toggle" aria-label="Cambiar tema" title="Cambiar entre modo oscuro y claro">🌓</button>
      </div>
    </header>
  `}function Ue(){let e=L.dashboard?.privacy?.version||Ce;return`
    <footer class="privacy-footer">
      <a href="${B(L.dashboard?.privacy?.url||`/privacidad.html`)}" target="_blank" rel="noopener">Aviso de privacidad</a>
      ${L.session?`
        <span aria-hidden="true">·</span>
        <button class="link-button" type="button" id="data-request-btn">Solicitar mis datos</button>
      `:``}
      <span aria-hidden="true">·</span>
      <span>Versión ${B(e)}</span>
      <span aria-hidden="true">·</span>
      <span>Documento en revisión legal</span>
    </footer>
  `}function We(){let e=localStorage.getItem(`ecoems_theme`);document.documentElement.setAttribute(`data-theme`,e===`dark`?`dark`:`light`)}function Ge(){let e=(document.documentElement.getAttribute(`data-theme`)===`light`?`light`:`dark`)==`light`?`dark`:`light`;document.documentElement.setAttribute(`data-theme`,e),localStorage.setItem(`ecoems_theme`,e);let t=R.querySelector(`#theme-toggle`);t&&(t.textContent=e===`light`?`☀️`:`🌙`)}function Ke(){let e=R.querySelector(`#theme-toggle`);e&&(e.textContent=document.documentElement.getAttribute(`data-theme`)===`light`?`☀️`:`🌙`,e.addEventListener(`click`,Ge))}function qe(){R.innerHTML=`
    <div class="shell">
      ${U()}
      <main id="main-content" tabindex="-1" class="center">
        <div class="panel loading-panel">
          <div class="spinner" aria-hidden="true"></div>
          <p>Cargando sesión…</p>
        </div>
      </main>
    </div>
  `}function Je(){R.innerHTML=`
    <div class="shell">
      ${U()}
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
          <p class="muted">El dominio de alumnos configurado es <strong>${B(e)}</strong>.</p>
          <div class="row">
            <span class="pill">Sin datos reales</span>
            <span class="pill">Sin llaves privadas en el frontend</span>
          </div>
        </section>
      </main>
    </div>
  `}function Ye({kicker:e=`Plataforma ECOEMS`,title:t,copy:n,points:r=[],foot:i=``}){return`
    <aside class="auth-aside">
      <span class="kicker">${B(e)}</span>
      <div class="auth-aside-copy">
        <p class="auth-aside-title">${B(t)}</p>
        <p>${B(n)}</p>
      </div>
      <ul class="auth-points">
        ${r.map(([e,t,n])=>`
          <li>
            <span class="auth-point-icon" aria-hidden="true">${e}</span>
            <div><strong>${B(t)}</strong><small>${B(n)}</small></div>
          </li>
        `).join(``)}
      </ul>
      ${i?`<p class="auth-aside-foot">${B(i)}</p>`:``}
    </aside>
  `}function W(){let e=L.mode===`student`,t=L.mode===`guardian`,n=L.pendingLoginUsername||``;L.pendingLoginUsername=``,R.innerHTML=`
    <div class="shell">
      ${U()}
      <main id="main-content" tabindex="-1" class="center auth-center">
        <div class="auth-shell">
          ${Ye({title:`Todo tu avance, en un solo lugar.`,copy:`Entra para consultar tus unidades, calificaciones, asistencia y resultados del examen final.`,points:[[`📚`,`Ruta de estudio`,`Unidades, ejercicios y quizzes con tu avance al día.`],[`🎓`,`Examen final`,`Resultados, intentos y guía de estudio en un mismo panel.`],[`👪`,`Seguimiento familiar`,`Los tutores consultan el avance con consentimiento.`]],foot:`Sin autorregistro · Las cuentas las crea la institución.`})}
          <div class="auth-panel">
        <section class="panel login-panel">
          <span class="kicker">Acceso al piloto</span>
          <h1>Entra a tu cuenta</h1>
          <p class="muted">Sin autorregistro. Las cuentas las crea el profesor o el administrador.</p>

          <div class="mode-tabs" role="tablist" aria-label="Tipo de acceso">
            <button class="mode-tab ${e?`active`:``}" data-mode="student" role="tab" aria-selected="${e}">Alumno</button>
            <button class="mode-tab ${L.mode===`teacher`?`active`:``}" data-mode="teacher" role="tab" aria-selected="${L.mode===`teacher`}">Profesor</button>
            <button class="mode-tab ${t?`active`:``}" data-mode="guardian" role="tab" aria-selected="${t}">Tutor</button>
          </div>

          ${He()}

          <form id="login-form" class="form">
            ${e?`
              <label class="field">
                <span>Usuario</span>
                <input name="username" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="ana.martinez o tu correo" value="${B(n)}" required>
              </label>
              <p class="hint">Entra con el usuario que te dio tu profesor, o con tu <strong>correo</strong> si ya tenías cuenta.</p>
              <label class="field">
                <span>Contraseña</span>
                <input name="password" type="password" autocomplete="current-password" placeholder="Tu contraseña" required>
              </label>
            `:t?`
              <div class="guardian-login-note">
                <span class="card-label">Acceso para tutores</span>
                <h2>Usa tu enlace de acceso</h2>
                <p>Tu profesor te envía el enlace de acceso por <strong>correo electrónico</strong>. Ábrelo desde tu bandeja de entrada y entrarás directo, sin contraseña.</p>
                <p class="hint">¿El enlace venció o no lo tienes? Pídele a tu profesor que te reenvíe la invitación.</p>
              </div>
            `:`
              <label class="field">
                <span>Correo</span>
                <input name="email" type="email" autocomplete="email" placeholder="profesor@correo.com" required>
              </label>
              <label class="field">
                <span>Contraseña</span>
                <input name="password" type="password" autocomplete="current-password" placeholder="Tu contraseña" required>
              </label>
            `}
            ${t?``:`
              <div class="row">
                <button class="btn primary" type="submit" id="submit-btn">Entrar</button>
                <button class="btn ghost" type="button" id="forgot-password-btn">Olvidé mi contraseña</button>
              </div>
            `}
          </form>

          <p class="fine-print">Recupera tu contraseña con tu correo registrado. Los tutores entran con el enlace que reciben por correo.</p>
          ${Ue()}
        </section>
          </div>
        </div>
      </main>
    </div>
  `,R.querySelectorAll(`[data-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{L.mode=e.dataset.mode,L.error=``,L.notice=``,W()})}),R.querySelector(`#login-form`).addEventListener(`submit`,dt),R.querySelector(`#forgot-password-btn`)?.addEventListener(`click`,Qe),Ke()}function Xe(e){return`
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
            <input name="email" type="email" autocomplete="email" value="${B(e)}" placeholder="tu@correo.com" required>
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
  `}function Ze(){let e=R.querySelector(`#login-form input[name="username"], #login-form input[name="email"]`),t=String(e?.value||``).trim();return t?t.includes(`@`)?t.toLowerCase():a(t):``}function Qe(){$e(),document.body.insertAdjacentHTML(`beforeend`,Xe(Ze())),document.body.classList.add(`unit-assign-open`);let e=document.querySelector(`[data-password-reset-overlay]`);Ne=Ve(e,$e),e.querySelectorAll(`[data-password-reset-close]`).forEach(e=>{e.addEventListener(`click`,$e)}),e.addEventListener(`click`,t=>{t.target===e&&$e()}),e.querySelector(`#password-reset-form`).addEventListener(`submit`,et)}function $e(){Ne&&=(Ne(),null),document.querySelectorAll(`[data-password-reset-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`unit-assign-open`)}async function et(e){e.preventDefault();let t=e.currentTarget,n=String(new FormData(t).get(`email`)||``).trim().toLowerCase(),i=t.querySelector(`#password-reset-submit`),a=t.querySelector(`[data-password-reset-error]`);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n))a&&(a.textContent=`Escribe un correo válido.`,a.hidden=!1);else{i.disabled=!0,i.textContent=`Enviando…`;try{let{error:e}=await r.auth.resetPasswordForEmail(n,{redirectTo:window.location.href.split(`#`)[0]});if(e)throw e}catch{a&&(a.textContent=`No se pudo enviar el enlace. Intenta de nuevo en unos minutos.`,a.hidden=!1),i.disabled=!1,i.textContent=`Enviar enlace`;return}$e(),H(`Si el correo está registrado, ya recibiste las instrucciones para crear tu contraseña.`),W()}}function tt(){return`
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
  `}function nt(){rt(),document.body.insertAdjacentHTML(`beforeend`,tt()),document.body.classList.add(`unit-assign-open`);let e=document.querySelector(`[data-data-request-overlay]`);Pe=Ve(e,rt),e.querySelectorAll(`[data-data-request-close]`).forEach(e=>{e.addEventListener(`click`,rt)}),e.addEventListener(`click`,t=>{t.target===e&&rt()}),e.querySelector(`#data-request-form`).addEventListener(`submit`,it)}function rt(){Pe&&=(Pe(),null),document.querySelectorAll(`[data-data-request-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`unit-assign-open`)}async function it(e){e.preventDefault();let t=e.currentTarget,n=new FormData(t),i=t.querySelector(`[data-data-request-error]`),a=t.querySelector(`button[type="submit"]`);a.disabled=!0,a.textContent=`Enviando…`;let o;try{let e=await r.rpc(`app_create_data_request`,{p_kind:String(n.get(`kind`)||``),p_details:String(n.get(`details`)||``).trim()||null});if(e.error)throw e.error;o=e.data}catch(e){i&&(i.textContent=e?.message||`No se pudo registrar la solicitud. Intenta de nuevo.`,i.hidden=!1),a.disabled=!1,a.textContent=`Enviar solicitud`;return}rt(),H(`Solicitud registrada. Plazo de respuesta: ${q(String(o?.due_at||``).slice(0,10))}.`),$()}function at(){let e=L.profile?.full_name||``,t=!!L.passwordRecovery;R.innerHTML=`
    <div class="shell">
      ${U()}
      <main id="main-content" tabindex="-1" class="center auth-center">
        <div class="auth-shell">
          ${Ye({kicker:`Seguridad`,title:t?`Protege tu cuenta.`:`Un último paso para entrar.`,copy:`Crea una contraseña nueva que solo tú conozcas. La usarás en cada inicio de sesión.`,points:[[`🔐`,`Mínimo 12 caracteres`,`Incluye mayúscula, minúscula y número.`],[`🙈`,`No la compartas`,`Ni con compañeros ni por mensaje.`],[`♻️`,`Puedes cambiarla`,`Si algo no cuadra, pide apoyo a la institución.`]],foot:`Tu contraseña se guarda cifrada en Supabase.`})}
          <div class="auth-panel">
        <section class="panel login-panel">
          <span class="kicker">${t?`Recuperación de acceso`:`Primer ingreso`}</span>
          <h1>${t?`Elige una nueva contraseña`:`Hola, ${B(e.split(` `)[0]||`alumno`)} 👋`}</h1>
          <p class="muted">${t?`Usamos el enlace de recuperación que enviamos a tu correo. Crea una contraseña nueva para entrar.`:`Tu contraseña actual es temporal. Crea una nueva que solo tú conozcas para continuar.`}</p>

          ${He()}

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
          ${Ue()}
        </section>
          </div>
        </div>
      </main>
    </div>
  `,R.querySelector(`#change-password-form`).addEventListener(`submit`,ot),Ke()}async function ot(e){e.preventDefault();let t=e.currentTarget,n=new FormData(t),i=R.querySelector(`#change-password-btn`),a=String(n.get(`password`)||``),o=String(n.get(`confirm`)||``);if(L.error=``,L.notice=``,a.length<12)V(`La contraseña debe tener al menos 12 caracteres.`),at();else if(!/[a-z]/.test(a)||!/[A-Z]/.test(a)||!/\d/.test(a))V(`La contraseña debe incluir al menos una minúscula, una mayúscula y un número.`),at();else if(a!==o)V(`Las contraseñas no coinciden.`),at();else{i.disabled=!0,i.textContent=`Guardando…`;try{let{data:e,error:t}=await r.rpc(`app_change_password`,{p_new_password:a});if(t)throw t;if(!e?.ok)throw Error(e?.error||`No se pudo actualizar la contraseña`);L.profile={...L.profile||{},must_change_password:!1},L.passwordRecovery=!1,H(`Contraseña actualizada. ¡Bienvenido!`),L.view=`dashboard`,$(),await G(L.profile),pt()}catch(e){V(e?.message||`No se pudo actualizar la contraseña. Intenta de nuevo.`),at()}}}function st(){let e=new URL(window.location.href);e.searchParams.has(`link_token`)&&(e.searchParams.delete(`link_token`),window.history.replaceState({},``,e.pathname+e.search+e.hash))}function ct(e){R.innerHTML=`
    <div class="shell">
      ${U()}
      <main id="main-content" tabindex="-1" class="center auth-center">
        <div class="auth-shell">
          ${Ye({kicker:`Invitación de alumno`,title:`Activa tu cuenta.`,copy:`Este enlace es de un solo uso. Al crear tu contraseña podrás entrar a la plataforma.`,points:[[`🎓`,`Tu cuenta de alumno`,`Con acceso a unidades, tareas y examen.`],[`🔐`,`Contraseña personal`,`Mínimo 12 caracteres, con mayúscula, minúscula y número.`],[`⏳`,`Enlace temporal`,`Si venció, tu profesor puede generar otro.`]],foot:`No compartas este enlace: cualquiera podría activar la cuenta.`})}
          <div class="auth-panel">
        <section class="panel login-panel">
          <span class="kicker">Invitación de alumno</span>
          <h1>Crea tu contraseña</h1>
          <p class="muted">Tu profesor generó este enlace de un solo uso. Elige una contraseña que solo tú conozcas.</p>

          ${He()}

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
          ${Ue()}
        </section>
          </div>
        </div>
      </main>
    </div>
  `,R.querySelector(`#link-redeem-form`).addEventListener(`submit`,t=>{lt(t,e)}),R.querySelector(`#link-redeem-cancel`).addEventListener(`click`,()=>{st(),L.error=``,L.notice=``,W()}),Ke()}async function lt(e,t){e.preventDefault();let n=e.currentTarget,i=new FormData(n),a=R.querySelector(`#link-redeem-btn`),o=String(i.get(`password`)||``),s=String(i.get(`confirm`)||``);if(L.error=``,L.notice=``,o.length<12)V(`La contraseña debe tener al menos 12 caracteres.`),ct(t);else if(!/[a-z]/.test(o)||!/[A-Z]/.test(o)||!/\d/.test(o))V(`La contraseña debe incluir al menos una minúscula, una mayúscula y un número.`),ct(t);else if(o!==s)V(`Las contraseñas no coinciden.`),ct(t);else{a.disabled=!0,a.textContent=`Guardando…`;try{let{data:e,error:n}=await r.functions.invoke(`redeem-student-link-token`,{body:{token:t,new_password:o}});if(n)throw n;if(!e?.ok)throw Error(e?.error||`No se pudo canjear la invitación`);st(),L.mode=`student`,L.pendingLoginUsername=e.username||e.email||``,H(`Contraseña creada. Entra con tu usuario ${e.username||e.email}.`),W()}catch(e){V(await ut(e,`No se pudo canjear la invitación. Pide un enlace nuevo.`)),ct(t)}}}async function ut(e,t){try{let t=e?.context;if(t&&typeof t.clone==`function`){let e=await t.clone().json();if(e?.error)return String(e.error)}}catch{}return e?.message||t}async function dt(e){e.preventDefault();let t=e.currentTarget,n=R.querySelector(`#submit-btn`),i=new FormData(t);L.error=``,L.notice=``,n.disabled=!0,n.textContent=`Conectando…`;try{let e=String(i.get(`username`)||``).trim(),t=L.mode===`student`?e.includes(`@`)?e.toLowerCase():a(e):String(i.get(`email`)||``).trim().toLowerCase();if(!t)throw Error(`Escribe un usuario válido.`);let{data:n,error:o}=await r.auth.signInWithPassword({email:t,password:String(i.get(`password`)||``)});if(o)throw o;n.session&&await ft(n.session)}catch(e){let t=String(e?.message||``);t.toLowerCase().includes(`invalid login`)?V(`Usuario o contraseña incorrectos.`):t.toLowerCase().includes(`email not confirmed`)?V(`La cuenta aún no está confirmada. Pide apoyo al administrador.`):t.toLowerCase().includes(`rate limit`)?V(`Demasiados intentos. Espera un momento y vuelve a probar.`):V(`No se pudo iniciar sesión. Revisa tus datos o consulta a soporte.`),W()}finally{n.disabled=!1,n.textContent=`Entrar`}}async function ft(e){if(!e){L.session=null,L.profile=null,L.dashboard=null,L.dashboardError=``,L.view=`dashboard`,L.unitView=null,L.unitResults={},z=null,W();return}if(z===e.access_token)return;z=e.access_token,L.session=e;let{data:t,error:n}=await r.from(`profiles`).select(`id, role, full_name, username, email, active, must_change_password`).eq(`id`,e.user.id).maybeSingle();n?(z=null,V(`No se pudo cargar tu perfil. Revisa la conexión con Supabase.`),yt(`No se pudo cargar el perfil`,L.error)):t?t.active?(L.profile=t,L.dashboard=null,L.dashboardError=``,L.view=`dashboard`,L.unitView=null,L.unitResults={},L.error=``,L.notice=``,t.must_change_password?(L.view=`change-password`,at()):($(),await G(t),pt())):(await r.auth.signOut(),z=null,V(`Tu cuenta está inactiva. Consulta a la institución.`),W()):(await r.auth.signOut(),z=null,V(`Tu cuenta existe, pero no tiene perfil. Pide al administrador que la complete.`),W())}async function G(e){try{let t=await mt(e);if(L.profile?.id!==e.id)return;L.dashboard=t,L.dashboardError=``}catch(t){if(L.profile?.id!==e.id)return;console.error(`dashboard_error`,t?.message||t),L.dashboard=null,L.dashboardError=`No se pudieron cargar los datos de tu panel. ${t?.message||``}`}$()}function pt(){let e=String(window.location.hash||``).replace(/^#\/?/,``).split(`?`)[0].toLowerCase();if([`examen`,`final-exam`,`vocacional`,`vocational`].includes(e)&&L.session&&L.profile&&L.view!==`change-password`){if(window.history.replaceState({},``,window.location.pathname+window.location.search),e===`examen`||e===`final-exam`){if(L.profile.role!==`student`)return;k(R,{onClose:()=>{$(),G(L.profile)}})}else window.location.assign(new URL(`vocacional.html`,window.location.href).href)}}function K(e){if(e)throw e}async function mt(e){return e.role===`admin`?ht():e.role===`teacher`?gt(e.id):e.role===`guardian`?vt(e):_t(e.id)}async function ht(){let[e,t,n,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D]=await Promise.all([r.from(`academic_years`).select(`name,starts_on,ends_on`).eq(`is_active`,!0).maybeSingle(),r.from(`groups`).select(`id,name,level,schedule,schedule_days,schedule_start,schedule_end,active,teacher_id`).order(`name`),r.from(`profiles`).select(`id,role,full_name,email,username,active,phone,created_at`).order(`created_at`),r.from(`students`).select(`id,student_code,group_id,profile_id,status`).order(`student_code`),r.from(`guardians`).select(`id,profile_id,email,full_name,phone,active`).order(`email`),r.from(`student_guardians`).select(`student_id,guardian_id`),r.from(`settings`).select(`key,value,updated_at,updated_by`).order(`key`),r.rpc(`app_admin_content_stats`),r.from(`units`).select(`id,subject_id,num,title,status`).order(`num`),r.rpc(`app_staff_dashboard`),r.rpc(`app_subject_board`),r.from(`student_profiles`).select(`*`),r.from(`terms`).select(`id,academic_year_id,name,starts_on,ends_on`).order(`starts_on`),r.from(`unit_assignments`).select(`id,group_id,unit_id,unit_version_id,status,visible,opens_at,closes_at`),r.from(`unit_versions`).select(`id,unit_id,version,published_at`).not(`published_at`,`is`,null).order(`version`,{ascending:!1}),r.from(`student_unit_overrides`).select(`assignment_id,student_id,status,opens_at,closes_at`),r.rpc(`app_staff_tasks`),r.rpc(`app_activity_log`,{p_limit:80}),r.rpc(`app_external_accounts`),r.from(`student_billing`).select(`*`),r.from(`payments`).select(`id,student_id,amount,paid_at,method,period,notes,period_start,period_end,status,receipt_no,voided_at,void_reason`).order(`paid_at`,{ascending:!1}).limit(600),r.from(`student_billing_status`).select(`*`),r.from(`audit_log`).select(`id,actor_id,action,entity_type,entity_id,created_at`).order(`created_at`,{ascending:!1}).limit(200),r.from(`data_requests`).select(`id,profile_id,student_id,kind,details,status,received_at,due_at,resolved_at,resolution`).order(`received_at`,{ascending:!1}).limit(200),r.from(`final_exam_sessions`).select(`id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at`).order(`started_at`,{ascending:!1}).limit(300),r.from(`group_exam_config`).select(`group_id,exam_enabled,max_attempts`),r.from(`academic_years`).select(`id,name`).eq(`is_active`,!0).maybeSingle()]);K(e.error),K(t.error),K(n.error),K(i.error),K(a.error),K(o.error),K(s.error),K(c.error),K(l.error),K(u.error),K(d.error),K(f.error),K(p.error),K(m.error),K(h.error),K(g.error),K(_.error),K(v.error),K(y.error),K(b.error),K(x.error),K(S.error),K(C.error),K(w.error),K(T.error),K(E.error),K(D.error);let O=n.data||[],k=i.data||[],A=a.data||[],j=t.data||[],ee=l.data||[],te=new Map((c.data||[]).map(e=>[e.subject_id,e.subject_name])),M=new Map;for(let e of h.data||[])M.has(e.unit_id)||M.set(e.unit_id,[]),M.get(e.unit_id).push(e);let ne=ee.filter(e=>e.status===`published`).map(e=>({...e,subject_name:te.get(e.subject_id)||e.subject_id,versions:M.get(e.id)||[]})),N=new Map;for(let e of g.data||[])N.has(e.assignment_id)||N.set(e.assignment_id,[]),N.get(e.assignment_id).push(e);let re=O.reduce((e,t)=>(e[t.role]=(e[t.role]||0)+1,e),{}),ie=new Map(O.map(e=>[e.id,e.full_name])),P=new Map(j.map(e=>[e.id,e.name])),ae=new Map(O.map(e=>[e.id,e.full_name])),F=new Map(k.map(e=>[e.id,e.student_code])),oe=new Map(k.map(e=>[e.id,e])),se=new Map;for(let e of o.data||[])se.has(e.guardian_id)||se.set(e.guardian_id,[]),se.get(e.guardian_id).push(F.get(e.student_id)||`?`);return{kind:`admin`,year:e.data,activeYear:D.data,groups:j.map(e=>({...e,exam_enabled:!!(E.data||[]).find(t=>t.group_id===e.id)?.exam_enabled,max_attempts:Math.max(0,Number((E.data||[]).find(t=>t.group_id===e.id)?.max_attempts)||0),teacher_name:ae.get(e.teacher_id)||`Sin profesor`})),profiles:O,students:k.map(e=>({...e,full_name:ie.get(e.profile_id)||`Alumno sin nombre`,group_name:P.get(e.group_id)||`Sin grupo`})),guardians:A.map(e=>({...e,students:se.get(e.id)||[]})),settings:s.data||[],stats:c.data||[],units:ee,overview:u.data||null,board:(d.data||{}).subjects||[],assignments:(m.data||[]).map(e=>({...e,overrides:N.get(e.id)||[]})),publishedUnits:ne,tasks:(_.data||{}).tasks||[],activity:(v.data||{}).entries||[],externalAccounts:y.data||[],billingByStudent:new Map((b.data||[]).map(e=>[e.student_id,e])),payments:x.data||[],billingStatusByStudent:new Map((S.data||[]).map(e=>[e.student_id,e])),auditLog:C.data||[],dataRequests:w.data||[],examSessions:(T.data||[]).map(e=>{let t=oe.get(e.student_id)||{};return{...e,student_name:ie.get(t.profile_id)||`Alumno sin nombre`,student_code:F.get(e.student_id)||`—`,group_name:P.get(t.group_id)||`Sin grupo`}}),studentProfiles:new Map((f.data||[]).map(e=>[e.student_id,e])),terms:p.data||[],subjectNames:new Map((c.data||[]).map(e=>[e.subject_id,e.subject_name])),counts:{profiles:O.length,students:k.length,...re}}}async function gt(e){let t=await r.from(`groups`).select(`id,name,level,schedule,schedule_days,schedule_start,schedule_end,active`).eq(`teacher_id`,e).order(`name`);K(t.error);let n=t.data||[],i=n.map(e=>e.id),a=[];if(i.length){let e=await r.from(`students`).select(`id,student_code,group_id,profile_id`).in(`group_id`,i).order(`student_code`);K(e.error),a=e.data||[]}let o=a.map(e=>e.id),s=[...new Set(a.map(e=>e.profile_id))],c=[];if(s.length){let e=await r.from(`profiles`).select(`id,full_name`).in(`id`,s);K(e.error),c=e.data||[]}let[l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k]=await Promise.all([r.from(`units`).select(`id,title,subject_id,estimated_minutes`).eq(`status`,`published`).order(`title`),r.from(`unit_versions`).select(`id,unit_id,version,published_at`).not(`published_at`,`is`,null).order(`version`,{ascending:!1}),i.length?r.from(`unit_assignments`).select(`id,group_id,unit_id,unit_version_id,status,visible,opens_at,closes_at`).in(`group_id`,i).order(`created_at`,{ascending:!1}):Promise.resolve({data:[],error:null}),i.length?r.from(`student_unit_overrides`).select(`assignment_id,student_id,status,opens_at,closes_at`):Promise.resolve({data:[],error:null}),r.from(`subjects`).select(`id,name`).order(`name`),r.rpc(`app_staff_dashboard`),o.length?r.from(`student_stats`).select(`student_id,xp_total,current_streak,best_streak,units_completed,last_activity_date`).in(`student_id`,o):Promise.resolve({data:[],error:null}),o.length?r.from(`student_guardians`).select(`student_id,guardian_id`).in(`student_id`,o):Promise.resolve({data:[],error:null}),r.from(`guardians`).select(`id,full_name,email,phone,relationship`),r.rpc(`app_subject_board`),o.length?r.from(`student_profiles`).select(`*`).in(`student_id`,o):Promise.resolve({data:[],error:null}),r.from(`terms`).select(`id,academic_year_id,name,starts_on,ends_on`).order(`starts_on`),r.rpc(`app_staff_tasks`),r.rpc(`app_activity_log`,{p_limit:80}),o.length?r.from(`student_billing`).select(`*`).in(`student_id`,o):Promise.resolve({data:[],error:null}),o.length?r.from(`payments`).select(`id,student_id,amount,paid_at,method,period,notes,period_start,period_end,status,receipt_no,voided_at,void_reason`).in(`student_id`,o).order(`paid_at`,{ascending:!1}).limit(400):Promise.resolve({data:[],error:null}),o.length?r.from(`student_billing_status`).select(`*`).in(`student_id`,o):Promise.resolve({data:[],error:null}),o.length?r.from(`final_exam_sessions`).select(`id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at`).in(`student_id`,o).order(`started_at`,{ascending:!1}).limit(300):Promise.resolve({data:[],error:null}),i.length?r.from(`group_exam_config`).select(`group_id,exam_enabled,max_attempts`).in(`group_id`,i):Promise.resolve({data:[],error:null}),r.from(`academic_years`).select(`id,name`).eq(`is_active`,!0).maybeSingle(),r.rpc(`app_get_final_exam_max_attempts`)]);K(l.error),K(u.error),K(d.error),K(f.error),K(p.error),K(m.error),K(h.error),K(g.error),K(_.error),K(v.error),K(y.error),K(b.error),K(x.error),K(S.error),K(C.error),K(w.error),K(T.error),K(E.error),K(D.error),K(O.error);let A=new Map(c.map(e=>[e.id,e.full_name])),j=new Map(a.map(e=>[e.id,e])),ee=new Map(n.map(e=>[e.id,e.name])),te=new Map((p.data||[]).map(e=>[e.id,e.name])),M=new Map;for(let e of u.data||[])M.has(e.unit_id)||M.set(e.unit_id,[]),M.get(e.unit_id).push(e);let ne=(l.data||[]).map(e=>({...e,subject_name:te.get(e.subject_id)||e.subject_id,versions:M.get(e.id)||[]})),N=new Map(ne.map(e=>[e.id,e.title])),re=new Map;for(let e of f.data||[])re.has(e.assignment_id)||re.set(e.assignment_id,[]),re.get(e.assignment_id).push(e);let ie=(d.data||[]).map(e=>({...e,unit_title:N.get(e.unit_id)||`Unidad`,overrides:re.get(e.id)||[]})),P=new Map((h.data||[]).map(e=>[e.student_id,e])),ae=new Map((_.data||[]).map(e=>[e.id,e])),F=new Map;for(let e of g.data||[]){F.has(e.student_id)||F.set(e.student_id,[]);let t=ae.get(e.guardian_id);t&&F.get(e.student_id).push(t)}return{kind:`teacher`,globalMaxAttempts:Number(k?.data??0)||0,overview:m.data||null,board:(v.data||{}).subjects||[],tasks:(x.data||{}).tasks||[],activity:(S.data||{}).entries||[],billingByStudent:new Map((C.data||[]).map(e=>[e.student_id,e])),payments:w.data||[],billingStatusByStudent:new Map((T.data||[]).map(e=>[e.student_id,e])),examSessions:(E.data||[]).map(e=>{let t=j.get(e.student_id)||{};return{...e,student_name:A.get(t.profile_id)||`Alumno sin nombre`,student_code:t.student_code||`—`,group_name:ee.get(t.group_id)||`Sin grupo`}}),studentProfiles:new Map((y.data||[]).map(e=>[e.student_id,e])),terms:b.data||[],activeYear:O.data,groups:n.map(e=>({...e,exam_enabled:!!(D.data||[]).find(t=>t.group_id===e.id)?.exam_enabled,max_attempts:Math.max(0,Number((D.data||[]).find(t=>t.group_id===e.id)?.max_attempts)||0),students:a.filter(t=>t.group_id===e.id).map(e=>({...e,full_name:A.get(e.profile_id)||`Alumno sin nombre`,stats:P.get(e.id)||null,guardians:F.get(e.id)||[]}))})),students:n.map(e=>({...e,students:a.filter(t=>t.group_id===e.id).map(t=>({...t,full_name:A.get(t.profile_id)||`Alumno sin nombre`,stats:P.get(t.id)||null,guardians:F.get(t.id)||[],group_name:e.name}))})).flatMap(e=>e.students),publishedUnits:ne,assignments:ie}}async function _t(e){let t=await r.from(`students`).select(`id,student_code,group_id,status`).eq(`profile_id`,e).maybeSingle();if(K(t.error),!t.data)return{kind:`student`,student:null,group:null,units:[],activeAssignments:0};let[n,i,a,o]=await Promise.all([r.from(`groups`).select(`name,level,schedule`).eq(`id`,t.data.group_id).maybeSingle(),r.from(`unit_assignments`).select(`id,unit_id,unit_version_id,instructions,opens_at,closes_at,status,visible`).eq(`group_id`,t.data.group_id).in(`status`,[`active`,`closed`]).eq(`visible`,!0).order(`created_at`),r.from(`student_guidance`).select(`*`).eq(`student_id`,t.data.id).maybeSingle(),r.from(`student_stats`).select(`xp_total,current_streak,best_streak,units_completed,last_activity_date`).eq(`student_id`,t.data.id).maybeSingle()]);K(n.error),K(i.error),K(a.error),K(o.error);let s=i.data||[],c=s.map(e=>e.id),l=[];if(c.length){let e=await r.from(`student_unit_overrides`).select(`assignment_id,status,opens_at,closes_at`).eq(`student_id`,t.data.id).in(`assignment_id`,c);K(e.error),l=e.data||[]}let u=new Map(l.map(e=>[e.assignment_id,e])),d=Date.now(),f=s.filter(e=>{let t=u.get(e.id);if((t?.status||e.status)!==`active`)return!1;let n=t?.opens_at||e.opens_at,r=t?.closes_at||e.closes_at;return!(n&&new Date(n).getTime()>d||r&&new Date(r).getTime()<=d)}),p=[...new Set(f.map(e=>e.unit_id))],m=f.map(e=>e.id),h=[],g=[],_=[];if(p.length){let[e,n,i]=await Promise.all([r.from(`units`).select(`id,title,subject_id,estimated_minutes`).in(`id`,p),r.from(`subjects`).select(`id,name`).order(`name`),r.from(`unit_progress`).select(`assignment_id,status,attempts_count,best_accuracy,completed_at`).eq(`student_id`,t.data.id).in(`assignment_id`,m)]);K(e.error),K(n.error),K(i.error),h=e.data||[],g=n.data||[],_=i.data||[]}let v=new Map(h.map(e=>[e.id,e])),y=new Map(g.map(e=>[e.id,e.name])),b=new Map(_.map(e=>[e.assignment_id,e])),x=f.map(e=>{let t=v.get(e.unit_id);return{...e,unit:t?{...t,subject_name:y.get(t.subject_id)||t.subject_id}:null,progress:b.get(e.id)||null}}),S=await T();return{kind:`student`,student:t.data,group:n.data,profile:a.data||{},stats:o.data||{},units:x,activeAssignments:x.length,exam:S}}async function vt(e){let[t,n]=await Promise.all([r.from(`guardians`).select(`id`).eq(`profile_id`,e.id).maybeSingle(),r.from(`privacy_document`).select(`version,url,sha256`).maybeSingle()]);K(t.error);let i=n.error||!n.data?{version:Ce,url:`/privacidad.html`,sha256:``}:n.data,a=t.data?.id;if(!a)return{kind:`guardian`,privacy:i,billingByStudent:new Map,payments:[],children:[],pending:[]};let o=await r.from(`student_guardians`).select(`student_id`).eq(`guardian_id`,a).order(`student_id`);K(o.error);let s=[...new Set((o.data||[]).map(e=>e.student_id))];if(!s.length)return{kind:`guardian`,privacy:i,billingByStudent:new Map,payments:[],children:[],pending:[]};let c=await r.from(`privacy_consents`).select(`student_id,document_version,accepted_at,revoked_at`).eq(`guardian_id`,a).in(`student_id`,s);K(c.error);let l=i.version||Ce,u=new Map;for(let e of c.data||[])e.document_version===l&&!e.revoked_at&&u.set(e.student_id,e);let d=s.filter(e=>u.has(e)),f=s.filter(e=>!u.has(e)),p=d.length?await r.from(`students`).select(`id,student_code,group_id,profile_id`).in(`id`,d).order(`student_code`):{data:[],error:null};K(p.error);let m=p.data||[],h=[...new Set(m.map(e=>e.profile_id))],g=[...new Set(m.map(e=>e.group_id))],_=m.map(e=>e.id),[v,y,b,x,S,C,w,T,E,D,O,k,A,j,ee,te,M]=await Promise.all([h.length?r.from(`profiles`).select(`id,full_name`).in(`id`,h):Promise.resolve({data:[],error:null}),g.length?r.from(`groups`).select(`id,name`).in(`id`,g):Promise.resolve({data:[],error:null}),_.length?r.from(`student_billing`).select(`*`).in(`student_id`,_):Promise.resolve({data:[],error:null}),_.length?r.from(`payments`).select(`id,student_id,amount,paid_at,method,period,period_start,period_end,status,receipt_no,voided_at,void_reason`).in(`student_id`,_).order(`paid_at`,{ascending:!1}).limit(120):Promise.resolve({data:[],error:null}),_.length?r.from(`student_billing_status`).select(`*`).in(`student_id`,_):Promise.resolve({data:[],error:null}),_.length?r.from(`student_guidance`).select(`*`).in(`student_id`,_):Promise.resolve({data:[],error:null}),_.length?r.from(`unit_progress`).select(`student_id,assignment_id,status,best_accuracy,completed_at,attempts_count`).in(`student_id`,_):Promise.resolve({data:[],error:null}),g.length?r.from(`unit_assignments`).select(`id,group_id,unit_id,status,visible,opens_at,closes_at`).in(`group_id`,g):Promise.resolve({data:[],error:null}),_.length?r.from(`grades`).select(`student_id,assessment_id,score,status,notes,recorded_at`).in(`student_id`,_):Promise.resolve({data:[],error:null}),g.length?r.from(`assessments`).select(`id,group_id,subject_id,name,type,max_score,assessment_date`).in(`group_id`,g):Promise.resolve({data:[],error:null}),_.length?r.from(`attendance`).select(`student_id,session_id,status,minutes_late`).in(`student_id`,_):Promise.resolve({data:[],error:null}),g.length?r.from(`attendance_sessions`).select(`id,group_id,session_date,topic`).in(`group_id`,g):Promise.resolve({data:[],error:null}),_.length?r.from(`observations`).select(`student_id,category,body,created_at`).in(`student_id`,_).eq(`visibility`,`family`):Promise.resolve({data:[],error:null}),g.length?r.from(`tasks`).select(`id,group_id,subject_id,title,due_at,max_score,task_type`).in(`group_id`,g).is(`archived_at`,null):Promise.resolve({data:[],error:null}),_.length?r.from(`task_submissions`).select(`task_id,student_id,status,score,feedback,submitted_at`).in(`student_id`,_):Promise.resolve({data:[],error:null}),_.length?r.from(`student_stats`).select(`student_id,xp_total,units_completed,units_mastered,accuracy,reading_wpm,reading_comprehension`).in(`student_id`,_):Promise.resolve({data:[],error:null}),r.from(`subjects`).select(`id,name`).order(`name`)]);K(v.error),K(y.error),K(b.error),K(x.error),K(S.error),K(C.error),K(w.error),K(T.error),K(E.error),K(D.error),K(O.error),K(k.error),K(A.error),K(j.error),K(ee.error),K(te.error),K(M.error);let ne=[...new Set((T.data||[]).map(e=>e.unit_id).filter(Boolean))],N=ne.length?await r.from(`units`).select(`id,title,subject_id`).in(`id`,ne):{data:[],error:null};K(N.error);let re=new Map((v.data||[]).map(e=>[e.id,e.full_name])),ie=new Map((y.data||[]).map(e=>[e.id,e.name])),P=new Map((M.data||[]).map(e=>[e.id,e.name])),ae=new Map((N.data||[]).map(e=>[e.id,e])),F=new Map((T.data||[]).map(e=>[e.id,e])),oe=new Map((D.data||[]).map(e=>[e.id,e])),se=new Map((k.data||[]).map(e=>[e.id,e]));new Map((j.data||[]).map(e=>[e.id,e]));let ce=new Map((C.data||[]).map(e=>[e.student_id,e])),le=new Map((te.data||[]).map(e=>[e.student_id,e])),ue=(e,t)=>{let n=new Map;for(let r of e||[]){let e=r[t];n.has(e)||n.set(e,[]),n.get(e).push(r)}return n},de=ue(w.data,`student_id`),fe=ue(E.data,`student_id`),pe=ue(O.data,`student_id`),me=ue(A.data,`student_id`),he=ue(ee.data,`student_id`),ge=new Map(m.map(e=>{let t=(de.get(e.id)||[]).map(e=>{let t=F.get(e.assignment_id),n=t?ae.get(t.unit_id):null;return{...e,unit_title:n?.title||`Unidad`,subject_name:n?P.get(n.subject_id)||n.subject_id:``,opens_at:t?.opens_at||null,closes_at:t?.closes_at||null}}),n=(fe.get(e.id)||[]).map(e=>{let t=oe.get(e.assessment_id);return{...e,assessment_name:t?.name||`Evaluación`,subject_name:t?P.get(t.subject_id)||t.subject_id:``,max_score:t?.max_score??null,assessment_date:t?.assessment_date||null}}).sort((e,t)=>String(t.assessment_date||``).localeCompare(String(e.assessment_date||``))),r=(pe.get(e.id)||[]).map(e=>{let t=se.get(e.session_id);return{...e,session_date:t?.session_date||null,topic:t?.topic||``}}).sort((e,t)=>String(t.session_date||``).localeCompare(String(e.session_date||``))),i=(me.get(e.id)||[]).slice().sort((e,t)=>String(t.created_at||``).localeCompare(String(e.created_at||``))),a=he.get(e.id)||[],o=(j.data||[]).filter(t=>t.group_id===e.group_id).map(e=>({...e,subject_name:P.get(e.subject_id)||e.subject_id,submission:a.find(t=>t.task_id===e.id)||null})).sort((e,t)=>String(e.due_at||``).localeCompare(String(t.due_at||``)));return[e.id,{guidance:ce.get(e.id)||{},stats:le.get(e.id)||{},progress:t,grades:n,attendance:r,observations:i,tasks:o}]}));return{kind:`guardian`,privacy:i,billingByStudent:new Map((b.data||[]).map(e=>[e.student_id,e])),payments:x.data||[],billingStatusByStudent:new Map((S.data||[]).map(e=>[e.student_id,e])),academics:ge,children:m.map(e=>({...e,full_name:re.get(e.profile_id)||`Alumno sin nombre`,group_name:ie.get(e.group_id)||`Sin grupo`,consent_accepted:!0,consent_accepted_at:u.get(e.id)?.accepted_at||null})),pending:f.map((e,t)=>({id:e,label:f.length===1?`el alumno vinculado`:`el alumno ${t+1}`}))}}function yt(e,t){R.innerHTML=`
    <div class="shell">
      ${U()}
      <main id="main-content" tabindex="-1" class="center">
        <section class="panel config-panel">
          <span class="kicker">Error de acceso</span>
          <h1>${B(e)}</h1>
          <p>${B(t)}</p>
          <div class="row">
            <button class="btn primary" id="retry-btn">Reintentar</button>
            <button class="btn ghost" id="fatal-logout">Cerrar sesión</button>
          </div>
        </section>
      </main>
    </div>
  `,R.querySelector(`#retry-btn`).addEventListener(`click`,()=>{L.error=``,qe(),r.auth.getSession().then(({data:e})=>{e.session?ft(e.session):W()})}),R.querySelector(`#fatal-logout`).addEventListener(`click`,Di)}function q(e){if(!e)return``;let[t,n,r]=String(e).split(`-`).map(Number);return!t||!n||!r?String(e):new Intl.DateTimeFormat(`es-MX`,{day:`2-digit`,month:`short`,year:`numeric`,timeZone:`UTC`}).format(new Date(Date.UTC(t,n-1,r)))}function bt(e,t,n){return`${e} ${e===1?t:n}`}function xt(e){return It(e)}function St(e){let t=e.profiles.filter(e=>e.role===`teacher`),n=e.guardians,r=e.externalAccounts||[],i=e.students||[],a=new Set(i.map(e=>e.profile_id)),o=e.profiles.filter(e=>e.role===`student`&&!a.has(e.id));return`
    <div class="section-title">
      <div>
        <span class="card-label">Usuarios</span>
        <h2>Profesores, alumnos y tutores</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill">${e.profiles.length} ${e.profiles.length===1?`perfil`:`perfiles`}</span>
      </div>
    </div>

    <div class="dash-stats admin-user-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Profesores</span><span class="stat-icon" aria-hidden="true">🧑‍🏫</span></div>
        <div class="stat-num">${t.length}</div>
        <p class="stat-note">Con acceso al panel docente.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Alumnos</span><span class="stat-icon" aria-hidden="true">🎓</span></div>
        <div class="stat-num">${i.length}</div>
        <p class="stat-note">${o.length} ${o.length===1?`perfil sin ficha`:`perfiles sin ficha`}.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Tutores</span><span class="stat-icon" aria-hidden="true">👪</span></div>
        <div class="stat-num">${n.length}</div>
        <p class="stat-note">Vinculados a un alumno.</p>
      </article>
      <article class="stat-card ${r.length?`stat-amber`:`stat-green`}">
        <div class="stat-top"><span class="stat-label">Cuentas externas</span><span class="stat-icon" aria-hidden="true">🛡️</span></div>
        <div class="stat-num">${r.length}</div>
        <p class="stat-note">${r.length?`Revisa y bloquea colados.`:`Sin cuentas coladas.`}</p>
      </article>
    </div>

    <article class="card wide admin-user-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Profesores y admin</span>
          <h2>${t.length?bt(t.length,`profesor`,`profesores`):`Sin profesores`}</h2>
        </div>
        <span class="pill">${e.profiles.filter(e=>e.role===`teacher`||e.role===`admin`).length} ${e.profiles.filter(e=>e.role===`teacher`||e.role===`admin`).length===1?`cuenta`:`cuentas`}</span>
      </div>
      <ul class="data-list user-list">
        ${e.profiles.filter(e=>e.role===`teacher`||e.role===`admin`).map(e=>`
    <li class="user-row">
      <div class="user-identity">
        <span class="avatar small">${B((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
        <div class="user-meta">
          <strong>${B(e.full_name)}${e.role===`admin`?` · Tú`:``}</strong>
          <small>${B(e.email||e.username||`Sin identificador`)}</small>
        </div>
      </div>
      ${e.role===`admin`?`
        <span class="pill success">Activo</span>
      `:`
        <div class="user-actions">
          <span class="pill ${e.active?`success`:`pill-red`}">${e.active?`Activo`:`Inactivo`}</span>
          <button class="btn ghost" data-toggle-user="${B(e.id)}" data-active="${e.active?`1`:`0`}">
            ${e.active?`Desactivar`:`Activar`}
          </button>
        </div>
      `}
    </li>
  `).join(``)}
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
          <h2>${i.length?bt(i.length,`alumno`,`alumnos`):`Sin alumnos`}</h2>
        </div>
        <span class="pill">${i.length}</span>
      </div>
      ${i.length?`
        <ul class="data-list user-list">
          ${i.map(e=>`
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${B((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${B(e.full_name)}</strong>
                  <small>${B(e.student_code)} · ${B(e.group_name)} · ${B(e.status)}</small>
                </div>
              </div>
              <div class="user-actions">
                <button class="btn ghost" data-reset-student="${B(e.id)}" data-student-name="${B(e.full_name)}">Nueva contraseña</button>
                <button class="btn ghost" data-reissue-invite="${B(e.id)}" data-student-name="${B(e.full_name)}">Enlace de acceso</button>
              </div>
            </li>
          `).join(``)}
        </ul>
      `:`<p class="empty-state">Todavía no hay alumnos.</p>`}
    </article>

    <article class="card wide admin-user-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Tutores</span>
          <h2>${n.length?bt(n.length,`tutor`,`tutores`):`Sin tutores`}</h2>
        </div>
        <span class="pill">${n.length}</span>
      </div>
      ${n.length?`
        <ul class="data-list user-list">
          ${n.map(e=>`
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${B((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${B(e.full_name)}</strong>
                  <small>${B(e.email||e.phone||`Sin contacto`)} · Alumnos: ${e.students.map(B).join(`, `)||`—`}</small>
                </div>
              </div>
              <span class="pill ${e.active?`success`:`pill-red`}">${e.active?`Activo`:`Inactivo`}</span>
            </li>
          `).join(``)}
        </ul>
      `:`<p class="empty-state">Todavía no hay tutores. Invítalos desde el panel del profesor.</p>`}
    </article>

    ${Ct(r,o)}
  `}function Ct(e,t){return`
    <article class="card wide admin-user-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Detección de colados</span>
          <h2>Cuentas externas</h2>
        </div>
        <span class="pill ${e.length?`pill-red`:`success`}">${e.length?bt(e.length,`cuenta`,`cuentas`):`Ninguna`}</span>
      </div>
      <p class="muted">Cuentas creadas fuera de la plataforma (sin perfil ni grupo). No pueden ver nada del curso. Aquí puedes <strong>bloquearlas</strong> o vincularlas desde el alta de alumnos con su correo.</p>
      ${e.length?`
        <ul class="data-list user-list">
          ${e.map(e=>`
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${B((e.email||`?`).slice(0,1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${B(e.email)}</strong>
                  <small>
                    ${e.banned?`⛔ Bloqueada`:e.email_confirmed?`Correo confirmado`:`⚠️ Correo sin confirmar`}
                    · Creada ${B(J(e.created_at))}
                    · Último acceso: ${e.last_sign_in_at?B(J(e.last_sign_in_at)):`nunca`}
                  </small>
                </div>
              </div>
              <button class="btn ghost ${e.banned?``:`danger`}" data-ban-account="${B(e.id)}" data-ban="${e.banned?`0`:`1`}">
                ${e.banned?`Desbloquear`:`Bloquear`}
              </button>
            </li>
          `).join(``)}
        </ul>
      `:`<p class="empty-state">No hay cuentas externas detectadas. ¡Nadie colado! ✅</p>`}
    </article>

    ${t.length?`
      <article class="card wide admin-user-card">
        <div class="card-heading">
          <div>
            <span class="card-label">Revisar</span>
            <h2>Perfiles de alumno sin ficha vinculada</h2>
          </div>
          <span class="pill pill-amber">${t.length}</span>
        </div>
        <ul class="data-list user-list">
          ${t.map(e=>`
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${B((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${B(e.full_name)}</strong>
                  <small>${B(e.email||e.username||`Sin identificador`)} · Sin ficha de alumno en ningún grupo</small>
                </div>
              </div>
              <button class="btn ghost" data-toggle-user="${B(e.id)}" data-active="${e.active?`1`:`0`}">
                ${e.active?`Desactivar`:`Activar`}
              </button>
            </li>
          `).join(``)}
        </ul>
      </article>
    `:``}
  `}function wt(e){let t=new Map;for(let n of e.units)t.has(n.subject_id)||t.set(n.subject_id,[]),t.get(n.subject_id).push(n);let n=e.stats.reduce((e,t)=>(e.units+=Number(t.units_total||0),e.published+=Number(t.units_published||0),e.exercises+=Number(t.exercises||0),e.quizzes+=Number(t.quiz_count||0),e),{units:0,published:0,exercises:0,quizzes:0});return`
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
        <div class="stat-num">${e.stats.length}</div>
        <p class="stat-note">${e.stats.filter(e=>e.subject_active).length} activas.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Unidades</span><span class="stat-icon" aria-hidden="true">📦</span></div>
        <div class="stat-num">${n.units}</div>
        <p class="stat-note">${n.published} publicadas.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Ejercicios</span><span class="stat-icon" aria-hidden="true">✏️</span></div>
        <div class="stat-num">${n.exercises}</div>
        <p class="stat-note">Disponibles para los alumnos.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Quiz</span><span class="stat-icon" aria-hidden="true">📝</span></div>
        <div class="stat-num">${n.quizzes}</div>
        <p class="stat-note">Evaluaciones cortas.</p>
      </article>
    </div>

    <article class="card wide content-board">
      <div class="card-heading">
        <div>
          <span class="card-label">Plan de estudios</span>
          <h2>Materias y sus unidades</h2>
        </div>
        <span class="pill">${n.units} ${n.units===1?`unidad`:`unidades`}</span>
      </div>
      ${e.stats.length?`
        <div class="content-subject-list">
          ${e.stats.map(e=>{let n=t.get(e.subject_id)||[],r=n.filter(e=>e.status===`published`).length,i=n.length?Math.round(r*100/n.length):0;return`
              <section class="content-subject">
                <header class="content-subject-head">
                  <div class="content-subject-copy">
                    <strong>${B(e.subject_name)}</strong>
                    <small>
                      ${e.units_total} unidades · ${e.units_published} publicadas ·
                      ${e.exercises} ejercicios · ${e.quiz_count} quiz · ${Number(e.has_reto)>0?`con reto`:`sin reto`}
                    </small>
                  </div>
                  <span class="pill ${e.subject_active?`success`:`pill-red`}">${e.subject_active?`Activa`:`Inactiva`}</span>
                </header>
                <div class="content-progress" role="img" aria-label="${i}% de unidades publicadas">
                  <span style="width:${i}%"></span>
                </div>
                ${n.length?`
                  <ul class="content-units">
                    ${n.map(e=>`
                      <li class="content-unit">
                        <div>
                          <span class="content-unit-num">U${String(e.num).padStart(2,`0`)}</span>
                          <span>${B(e.title)}</span>
                        </div>
                        <span class="pill ${e.status===`published`?`success`:`pill-amber`}">${e.status===`published`?`Publicada`:B(e.status)}</span>
                      </li>
                    `).join(``)}
                  </ul>
                `:`<p class="empty-state">Esta materia aún no tiene unidades.</p>`}
              </section>
            `}).join(``)}
        </div>
      `:`<p class="empty-state">Sin estadísticas de contenido.</p>`}
    </article>
  `}var Tt={access:`Acceso`,rectification:`Rectificación`,cancellation:`Cancelación`,opposition:`Oposición`,portability:`Portabilidad`,revocation:`Revocación`},Et={received:`Recibida`,in_progress:`En proceso`,resolved:`Resuelta`,rejected:`Rechazada`};function Dt(e){let t=e.auditLog||[],n=e.dataRequests||[],r=new Map((e.profiles||[]).map(e=>[e.id,e.full_name||e.email||e.id])),i=n.filter(e=>e.status===`received`||e.status===`in_progress`),a=n.filter(e=>e.status===`resolved`);return`
    <div class="section-title">
      <div>
        <span class="card-label">Gobierno</span>
        <h2>Auditoría y solicitudes ARCO</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill">${t.length} ${t.length===1?`evento`:`eventos`} · ${n.length} ${n.length===1?`solicitud`:`solicitudes`}</span>
      </div>
    </div>

    <div class="dash-stats admin-audit-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Eventos auditados</span><span class="stat-icon" aria-hidden="true">🧾</span></div>
        <div class="stat-num">${t.length}</div>
        <p class="stat-note">Acciones registradas por el sistema.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Solicitudes ARCO</span><span class="stat-icon" aria-hidden="true">📬</span></div>
        <div class="stat-num">${n.length}</div>
        <p class="stat-note">Derechos de acceso y datos personales.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">En atención</span><span class="stat-icon" aria-hidden="true">⏳</span></div>
        <div class="stat-num">${i.length}</div>
        <p class="stat-note">Recibidas o en proceso.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Resueltas</span><span class="stat-icon" aria-hidden="true">✅</span></div>
        <div class="stat-num">${a.length}</div>
        <p class="stat-note">Con resolución registrada.</p>
      </article>
    </div>

    <article class="card wide audit-requests-card">
      <div class="card-heading">
        <div>
          <span class="card-label">PRIV-06</span>
          <h2>Solicitudes de datos</h2>
        </div>
        <span class="pill ${i.length?`pill-amber`:``}">${i.length?`${i.length} ${i.length===1?`pendiente`:`pendientes`}`:`Al día`}</span>
      </div>
      ${n.length?`
        <ul class="audit-request-list">
          ${n.map(e=>{let t=e.status===`received`||e.status===`in_progress`;return`
              <li class="audit-request status-${B(e.status)}">
                <div class="audit-request-head">
                  <div class="audit-request-copy">
                    <strong>${B(Tt[e.kind]||e.kind)}</strong>
                    <small>
                      Recibida: ${B(q(String(e.received_at).slice(0,10)))}
                      · Plazo: ${B(q(String(e.due_at).slice(0,10)))}
                      ${e.resolved_at?`· Resuelta: ${B(q(String(e.resolved_at).slice(0,10)))}`:``}
                    </small>
                  </div>
                  <span class="pill ${e.status===`resolved`?`success`:e.status===`rejected`?`pill-red`:`pill-amber`}">
                    ${B(Et[e.status]||e.status)}
                  </span>
                </div>
                ${e.details?`<p class="audit-request-detail">${B(e.details)}</p>`:``}
                ${e.resolution?`<p class="audit-request-resolution"><strong>Resolución:</strong> ${B(e.resolution)}</p>`:``}
                ${t?`
                  <div class="audit-request-actions">
                    <select data-request-status="${B(e.id)}" aria-label="Nuevo estado">
                      <option value="in_progress">En proceso</option>
                      <option value="resolved">Resuelta</option>
                      <option value="rejected">Rechazada</option>
                    </select>
                    <input data-request-resolution="${B(e.id)}" placeholder="Motivo de la resolución (mín. 10)" minlength="10" aria-label="Motivo de la resolución">
                    <button class="btn primary" data-resolve-request="${B(e.id)}">Resolver</button>
                  </div>
                `:``}
              </li>
            `}).join(``)}
        </ul>
      `:`<p class="empty-state">No hay solicitudes registradas.</p>`}
    </article>

    <article class="card wide audit-log-card">
      <div class="card-heading">
        <div>
          <span class="card-label">SEC-07</span>
          <h2>Registro de acciones</h2>
        </div>
        <span class="pill">${t.length}</span>
      </div>
      ${t.length?`
        <ul class="data-list audit-list">
          ${t.map(e=>`
            <li class="audit-log-row">
              <div class="audit-log-copy">
                <strong>${B(e.action)}</strong>
                <small>${B(r.get(e.actor_id)||`Sistema`)} · ${B(e.entity_type)}${e.entity_id?` · ${B(e.entity_id)}`:``}</small>
              </div>
              <span class="pill">${B(q(String(e.created_at).slice(0,10)))}</span>
            </li>
          `).join(``)}
        </ul>
      `:`<p class="empty-state">Todavía no hay eventos auditados.</p>`}
    </article>
  `}async function Ot(e){let t=e.dataset.resolveRequest,n=R.querySelector(`[data-request-status="${t}"]`)?.value,i=String(R.querySelector(`[data-request-resolution="${t}"]`)?.value||``).trim();if(n!==`in_progress`&&n!==`resolved`&&n!==`rejected`){V(`Selecciona un estado válido.`),$();return}if(n!==`in_progress`&&i.length<10){V(`Escribe una resolución de al menos 10 caracteres.`),$();return}e.disabled=!0,e.textContent=`Guardando…`;let{error:a}=await r.rpc(`app_resolve_data_request`,{p_request_id:t,p_status:n,p_resolution:i||`Solicitud tomada en atención.`});a?V(a.message||`No se pudo actualizar la solicitud.`):H(`Solicitud actualizada y registrada en auditoría.`),$(),await G(L.profile)}function kt(e){return`
    <div class="section-title">
      <div>
        <span class="card-label">Configuración</span>
        <h2>Parámetros del sistema</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill">${e.settings.length} ${e.settings.length===1?`parámetro`:`parámetros`}</span>
      </div>
    </div>

    <div class="dash-stats admin-settings-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Parámetros</span><span class="stat-icon" aria-hidden="true">⚙️</span></div>
        <div class="stat-num">${e.settings.length}</div>
        <p class="stat-note">Valores editables del sistema.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Entorno</span><span class="stat-icon" aria-hidden="true">🌐</span></div>
        <div class="stat-num stat-num-sm">${B(i)}</div>
        <p class="stat-note">GitHub Pages.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Aviso de privacidad</span><span class="stat-icon" aria-hidden="true">🔒</span></div>
        <div class="stat-num stat-num-sm">${B(Ce)}</div>
        <p class="stat-note">Versión vigente.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Supabase</span><span class="stat-icon" aria-hidden="true">🗄️</span></div>
        <div class="stat-num stat-num-sm">${B(At())}</div>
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
      ${e.settings.length?`
        <ul class="data-list settings-list">
          ${e.settings.map(e=>`
            <li class="setting-row">
              <div class="setting-copy">
                <strong>${B(e.key)}</strong>
                <small>Actualizado: ${B(e.updated_at?new Date(e.updated_at).toLocaleString():`—`)}</small>
              </div>
              <div class="row setting-edit">
                <input data-setting-value="${B(e.key)}" value="${B(JSON.stringify(e.value))}">
                <button class="btn primary" data-save-setting="${B(e.key)}">Guardar</button>
              </div>
            </li>
          `).join(``)}
        </ul>
      `:`<p class="empty-state">Sin parámetros configurados.</p>`}
    </article>

    <article class="card wide settings-env-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Entorno</span>
          <h2>Información técnica</h2>
        </div>
      </div>
      <ul class="settings-info">
        <li><span>App</span><strong>${B(i)} · GitHub Pages</strong></li>
        <li><span>Supabase</span><strong>${B(At())}</strong></li>
        <li><span>Aviso de privacidad vigente</span><strong>${B(Ce)}</strong></li>
      </ul>
    </article>
  `}function At(){try{return new URL(`https://ioikcrdxneuydylyhvwi.supabase.co`).host}catch{return`sin configurar`}}function jt(e){if(!e)return``;let t=new Date(`${String(e).slice(0,10)}T12:00:00`);return Number.isNaN(t.getTime())?``:t.toLocaleDateString(`es-MX`,{weekday:`short`,day:`numeric`})}function J(e){if(!e)return``;let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=Math.max(0,Math.round((Date.now()-t.getTime())/1e3));if(n<60)return`ahora`;let r=Math.round(n/60);if(r<60)return`hace ${r} min`;let i=Math.round(r/60);if(i<24)return`hace ${i} h`;let a=Math.round(i/24);return a===1?`ayer`:a<30?`hace ${a} días`:t.toLocaleDateString(`es-MX`)}function Mt(e){let t=[],n=e?.pending_consent||[],r=e?.inactive_students||[],i=e?.assignments_ending_soon||[];n.length&&t.push(`
      <div class="attention-item attention-warning">
        <span class="dot dot-amber"></span>
        <div><strong>${n.length} ${n.length===1?`tutor sin consentimiento`:`tutores sin consentimiento`}</strong>
        <div class="muted"><small>${n.slice(0,4).map(e=>`${B(e.student)} · ${B(e.guardian)}`).join(` · `)}${n.length>4?`…`:``}</small></div></div>
      </div>
    `);for(let e of r.slice(0,3))t.push(`
      <div class="attention-item attention-danger">
        <span class="dot dot-red"></span>
        <div><strong>${B(e.name||e.student)}</strong> sin actividad reciente
        <div class="muted"><small>${e.days?`última actividad hace ${e.days} días`:`sin actividad registrada`} · ${B(e.student)}</small></div></div>
      </div>
    `);r.length>3&&t.push(`
      <div class="attention-item attention-danger"><span class="dot dot-red"></span>
      <div><strong>${r.length-3} alumnos más</strong> sin actividad reciente.</div></div>
    `),e?.attendance_missing_today&&t.push(`
      <div class="attention-item attention-info"><span class="dot dot-blue"></span>
      <div><strong>Asistencia de hoy sin registrar</strong>
      <div class="muted"><small>Pásala en la sección de asistencia del grupo.</small></div></div></div>
    `),e?.units_without_assignments>0&&t.push(`
      <div class="attention-item attention-info"><span class="dot dot-blue"></span>
      <div><strong>${e.units_without_assignments} unidades publicadas sin activar</strong>
      <div class="muted"><small>Actívalas desde la sección de unidades del grupo.</small></div></div></div>
    `);for(let e of i.slice(0,3))t.push(`
      <div class="attention-item attention-warning"><span class="dot dot-amber"></span>
      <div><strong>«${B(e.unit)}» por cerrar</strong>
      <div class="muted"><small>${B(e.group)} · cierra ${B(q(String(e.closes).slice(0,10)))}</small></div></div>
    `);return t.length?t.join(``):`<div class="attention-item attention-success"><span class="dot dot-green"></span><div><strong>Todo en orden 🎉</strong><div class="muted"><small>No hay pendientes que requieran tu atención.</small></div></div></div>`}function Nt(e){let t=Array.isArray(e)?e:[];return t.length?`
    <div class="feed-list">
      ${t.map(e=>`
        <div class="feed-item">
          <span class="feed-emoji">${e.kind===`completed`?`🏆`:`✏️`}</span>
          <div>
            <strong>${B(e.name||e.student)}</strong> ${B(e.text)}
            <div><small>${B(e.student)} · ${B(J(e.ts))}</small></div>
          </div>
          <span class="${e.ok?`feed-ok`:`feed-bad`}">${e.ok?`✓`:`✗`}</span>
        </div>
      `).join(``)}
    </div>
  `:`<p class="empty-state">Todavía no hay actividad reciente. Cuando los alumnos trabajen, aparecerá aquí.</p>`}function Pt(e){if(!e)return``;let t=e.counts||{},n=e.activity||{};return`
    <div class="dash-stats">
      ${[{label:`Alumnos activos`,value:t.students??0,icon:`👥`,tone:`blue`},{label:`Unidades publicadas`,value:t.published_units??0,icon:`📘`,tone:`violet`},{label:`Intentos hoy`,value:n.today_attempts??0,icon:`📈`,tone:`green`},{label:`Completadas · 7 días`,value:n.week_completions??0,icon:`✅`,tone:`amber`},{label:`XP del grupo`,value:n.xp_total??0,icon:`⚡`,tone:`pink`}].map(e=>`
        <article class="stat-card stat-${e.tone}">
          <div class="stat-top">
            <span class="stat-label">${B(e.label)}</span>
            <span class="stat-icon" aria-hidden="true">${e.icon}</span>
          </div>
          <span class="stat-num">${B(String(e.value))}</span>
        </article>
      `).join(``)}
    </div>
  `}function Ft(e){if(!e)return``;let t=e.activity||{},n=Array.isArray(t.series)?t.series:[],r=Math.max(1,...n.map(e=>Math.max(e.attempts||0,e.completions||0)));return`
    <div class="dash-grid dash-grid-even">
      <article class="card">
        <div class="card-heading">
          <div><span class="card-label">Actividad</span><h2>Últimos 7 días</h2></div>
          <span class="pill pill-blue">${t.week_attempts??0} intentos</span>
        </div>
        <p class="dash-hint">Intentos de práctica registrados por día.</p>
        <div class="mini-chart" role="img" aria-label="Intentos de práctica de los últimos 7 días">
          ${n.map(e=>{let t=e.attempts||0;return`
              <div class="bar-wrap" title="${B(jt(e.day))}: ${t} intentos">
                <span class="bar-count">${t}</span>
                <div class="bar-track">
                  <div class="bar" style="height:${Math.max(4,Math.round(t/r*100))}%"></div>
                </div>
                <span class="bar-label">${B(jt(e.day))}</span>
              </div>
            `}).join(``)}
        </div>
      </article>

      <article class="card">
        <div class="card-heading">
          <div><span class="card-label">Recordatorios</span><h2>Requiere tu atención</h2></div>
        </div>
        <div class="attention-list">${Mt(e.attention)}</div>
      </article>
    </div>
  `}function It(e){let t=L.profile?.role===`admin`,n=L.staffTab||`dashboard`,r=!!L.sidebarCollapsed;return`
    <div class="staff-app ${r?`collapsed`:``}">
      <aside class="staff-sidebar" aria-label="Secciones">
        <a class="brand staff-brand" href="/" aria-label="ECOEMS inicio">
          <span class="brand-mark">E</span>
          <span class="brand-copy">ECOEMS <small>Plataforma</small></span>
        </a>

        <nav class="staff-nav">
          <span class="side-label">${t?`Administración`:`Mi espacio`}</span>
          ${(t?[`dashboard`,`grupos`,`alumnos`,`examen`,`materias`,`asistencia`,`pagos`,`tareas`,`actividad`,`usuarios`,`contenido`,`auditoria`,`configuracion`,`vocacional`]:[`dashboard`,`grupos`,`alumnos`,`examen`,`materias`,`asistencia`,`pagos`,`tareas`,`actividad`,`tutores`,`vocacional`]).map(e=>{let t=Re(Ee[e]);return`
              <button class="staff-tab-btn ${n===e?`active`:``}" data-staff-tab="${e}" title="${B(t.text)}">
                <span class="nav-emoji" aria-hidden="true">${B(t.emoji)}</span>
                <span class="nav-text">${B(t.text)}</span>
              </button>
            `}).join(``)}

          <span class="side-label">Orientación</span>
          <a class="staff-tab-btn" href="#" data-staff-tab="vocacional" title="Abrir taller vocacional">
            <span class="nav-emoji" aria-hidden="true">🧭</span>
            <span class="nav-text">Taller vocacional</span>
          </a>
        </nav>

        <div class="staff-sidebar-footer">
          <button class="staff-tab-btn sidebar-toggle" id="sidebar-toggle" title="${r?`Mostrar menú`:`Ocultar menú`}" aria-label="${r?`Mostrar menú`:`Ocultar menú`}" aria-expanded="${r?`false`:`true`}">
            <span class="nav-emoji" aria-hidden="true">${r?`»`:`«`}</span>
            <span class="nav-text">${r?`Mostrar menú`:`Ocultar menú`}</span>
          </button>
          <button class="theme-toggle" id="theme-toggle" aria-label="Cambiar tema" title="Cambiar entre modo oscuro y claro">🌓</button>
          <button class="staff-tab-btn" id="logout-btn" title="Cerrar sesión">
            <span class="nav-emoji" aria-hidden="true">🚪</span>
            <span class="nav-text">Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <div class="staff-main">
        <main id="main-content" tabindex="-1" class="staff-content">
          ${He()}
          ${Lt(e,n)}
          ${Ue()}
        </main>
      </div>
    </div>
  `}function Lt(e,t){return e?t===`grupos`?Gt(e):t===`alumnos`?Kt(e):t===`examen`?qt(e):t===`materias`?Zt(e):t===`asistencia`?Qt(e):t===`pagos`?ln(e):t===`tareas`?_n(e):t===`actividad`?vn(e):t===`vocacional`?yn(e):t===`tutores`?bn(e):t===`usuarios`?St(e):t===`contenido`?wt(e):t===`auditoria`?Dt(e):t===`configuracion`?kt(e):zt(e):L.dashboardError?`
        <article class="card wide">
          <span class="card-label">Panel</span>
          <h2>No se pudo cargar</h2>
          <p>${B(L.dashboardError)}</p>
        </article>
      `:`
      <article class="card wide">
        <span class="card-label">Panel</span>
        <h2>Cargando datos…</h2>
        <p>Estamos consultando tu grupo y tu avance.</p>
      </article>
    `}function Rt(){let e=L.profile;if(!e)return``;let t=ye[e.role]||`Usuario`,n=e.full_name||e.username||e.email||`Sin nombre`,r=e.username?`@${e.username}`:e.email||`Sin identificador`;return`
    <section class="welcome staff-greeting">
      <div class="welcome-copy">
        <span class="kicker">Sesión activa</span>
        <h1>Hola, ${B(n.split(` `)[0])} 👋</h1>
        <p class="muted">${B(be[e.role]||`Tu cuenta está conectada.`)}</p>
      </div>
      <div class="identity">
        <span class="avatar">${B(n.slice(0,1).toUpperCase())}</span>
        <div class="identity-copy">
          <strong>${B(n)}</strong>
          <small>${B(t)} · ${B(r)}</small>
        </div>
      </div>
    </section>
  `}function zt(e){let t=e.overview?.scores||{},n=Array.isArray(t.students)?t.students:[],r=Number(t.group)||0;return`
    ${Rt()}

    <div class="section-title">
      <div>
        <span class="card-label">Panel de control</span>
        <h2>¿Cómo va el grupo?</h2>
      </div>
      <span class="pill info">${B(e.kind===`admin`?`Vista global`:`Tu grupo`)}</span>
    </div>

    ${Pt(e.overview)}
    ${Ft(e.overview)}

    <div class="dash-grid dash-grid-even">
      <article class="card">
        <div class="card-heading card-heading-center">
          <div>
            <span class="card-label">Score del grupo</span>
            <h2 class="score-value">${r} <span class="score-den">/ 100</span></h2>
          </div>
          ${Dr(r,{mini:!0})}
        </div>
        <p class="dash-hint">Promedio del grupo: 50 % avance de unidades + 50 % precisión en ejercicios.</p>
        ${n.length?`
          <div class="score-list">
            ${n.map(e=>{let t=Number(e.score)||0;return`
                <button type="button" class="score-row" data-student-detail="${B(e.id)}" title="Ver ficha de ${B(e.name)}">
                  <span class="score-row-main">
                    <strong>${B(e.name)}</strong>
                    <small>${B(e.code)} · ⚡ ${e.xp} XP · 📚 ${e.units_done}/${e.units_total} unidades · ${e.accuracy==null?`sin precisión`:`🎯 ${Math.round(e.accuracy)}%`} · faltas: ${e.absences}</small>
                  </span>
                  ${Dr(t,{mini:!0,hidden:!0})}
                </button>
              `}).join(``)}
          </div>
        `:`<p class="empty-state">Aún no hay alumnos en el grupo.</p>`}
      </article>

      <article class="card">
        <div class="card-heading">
          <div><span class="card-label">En vivo</span><h2>Actividad reciente</h2></div>
        </div>
        ${Nt(e.overview?.recent)}
      </article>
    </div>
  `}function Bt(e){return e>=80?`high`:e>=50?`mid`:`low`}function Vt(e,t){let n=[];for(let r of e.board||[]){let e=0,i=0,a=0,o=0;for(let n of r.units||[]){i+=1;let r=(n.students||[]).find(e=>e.code===t||e.id===t);r&&(r.status===`completed`||r.status===`mastered`)&&(e+=1),r&&r.accuracy!=null&&(a+=Number(r.accuracy),o+=1)}i>0&&n.push({subject:r.name,color:r.color,done:e,total:i,accuracy:o?Math.round(a/o):null})}return n}function Ht(e,t){for(let n of e.board||[])for(let e of n.units||[]){let r=(e.students||[]).find(e=>e.code===t||e.id===t);if(!r||r.status===`not_started`)return`${n.name} · ${e.title}`}return null}var Ut=[`Dom`,`Lun`,`Mar`,`Mié`,`Jue`,`Vie`,`Sáb`];function Wt(e){if(e.schedule)return String(e.schedule);let t=(Array.isArray(e.schedule_days)?e.schedule_days:[]).map(e=>Ut[e]).filter(Boolean),n=e.schedule_start?`${String(e.schedule_start).slice(0,5)}–${String(e.schedule_end||e.schedule_start).slice(0,5)}`:``;return[t.join(`, `),n].filter(Boolean).join(` `)||`Sin horario`}function Gt(e){let t=e.kind===`admin`,n=e.groups||[],r=!!(e.settings||[]).find(e=>e.key===`final_exam_spanish_enabled`)?.value,i=(e.profiles||[]).filter(e=>e.role===`teacher`);return`
    ${Rt()}

    <div class="section-title">
      <div>
        <span class="card-label">Configuración</span>
        <h2>Grupos y horarios</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill info">${n.length} ${n.length===1?`grupo`:`grupos`}</span>
        <span class="pill ${r?`success`:`pill-amber`}">
          Examen global: ${r?`activo`:`inactivo`}
        </span>
      </div>
    </div>

    ${t?`
      <article class="card group-create-card">
        <div class="card-heading">
          <div><span class="card-label">Alta</span><h2>Nuevo grupo</h2></div>
          <span class="pill">Administración</span>
        </div>
        <p class="dash-hint">Crea el grupo y asigna un profesor. Después podrás ajustar su horario y su examen.</p>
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
              ${i.map(e=>`
                <option value="${B(e.id)}">${B(e.full_name)}</option>
              `).join(``)}
            </select>
          </label>
          <label class="field">
            <span>Año escolar</span>
            <input value="${B(e.activeYear?.name||e.year?.name||`Activo`)}" disabled>
          </label>
          <div class="row form-grid-actions">
            <button class="btn primary" type="submit">Crear grupo</button>
          </div>
        </form>
      </article>
    `:``}

    ${n.length?n.map(e=>{let t=(e.students||[]).length,n=r&&!!e.exam_enabled,i=String(e.name||`G`).trim().slice(0,1).toUpperCase(),a=Number(e.max_attempts)>0?Number(e.max_attempts):`∞`;return`
        <article class="card group-card" data-group-id="${B(e.id)}">
          <div class="group-head">
            <div class="group-identity">
              <span class="group-avatar" aria-hidden="true">${B(i)}</span>
              <div class="group-title">
                <span class="card-label">Grupo</span>
                <h2>${B(e.name)}</h2>
                <small>${B([e.level,e.teacher_name].filter(Boolean).join(` · `)||`Sin nivel asignado`)}</small>
              </div>
            </div>
            <div class="group-head-pills">
              <span class="pill ${e.active===!1?``:`success`}">${e.active===!1?`Inactivo`:`Activo`}</span>
              <span class="pill ${n?`success`:`pill-amber`}">🎓 ${n?`Examen activo`:`Examen cerrado`}</span>
            </div>
          </div>

          <div class="group-facts">
            <span class="group-fact"><strong>${t}</strong> ${t===1?`alumno`:`alumnos`}</span>
            <span class="group-fact">🕘 ${B(Wt(e))}</span>
            <span class="group-fact">🎯 <strong>${a}</strong> ${a===1?`intento`:`intentos`}</span>
          </div>

          <div class="group-config-grid">
            <form class="form group-schedule-form" data-group-schedule-form="${B(e.id)}">
              <span class="card-label">Horario</span>
              <div class="weekday-picker" role="group" aria-label="Días de la semana">
                ${Ut.map((t,n)=>`
                    <label class="weekday-chip">
                      <input type="checkbox" name="days" value="${n}" ${Array.isArray(e.schedule_days)&&e.schedule_days.includes(n)?`checked`:``}>
                      <span>${t}</span>
                    </label>
                  `).join(``)}
              </div>
              <div class="row">
                <label class="field">
                  <span>Desde</span>
                  <input name="start" type="time" value="${B(String(e.schedule_start||``).slice(0,5))}">
                </label>
                <label class="field">
                  <span>Hasta</span>
                  <input name="end" type="time" value="${B(String(e.schedule_end||``).slice(0,5))}">
                </label>
              </div>
              <button class="btn primary" type="submit">Guardar horario</button>
            </form>

            <div class="group-exam-box">
              <div class="group-exam-head">
                <span class="card-label">Examen final</span>
                <span class="pill ${e.exam_enabled?`success`:``}">${e.exam_enabled?`Habilitado`:`Bloqueado`}</span>
              </div>
              <h3>Español</h3>
              <p class="muted">${r?`El interruptor global está activo. Puedes permitir o bloquear el examen para este grupo.`:`El interruptor global está inactivo: aunque actives el grupo, el examen seguirá cerrado.`}</p>
              <button class="btn ${e.exam_enabled?`ghost`:`primary`}" data-toggle-group-exam="${B(e.id)}" data-enabled="${e.exam_enabled?`1`:`0`}">
                ${e.exam_enabled?`Desactivar para este grupo`:`Activar para este grupo`}
              </button>
              <p class="group-exam-note">Intentos: <strong>${a}</strong> · Configúralos en la pestaña 🎓 Exámenes.</p>
            </div>
          </div>
        </article>
      `}).join(``):`
      <article class="card wide"><p class="empty-state">Todavía no hay grupos. Crea el primero para iniciar el piloto.</p></article>
    `}
  `}function Kt(e){let t=e.students||[],n=new Map((e.overview?.scores?.students||[]).map(e=>[e.code,e])),r=new Set(t.map(e=>e.group_name).filter(Boolean)).size,i=t.map(e=>Number(n.get(e.student_code)?.score)).filter(e=>Number.isFinite(e)),a=i.length?Math.round(i.reduce((e,t)=>e+t,0)/i.length):null;return t.length?`
    <div class="section-title">
      <div>
        <span class="card-label">Alumnos</span>
        <h2>${t.length} ${t.length===1?`alumno inscrito`:`alumnos inscritos`}</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill info">${r} ${r===1?`grupo`:`grupos`}</span>
        <span class="pill ${a==null?``:`success`}">
          ${a==null?`Sin promedio`:`Promedio: ${a}`}
        </span>
      </div>
    </div>

    <div class="student-cards">
      ${t.map(e=>{let t=n.get(e.student_code)||{},r=t.score??0,i=t.absences??0;return`
          <article class="student-card" data-student-id="${B(e.id)}">
            <div class="student-card-body">
              <div class="student-card-head">
                <div class="avatar-big">${B((e.full_name||`A`).slice(0,1).toUpperCase())}</div>
                ${Dr(r,{mini:!0})}
              </div>
              <div class="student-card-copy">
                <strong>${B(e.full_name)}</strong>
                <small><span class="student-code">${B(e.student_code)}</span> · ${B(e.group_name||`Sin grupo`)}</small>
              </div>
              <div class="student-mini-stats">
                <span class="pill violet">⚡ ${t.xp??0} XP</span>
                <span class="pill success">📚 ${t.units_done??0}/${t.units_total??`—`}</span>
                ${t.accuracy==null?``:`<span class="pill info">🎯 ${Math.round(t.accuracy)}%</span>`}
                <span class="pill ${i>0?`danger`:``}">Faltas: ${i}</span>
              </div>
            </div>
            <button class="btn ghost student-card-action" data-ficha-toggle="${B(e.id)}">Ver ficha completa</button>
          </article>
        `}).join(``)}
    </div>

    ${Jt(e)}
  `:`
      <div class="section-title"><div><span class="card-label">Alumnos</span><h2>Grupo</h2></div></div>
      <article class="card wide"><p class="empty-state">Todavía no hay alumnos. Da de alta al primero aquí abajo.</p></article>
      ${Jt(e)}
    `}function qt(e){let t=Array.isArray(e.examSessions)?e.examSessions:[],n=Array.isArray(e.groups)?e.groups:[],r=Math.max(0,Number((e.settings||[]).find(e=>e.key===`final_exam_spanish_max_attempts`)?.value??e.globalMaxAttempts)||0),i=t.filter(e=>e.status===`completed`),a=t.filter(e=>e.status===`in_progress`),o=i.filter(e=>Number.isFinite(Number(e.score))),s=o.length?(o.reduce((e,t)=>e+Number(t.score),0)/o.length).toFixed(2):`—`,c=e=>{let t=[r,Math.max(0,Number(e)||0)].filter(e=>e>0);return t.length?Math.min(...t):0},l=e=>Number(e)>0?Number(e):`∞`,u=e=>e?new Date(e).toLocaleString(`es-MX`,{day:`2-digit`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}):`—`,d=e=>{let t=Math.max(0,Math.round(Number(e||0)/1e3));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`};return`
    ${Rt()}

    <div class="section-title">
      <div>
        <span class="card-label">Evaluación</span>
        <h2>Examen final de Español</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill ${i.length?`success`:``}">${i.length} ${i.length===1?`resultado`:`resultados`}</span>
        <button class="btn ghost" type="button" data-preview-final-exam>Vista previa del examen →</button>
      </div>
    </div>

    <div class="dash-stats exam-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Sesiones</span><span class="stat-icon" aria-hidden="true">📋</span></div>
        <div class="stat-num">${t.length}</div>
        <p class="stat-note">Incluye sesiones terminadas y en curso.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Terminadas</span><span class="stat-icon" aria-hidden="true">✅</span></div>
        <div class="stat-num">${i.length}</div>
        <p class="stat-note">Con puntaje calculado en el servidor.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Promedio</span><span class="stat-icon" aria-hidden="true">📈</span></div>
        <div class="stat-num">${s}${s===`—`?``:` %`}</div>
        <p class="stat-note">Solo alumnos que terminaron el examen.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">En curso</span><span class="stat-icon" aria-hidden="true">⏳</span></div>
        <div class="stat-num">${a.length}</div>
        <p class="stat-note">${t[0]?`Última sesión: ${B(u(t[0].started_at))}`:`Todavía sin actividad.`}</p>
      </article>
    </div>

    <article class="card wide exam-policy-card">
      <div class="card-heading card-heading-center">
        <div>
          <span class="card-label">Configuración</span>
          <h2>Intentos permitidos</h2>
        </div>
        <span class="pill info">Se aplica el menor entre global y grupo</span>
      </div>
      <p class="dash-hint">El tope global aplica a todos los alumnos; cada grupo puede tener uno menor.</p>
      <div class="exam-config-grid">
        <div class="exam-global-box">
          <div class="exam-policy-head">
            <span class="exam-policy-icon" aria-hidden="true">🌐</span>
            <div><strong>Límite global</strong><small>Todos los grupos</small></div>
          </div>
          <div class="exam-policy-control">
            <label class="field">
              <span>Intentos permitidos</span>
              <input type="number" min="0" max="999" step="1" data-global-attempts-value value="${r}" inputmode="numeric">
            </label>
            <button class="btn primary" type="button" data-save-global-attempts>Guardar límite</button>
          </div>
          <p class="group-exam-note">Ahora: <strong>${l(r)}</strong> ${r===1?`intento global`:`intentos globales`}.</p>
          <ul class="exam-policy-help">
            <li><span aria-hidden="true">♾️</span> Usa <strong>0</strong> para no limitar.</li>
            <li><span aria-hidden="true">⚖️</span> Se aplica el menor entre el tope global y el del grupo.</li>
            <li><span aria-hidden="true">⏳</span> Las sesiones en curso no consumen intentos.</li>
          </ul>
        </div>

        <div class="exam-groups-box">
          <div class="exam-policy-head">
            <span class="exam-policy-icon" aria-hidden="true">👥</span>
            <div><strong>Por grupo</strong><small>El grupo nunca supera el tope global</small></div>
          </div>
          ${n.length?`
            <div class="exam-group-list">
              ${n.map(e=>{let t=(e.students||[]).length,n=c(e.max_attempts);return`
                  <div class="exam-group-row">
                    <div class="exam-group-info">
                      <strong>${B(e.name)}</strong>
                      <small>${t} ${t===1?`alumno`:`alumnos`} · Efectivo: <strong>${l(n)}</strong></small>
                    </div>
                    <div class="exam-group-actions">
                      <label class="field">
                        <span>Intentos</span>
                        <input type="number" min="0" max="999" step="1" data-group-attempts-value="${B(e.id)}" value="${Math.max(0,Number(e.max_attempts)||0)}" inputmode="numeric">
                      </label>
                      <button class="btn ghost" type="button" data-save-group-attempts="${B(e.id)}">Guardar</button>
                    </div>
                  </div>
                `}).join(``)}
            </div>
          `:`<p class="empty-state">Todavía no hay grupos que configurar.</p>`}
        </div>
      </div>
    </article>

    <article class="card wide lec-draft-card">
      <div class="exam-card-head">
        <div class="exam-card-identity">
          <span class="exam-card-icon lec-draft-icon" aria-hidden="true">📖</span>
          <div>
            <span class="card-label">Borrador · Segundo examen de Español</span>
            <h2>Lectura y comprensión</h2>
          </div>
        </div>
        <div class="exam-card-pills">
          <span class="pill violet">5 lecturas largas</span>
          <span class="pill info">30 preguntas</span>
          <span class="pill pill-amber">En preparación</span>
        </div>
      </div>
      <p class="muted">Un cuento, un texto de divulgación, un artículo de opinión, una crónica y un texto cultural, con 6 preguntas por lectura. Cada reactivo incluye su clave y explicación para revisión docente.</p>
      <div class="exam-facts">
        <div><strong>5</strong><small>lecturas completas</small></div>
        <div><strong>30</strong><small>preguntas con clave</small></div>
        <div><strong>60</strong><small>minutos sugeridos</small></div>
      </div>
      <div class="row exam-card-actions">
        <div class="exam-attempts-note">
          <strong>Listo para revisión</strong>
          <small>Cuando se apruebe, se integra al banco de preguntas con la misma política de intentos y modo supervisado.</small>
        </div>
        <div class="exam-card-buttons">
          <a class="btn primary" href="./lectura-examen.html" target="_blank" rel="noopener">Abrir borrador →</a>
        </div>
      </div>
    </article>

    <article class="card wide exam-results-card">
      <div class="card-heading card-heading-center">
        <div>
          <span class="card-label">Detalle</span>
          <h2>Resultados por alumno</h2>
        </div>
        <span class="pill ${t.length?``:`pill-amber`}">${t.length} ${t.length===1?`sesión`:`sesiones`}</span>
      </div>
      ${t.length?`
        <div class="exam-result-list">
          ${t.map(e=>{let t=e.status===`completed`,n=Number(e.score);return`
              <div class="exam-result-row">
                <span class="exam-result-icon ${t?`done`:`pending`}" aria-hidden="true">${t?`🎓`:`⏳`}</span>
                <div class="exam-result-copy">
                  <strong>${B(e.student_name||`Alumno`)}</strong>
                  <small>
                    <span class="student-code">${B(e.student_code||`—`)}</span>
                    · ${B(e.group_name||`Sin grupo`)}
                    · ${t?`${Number(e.correct_answers)}/${Number(e.total_questions)} aciertos`:`${Number(e.answered_questions||0)} respondidas`}
                    · ⏱ ${d(e.duration_ms)}
                    · ${B(u(e.started_at))}
                  </small>
                </div>
                <span class="pill ${t?`success`:`pill-amber`}">${t&&Number.isFinite(n)?`${n.toFixed(2)} %`:`En curso`}</span>
              </div>
            `}).join(``)}
        </div>
      `:`<p class="empty-state">Todavía no hay sesiones del examen. Cuando un alumno lo conteste, el resultado aparecerá aquí con aciertos, tiempo y puntaje.</p>`}
    </article>

    <article class="card wide exam-vocational">
      <span class="exam-vocational-icon" aria-hidden="true">🧭</span>
      <div>
        <span class="card-label">Orientación vocacional</span>
        <h2>Test oficial y taller ampliado</h2>
        <p class="muted">El test vocacional oficial se consulta en la ficha de cada alumno, dentro de la pestaña <strong>Alumnos</strong>. El taller ampliado vive en su propia página, <a href="./vocacional.html">Taller vocacional →</a>; sus respuestas (RIASEC y checklist) permanecen en el dispositivo de quien lo usa y no se guardan en la base.</p>
        <a class="btn ghost" href="./vocacional.html">Abrir taller vocacional →</a>
      </div>
    </article>
  `}function Jt(e){let t=e.groups||[],n=e.kind===`admin`;return`
    <article class="card wide create-student-card">
      <div class="card-heading">
        <div><span class="card-label">Alta</span><h2>Nuevo alumno</h2></div>
        <span class="pill">Cuenta directa</span>
      </div>
      <p class="dash-hint">Crea el acceso del alumno con una contraseña temporal. Podrá cambiarla al entrar.</p>
      <form class="form form-grid" ${n?`id="admin-create-student-form"`:``} ${n?``:`data-create-student-group="${B(t[0]?.id||``)}"`}>
        ${n?`
          <label class="field">
            <span>Grupo</span>
            <select name="group_id" data-admin-groups required>
              <option value="">Selecciona un grupo…</option>
              ${t.map(e=>`
                <option value="${B(e.id)}">${B(e.name)}${e.teacher_name?` · ${B(e.teacher_name)}`:``}</option>
              `).join(``)}
            </select>
          </label>
        `:``}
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
          <input name="password" type="text" autocomplete="off" minlength="12" required>
        </label>
        <div class="row form-grid-actions">
          <button class="btn primary" type="submit">Dar de alta</button>
        </div>
        <div class="create-student-result" data-create-result="${n?`admin`:`teacher`}"></div>
      </form>

      <details class="admin-details" ${L.studentInvitation?`open`:``}>
        <summary>Invitar alumno (elige su propia contraseña)</summary>
        <p class="hint">Crea la cuenta y genera un enlace de un solo uso para que el alumno establezca su contraseña. Entrégalo por un canal seguro: vence en 72 h y no se puede reutilizar.</p>
        <form class="form form-grid" data-invite-student-form data-invite-group-default="${B(t[0]?.id||``)}">
          ${n?`
            <label class="field">
              <span>Grupo</span>
              <select name="group_id" data-invite-groups required>
                <option value="">Selecciona un grupo…</option>
                ${t.map(e=>`
                  <option value="${B(e.id)}">${B(e.name)}${e.teacher_name?` · ${B(e.teacher_name)}`:``}</option>
                `).join(``)}
              </select>
            </label>
          `:``}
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

      ${Yt(L.studentInvitation)}
    </article>
  `}function Yt(e){return e?`
    <div class="answer-box correct" data-student-invitation>
      <strong>Invitación para ${B(e.fullName)}</strong>
      <p>Comparte este enlace con el alumno o su tutor. Vence en 72 h y solo funciona una vez.</p>
      <label class="field">
        <span>Enlace de invitación</span>
        <input readonly value="${B(e.redeemUrl)}" data-invitation-url>
      </label>
      <div class="row">
        <button class="btn ghost" type="button" data-copy-invitation>Copiar enlace</button>
        <button class="btn ghost" type="button" data-dismiss-invitation>Ocultar</button>
      </div>
      <p><small>Usuario: ${B(e.username)} · Matrícula: ${B(e.studentCode)} · Vence: ${B(e.expiresAtLabel)}</small></p>
    </div>
  `:``}function Xt(e,t){let n=(e.publishedUnits||[]).find(e=>e.id===t);return n?.versions?.length?n.versions[0].id:``}function Zt(e){let t=e.board||[],n=e.groups||[],r=n.some(e=>e.id===L.subjectsGroupId)?L.subjectsGroupId:n[0]?.id||null,i=e.students||[],a=new Map;for(let t of e.assignments||[])t.group_id===r&&(a.has(t.unit_id)||a.set(t.unit_id,t));let o=e.terms||[],s=t.reduce((e,t)=>e+(t.units||[]).length,0),c=t.reduce((e,t)=>e+(t.assessments||[]).length,0),l=n.find(e=>e.id===r);return t.length?`
    <div class="section-title">
      <div>
        <span class="card-label">Materias</span>
        <h2>Unidades, exámenes y calificaciones</h2>
      </div>
      <div class="section-title-actions subjects-actions">
        ${n.length>1?`
          <label class="field inline-field subject-group-picker">
            <span>Grupo</span>
            <select data-subjects-group aria-label="Seleccionar grupo">
              ${n.map(e=>`<option value="${B(e.id)}" ${e.id===r?`selected`:``}>${B(e.name)}</option>`).join(``)}
            </select>
          </label>
        `:l?`<span class="pill">${B(l.name)}</span>`:``}
        <span class="pill info">${t.length} materias</span>
        <span class="pill">${s} unidades</span>
        <span class="pill">${c} evaluaciones</span>
      </div>
    </div>

    <div class="subject-board">
      ${t.map(t=>{let n=t.units||[],s=t.assessments||[],c=L.collapsedSubjects.has(t.id),l=t.color||`#5b8cff`,u=String(t.name||`M`).trim().slice(0,1).toUpperCase();return`
          <article class="board-subject ${c?`collapsed`:``}" style="--subject-color: ${B(l)}; border-left: 5px solid ${B(l)}">
            <button class="board-head subject-toggle" type="button" data-subject-toggle="${B(t.id)}" aria-expanded="${c?`false`:`true`}" title="${c?`Mostrar`:`Ocultar`} ${B(t.name)}">
              <span class="chev" aria-hidden="true">▾</span>
              <span class="subject-avatar" style="--subject-color: ${B(l)}" aria-hidden="true">${B(u)}</span>
              <span class="subject-identity">
                <span class="subject-name">${B(t.name)}</span>
                <span class="subject-meta">${n.length} ${n.length===1?`unidad`:`unidades`} · ${s.length} ${s.length===1?`evaluación`:`evaluaciones`}</span>
              </span>
              <span class="subject-head-pills">
                <span class="pill">${n.length} unidades</span>
                <span class="pill info">${s.length} evaluaciones</span>
              </span>
            </button>

            <div class="board-body" data-subject-body="${B(t.id)}">
              <section class="subject-block">
                <div class="subject-block-head">
                  <span class="card-label">Unidades (orden del curso)</span>
                  <span class="pill">${n.length}</span>
                </div>
                <div class="unit-list">
                  ${n.map(t=>{let n=a.get(t.id),o=t.students||[],s=i.filter(e=>e.group_id===r),c=(n?.overrides||[]).filter(e=>e.status===`closed`).length,l=Math.max(0,s.length-c),u=Xt(e,t.id);return`
                      <div class="board-unit">
                        <span class="unit-number">U${String(t.num).padStart(2,`0`)}</span>
                        <div class="unit-main">
                          <strong>${B(t.title)}</strong>
                          <small>${t.estimated?`⏱ ${t.estimated} min`:`Sin duración estimada`}</small>
                        </div>
                        <div class="unit-actions">
                          ${n&&n.status===`active`?`<span class="pill success">Activa</span>
                               <span class="pill">${l}/${s.length} alumnos</span>
                               <button class="btn-mini" data-manage-assignment="${B(n.id)}" data-unit-group="${B(r)}">Alumnos</button>
                               <button class="btn-mini danger" data-close-assignment="${B(n.id)}">Cerrar</button>`:n&&n.status===`closed`?`<span class="pill pill-red">Cerrada</span>
                                 <button class="btn-mini" data-reopen-assignment="${B(n.id)}">Reabrir</button>`:r?`<button class="btn-mini primary" data-activate-unit="${B(t.id)}:${B(u)}" data-unit-group="${B(r)}">Activar</button>`:`<span class="pill">Sin activar</span>`}
                        </div>
                        <div class="unit-students">
                          ${o.length?o.map(e=>`
                            <span class="student-chip ${e.status===`completed`||e.status===`mastered`?`done`:e.status===`in_progress`?`progress`:`todo`}">
                              ${B(e.name||e.code)} ${e.status===`completed`||e.status===`mastered`?`✓`:e.status===`in_progress`?`…`:`·`}${e.accuracy==null?``:` ${Math.round(e.accuracy)}%`}
                            </span>
                          `).join(``):`<span class="subject-meta">Sin avance registrado</span>`}
                        </div>
                      </div>
                    `}).join(``)||`<p class="subject-empty">Esta materia todavía no tiene unidades publicadas.</p>`}
                </div>
              </section>

              <section class="subject-block">
                <div class="subject-block-head">
                  <span class="card-label">Exámenes y tareas</span>
                  <span class="pill">${s.length}</span>
                </div>
                ${s.length?`
                  <div class="assessment-list">
                    ${s.map(e=>`
                      <div class="assessment-box" data-assessment-box="${B(e.id)}">
                        <div class="assessment-head">
                          <div>
                            <strong>${B(e.title)}</strong>
                            <div class="assessment-meta">${B(Oe[e.type]||e.type)} · sobre ${e.max} · ${B(e.date?q(String(e.date).slice(0,10)):`sin fecha`)}</div>
                          </div>
                          <button class="btn-mini" data-toggle-grades="${B(e.id)}">Calificar</button>
                        </div>
                        <div class="grades-editor hidden" data-grades-editor="${B(e.id)}">
                          <div class="grades-editor-head"><span>Alumno</span><span>Nota</span><span></span></div>
                          ${i.map(t=>{let n=(e.grades||[]).find(e=>e.student===t.student_code);return`
                              <div class="grade-row">
                                <span>${B(t.full_name)}</span>
                                <input type="number" step="0.1" min="0" max="${B(e.max)}" value="${n?B(n.score??``):``}" data-grade-student="${B(t.id)}" placeholder="—">
                                <button class="btn-mini primary" data-save-grade="${B(e.id)}" data-student="${B(t.id)}">Guardar</button>
                              </div>
                            `}).join(``)}
                        </div>
                      </div>
                    `).join(``)}
                  </div>
                `:`<p class="subject-empty">Sin exámenes ni tareas en esta materia.</p>`}

                ${r?`
                  <details class="admin-details assessment-create">
                    <summary>+ Nueva evaluación (examen, tarea, proyecto…)</summary>
                    <form class="form form-grid" data-create-assessment="${B(t.id)}" data-group="${B(r)}">
                      <label class="field field-wide"><span>Nombre</span><input name="name" required placeholder="Examen parcial 1"></label>
                      <label class="field">
                        <span>Tipo</span>
                        <select name="type">
                          ${Object.entries(Oe).map(([e,t])=>`<option value="${e}">${B(t)}</option>`).join(``)}
                        </select>
                      </label>
                      <label class="field"><span>Puntaje máximo</span><input name="max_score" type="number" step="0.1" value="10" required></label>
                      <label class="field"><span>Fecha</span><input name="assessment_date" type="date"></label>
                      <label class="field"><span>Trimestre</span>
                        <select name="term_id">${o.map(e=>`<option value="${B(e.id)}">${B(e.name)}</option>`).join(``)}</select>
                      </label>
                      <div class="row form-grid-actions">
                        <button class="btn primary" type="submit">Crear evaluación</button>
                      </div>
                    </form>
                  </details>
                `:``}
              </section>
            </div>
          </article>
        `}).join(``)}
    </div>
  `:`
      <div class="section-title"><div><span class="card-label">Materias</span><h2>Contenido</h2></div></div>
      <article class="card wide"><p class="empty-state">Aún no hay materias activas con contenido.</p></article>
    `}function Qt(e){let t=e.groups||[],n=e.students||[];return t.length?`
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
      ${t.map(e=>{let t=n.filter(t=>t.group_id===e.id);return`
          <article class="card wide attendance-group-card">
            <div class="attendance-group-head">
              <div class="attendance-group-identity">
                <span class="attendance-group-avatar" aria-hidden="true">${B(String(e.name||`G`).trim().slice(0,1).toUpperCase())}</span>
                <div class="attendance-group-copy">
                  <span class="card-label">Grupo</span>
                  <h2>${B(e.name)}</h2>
                  <small data-attendance-group-meta="${B(e.id)}">${t.length} ${t.length===1?`alumno`:`alumnos`} · Cargando historial…</small>
                </div>
              </div>
              <div class="attendance-group-actions">
                <button class="btn primary att-open-btn" type="button" data-attendance-open="${B(e.id)}">Tomar asistencia</button>
                <button class="btn ghost att-history-btn" type="button" data-history-open="${B(e.id)}">Ver historial</button>
              </div>
            </div>
            <div class="attendance-group-summary" data-attendance-group-summary="${B(e.id)}">
              <span class="pill">${t.length} ${t.length===1?`alumno`:`alumnos`}</span>
            </div>
            <div class="attendance-area hidden" data-attendance-area="${B(e.id)}"></div>
            <div class="attendance-history hidden" data-history-box="${B(e.id)}"></div>
          </article>
        `}).join(``)}
    </div>
  `:`
      <div class="section-title"><div><span class="card-label">Asistencia</span><h2>Grupos</h2></div></div>
      <article class="card wide"><p class="empty-state">No tienes grupos asignados.</p></article>
    `}async function $t(){let e=L.dashboard;if(!e||L.staffTab!==`asistencia`)return;let t=e.groups||[],n=e.students||[],i=t.map(e=>e.id);if(!i.length)return;let a=()=>({present:0,late:0,excused:0,absent:0,total:0});try{let{data:e,error:o}=await r.from(`attendance_sessions`).select(`id,group_id,session_date`).in(`group_id`,i).order(`session_date`,{ascending:!1}).limit(2e3);if(o)throw o;let s=new Map,c=new Map,l=new Map;for(let t of e||[]){s.set(t.id,t.group_id),c.set(t.group_id,(c.get(t.group_id)||0)+1);let e=l.get(t.group_id);(!e||String(t.session_date)>String(e))&&l.set(t.group_id,t.session_date)}let u=new Map(i.map(e=>[e,a()])),d=[...s.keys()];if(d.length){let{data:e,error:t}=await r.from(`attendance`).select(`session_id,status`).in(`session_id`,d);if(t)throw t;for(let t of e||[]){let e=s.get(t.session_id),n=u.get(e);n&&n[t.status]!=null&&(n[t.status]+=1,n.total+=1)}}if(L.staffTab!==`asistencia`)return;let f=(e,t)=>new Map([...R.querySelectorAll(e)].map(e=>[e.dataset[t],e])),p=f(`[data-attendance-group-meta]`,`attendanceGroupMeta`),m=f(`[data-attendance-group-summary]`,`attendanceGroupSummary`),h=e=>e.total?Math.round((e.present+e.late)*100/e.total):null,g=a(),_=0;for(let e of t){let t=u.get(e.id)||a(),r=n.filter(t=>t.group_id===e.id),i=c.get(e.id)||0,o=l.get(e.id),s=h(t);_+=i,g.present+=t.present,g.late+=t.late,g.excused+=t.excused,g.absent+=t.absent,g.total+=t.total;let d=p.get(e.id);d&&(d.textContent=`${r.length} ${r.length===1?`alumno`:`alumnos`} · ${i} ${i===1?`sesión`:`sesiones`}${o?` · Última: ${q(String(o).slice(0,10))}`:` · Sin registros`}`);let f=m.get(e.id);f&&(f.innerHTML=s===null?`<span class="pill">Sin registros todavía</span>`:`
            <span class="pill ${s>=80?`success`:s>=60?`warning`:`danger`}">📊 ${s}% asistencia</span>
            <span class="pill pill-green">✅ ${t.present} presentes</span>
            <span class="pill pill-amber">⏰ ${t.late} tarde</span>
            <span class="pill pill-blue">✳️ ${t.excused} justificadas</span>
            <span class="pill pill-red">❌ ${t.absent} faltas</span>
          `)}let v=(e,t)=>{let n=R.querySelector(e);n&&(n.textContent=t)},y=h(g);v(`[data-attendance-global-rate]`,y===null?`—`:`${y}%`),v(`[data-attendance-global-absent]`,String(g.absent)),v(`[data-attendance-global-excused]`,String(g.excused)),v(`[data-attendance-global-sessions]`,String(_))}catch{}}var en={semanal:`Semanal`,quincenal:`Quincenal`,mensual:`Mensual`,contado:`Contado`,beca:`Beca`,otro:`Otro`},tn={efectivo:`Efectivo`,transferencia:`Transferencia`,tarjeta:`Tarjeta`,otro:`Otro`};function nn(e,t){return(t||[]).filter(t=>t.student_id===e&&t.status!==`voided`)}function rn(e,t){return nn(e,t).reduce((e,t)=>e+Number(t.amount||0),0)}function an(e,t){return nn(e,t).slice().sort((e,t)=>String(t.paid_at).localeCompare(String(e.paid_at)))[0]||null}function Y(e){return Number(e||0).toLocaleString(`es-MX`,{style:`currency`,currency:`MXN`})}function X(e){return e.toISOString().slice(0,10)}function on(e,t){if(![`semanal`,`quincenal`,`mensual`].includes(e))return null;let n=new Date(`${t||X(new Date)}T00:00:00Z`);if(Number.isNaN(n.getTime()))return null;let r=n.getUTCFullYear(),i=n.getUTCMonth();if(e===`mensual`)return{start:X(new Date(Date.UTC(r,i,1))),end:X(new Date(Date.UTC(r,i+1,0)))};if(e===`quincenal`)return n.getUTCDate()<=15?{start:X(new Date(Date.UTC(r,i,1))),end:X(new Date(Date.UTC(r,i,15)))}:{start:X(new Date(Date.UTC(r,i,16))),end:X(new Date(Date.UTC(r,i+1,0)))};let a=(n.getUTCDay()+6)%7,o=new Date(Date.UTC(r,i,n.getUTCDate()-a)),s=new Date(Date.UTC(o.getUTCFullYear(),o.getUTCMonth(),o.getUTCDate()+6));return{start:X(o),end:X(s)}}function sn(e){return e===`voided`?`Anulado`:e===`partial`?`Parcial`:`Pagado`}function cn(e){return{"al corriente":`Al corriente`,parcial:`Pago parcial`,pendiente:`Pendiente`,vencido:`Vencido`,beca:`Beca`,manual:`Plan manual`,"sin cuota":`Sin cuota`}[e]||`Pendiente`}function ln(e){let t=e.students||[],n=e.billingByStudent||new Map,r=e.billingStatusByStudent||new Map,i=e.payments||[],a=Math.max(1,Math.ceil(i.length/Te)),o=Math.min(Math.max(1,L.paymentsPage),a),s=i.slice((o-1)*Te,o*Te),c=new Date,l=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,`0`)}`,u=i.filter(e=>e.status!==`voided`),d=i.length-u.length,f=u.filter(e=>String(e.paid_at||``).slice(0,7)===l),p=f.reduce((e,t)=>e+Number(t.amount||0),0),m=u.reduce((e,t)=>e+Number(t.amount||0),0),h=t.filter(e=>n.has(e.id)).length;return`
    <div class="section-title">
      <div>
        <span class="card-label">Finanzas</span>
        <h2>Pagos y planes por alumno</h2>
      </div>
      <span class="pill">${t.length} ${t.length===1?`alumno`:`alumnos`}</span>
    </div>

    <div class="pay-summary">
      <article class="card pay-stat pay-stat-violet">
        <span class="pay-stat-icon" aria-hidden="true">📅</span>
        <div>
          <span class="card-label">Este mes (${c.toLocaleDateString(`es-MX`,{month:`short`})})</span>
          <h2>${Y(p)}</h2>
          <p class="muted">${f.length} ${f.length===1?`pago`:`pagos`} registrados</p>
        </div>
      </article>
      <article class="card pay-stat pay-stat-green">
        <span class="pay-stat-icon" aria-hidden="true">💰</span>
        <div>
          <span class="card-label">Ingresos totales</span>
          <h2>${Y(m)}</h2>
          <p class="muted">${d?`${d} ${d===1?`pago anulado excluido`:`pagos anulados excluidos`}`:`Todo lo registrado en la plataforma`}</p>
        </div>
      </article>
      <article class="card pay-stat pay-stat-blue">
        <span class="pay-stat-icon" aria-hidden="true">🗂️</span>
        <div>
          <span class="card-label">Planes asignados</span>
          <h2>${h}/${t.length}</h2>
          <p class="muted">${[...new Set([...n.values()].map(e=>e.plan))].length} ${[...new Set([...n.values()].map(e=>e.plan))].length===1?`tipo de plan`:`tipos de plan`}</p>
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
      ${t.length?`
        <div class="pay-board">
          ${t.map(e=>{let t=n.get(e.id)||{},a=r.get(e.id)||{},o=t.plan||a.plan||`mensual`,s=rn(e.id,i),c=an(e.id,i),l=(e.full_name||`A`).trim().slice(0,1).toUpperCase(),u=a.period_start?{start:a.period_start,end:a.period_end}:on(o),d=a.balance==null?null:Number(a.balance),f=d==null?`is-none`:d>0?`is-debt`:d<0?`is-credit`:`is-even`,p=d==null?`Sin datos`:d>0?`Por pagar`:d<0?`A favor`:`Al corriente`,m=a.paid==null?null:Number(a.paid),h=c?String(c.paid_at).slice(0,10):a.last_paid_at?String(a.last_paid_at).slice(0,10):null,g=t.fee||a.fee;return`
              <article class="pay-card">
                <div class="pay-card-head">
                  <span class="pay-avatar" aria-hidden="true">${B(l)}</span>
                  <div class="pay-who">
                    <strong>${B(e.full_name)}</strong>
                    <small>${B(e.student_code||``)}${e.group_name?` · ${B(e.group_name)}`:``}</small>
                  </div>
                  <span class="pill ${n.has(e.id)?``:`pill-amber`}">${n.has(e.id)?B(en[o]||o):`Sin plan`}</span>
                </div>
                <p class="pay-card-period">📆 Periodo: ${u&&u.start?`${B(q(u.start))} – ${B(q(u.end))}`:`Sin periodo definido`}</p>
                <div class="pay-balance ${f}">
                  <div>
                    <span class="card-label">Saldo</span>
                    <strong>${d==null?`—`:Y(Math.abs(d))}</strong>
                  </div>
                  <span class="pay-balance-tag">${p}</span>
                </div>
                <div class="pay-card-body">
                  <div class="pay-metric">
                    <span class="card-label">Cuota</span>
                    <strong>${g?Y(g):`—`}</strong>
                  </div>
                  <div class="pay-metric">
                    <span class="card-label">${m==null?`Pagado acumulado`:`Pagado en el periodo`}</span>
                    <strong class="${(m??s)>0?`pay-good`:``}">${Y(m??s)}</strong>
                  </div>
                  <div class="pay-metric">
                    <span class="card-label">Estado</span>
                    <strong class="${a.status===`al corriente`||a.status===`beca`?`pay-good`:`pay-last`}">${B(cn(a.status))}</strong>
                  </div>
                  <div class="pay-metric">
                    <span class="card-label">Último pago</span>
                    <strong class="pay-last">${h?B(q(h)):`—`}</strong>
                  </div>
                </div>
                <p class="pay-card-history">Total histórico registrado: ${Y(s)}</p>
                <div class="pay-card-actions">
                  <button class="btn primary" data-open-pay-dialog="${B(e.id)}" data-pay-mode="payment">💵 Registrar pago</button>
                  <button class="btn ghost" data-open-pay-dialog="${B(e.id)}" data-pay-mode="plan">⚙️ Plan</button>
                </div>
              </article>
            `}).join(``)}
        </div>
      `:`<p class="empty-state">Todavía no hay alumnos en tus grupos.</p>`}
    </article>

    <article class="card wide">
      <div class="card-heading">
        <div>
          <span class="card-label">Historial</span>
          <h2>Últimos pagos registrados</h2>
        </div>
      </div>
      ${i.length?`
        ${Yn({total:i.length,page:o,target:`payments`})}
        <ul class="data-list pay-list">
          ${s.map(e=>`
              <li>
                <div>
                  <strong>${B(t.find(t=>t.id===e.student_id)?.full_name||`Alumno`)}${e.receipt_no?` · ${B(e.receipt_no)}`:``}</strong>
                  <small>${B(q(String(e.paid_at).slice(0,10)))} · ${B(tn[e.method]||e.method)}${e.period_start?` · ${B(q(e.period_start))}–${B(q(e.period_end))}`:e.period?` · ${B(e.period)}`:``}${e.status===`voided`&&e.void_reason?` · Motivo: ${B(e.void_reason)}`:``}</small>
                </div>
                <div class="pay-history-actions">
                  <span class="pill ${e.status===`voided`?`pill-amber`:`success`}">${Y(e.amount)} · ${B(sn(e.status))}</span>
                  <button class="btn ghost" data-receipt-payment="${B(e.id)}" aria-label="Descargar recibo ${B(e.receipt_no||e.id)}">Recibo</button>
                  ${e.status===`voided`?``:`<button class="btn ghost" data-void-payment="${B(e.id)}">Anular</button>`}
                </div>
              </li>
            `).join(``)}
        </ul>
      `:`<p class="empty-state">Aún no hay pagos registrados. Usa "Registrar pago" en cada alumno.</p>`}
    </article>
  `}function un(){let e=L.payDialog;if(!e)return``;let t=L.dashboard,n=(t?.students||[]).find(t=>t.id===e.studentId),r=(t?.billingByStudent||new Map).get(e.studentId)||{},i=new Date().toISOString().slice(0,10),a=(n?.full_name||`A`).trim().slice(0,1).toUpperCase(),o=e.mode===`plan`;return`
    <div class="unit-assign-overlay" data-pay-overlay>
      <section class="unit-assign-dialog pay-dialog" role="dialog" aria-modal="true" aria-labelledby="pay-title">
        <button type="button" class="ficha-close" data-pay-close aria-label="Cerrar">✕</button>

        <header class="pay-dialog-head">
          <span class="pay-avatar pay-avatar-lg" aria-hidden="true">${B(a)}</span>
          <div class="pay-who">
            <span class="card-label">${o?`Plan de pago`:`Registrar pago`}</span>
            <h2 id="pay-title">${B(n?.full_name||`Alumno`)}</h2>
            <p class="muted">${B(n?.student_code||``)}${n?.group_name?` · ${B(n.group_name)}`:``}${!o&&r.plan?` · Plan ${B(en[r.plan]||r.plan)}`:``}</p>
          </div>
        </header>

        <form class="form pay-form" data-pay-form>
          ${o?`
            <div class="pay-plan-grid">
              ${Object.entries(en).map(([e,t])=>`
                <button type="button" class="pay-plan-option ${(r.plan||`mensual`)===e?`selected`:``}" data-pay-plan="${e}">
                  ${B(t)}
                </button>
              `).join(``)}
              <input type="hidden" name="plan" value="${B(r.plan||`mensual`)}">
            </div>
            <label class="field">
              <span>Cuota por periodo (pesos)</span>
              <input name="fee" type="number" min="0" step="0.01" value="${r.fee??``}" placeholder="ej. 250">
            </label>
            <label class="field">
              <span>Notas (opcional)</span>
              <textarea name="notes" placeholder="ej. beca del 20%, incluye material…">${B(r.notes||``)}</textarea>
            </label>
          `:`
            <label class="field">
              <span>Monto (pesos)</span>
              <div class="pay-amount-wrap">
                <span class="pay-currency">$</span>
                <input name="amount" type="number" min="1" step="0.01" required placeholder="0.00">
              </div>
            </label>
            <label class="field">
              <span>Fecha del pago</span>
              <input name="paid_at" type="date" required value="${i}">
            </label>
            <div class="field">
              <span>Método</span>
              <div class="pay-method-grid">
                ${Object.entries(tn).map(([e,t],n)=>`
                  <button type="button" class="pay-method-option ${n===0?`selected`:``}" data-pay-method="${e}">
                    ${B(t)}
                  </button>
                `).join(``)}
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
            <button type="submit" class="btn primary">${o?`Guardar plan`:`Registrar pago`}</button>
          </footer>
        </form>
      </section>
    </div>
  `}function dn(e,t){L.payDialog={studentId:e,mode:t,escHandler:null},fn()}function fn(){document.querySelectorAll(`[data-pay-overlay]`).forEach(e=>e.remove()),L.payDialog?.escHandler&&(L.payDialog.escHandler(),L.payDialog.escHandler=null);let e=un();if(!e){document.body.classList.remove(`unit-assign-open`);return}document.body.insertAdjacentHTML(`beforeend`,e),document.body.classList.add(`unit-assign-open`);let t=document.querySelector(`[data-pay-overlay]`),n=()=>pn();t.querySelectorAll(`[data-pay-close]`).forEach(e=>{e.addEventListener(`click`,n)}),t.addEventListener(`click`,e=>{e.target===t&&n()}),L.payDialog.escHandler=Ve(t,n);let r=t.querySelector(`[data-pay-form]`);r&&r.addEventListener(`submit`,e=>gn(e,r)),t.querySelectorAll(`[data-pay-method]`).forEach(e=>{e.addEventListener(`click`,()=>{t.querySelectorAll(`[data-pay-method]`).forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`);let n=r?.querySelector(`input[name="method"]`);n&&(n.value=e.dataset.payMethod)})}),t.querySelectorAll(`[data-pay-plan]`).forEach(e=>{e.addEventListener(`click`,()=>{t.querySelectorAll(`[data-pay-plan]`).forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`);let n=r?.querySelector(`input[name="plan"]`);n&&(n.value=e.dataset.payPlan)})}),requestAnimationFrame(()=>{t.querySelector(`[data-pay-close]`)?.focus()})}function pn(){L.payDialog?.escHandler&&L.payDialog.escHandler(),L.payDialog=null,document.querySelectorAll(`[data-pay-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`unit-assign-open`)}async function mn(e){let t=e.dataset.voidPayment;if(!t||e.disabled)return;let n=window.prompt(`Motivo de la anulación (mínimo 3 caracteres):`,``);if(n===null)return;let i=n.trim();if(i.length<3){V(`Escribe un motivo de al menos 3 caracteres para anular el pago.`);return}e.disabled=!0,e.textContent=`Anulando…`;let{error:a}=await r.rpc(`app_void_payment`,{p_payment_id:t,p_reason:i});a?(V(a.message||`No se pudo anular el pago.`),e.disabled=!1,e.textContent=`Anular`):(H(`Pago anulado. El historial conserva el registro y el motivo.`),await G(L.profile))}function hn(e){let t=(L.dashboard?.payments||[]).find(t=>t.id===e);if(!t){V(`No se encontró el pago para generar el recibo.`);return}let n=(L.dashboard?.students||[]).find(e=>e.id===t.student_id),r=(L.dashboard?.billingByStudent||new Map).get(t.student_id)||{};v({id:t.id,receipt_no:t.receipt_no,paid_at:q(String(t.paid_at||``).slice(0,10)),amount:Y(t.amount),method:tn[t.method]||t.method||`—`,period_start:t.period_start?q(t.period_start):``,period_end:t.period_end?q(t.period_end):``,period:t.period,status:t.status,student_name:n?.full_name||`Alumno`,student_code:n?.student_code||``,group_name:n?.group_name||``,plan:en[r.plan]||r.plan||``,void_reason:t.void_reason||``}),H(t.status===`voided`?`Recibo descargado. El documento marca el pago como anulado.`:`Recibo descargado.`)}async function gn(e,t){e.preventDefault();let n=L.payDialog;if(!n)return;let i=new FormData(t),a=t.querySelector(`button[type="submit"]`),o=t.querySelector(`[data-pay-error]`);a&&(a.disabled=!0);try{if(n.mode===`plan`){let e=String(i.get(`fee`)||``).trim(),{error:t}=await r.from(`student_billing`).upsert({student_id:n.studentId,plan:String(i.get(`plan`)||`mensual`),fee:e?Number(e):null,notes:String(i.get(`notes`)||``).trim()||null,updated_by:L.profile?.id??null,updated_at:new Date().toISOString()},{onConflict:`student_id`});if(t)throw t;pn(),H(`Plan de pago guardado.`)}else{let e=Number(i.get(`amount`));if(!e||e<=0)throw Error(`Escribe un monto válido.`);let t=String(i.get(`paid_at`)||X(new Date)),a=on(((L.dashboard?.billingByStudent||new Map).get(n.studentId)||{}).plan||`mensual`,t),{error:o}=await r.from(`payments`).insert({student_id:n.studentId,amount:e,paid_at:t,method:String(i.get(`method`)||`efectivo`),period:String(i.get(`period`)||``).trim()||null,notes:String(i.get(`notes`)||``).trim()||null,period_start:a?.start||null,period_end:a?.end||null,idempotency_key:crypto.randomUUID(),recorded_by:L.profile?.id??null});if(o)throw o.code===`23505`||/duplicad|idéntico/i.test(o.message||``)?Error(`Ya existe un pago idéntico para ese periodo. Revisa el historial antes de registrarlo otra vez.`):o;pn(),H(`Pago registrado con folio.`)}await G(L.profile)}catch(e){a&&(a.disabled=!1),o&&(o.hidden=!1,o.textContent=e?.message||`No se pudo guardar.`)}}function _n(e){let t=e.tasks||[],n=e.groups||[],r=e.board||[],i=e.publishedUnits||e.units||[],a={pending:`Pendiente`,submitted:`Entregada`,late:`Tarde`},o=e=>{if(!e.due_at)return`Sin fecha`;let t=new Date(e.due_at),n=t.getTime()<Date.now()&&(e.submissions||[]).some(e=>e.status===`pending`),r=t.toLocaleDateString(`es-MX`,{day:`2-digit`,month:`short`});return n?`Venció ${r}`:`Entrega ${r}`},s={submissions:0,delivered:0,pending:0};for(let e of t){let t=e.submissions||[];s.submissions+=t.length,s.delivered+=t.filter(e=>e.status===`submitted`||e.status===`late`).length}s.pending=Math.max(0,s.submissions-s.delivered);let c=s.submissions?Math.round(s.delivered*100/s.submissions):null;return`
    <div class="section-title">
      <div>
        <span class="card-label">Tareas</span>
        <h2>Asignar, revisar y calificar</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill ${t.length?`info`:``}">${t.length} ${t.length===1?`tarea activa`:`tareas activas`}</span>
      </div>
    </div>

    <div class="dash-stats task-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Tareas activas</span><span class="stat-icon" aria-hidden="true">📝</span></div>
        <div class="stat-num">${t.length}</div>
        <p class="stat-note">Asignadas a tus grupos.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Entregadas</span><span class="stat-icon" aria-hidden="true">✅</span></div>
        <div class="stat-num">${s.delivered}</div>
        <p class="stat-note">A tiempo o con retraso.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Pendientes</span><span class="stat-icon" aria-hidden="true">⏳</span></div>
        <div class="stat-num">${s.pending}</div>
        <p class="stat-note">Sin marcar como entregadas.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Tasa de entrega</span><span class="stat-icon" aria-hidden="true">📈</span></div>
        <div class="stat-num">${c===null?`—`:`${c}%`}</div>
        <p class="stat-note">Sobre ${s.submissions} ${s.submissions===1?`entrega esperada`:`entregas esperadas`}.</p>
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
              ${n.map(e=>`<option value="${B(e.id)}">${B(e.name)}</option>`).join(``)}
            </select>
          </label>
          <label class="field"><span>Materia</span>
            <select name="subject_id" required>
              ${r.map(e=>`<option value="${B(e.id)}">${B(e.name)}</option>`).join(``)}
            </select>
          </label>
          <label class="field"><span>Tipo</span>
            <select name="task_type">
              ${Object.entries(Oe).map(([e,t])=>`<option value="${e}" ${e===`project`?`selected`:``}>${B(t)}</option>`).join(``)}
            </select>
          </label>
          <label class="field"><span>Unidad (opcional)</span>
            <select name="unit_id">
              <option value="">Sin unidad</option>
              ${i.map(e=>`<option value="${B(e.id)}">${B(e.subject_name||e.subject_id||``)} · ${B(e.title)}</option>`).join(``)}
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

    <div class="task-list">
      ${t.length?t.map(e=>{let t=e.submissions||[],n=t.filter(e=>e.status===`submitted`||e.status===`late`).length,r=t.length,i=r?Math.round(n*100/r):0,s=Math.max(0,r-n);return`
          <article class="task-card" data-task-card="${B(e.id)}">
            <div class="task-card-head">
              <div class="task-title-block">
                <span class="task-subject" style="color:${B(e.subject_color||`var(--brand)`)}">${B(e.subject_name||`Materia`)}</span>
                <h3>${B(e.title)}</h3>
                <div class="task-meta">
                  <span class="pill pill-blue">${B(e.group_name||`Grupo`)}</span>
                  <span class="pill ${e.due_at&&new Date(e.due_at)<new Date?`pill-red`:`pill-green`}">${B(o(e))}</span>
                  <span class="pill">${B(e.max_score)} pts</span>
                  ${e.unit_title?`<span class="pill">${B(e.unit_title)}</span>`:``}
                </div>
              </div>
              <div class="task-progress">
                <div class="task-progress-copy">
                  <strong data-task-count="${B(e.id)}">${n}/${r}</strong>
                  <small>${n===1?`entregada`:`entregadas`} · ${s} ${s===1?`pendiente`:`pendientes`}</small>
                </div>
                <div class="task-progress-bar" role="img" aria-label="${i}% de entregas">
                  <span style="width:${i}%"></span>
                </div>
              </div>
            </div>

            ${e.instructions?`<p class="muted task-instructions">${B(e.instructions)}</p>`:``}

            <div class="task-students">
              ${t.length?t.map(t=>{let n=t.status||`pending`;return`
                  <div class="task-student" data-task-row data-task-id="${B(e.id)}" data-student-id="${B(t.student_id)}" data-status="${B(n)}">
                    <div class="attendance-who">
                      <span class="avatar small">${B((t.name||`?`).slice(0,1).toUpperCase())}</span>
                      <div>
                        <strong>${B(t.name)}</strong>
                        <small>${B(t.code)}</small>
                      </div>
                    </div>
                    <div class="status-seg" role="group" aria-label="Entrega de ${B(t.name)}">
                      ${Object.entries(a).map(([e,t])=>`
                        <button class="status-btn ${n===e?`active`:``}" type="button" data-task-status="${e}">${B(t)}</button>
                      `).join(``)}
                    </div>
                    <input class="task-score" type="number" min="0" max="${B(e.max_score)}" step="0.1" value="${t.score??``}" placeholder="Pts" data-task-score aria-label="Puntaje de ${B(t.name)}">
                    <button class="btn-mini primary" type="button" data-save-task-submission>Guardar</button>
                  </div>
                `}).join(``):`<p class="empty-state">Este grupo no tiene alumnos activos.</p>`}
            </div>
          </article>
        `}).join(``):`<article class="card wide"><p class="empty-state">Aún no hay tareas. Crea la primera arriba.</p></article>`}
    </div>
  `}function vn(e){let t=e.activity||[],n=[[`todo`,`Todo`],[`ejercicio`,`Ejercicios`],[`unidad`,`Unidades`],[`tarea`,`Tareas`],[`calificacion`,`Calificaciones`],[`observacion`,`Observaciones`]],r=Object.fromEntries(n.slice(1)),i={ejercicio:0,unidad:0,tarea:0,calificacion:0,observacion:0};for(let e of t)i[e.kind]!=null&&(i[e.kind]+=1);return`
    <div class="section-title">
      <div>
        <span class="card-label">Actividad</span>
        <h2>Registro de actividades</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill">${t.length} ${t.length===1?`evento reciente`:`eventos recientes`}</span>
      </div>
    </div>

    <div class="dash-stats activity-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Ejercicios</span><span class="stat-icon" aria-hidden="true">✏️</span></div>
        <div class="stat-num">${i.ejercicio}</div>
        <p class="stat-note">Intentos correctos e incorrectos.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Unidades</span><span class="stat-icon" aria-hidden="true">🎓</span></div>
        <div class="stat-num">${i.unidad}</div>
        <p class="stat-note">Unidades completadas por alumnos.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Entregas</span><span class="stat-icon" aria-hidden="true">📤</span></div>
        <div class="stat-num">${i.tarea}</div>
        <p class="stat-note">Tareas entregadas o actualizadas.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Calificaciones</span><span class="stat-icon" aria-hidden="true">🏅</span></div>
        <div class="stat-num">${i.calificacion}</div>
        <p class="stat-note">${i.observacion} ${i.observacion===1?`observación registrada`:`observaciones registradas`}.</p>
      </article>
    </div>

    <article class="card wide activity-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Línea de tiempo</span>
          <h2>Movimientos recientes</h2>
        </div>
        <span class="pill">${t.length} ${t.length===1?`evento`:`eventos`}</span>
      </div>

      <div class="activity-filters" data-activity-filters>
        ${n.map(([e,n],r)=>`
          <button class="filter-chip ${r===0?`active`:``}" type="button" data-activity-filter="${e}">
            ${B(n)}
            <span class="filter-count">${e===`todo`?t.length:i[e]??0}</span>
          </button>
        `).join(``)}
      </div>

      <div class="activity-feed" data-activity-feed>
        ${t.length?t.map(e=>`
          <div class="activity-item kind-${B(e.kind)}" data-activity-kind="${B(e.kind)}">
            <span class="activity-emoji" aria-hidden="true">${B(e.emoji||`•`)}</span>
            <div class="activity-body">
              <div class="activity-title-row">
                <strong>${B(e.title||`Actividad`)}</strong>
                <span class="activity-kind">${B(r[e.kind]||e.kind||`Evento`)}</span>
              </div>
              <span>${B(e.detail||``)}</span>
              <small>${B(e.name||``)}${e.student?` · ${B(e.student)}`:``} · ${B(J(e.ts))}</small>
            </div>
          </div>
        `).join(``):`<p class="empty-state">Todavía no hay actividad registrada. En cuanto haya ejercicios, entregas o calificaciones aparecerán aquí.</p>`}
      </div>
    </article>
  `}function yn(e){let t=L.profile,n=Dn(t,`vocational`),r=!!n?.completed_at,i=+!!n?.personality_result;return`
    ${Rt()}

    <div class="section-title">
      <div>
        <span class="card-label">Orientación</span>
        <h2>Taller vocacional</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill ${r?`success`:``}">${r?`Test completado`:`Test pendiente`}</span>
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

    ${n?`
      <article class="card wide vocational-result-card">
        <div class="card-heading">
          <div>
            <span class="card-label">Resultado</span>
            <h2>Test completado</h2>
          </div>
          <small>${B(n.completed_at||``)}</small>
        </div>

        <div class="vocational-result-body">
          <div class="personality-summary">
            <div class="personality-circle ${i>=1?`done`:``}" title="Personalidad completada"></div>
            <span class="pill ${i>=1?`success`:``}">${i>=1?`Completado`:`Pendiente`}</span>
          </div>

          <div class="vocational-results">
            ${i?`<p>${B(n.personality_result||`Sin resultado`)}</p>`:`<p class="empty-state">Aún no hay un resultado de personalidad registrado. Completa el taller para verlo aquí.</p>`}
          </div>
        </div>
      </article>
    `:`
      <article class="card wide">
        <p class="empty-state">Realiza el test vocacional para ver tus resultados aquí. También puedes abrir el taller completo desde el botón de arriba.</p>
      </article>
    `}
  `}function bn(e){let t=e.students||[],n=t.reduce((e,t)=>e+(t.guardians||[]).length,0),r=t.filter(e=>!(e.guardians||[]).length).length,i=t.length?Math.round((t.length-r)*100/t.length):null;return`
    <div class="section-title">
      <div>
        <span class="card-label">Tutores</span>
        <h2>Invitaciones por correo y avisos a tutores</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill ${t.length?`info`:``}">${t.length} ${t.length===1?`alumno`:`alumnos`}</span>
      </div>
    </div>

    <div class="dash-stats tutor-stats">
      <article class="stat-card stat-blue">
        <div class="stat-top"><span class="stat-label">Alumnos</span><span class="stat-icon" aria-hidden="true">👥</span></div>
        <div class="stat-num">${t.length}</div>
        <p class="stat-note">Con expediente activo.</p>
      </article>
      <article class="stat-card stat-green">
        <div class="stat-top"><span class="stat-label">Tutores vinculados</span><span class="stat-icon" aria-hidden="true">🔗</span></div>
        <div class="stat-num">${n}</div>
        <p class="stat-note">Contactos con correo o WhatsApp.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Sin tutor</span><span class="stat-icon" aria-hidden="true">⚠️</span></div>
        <div class="stat-num">${r}</div>
        <p class="stat-note">${r===1?`Alumno pendiente de invitar.`:`Alumnos pendientes de invitar.`}</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Cobertura</span><span class="stat-icon" aria-hidden="true">📊</span></div>
        <div class="stat-num">${i===null?`—`:`${i}%`}</div>
        <p class="stat-note">Alumnos con al menos un tutor.</p>
      </article>
    </div>

    <article class="card wide tutor-card">
      <div class="card-heading">
        <div><span class="card-label">Alumnos</span><h2>Vínculos con tutores</h2></div>
        <span class="pill">${n} ${n===1?`vínculo`:`vínculos`}</span>
      </div>
      ${t.length?`
        <div class="tutor-list">
          ${t.map(e=>{let t=e.guardians||[];return`
              <div class="tutor-item">
                <div class="tutor-item-head">
                  <div class="tutor-who">
                    <span class="avatar small">${B((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                    <div class="tutor-who-body">
                      <strong>${B(e.full_name)}</strong>
                      <small><code>${B(e.student_code)}</code> · ${t.length} ${t.length===1?`tutor vinculado`:`tutores vinculados`}</small>
                      <div class="tutor-guardians">
                        ${t.length?t.map(e=>`<span class="tutor-chip">${B(e.full_name||`Tutor`)}${e.relationship?` · ${B(e.relationship)}`:``}</span>`).join(``):`<span class="tutor-chip is-empty">Sin tutor vinculado</span>`}
                      </div>
                    </div>
                  </div>
                  <div class="tutor-actions">
                    <button class="btn ghost" type="button" data-invite-toggle="${B(e.id)}">Invitar tutor</button>
                    <button class="btn ghost" type="button" data-advise-student="${B(e.id)}">Avisar tutor</button>
                    <button class="btn ghost" type="button" data-reissue-invite="${B(e.id)}" data-student-name="${B(e.full_name)}">Enlace de acceso</button>
                  </div>
                </div>

                <form class="form invite-form hidden" data-invite-form="${B(e.id)}" data-student-code="${B(e.student_code)}">
                  <div class="tutor-form-grid">
                    <label class="field"><span>Nombre del tutor</span><input name="full_name" required placeholder="Nombre completo"></label>
                    <label class="field"><span>Teléfono (WhatsApp)</span><input name="phone" type="tel" placeholder="52 1 55 1234 5678"></label>
                    <label class="field"><span>Parentesco (opcional)</span><input name="relationship" placeholder="madre, padre…"></label>
                    <label class="field"><span>Correo (opcional)</span><input name="email" type="email" placeholder="Se genera uno interno si se deja vacío"></label>
                  </div>
                  <div class="tutor-form-actions">
                    <button class="btn primary" type="submit">Crear invitación</button>
                    <button class="btn ghost" type="button" data-invite-cancel="${B(e.id)}">Cancelar</button>
                  </div>
                </form>
                <div class="invite-result hidden" data-invite-result="${B(e.id)}"></div>
                <div class="advise-form hidden" data-advise-form="${B(e.id)}"></div>
              </div>
            `}).join(``)}
        </div>
      `:`<p class="empty-state">No hay alumnos. Da de alta primero.</p>`}
    </article>
  `}var xn={español:`var(--subject-espanol)`,espanol:`var(--subject-espanol)`,"lengua y comunicación":`var(--subject-espanol)`,"habilidad verbal":`var(--subject-verbal)`,"habilidad verbal y escrita":`var(--subject-verbal)`,matemáticas:`var(--subject-matematicas)`,matematicas:`var(--subject-matematicas)`,"habilidad matemática":`var(--subject-habmat)`,"habilidad matematica":`var(--subject-habmat)`};function Sn(e){return xn[String(e||``).trim().toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``)]||`var(--brand)`}var Cn={espanol:`Español`,"habilidad-verbal":`Habilidad Verbal`,matematicas:`Matemáticas`,"habilidad-matematica":`Habilidad Matemática`};function wn(e){let t=String(e||``).trim().toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``);return[`español`,`espanol`,`lengua y comunicación`].includes(t)?`espanol`:t.includes(`habilidad verbal`)?`habilidad-verbal`:[`matemáticas`,`matematicas`].includes(t)?`matematicas`:t.includes(`habilidad matemática`)||t.includes(`habilidad matematica`)?`habilidad-matematica`:t.replace(/\s+/g,`-`)}function Tn(e){let t=new Map([[`all`,e.length]]);for(let n of e){let e=wn(n.unit?.subject_name);t.set(e,(t.get(e)||0)+1)}return[`all`,...Array.from(t.keys()).filter(e=>e!==`all`)].map(e=>{let n=L.subjectFilter===e,r=e===`all`?`Todas`:Cn[e]||e;return`
      <button
        type="button"
        role="tab"
        aria-selected="${n}"
        class="subject-filter-btn ${n?`active`:``}"
        data-subject-filter="${B(e)}"
      >${B(r)} · ${t.get(e)||0}</button>
    `}).join(``)}function En(e){if(!e.student)return`
      <article class="card wide">
        <span class="card-label">Mi espacio</span>
        <h2>Sin expediente de alumno</h2>
        <p>Tu cuenta existe, pero aún no está vinculada a un grupo.</p>
      </article>
    `;let t=L.profile?.full_name||`Alumno`,r=t.split(` `)[0],i=t.trim().slice(0,1).toUpperCase(),a=e.profile||{},o=Number(!!a.personality?.completed_at)+Number(!!a.aptitude?.completed_at),s=e.stats||{},c=Number(s.xp_total)||0,l=Number(s.current_streak)||0,u=Number(s.units_completed)||0,d=e.group?[e.group.name,e.group.level,e.group.schedule].filter(Boolean).join(` · `)||`Grupo sin horario`:`Tu grupo aún no está asignado.`,f=(e,t,n)=>`
    <div class="student-hero-stat">
      <div class="student-hero-stat-label">${e} <span>${B(t)}</span></div>
      <div class="student-hero-stat-value">${B(n)}</div>
    </div>
  `;return`
    <section class="student-hero">
      <div class="student-hero-row">
        <div class="student-hero-copy">
          <span class="kicker">✨ Hola, ${B(r)}</span>
          <h1>Tu camino al bachillerato</h1>
          <p class="muted">${B(d)}</p>
        </div>
        <div class="student-hero-side">
          <div class="student-identity">
            <span class="student-avatar" aria-hidden="true">${B(i)}</span>
            <div class="student-identity-copy">
              <strong>${B(t)}</strong>
              <small>${B(e.student.student_code||`—`)}</small>
            </div>
          </div>
          <div class="student-hero-actions">
            <a class="btn primary" href="#mis-unidades">📚 Continuar curso</a>
            <a class="btn ghost" href="#examenes-finales">🎓 Ver exámenes</a>
            <a class="btn ghost" href="./curso/">📖 Abrir curso completo</a>
          </div>
        </div>
      </div>
      <div class="student-hero-stats">
        ${f(`⚡`,`Experiencia`,`${c.toLocaleString(`es-MX`)} XP`)}
        ${f(`🔥`,`Racha`,`${l} ${l===1?`día`:`días`}`)}
        ${f(`✅`,`Terminadas`,`${u} de ${e.units.length}`)}
        ${f(`📚`,`Activas`,`${bt(e.activeAssignments,`unidad activa`,`unidades activas`)}`)}
        ${f(`🧭`,`Orientación`,`${o} de 2 tests`)}
      </div>
    </section>

    <section id="mis-unidades" class="scroll-mt">
      <div class="section-title">
        <div>
          <span class="card-label">Tu ruta de aprendizaje</span>
          <h2>Unidades completas, paso a paso</h2>
          <p class="muted" style="margin:4px 0 0">Teoría, ilustraciones, ejemplos, esquemas y práctica dentro de esta misma plataforma.</p>
        </div>
        ${e.units.length?`<span class="pill info">${bt(e.units.length,`unidad asignada`,`unidades asignadas`)}</span>`:``}
      </div>

      ${e.units.length?`
        <div class="subject-filter" role="tablist" aria-label="Filtrar unidades por materia">
          ${Tn(e.units)}
        </div>
        <div class="student-unit-grid">
          ${e.units.filter(e=>L.subjectFilter===`all`||wn(e.unit?.subject_name)===L.subjectFilter).map(e=>{let t=e.progress?.status||`not_started`,n=xe[t]||`Sin empezar`,r=e.progress?.best_accuracy==null?null:Math.round(e.progress.best_accuracy),i=e.progress?.attempts_count||0,a=e.unit?.estimated_minutes,o=Sn(e.unit?.subject_name),s=t===`completed`||t===`mastered`;return`
                <article class="student-unit-card" style="--accent:${o}">
                  <div class="student-unit-top">
                    <span class="student-unit-subject">${B(e.unit?.subject_name||`Materia`)}</span>
                    <span class="pill ${s?`success`:t===`in_progress`?`pill-blue`:``}">${B(n)}</span>
                  </div>
                  <h3>${B(e.unit?.title||`Unidad`)}</h3>
                  <div class="student-unit-meta">
                    ${a?`<span class="meta-item">⏱ ${a} min</span>`:``}
                    <span class="meta-item">📘 Lección completa</span>
                    ${r==null?``:`<span class="meta-item" style="color:var(--success)">🎯 ${r}% precisión</span>`}
                    ${i>0?`<span class="meta-item">🔄 ${i} ${i===1?`intento`:`intentos`}</span>`:``}
                  </div>
                  ${r==null?``:`
                    <div class="student-unit-progress" aria-hidden="true">
                      <div style="width:${Math.max(0,Math.min(100,r))}%"></div>
                    </div>
                  `}
                  <button class="btn ${s?`ghost`:`primary`}" data-open-unit="${B(e.id)}">
                    <span>${s?`Repasar lección completa`:`Abrir lección completa`}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </article>
              `}).join(``)}
        </div>
      `:`<article class="card wide">
          <p class="empty-state empty-state-students">
            <strong>Tu ruta está por comenzar</strong>
            <small>Tus unidades aparecerán aquí en cuanto tu profesor las active. Mientras tanto, puedes explorar la guía de examen y el taller vocacional.</small>
          </p>
        </article>`}
    </section>

    <section id="examenes-finales" class="scroll-mt">
      ${E(e.exam)}
      ${D()}
    </section>
    ${n()}
    ${On(e)}
  `}function Dn(e,t){let n=t===`personality`?e?.personality:e?.aptitude;return n&&typeof n==`object`?n:null}function On(e){let t=e.profile||{},n=Dn(t,`personality`),r=Dn(t,`vocational`),i=!!n?.completed_at,a=!!r?.completed_at,o=Array.isArray(t.interests)?t.interests:[],s=Array.isArray(t.aptitudes)?t.aptitudes:[],c=(Array.isArray(t.career_suggestions)?t.career_suggestions:[]).slice(0,3).map(e=>typeof e==`string`?e:e?.name).filter(Boolean);return`
    <article class="card wide student-tests">
      <div class="card-heading">
        <div>
          <span class="card-label">Mi orientación</span>
          <h2>Conócete y descubre tu camino</h2>
        </div>
        <span class="pill">${i&&a?`2 de 2 completados`:`${Number(i)+Number(a)} de 2 completados`}</span>
      </div>
      <p class="muted">Responde con calma y honestidad. No hay respuestas correctas: tus resultados ayudan a tu profesor a acompañarte mejor.</p>

      <div class="test-grid">
        <div class="test-card ${i?`done`:``}">
          <span class="test-emoji" aria-hidden="true">🧠</span>
          <div class="test-copy">
            <strong>Test de personalidad</strong>
            <p>15 preguntas sobre tu forma de ser, aprender y convivir.</p>
            <span class="pill ${i?`success`:``}">${i?`Completado`:`Pendiente`}</span>
          </div>
          <button class="btn ${i?`ghost`:`primary`}" data-start-test="personality">${i?`Volver a hacerlo`:`Comenzar`}</button>
        </div>

        <div class="test-card ${a?`done`:``}">
          <span class="test-emoji" aria-hidden="true">🧭</span>
          <div class="test-copy">
            <strong>Test de orientación vocacional</strong>
            <p>Intereses, aptitudes y carreras que podrían encajar contigo.</p>
            <span class="pill ${a?`success`:``}">${a?`Completado`:`Pendiente`}</span>
          </div>
          <button class="btn ${a?`ghost`:`primary`}" data-start-test="vocational">${a?`Volver a hacerlo`:`Comenzar`}</button>
        </div>
      </div>

      ${o.length||s.length||c.length?`
        <div class="test-summary">
          ${c.length?`
            <div class="test-summary-block">
              <span class="card-label">Carreras que podrían interesarte</span>
              <div class="ficha-tags">
                ${c.map(e=>`<span class="ficha-tag">🎓 ${B(e)}</span>`).join(``)}
              </div>
            </div>
          `:``}
          ${o.length?`
            <div class="test-summary-block">
              <span class="card-label">Tus intereses</span>
              <div class="ficha-tags">
                ${o.slice(0,8).map(e=>`<span class="ficha-tag">${B(e)}</span>`).join(``)}
              </div>
            </div>
          `:``}
          ${s.length?`
            <div class="test-summary-block">
              <span class="card-label">Tus aptitudes</span>
              <div class="ficha-tags">
                ${s.slice(0,8).map(e=>`<span class="ficha-tag">${B(e)}</span>`).join(``)}
              </div>
            </div>
          `:``}
        </div>
      `:``}
    </article>
  `}function kn(e){let t={},n={};for(let r of Ae){let i=e[r.id];if(i==null)continue;let a=r.reverse?5-i:i+1;t[r.dim]=(t[r.dim]||0)+a,n[r.dim]=(n[r.dim]||0)+1}let r={};for(let e of Object.keys(ke)){let i=n[e]||0,a=t[e]||0;r[e]=i?Math.max(0,Math.min(100,Math.round((a-i)/Math.max(1,i*4)*100))):0}return r}function An(e){let t=new Set,n={};for(let r of I){let i=Array.isArray(e[r.id])?e[r.id]:[];n[r.id]=i;for(let e of i){let n=r.options.find(t=>t.label===e);for(let e of n?.tags||[])t.add(e)}}let r=[...new Set([...e.series||[],...e.subjects||[],...e.activities||[]])],i=[...new Set(e.aptitudes||[])],a=[...new Set(e.workdays||[])],o=[...new Set(e.environment||[])],s=[...new Set(e.values||[])],c=[...new Set(e.future||[])],l={};for(let e of Me)for(let t of e.tags)l[t]=(l[t]||0)+1;let u=Me.map(e=>{let n=e.tags.filter(e=>t.has(e)),r=n.reduce((e,t)=>e+1/l[t],0);return{name:e.name,matches:n,weight:r}}).filter(e=>e.matches.length>0).sort((e,t)=>t.weight-e.weight||e.name.localeCompare(t.name)).slice(0,8),d=u[0]?.weight||1,f=u.map(e=>({name:e.name,score:Math.round(e.weight/d*100),matches:e.matches}));return{version:1,completed_at:new Date().toISOString(),interests:r,aptitudes:i,workdays:a,environment:o,values:s,future:c,tags:[...t],career_suggestions:f,career_choice:e.career_choice||null}}function jn(e){return Object.entries(e).sort((e,t)=>t[1]-e[1]).slice(0,2).map(([e])=>e)}function Mn(e){return e.kind===`personality`?Ae.length:I.length+1}function Nn(e){return e.kind===`personality`?Ae[e.step]||null:I[e.step]||null}function Pn(e){if(e.kind===`personality`){let t=Ae[e.step];if(!t)return``;let n=e.answers[t.id];return`
      <div class="test-scale">
        ${je.map((e,t)=>`
          <button type="button" class="test-option ${n===t?`selected`:``}" data-test-option="${t}">
            <span aria-hidden="true">${e.emoji}</span>
            <strong>${B(e.label)}</strong>
          </button>
        `).join(``)}
      </div>
    `}if(e.step>=I.length){let t=An(e.answers).career_suggestions.map(e=>e.name),n=e.answers.career_choice||``;return`
      <div class="test-career-grid">
        ${t.map(e=>`
          <button type="button" class="test-option ${n===e?`selected`:``}" data-test-option="${B(e)}">
            <span aria-hidden="true">🎓</span>
            <strong>${B(e)}</strong>
          </button>
        `).join(``)}
        <button type="button" class="test-option ${n===`Aún no lo sé`?`selected`:``}" data-test-option="Aún no lo sé">
          <span aria-hidden="true">🤔</span>
          <strong>Aún no lo sé</strong>
        </button>
      </div>
      ${t.length?`<p class="hint">Estas carreras salen de tus intereses y aptitudes. Puedes elegir una o decir que aún no lo sabes.</p>`:``}
    `}let t=I[e.step],n=e.answers[t.id]||[],r=t.id===`values`?3:null;return`
    <div class="test-choice-grid">
      ${t.options.map(e=>`
        <button type="button" class="test-option ${n.includes(e.label)?`selected`:``}" data-test-option="${B(e.label)}">
          <span class="test-check" aria-hidden="true">${n.includes(e.label)?`✓`:`+`}</span>
          <strong>${B(e.label)}</strong>
        </button>
      `).join(``)}
    </div>
    <div class="test-choice-foot">
      <span class="pill">${n.length} seleccionados${r?` · máximo ${r}`:``}</span>
      <button type="button" class="btn-mini" data-test-clear ${n.length?``:`hidden`}>Limpiar selección</button>
    </div>
  `}function Fn(e){let t=e.result||{},n=e.kind===`personality`?t.personality:t.aptitude,r=L.dashboard?.profile||{};if(e.kind===`personality`){let e=n?.scores||{},t=jn(e).map(e=>ke[e]?.label).filter(Boolean);return`
      <div class="test-result">
        <div class="test-result-hero">
          <span class="test-result-emoji" aria-hidden="true">🧠</span>
          <div>
            <span class="card-label">Test completado</span>
            <h2>Tu perfil de personalidad</h2>
            <p class="muted">${t.length?`Tus rasgos más marcados son ${t.join(` y `)}.`:`Gracias por responder con honestidad.`}</p>
          </div>
        </div>

        <div class="test-score-list">
          ${Object.entries(ke).map(([t,n])=>{let r=e[t]??0;return`
              <div class="test-score">
                <div class="test-score-head">
                  <span>${n.emoji} ${B(n.label)}</span>
                  <strong>${r}%</strong>
                </div>
                <div class="ficha-bar" aria-hidden="true">
                  <div class="ficha-bar-fill" style="--bar-color:${r>=70?`var(--good)`:r>=40?`var(--brand)`:`var(--amber)`};--bar-scale:${(r/100).toFixed(3)}"></div>
                </div>
                <small>${B(n.copy)}</small>
              </div>
            `}).join(``)}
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
    `}let i=Array.isArray(n?.career_suggestions)?n.career_suggestions:[],a=Array.isArray(n?.interests)?n.interests:[],o=Array.isArray(n?.aptitudes)?n.aptitudes:[],s=n?.career_choice||r.career_choice;return`
    <div class="test-result">
      <div class="test-result-hero">
        <span class="test-result-emoji" aria-hidden="true">🧭</span>
        <div>
          <span class="card-label">Test completado</span>
          <h2>Tu orientación vocacional</h2>
          <p class="muted">${s?`Elegiste ${B(s)} como una carrera que te llama la atención.`:`Estas son las carreras que mejor combinan con tus respuestas.`}</p>
        </div>
      </div>

      ${i.length?`
        <div class="test-career-results">
          <span class="card-label">Carreras sugeridas</span>
          ${i.map(e=>`
            <div class="test-career-row">
              <div>
                <strong>${B(e.name)}</strong>
                <small>${(e.matches||[]).map(e=>B(e)).join(` · `)||`Coincide con tu perfil`}</small>
              </div>
              <div class="test-career-score">
                <div class="ficha-bar" aria-hidden="true">
                  <div class="ficha-bar-fill" style="--bar-color:var(--brand-2);--bar-scale:${(Math.max(0,Math.min(100,e.score))/100).toFixed(3)}"></div>
                </div>
                <strong>${e.score}%</strong>
              </div>
            </div>
          `).join(``)}
        </div>
      `:`<p class="ficha-empty">Todavía no hay suficientes coincidencias. Puedes repetir el test eligiendo más intereses.</p>`}

      <div class="test-tag-columns">
        ${a.length?`
          <div class="test-summary-block">
            <span class="card-label">Intereses que elegiste</span>
            <div class="ficha-tags">${a.map(e=>`<span class="ficha-tag">${B(e)}</span>`).join(``)}</div>
          </div>
        `:``}
        ${o.length?`
          <div class="test-summary-block">
            <span class="card-label">Aptitudes que reconociste</span>
            <div class="ficha-tags">${o.map(e=>`<span class="ficha-tag">${B(e)}</span>`).join(``)}</div>
          </div>
        `:``}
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
  `}function In(e){let t=Mn(e),n=Math.min(e.step,t-1);if(e.kind===`personality`){let t=Ae[n];return t?e.answers[t.id]!=null:!1}return n>=I.length?!!e.answers.career_choice:(e.answers[I[n].id]||[]).length>0}function Ln(){let e=L.activeTest;if(!e)return``;if(e.saved)return`
      <div class="test-overlay" data-test-overlay>
        <section class="test-dialog" role="dialog" aria-modal="true" aria-labelledby="test-title">
          <button type="button" class="ficha-close" data-test-close aria-label="Cerrar test">✕</button>
          <div class="test-body">${Fn(e)}</div>
        </section>
      </div>
    `;let t=Mn(e),n=Math.min(e.step,t-1),r=Math.round((n+1)/t*100),i=Nn(e),a=e.kind===`vocational`&&n>=I.length,o=e.kind===`personality`?`Test de personalidad`:`Test de orientación vocacional`,s=e.kind===`personality`?`Pregunta ${n+1}`:a?`Tu carrera ideal`:I[n].title,c=e.kind===`personality`?i.text:a?`¿Cuál de estas carreras te llama más la atención?`:I[n].prompt,l=e.kind===`personality`?`Elige la opción que mejor te describa. No hay respuestas buenas o malas.`:a?`Puedes elegir una carrera o decir que aún no lo sabes.`:I[n].help,u=In(e);return`
    <div class="test-overlay" data-test-overlay>
      <section class="test-dialog" role="dialog" aria-modal="true" aria-labelledby="test-title">
        <button type="button" class="ficha-close" data-test-close aria-label="Cerrar test">✕</button>

        <header class="test-header">
          <div>
            <span class="card-label">${B(o)}</span>
            <h2 id="test-title">${B(s)}</h2>
          </div>
          <span class="pill">${n+1} / ${t}</span>
        </header>

        <div class="test-progress" aria-hidden="true">
          <div class="test-progress-fill" style="width:${r}%"></div>
        </div>

        <div class="test-body">
          <h3 class="test-prompt">${B(c)}</h3>
          <p class="test-help">${B(l)}</p>
          ${Pn(e)}
          <div class="test-error" data-test-error hidden></div>
        </div>

        <footer class="test-footer">
          <button type="button" class="btn ghost" data-test-back ${n===0?`disabled`:``}>← Atrás</button>
          <button type="button" class="btn primary" data-test-next aria-disabled="${u?`false`:`true`}" ${u?``:`data-pending="1"`}>
            ${n===t-1?`Guardar resultados`:`Siguiente →`}
          </button>
        </footer>
      </section>
    </div>
  `}function Rn(){let e=document.querySelector(`[data-test-overlay]`);if(!e)return;let t=L.activeTest;if(!t)return;let n=()=>Vn({refresh:!0});if(e.querySelectorAll(`[data-test-close]`).forEach(e=>{e.addEventListener(`click`,n)}),e.addEventListener(`click`,t=>{t.target===e&&n()}),L.activeTest.escHandler=Ve(e,n),t.saved){e.querySelectorAll(`[data-test-retry]`).forEach(e=>{e.addEventListener(`click`,()=>{let e=t.kind;Vn({silent:!0}),Bn(e)})});return}let r=()=>{let t=e.querySelector(`.test-dialog`);t&&(t.scrollTop=0)},i=()=>{let n=e.querySelector(`[data-test-next]`);if(!n)return;let r=In(t);n.setAttribute(`aria-disabled`,r?`false`:`true`),r?n.removeAttribute(`data-pending`):n.setAttribute(`data-pending`,`1`)},a=()=>{let n=e.querySelector(`.test-choice-foot`);if(!n)return;let r=I[t.step];if(!r)return;let a=Array.isArray(t.answers[r.id])?t.answers[r.id]:[],o=r.id===`values`?3:null,s=n.querySelector(`.pill`);s&&(s.textContent=`${a.length} seleccionados${o?` · máximo ${o}`:``}`);let c=n.querySelector(`[data-test-clear]`);c&&(c.hidden=a.length===0),i()};e.querySelectorAll(`[data-test-option]`).forEach(n=>{n.addEventListener(`click`,()=>{let i=n.dataset.testOption,o=Mn(t);if(t.kind===`personality`){let e=Ae[t.step];t.answers[e.id]=Number(i),t.step<o-1?(t.step+=1,zn(),r()):Hn(null);return}if(t.step>=I.length){t.answers.career_choice=i,n.classList.add(`selected`);let r=e.querySelector(`[data-test-error]`);r&&(r.hidden=!1,r.textContent=`Guardando tus resultados…`),Hn(null);return}let s=I[t.step],c=Array.isArray(t.answers[s.id])?[...t.answers[s.id]]:[],l=c.indexOf(i),u=s.id===`values`?3:null;l>=0?c.splice(l,1):(!u||c.length<u)&&c.push(i),t.answers[s.id]=c;let d=c.includes(i);n.classList.toggle(`selected`,d);let f=n.querySelector(`.test-check`);f&&(f.textContent=d?`✓`:`+`),a()})});let o=e.querySelector(`[data-test-clear]`);o&&o.addEventListener(`click`,()=>{let n=I[t.step];n&&(t.answers[n.id]=[],e.querySelectorAll(`[data-test-option].selected`).forEach(e=>{e.classList.remove(`selected`);let t=e.querySelector(`.test-check`);t&&(t.textContent=`+`)}),a())}),e.querySelector(`[data-test-back]`)?.addEventListener(`click`,()=>{t.step>0&&(--t.step,zn(),r())}),e.querySelector(`[data-test-next]`)?.addEventListener(`click`,async n=>{if(!In(t)){let n=e.querySelector(`[data-test-error]`);n&&(n.hidden=!1,n.textContent=t.kind===`personality`?`Elige una opción antes de continuar.`:`Selecciona al menos una opción antes de continuar.`);return}let r=Mn(t);t.step<r-1?(t.step+=1,zn()):await Hn(n.currentTarget)})}function zn(){document.querySelectorAll(`[data-test-overlay]`).forEach(e=>e.remove()),L.activeTest?.escHandler&&(L.activeTest.escHandler(),L.activeTest.escHandler=null);let e=Ln();e?(document.body.insertAdjacentHTML(`beforeend`,e),document.body.classList.add(`test-open`),Rn(),requestAnimationFrame(()=>{document.querySelector(`[data-test-close]`)?.focus()})):document.body.classList.remove(`test-open`)}function Bn(e){L.activeTest={kind:e,step:0,answers:{},saved:!1,result:null,escHandler:null},zn()}function Vn({silent:e=!1,refresh:t=!1}={}){L.activeTest?.escHandler&&L.activeTest.escHandler(),L.activeTest=null,document.querySelectorAll(`[data-test-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`test-open`),t&&!e&&$()}async function Hn(e){let t=L.activeTest;if(!t||t.saving||e?.disabled)return;t.saving=!0;let n=document.querySelector(`[data-test-error]`);n&&e&&(n.hidden=!0,n.textContent=``);let i;if(t.kind===`personality`){let e=kn(t.answers);i={version:1,completed_at:new Date().toISOString(),scores:e,top:jn(e),answers:t.answers}}else i=An(t.answers);e&&(e.disabled=!0,e.textContent=`Guardando…`);let{data:a,error:o}=await r.rpc(`app_save_student_test`,{p_kind:t.kind,p_payload:i});o?(t.saving=!1,e&&(e.disabled=!1,e.textContent=`Guardar resultados`),n&&(n.hidden=!1,n.textContent=o.message||`No se pudieron guardar los resultados.`)):(t.saved=!0,t.result=a||{},t.savedAt=new Date().toISOString(),L.dashboard&&(L.dashboard.profile=L.dashboard.profile||{},t.kind===`personality`?L.dashboard.profile.personality=i:(L.dashboard.profile.aptitude=i,L.dashboard.profile.interests=i.interests,L.dashboard.profile.aptitudes=i.aptitudes,L.dashboard.profile.strengths=i.aptitudes,L.dashboard.profile.career_suggestions=i.career_suggestions,i.career_choice&&(L.dashboard.profile.career_choice=i.career_choice))),zn())}function Un(e){let t=e.privacy||{},r=t.version||Ce,i=t.url||`/privacidad.html`,a=e.children||[],o=e.pending||[],s=a.length>0,c=a.length+o.length,l=c?o.length?`Pendiente`:`Aceptado`:`Sin vínculos`,u=c&&!o.length?`success`:``;return`
    <article class="card wide privacy-gate">
      <div class="card-heading">
        <div>
          <span class="card-label">Privacidad</span>
          <h2>Aviso de privacidad ${B(r)}</h2>
        </div>
        <span class="pill ${u}">${l}</span>
      </div>
      ${c?`
        <p>Para consultar la información de tus hijos, lee el aviso y confirma que lo entiendes. Sin ese consentimiento, la plataforma no muestra datos del alumno.</p>
      `:`
        <p>Cuando la institución vincule a tus hijos, aparecerán aquí. Antes de mostrar sus datos deberás leer y aceptar el aviso de privacidad.</p>
      `}
      <div class="row">
        <a class="btn ghost" href="${B(i)}" target="_blank" rel="noopener">Leer el aviso completo</a>
      </div>
      ${o.length?`
        <label class="checkbox-field">
          <input type="checkbox" data-consent-ack>
          <span>He leído y entiendo el <a href="${B(i)}" target="_blank" rel="noopener">aviso de privacidad</a> ${B(r)}.</span>
        </label>
        <ul class="data-list">
          ${o.map(e=>`
            <li>
              <div>
                <strong>${B(e.label)}</strong>
                <small>Sin consentimiento vigente. No se muestran sus datos.</small>
              </div>
              <button class="btn primary" data-consent-student="${B(e.id)}" disabled>Aceptar y ver datos</button>
            </li>
          `).join(``)}
        </ul>
        <p class="hint">Marca la casilla para habilitar el botón. El consentimiento se registra por alumno.</p>
      `:c?`
        <p class="hint">Consentimiento vigente. Puedes revocarlo cuando quieras desde la lista de tus hijos.</p>
      `:``}
    </article>

    ${s?`
      <article class="card wide">
        <div class="card-heading">
          <div>
            <span class="card-label">Mis hijos</span>
            <h2>${bt(a.length,`alumno vinculado`,`alumnos vinculados`)}</h2>
          </div>
          <span class="pill">Solo lectura</span>
        </div>
        <ul class="data-list">
          ${a.map(e=>{let t=e.consent_accepted_at?q(String(e.consent_accepted_at).slice(0,10)):``;return`
              <li>
                <div>
                  <strong>${B(e.full_name)}</strong>
                  <small>${B(e.student_code)} · ${B(e.group_name)}${t?` · Consentimiento del ${B(t)}`:``}</small>
                </div>
                <button class="btn ghost" data-revoke-consent="${B(e.id)}" data-revoke-name="${B(e.full_name)}">Revocar consentimiento</button>
              </li>
            `}).join(``)}
        </ul>
        <p class="muted"><small>Si revocas el consentimiento, dejaremos de mostrar la información del alumno hasta que vuelvas a aceptar el aviso.</small></p>
      </article>
    `:``}

    ${s?Wn(e):``}

    ${s?n():``}

    ${s?Kn(e):``}
  `}function Wn(e){let t=e.children||[],n=e.academics||new Map;return`
    <article class="card wide">
      <div class="card-heading">
        <div>
          <span class="card-label">Seguimiento</span>
          <h2>Avance, calificaciones y tareas</h2>
        </div>
        <span class="pill">Solo lectura</span>
      </div>
      <p class="muted"><small>Ves lo que el personal registra para tus hijos. No puedes editar nada desde aquí.</small></p>
      ${t.map(e=>Gn(e,n.get(e.id)||{})).join(``)}
    </article>
  `}function Gn(e,t){let n=t.stats||{},r=t.progress||[],i=t.grades||[],a=t.attendance||[],o=t.observations||[],s=t.tasks||[],c=t.guidance||{},l=a.reduce((e,t)=>(e[t.status]=(e[t.status]||0)+1,e),{}),u=a.length,d=u?Math.round(((l.present||0)+(l.late||0))*100/u):null,f=r.filter(e=>e.status===`completed`||e.status===`mastered`).length,p=r.filter(e=>e.status===`in_progress`).length,m=s.filter(e=>!e.submission||e.submission.status===`pending`),h=Array.isArray(c.interests)?c.interests:[],g=Array.isArray(c.aptitudes)?c.aptitudes:[],_=Array.isArray(c.strengths)?c.strengths:[],v=Array.isArray(c.career_suggestions)?c.career_suggestions.map(e=>typeof e==`string`?e:e?.name).filter(Boolean):[],y=h.length||g.length||_.length||v.length||c.career_choice,b=e=>e.submission?{pending:`Pendiente`,submitted:`Entregada`,late:`Entregada tarde`}[e.submission.status]||`Pendiente`:`Sin registrar`,x=e=>({present:`Asistencia`,late:`Retardo`,excused:`Justificado`,absent:`Falta`})[e]||e;return`
    <section class="guardian-child">
      <div class="guardian-child-head">
        <div>
          <h3>${B(e.full_name)}</h3>
          <small>${B(e.student_code)} · ${B(e.group_name)}</small>
        </div>
        <span class="pill">Solo lectura</span>
      </div>

      <div class="guardian-grid">
        <div class="guardian-block">
          <h4>Avance <span class="guardian-ro">Solo lectura</span></h4>
          <div class="guardian-chips">
            <span class="hero-chip">🎯 ${f} ${f===1?`unidad completada`:`unidades completadas`}</span>
            <span class="hero-chip">📚 ${p} en curso</span>
            <span class="hero-chip">⚡ ${Number(n.xp_total||0)} XP</span>
          </div>
          ${r.length?`
            <ul class="data-list compact">
              ${r.slice(0,6).map(e=>`
                <li>
                  <div>
                    <strong>${B(e.unit_title)}</strong>
                    <small>${B(e.subject_name||`Materia`)} · ${B(xe[e.status]||e.status)}${e.best_accuracy==null?``:` · ${Math.round(e.best_accuracy)}%`}</small>
                  </div>
                </li>
              `).join(``)}
            </ul>
          `:`<p class="empty-state">Todavía no hay avance registrado.</p>`}
        </div>

        <div class="guardian-block">
          <h4>Calificaciones visibles <span class="guardian-ro">Solo lectura</span></h4>
          ${i.length?`
            <ul class="data-list compact">
              ${i.slice(0,8).map(e=>`
                <li>
                  <div>
                    <strong>${B(e.assessment_name)}</strong>
                    <small>${B(e.subject_name||`Materia`)}${e.assessment_date?` · ${B(q(e.assessment_date))}`:``}</small>
                  </div>
                  <span class="pill ${e.score==null?``:`success`}">${e.score==null?`Pendiente`:`${e.score}/${e.max_score??`—`}`}</span>
                </li>
              `).join(``)}
            </ul>
          `:`<p class="empty-state">Aún no hay calificaciones marcadas como visibles para la familia.</p>`}
        </div>

        <div class="guardian-block">
          <h4>Asistencia <span class="guardian-ro">Solo lectura</span></h4>
          ${u?`
            <div class="guardian-chips">
              <span class="hero-chip">✅ ${d}% de asistencia</span>
              ${Object.entries(l).map(([e,t])=>`<span class="hero-chip">${B(x(e))}: ${t}</span>`).join(``)}
            </div>
            <ul class="data-list compact">
              ${a.slice(0,6).map(e=>`
                <li>
                  <div>
                    <strong>${e.session_date?B(q(e.session_date)):`Sesión`}</strong>
                    <small>${B(e.topic||`Sin tema registrado`)}${e.minutes_late?` · ${e.minutes_late} min tarde`:``}</small>
                  </div>
                  <span class="pill ${e.status===`absent`?`pill-amber`:``}">${B(x(e.status))}</span>
                </li>
              `).join(``)}
            </ul>
          `:`<p class="empty-state">Aún no hay registros de asistencia.</p>`}
        </div>

        <div class="guardian-block">
          <h4>Tareas <span class="guardian-ro">Solo lectura</span></h4>
          ${s.length?`
            <div class="guardian-chips">
              <span class="hero-chip">📝 ${m.length} pendientes</span>
            </div>
            <ul class="data-list compact">
              ${s.slice(0,6).map(e=>`
                <li>
                  <div>
                    <strong>${B(e.title)}</strong>
                    <small>${B(e.subject_name||`Materia`)}${e.due_at?` · entrega ${B(q(String(e.due_at).slice(0,10)))}`:``}</small>
                  </div>
                  <span class="pill ${e.submission?.status===`submitted`?`success`:e.submission?.status===`late`?`pill-amber`:``}">${B(b(e))}${e.submission?.score==null?``:` · ${e.submission.score}/${e.max_score??`—`}`}</span>
                </li>
              `).join(``)}
            </ul>
          `:`<p class="empty-state">Aún no hay tareas asignadas.</p>`}
        </div>

        <div class="guardian-block wide">
          <h4>Observaciones para la familia <span class="guardian-ro">Solo lectura</span></h4>
          ${o.length?`
            <ul class="data-list compact">
              ${o.slice(0,6).map(e=>`
                <li>
                  <div>
                    <strong>${B(e.category||`Observación`)}</strong>
                    <small>${B(q(String(e.created_at).slice(0,10)))}</small>
                    <p>${B(e.body)}</p>
                  </div>
                </li>
              `).join(``)}
            </ul>
          `:`<p class="empty-state">No hay observaciones visibles para la familia.</p>`}
        </div>

        <div class="guardian-block wide">
          <h4>Orientación vocacional <span class="guardian-ro">Solo lectura</span></h4>
          <p class="hint">Resumen orientativo, no diagnóstico. Las notas internas de orientación quedan reservadas al personal docente.</p>
          ${y?`
            ${c.career_choice?`<p><strong>Carrera de interés:</strong> ${B(c.career_choice)}</p>`:``}
            ${h.length?`<p><strong>Intereses:</strong> ${h.map(e=>B(e)).join(` · `)}</p>`:``}
            ${g.length?`<p><strong>Aptitudes:</strong> ${g.map(e=>B(e)).join(` · `)}</p>`:``}
            ${_.length?`<p><strong>Fortalezas:</strong> ${_.map(e=>B(e)).join(` · `)}</p>`:``}
            ${v.length?`<p><strong>Carreras sugeridas:</strong> ${v.slice(0,6).map(e=>B(e)).join(` · `)}</p>`:``}
          `:`<p class="empty-state">El alumno todavía no ha completado los test de orientación.</p>`}
        </div>
      </div>
    </section>
  `}function Kn(e){let t=e.billingByStudent||new Map,n=e.billingStatusByStudent||new Map;return`
    <article class="card wide">
      <div class="card-heading">
        <div>
          <span class="card-label">Cuentas</span>
          <h2>Plan y pagos de tus hijos</h2>
        </div>
        <span class="pill">Solo lectura</span>
      </div>
      ${e.children.map(r=>{let i=t.get(r.id)||{},a=n.get(r.id)||{},o=i.plan||a.plan||`mensual`,s=rn(r.id,e.payments),c=an(r.id,e.payments),l=nn(r.id,e.payments).slice().sort((e,t)=>String(t.paid_at).localeCompare(String(e.paid_at))).slice(0,3),u=a.period_start?{start:a.period_start,end:a.period_end}:on(o),d=a.balance==null?null:Number(a.balance),f=d==null?`is-none`:d>0?`is-debt`:d<0?`is-credit`:`is-even`,p=d==null?`Sin datos`:d>0?`Por pagar`:d<0?`A favor`:`Al corriente`;return`
          <div class="guardian-pay">
            <div class="guardian-pay-head">
              <div>
                <strong>${B(r.full_name)}</strong>
                <small>${B(r.student_code)}</small>
              </div>
              <div class="pay-cells">
                <span class="pill">${B(en[o]||o)}${i.fee?` · ${Y(i.fee)}`:``}</span>
                ${a.status?`<span class="pill ${a.status===`al corriente`||a.status===`beca`?`success`:`pill-amber`}">${B(cn(a.status))}</span>`:``}
                <span class="pill ${s>0?`success`:``}">Pagado: ${Y(s)}</span>
                ${c?`<span class="pill">Último pago: ${B(q(String(c.paid_at).slice(0,10)))}</span>`:`<span class="pill">Sin pagos registrados</span>`}
              </div>
            </div>
            <p class="muted pay-card-period"><small>📆 Periodo: ${u&&u.start?`${B(q(u.start))} – ${B(q(u.end))}`:`Sin periodo definido`}</small></p>
            <div class="pay-balance pay-balance-compact ${f}">
              <div>
                <span class="card-label">Saldo del periodo</span>
                <strong>${d==null?`—`:Y(Math.abs(d))}</strong>
              </div>
              <span class="pay-balance-tag">${p}</span>
            </div>
            <p class="muted"><small>Total histórico registrado: ${Y(s)} · Los pagos anulados no se contabilizan.</small></p>
            ${l.length?`
              <ul class="data-list">
                ${l.map(e=>`
                  <li>
                    <div>
                      <strong>${Y(e.amount)}${e.receipt_no?` · ${B(e.receipt_no)}`:``}</strong>
                      <small>${B(q(String(e.paid_at).slice(0,10)))} · ${B(tn[e.method]||e.method)}${e.period_start?` · ${B(q(e.period_start))}–${B(q(e.period_end))}`:``}${e.status===`voided`?` · Anulado`:``}</small>
                    </div>
                    <div class="pay-history-actions">
                      <span class="pill ${e.status===`voided`?`pill-amber`:`success`}">${B(sn(e.status))}</span>
                      <button class="btn ghost" data-receipt-payment="${B(e.id)}" aria-label="Descargar recibo ${B(e.receipt_no||e.id)}">Recibo</button>
                    </div>
                  </li>
                `).join(``)}
              </ul>
            `:``}
            ${i.notes?`<p class="muted"><small>📝 ${B(i.notes)}</small></p>`:``}
            <p class="muted"><small>¿Algo no cuadra? Escribe a la institución para revisar tu estado de cuenta.</small></p>
          </div>
        `}).join(``)}
    </article>
  `}function qn(e){return L.dashboardError?`
      <article class="card wide">
        <span class="card-label">Panel</span>
        <h2>No se pudo cargar</h2>
        <p>${B(L.dashboardError)}</p>
      </article>
    `:L.dashboard?L.dashboard.kind===`admin`?xt(L.dashboard):L.dashboard.kind===`teacher`?It(L.dashboard):L.dashboard.kind===`guardian`?Un(L.dashboard):En(L.dashboard):`
      <article class="card wide">
        <span class="card-label">Panel</span>
        <h2>Cargando datos…</h2>
        <p>Estamos consultando tu grupo y tu avance.</p>
      </article>
    `}function Jn(e){if(e.role===`admin`||e.role===`teacher`)return It(L.dashboard);if(e.role===`student`)return`
      <div class="shell">
        ${U()}
        <main id="main-content" tabindex="-1" class="dashboard">
          ${He()}
          <div class="dashboard-data dashboard-data-solo">
            ${qn(e)}
          </div>
          <div class="row end">
            <button class="btn ghost" id="logout-btn">Cerrar sesión</button>
          </div>
        </main>
        ${Ue()}
      </div>
    `;let t=ye[e.role]||`Usuario`,n=e.full_name||e.username||e.email||`Sin nombre`,r=e.username?`@${e.username}`:e.email||`Sin identificador`;return`
    <div class="shell">
      ${U()}
      <main id="main-content" tabindex="-1" class="dashboard">
        <section class="welcome">
          <div>
            <span class="kicker">Sesión activa</span>
            <h1>Hola, ${B(n.split(` `)[0])}</h1>
            <p class="muted">${B(be[e.role]||`Tu cuenta está conectada.`)}</p>
          </div>
          <div class="identity">
            <span class="avatar">${B(n.slice(0,1).toUpperCase())}</span>
            <div>
              <strong>${B(n)}</strong>
              <small>${B(t)} · ${B(r)}</small>
            </div>
          </div>
        </section>

        ${He()}

        <div class="grid">
          <article class="card">
            <span class="card-label">Conexión</span>
            <h2>Supabase conectado</h2>
            <p>La sesión y el perfil se cargaron desde la base. Entorno: <strong>${B(i)}</strong>.</p>
            <span class="pill success">Operativo</span>
          </article>

          <article class="card">
            <span class="card-label">Rol</span>
            <h2>${B(t)}</h2>
            <p>${B(be[e.role]||``)}</p>
            <span class="pill">${B(e.role)}</span>
          </article>
        </div>

        <div class="dashboard-data">
          ${qn(e)}
        </div>

        <div class="row end">
          <button class="btn ghost" id="logout-btn">Cerrar sesión</button>
        </div>
      </main>
      ${Ue()}
    </div>
  `}function Yn({total:e,page:t,target:n,pageSize:r=Te}){let i=Math.max(1,Math.ceil(e/r)),a=Math.min(Math.max(1,t),i),o=e?(a-1)*r+1:0,s=Math.min(a*r,e);return`
    <div class="pagination" aria-label="Paginación">
      <span>Mostrando ${s-o+1} de ${e} · filas ${o}–${s}</span>
      <div class="row">
        <button class="btn-mini" data-pagination="${B(n)}" data-page="${a-1}" ${a<=1?`disabled`:``} aria-label="Página anterior">← Anterior</button>
        <span aria-live="polite">Página ${a} de ${i}</span>
        <button class="btn-mini" data-pagination="${B(n)}" data-page="${a+1}" ${a>=i?`disabled`:``} aria-label="Página siguiente">Siguiente →</button>
      </div>
    </div>
  `}function Z(e){return B(e).replaceAll(`
`,`<br>`)}function Xn(e){return xe[e?.status]||`Sin empezar`}function Zn(e,t){return t?e===t.correct_index?`correct`:e===t.selected_index&&!t.is_correct?`incorrect`:``:``}function Qn(e,t,n){let r=Array.isArray(e.options)?e.options:[],i=n.exerciseKey?`data-answer-kind="exercise" data-answer-key="${B(n.exerciseKey)}"`:`data-answer-kind="quiz" data-answer-part="${B(n.part)}" data-answer-key="${B(n.questionKey)}"`,a=n.exerciseKey?`exercise:${n.exerciseKey}`:`quiz:${n.part}:${n.questionKey}`;return`
    <article class="card wide question-card">
      <span class="card-label">${B(n.title||`Pregunta`)}</span>
      <h2>${B(e.prompt||`Pregunta`)}</h2>
      <div class="options">
        ${r.map((e,n)=>`
          <button class="option-btn ${Zn(n,t)}"
            ${i}
            data-answer-index="${n}">
            ${B(e)}
          </button>
        `).join(``)}
      </div>
      ${t?`
        <div class="answer-box ${t.is_correct?`correct`:`incorrect`}">
          <strong>${t.is_correct?`Correcto`:`Todavía no`}</strong>
          ${t.explanation?`<p>${B(t.explanation)}</p>`:``}
          <div class="answer-foot">
            <small>Intento ${t.attempt_no||1}</small>
            <button class="btn-mini" data-retry-question="${B(a)}">↺ Reintentar</button>
          </div>
        </div>
      `:``}
    </article>
  `}function $n(e,t){let n=String(e.key||``);return e.type===`exercise`?Qn(e,t[`exercise:${n}`],{title:`Ejercicio`,exerciseKey:n}):`
    <article class="card wide unit-section">
      <span class="card-label">${e.type===`example`?`Ejemplo`:`Lección`}</span>
      <h2>${B(e.title||`Sección`)}</h2>
      <p class="unit-body">${Z(e.body||``)}</p>
    </article>
  `}function er(e,t){let n=String(e.key||``),r=!!t;return`
    <article class="card wide question-card">
      <span class="card-label">Ejercicio ${B(n.replace(`ej-`,``))}</span>
      <h2>${B(e.prompt||`Ejercicio`)}</h2>
      ${e.figure?`<div class="figure">${B(e.figure)}</div>`:``}
      <button class="btn ghost reveal-btn" data-reveal="${B(n)}">Ver respuesta</button>
      <div class="flashcard-answer hidden" data-flashcard-answer="${B(n)}">
        <p class="unit-body"><strong>Respuesta:</strong> ${B(e.answer||``)}</p>
        ${(e.steps||[]).length?`
          <ol class="steps">
            ${e.steps.map(e=>`<li>${B(e)}</li>`).join(``)}
          </ol>
        `:``}
        ${(e.acceptedAnswers||[]).length?`
          <p class="muted"><small>También vale: ${e.acceptedAnswers.map(B).join(` · `)}</small></p>
        `:``}
        <div class="row">
          <button class="btn primary" data-answer-kind="flashcard"
            data-answer-key="${B(n)}" data-answer-text="${B(e.answer)}"
            ${r?`disabled`:``}>Lo acerté</button>
          <button class="btn ghost" data-answer-kind="flashcard"
            data-answer-key="${B(n)}" data-answer-text="x"
            ${r?`disabled`:``}>Todavía no</button>
        </div>
      </div>
      ${t?`
        <div class="answer-box ${t.is_correct?`correct`:`incorrect`}">
          <strong>${t.is_correct?`Correcto`:`Todavía no`}</strong>
          ${t.explanation?`<p>${B(t.explanation)}</p>`:``}
          <small>Intento ${t.attempt_no||1}</small>
        </div>
      `:``}
    </article>
  `}function tr(e,t,n,{number:r=null}={}){return`
    <article class="card wide unit-section">
      <div class="unit-section-head">
        <div>
          <span class="card-label">${B(e)}</span>
          <h2>${B(t)}</h2>
        </div>
        ${r==null?``:`<span class="unit-step-chip mono" aria-hidden="true">PASO ${String(r).padStart(2,`0`)}</span>`}
      </div>
      <p class="unit-body">${Z(n)}</p>
    </article>
  `}function nr(e,t){return`
    <article class="card wide unit-section">
      <span class="card-label">Ejemplo ${t+1}</span>
      <h2>${B(e.prompt||`Ejemplo`)}</h2>
      ${(e.steps||[]).length?`
        <ol class="steps">
          ${e.steps.map(e=>`<li>${B(e)}</li>`).join(``)}
        </ol>
      `:``}
      ${e.result?`<p class="unit-body"><strong>Resultado:</strong> ${B(e.result)}</p>`:``}
    </article>
  `}function rr(e){if(!e||typeof e!=`object`)return``;let t=e.intro,n=Array.isArray(e.bloques)?e.bloques:[];return(t?`
    <article class="card wide unit-section">
      <span class="card-label">Capítulo</span>
      <h2>${B(t.t||`Antes de empezar`)}</h2>
      ${t.p1?`<p class="unit-body">${Z(t.p1)}</p>`:``}
      ${t.p2?`<p class="unit-body">${Z(t.p2)}</p>`:``}
      ${(t.items||[]).length?`
        <ul class="steps">
          ${t.items.map(e=>`<li>${B(String(e))}</li>`).join(``)}
        </ul>
      `:``}
    </article>
  `:``)+n.map(e=>`
    <article class="card wide unit-section">
      <span class="card-label">${B(e.rotulo||`Bloque`)}</span>
      <h2>${B(e.nombre||`Sección del capítulo`)}</h2>
      ${e.intro?`<p class="unit-body">${Z(e.intro)}</p>`:``}
      ${(e.cards||[]).map(e=>`
        <div class="chapter-card">
          <strong>${B(e.titulo||``)}</strong>
          ${e.pill?`<span class="pill">${B(e.pill)}</span>`:``}
          ${e.hace?`<p class="unit-body">${Z(e.hace)}</p>`:``}
        </div>
      `).join(``)}
    </article>
  `).join(``)}function ir(e){let t=Array.isArray(e.theory)?e.theory:[],n=Array.isArray(e.guides)?e.guides:[],r=Array.isArray(e.examples)?e.examples:[],i=Array.isArray(e.commonMistakes)?e.commonMistakes:[],a=Array.isArray(e.exercises)?e.exercises:[],o=e.unit?.hook||``,s=e.unit?.truco||``;return[o?tr(`Para empezar`,`¿De qué trata?`,o):``,t.map((e,t)=>{let n=typeof e==`string`?{title:`Idea ${t+1}`,body:e}:{title:e.title||`Idea ${t+1}`,body:e.body||e.text||``};return tr(`Teoría esencial`,n.title,n.body,{number:t+1})}).join(``),s?tr(`Truco`,`Recuerda`,s):``,n.map((e,t)=>{let n=typeof e==`string`?{title:`Actividad ${t+1}`,body:e}:{title:e.title||`Actividad ${t+1}`,body:e.body||e.text||``};return tr(`Guía práctica`,n.title,n.body)}).join(``),r.map(nr).join(``),i.map(e=>`
      <article class="card wide unit-section mistake-card">
        <span class="card-label">Error común</span>
        <h2>${B(e.title||`Cuidado`)}</h2>
        <p class="unit-body">${Z(e.detail||``)}</p>
      </article>
    `).join(``),rr(e.chapter),a.map(e=>er(e,L.unitResults[`exercise:${e.key}`])).join(``)].join(``)}function ar(e,t){let n=Array.isArray(e.quiz)?e.quiz:[],r=e.reto&&typeof e.reto==`object`?e.reto:null;return[...n.map(e=>{let n=e.part||`tipo`,r=String(e.key||``);return Qn(e,t[`quiz:${n}:${r}`],{title:Se[n]||`Quiz`,part:n,questionKey:r})}),r?Qn(r,t[`quiz:reto:${String(r.key||``)}`],{title:`Reto final`,part:`reto`,questionKey:String(r.key||``)}):``].join(``)}function or(e){if(!e)return``;if(e.loading)return`
      <div class="shell">
        ${U()}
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
    `;let t=e.assignment||{},n=e.unit||{},r=e.version?.content||{},i=Array.isArray(r.sections)&&r.sections.length>0,a=e.progress,o=a?.status===`completed`||a?.status===`mastered`,s=Array.isArray(r.unit?.objective)?r.unit.objective[0]:r.unit?.objective||``,c=n?.estimated_minutes||r.unit?.estimatedMinutes,l=n?.subject_name||r.unit?.subjectKey||`Materia`,u=Sn(l),d=Xn(a),f=String(n?.title||l||`U`).trim().slice(0,1).toUpperCase(),p=!e.requirements||e.requirements.can_complete,m=e.quizPolicy?.max_attempts,h=m===0?`sin límite de intentos`:Number.isInteger(m)&&m>0?`${m} intentos por pregunta`:``,g=Array.isArray(r.theory)?r.theory:[],_=Array.isArray(r.guides)?r.guides:[],v=Array.isArray(r.examples)?r.examples:[],y=Array.isArray(r.commonMistakes)?r.commonMistakes:[],b=Array.isArray(r.exercises)?r.exercises:[],x=Array.isArray(r.quiz)?r.quiz:[],S=Array.isArray(r.chapter?.bloques)?r.chapter.bloques.length:0,C=i?r.sections.length:+!!r.unit?.hook+g.length+ +!!r.unit?.truco+_.length+v.length+y.length+S,w=x.length+ +!!r.reto,T=i?r.sections.filter(e=>e.type===`exercise`).length:b.length,E=i||C>0||T>0,D=i?r.sections.map(e=>$n(e,L.unitResults)).join(``):ir(r),O=[];return t.instructions&&O.push([`unit-indicaciones`,`Indicaciones`]),E&&O.push([`unit-contenido`,`Contenido`]),w>0&&O.push([`unit-evaluacion`,`Evaluación`]),e.requirements&&O.push([`unit-requisitos`,`Requisitos`]),`
    <div class="shell">
      ${U()}
      <main id="main-content" tabindex="-1" class="dashboard unit-page">
        <div class="unit-topbar">
          <button class="btn ghost" id="back-btn" type="button">← Volver a mis unidades</button>
          <span class="unit-topbar-note">${B(l)}${c?` · ${B(String(c))} min`:``}</span>
        </div>

        <header class="unit-hero" style="--unit-accent:${u}">
          <div class="unit-hero-grid">
            <div class="unit-hero-copy">
              <div class="unit-hero-badges">
                <span class="pill ${o?`success`:a?.status===`in_progress`?`pill-blue`:``}">${B(d)}</span>
                ${c?`<span class="pill">⏱ ${B(String(c))} min</span>`:``}
                ${e.version?.version?`<span class="pill">Versión ${B(String(e.version.version))}</span>`:``}
              </div>
              <span class="kicker">${B(l)} · Unidad activa</span>
              <h1>${B(n?.title||`Unidad`)}</h1>
              <p class="unit-hero-objective">${B(s||`Contenido de la unidad.`)}</p>
              <div class="unit-hero-chips">
                ${C?`<span class="hero-chip">📚 ${C} ${C===1?`bloque`:`bloques`}</span>`:``}
                ${T?`<span class="hero-chip">✍️ ${T} ${T===1?`ejercicio`:`ejercicios`}</span>`:``}
                ${w?`<span class="hero-chip">🎯 ${w} ${w===1?`pregunta`:`preguntas`}</span>`:``}
              </div>
            </div>
            <div class="unit-hero-aside">
              <span class="unit-hero-avatar" aria-hidden="true">${B(f)}</span>
              <div class="unit-hero-progress">
                <span class="card-label">Tu avance</span>
                <strong>${B(d)}</strong>
                <small>${o?`Unidad completada. Puedes repasar cuando quieras.`:`Avanza a tu ritmo y completa los requisitos al final.`}</small>
              </div>
            </div>
          </div>
          ${E||w>0?`
            <div class="unit-hero-actions">
              <button class="btn primary" type="button" data-unit-scroll="${E?`unit-contenido`:`unit-evaluacion`}">
                ${E?`Comenzar la lección`:`Ir a la evaluación`}
              </button>
            </div>
          `:``}
        </header>

        ${He()}

        <div class="unit-layout">
          <div class="unit-main">
            ${t.instructions?`
              <section class="unit-block" id="unit-indicaciones">
                <div class="unit-block-head">
                  <div>
                    <span class="card-label">Indicaciones</span>
                    <h2>Lo que pide tu profesor</h2>
                  </div>
                </div>
                <p class="unit-body">${Z(t.instructions)}</p>
              </section>
            `:``}

            ${E?`
              <section class="unit-block" id="unit-contenido">
                <div class="unit-block-head">
                  <div>
                    <span class="card-label">Contenido</span>
                    <h2>Aprende paso a paso</h2>
                  </div>
                  ${C?`<span class="pill">${C} ${C===1?`bloque`:`bloques`}</span>`:``}
                </div>
                <div class="unit-content-grid">${D}</div>
              </section>
            `:``}

            ${w>0?`
              <section class="unit-block" id="unit-evaluacion">
                <div class="unit-block-head">
                  <div>
                    <span class="card-label">Evaluación</span>
                    <h2>Comprueba tu comprensión</h2>
                  </div>
                  <span class="pill pill-blue">${w} ${w===1?`pregunta`:`preguntas`}</span>
                </div>
                <div class="unit-content-grid">${ar(r,L.unitResults)}</div>
                ${h?`<p class="hint">Política de intentos: ${B(h)}.</p>`:``}
              </section>
            `:``}

            ${!E&&w===0?`
              <section class="unit-block">
                <p class="empty-state">Esta versión todavía no tiene contenido ni ejercicios.</p>
              </section>
            `:``}

            ${e.requirements?`
              <section class="unit-block unit-requirement-block" id="unit-requisitos" role="status" aria-live="polite">
                <div class="unit-block-head">
                  <div>
                    <span class="card-label">Requisitos de completado</span>
                    <h2>Para terminar la unidad</h2>
                  </div>
                  <span class="pill ${p?`success`:`warning`}">${p?`Cumplidos`:`Pendientes`}</span>
                </div>
                <p>${B(e.requirements.message)}</p>
                <small class="muted">Mínimo ${B(String(e.requirements.rules?.min_exercises_pct??60))} % de ejercicios y ${B(String(e.requirements.rules?.min_quiz_accuracy??70))} % de precisión en el quiz.</small>
              </section>
            `:``}
          </div>

          <aside class="unit-index" aria-label="Índice de la unidad">
            <span class="card-label">Índice de la unidad</span>
            <nav class="unit-index-nav">
              ${O.map(([e,t],n)=>`
                <button type="button" data-unit-scroll="${e}">
                  <span class="unit-index-num">${n+1}</span>
                  ${B(t)}
                </button>
              `).join(``)}
            </nav>
            <div class="unit-index-status">
              <div class="unit-index-row"><span>Estado</span><strong>${B(d)}</strong></div>
              ${T?`<div class="unit-index-row"><span>Práctica</span><strong>${T}</strong></div>`:``}
              ${w?`<div class="unit-index-row"><span>Preguntas</span><strong>${w}</strong></div>`:``}
              ${c?`<div class="unit-index-row"><span>Duración</span><strong>${B(String(c))} min</strong></div>`:``}
            </div>
            <button class="btn ghost" type="button" data-unit-back>Volver al panel</button>
          </aside>
        </div>

        <div class="unit-actions">
          <button class="btn ghost" type="button" data-unit-back>Volver al panel</button>
          <button class="btn primary" id="complete-unit-btn" type="button" ${o||!p?`disabled`:``}>
            ${o?`Unidad completada`:p?`Marcar como completada`:`Faltan requisitos`}
          </button>
        </div>
      </main>
    </div>
  `}function Q(){R.innerHTML=or(L.unitView);let e=R.querySelector(`#back-btn`);e&&e.addEventListener(`click`,sr),R.querySelectorAll(`[data-unit-back]`).forEach(e=>{e.addEventListener(`click`,sr)}),R.querySelectorAll(`[data-unit-scroll]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=R.querySelector(`#${e.dataset.unitScroll}`);t&&t.scrollIntoView({behavior:`smooth`,block:`start`})})});let t=R.querySelector(`#complete-unit-btn`);t&&t.addEventListener(`click`,dr),R.querySelectorAll(`[data-answer-key]`).forEach(e=>{e.addEventListener(`click`,ur)}),R.querySelectorAll(`[data-retry-question]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.retryQuestion;t&&(delete L.unitResults[t],Q())})}),R.querySelectorAll(`[data-reveal]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.reveal,n=R.querySelector(`[data-flashcard-answer="${t}"]`);n&&(n.classList.toggle(`hidden`),e.textContent=n.classList.contains(`hidden`)?`Ver respuesta`:`Ocultar respuesta`)})}),Ke()}function sr(){L.view=`dashboard`,L.unitView=null,L.unitResults={},L.error=``,L.notice=``,$(),G(L.profile)}async function cr(e){let t=(L.dashboard?.units||[]).find(t=>t.id===e);if(t){L.view=`unit`,L.unitResults={},L.error=``,L.notice=``,L.unitView={assignment:t,unit:t.unit,version:null,progress:t.progress,requirements:null,quizPolicy:null,loading:!0},Q();try{let[e,n,i,a]=await Promise.all([r.from(`unit_versions`).select(`content,version`).eq(`id`,t.unit_version_id).maybeSingle(),r.rpc(`app_start_unit`,{p_assignment_id:t.id}),r.rpc(`app_unit_requirements`,{p_assignment_id:t.id}),r.rpc(`app_quiz_policy`)]);if(K(e.error),K(n.error),K(i.error),K(a.error),L.view!==`unit`||L.unitView?.assignment.id!==t.id)return;L.unitView={assignment:t,unit:t.unit,version:e.data,progress:n.data||t.progress,requirements:i.data,quizPolicy:a.data,loading:!1}}catch(e){if(L.view!==`unit`||L.unitView?.assignment.id!==t.id)return;console.error(`open_unit_error`,e?.message||e),V(`No se pudo abrir la unidad. ${e?.message||``}`.trim()),L.unitView={...L.unitView,loading:!1}}Q()}}async function lr(){let e=L.unitView;if(!e||e.loading)return;let{data:t,error:n}=await r.rpc(`app_unit_requirements`,{p_assignment_id:e.assignment.id});n||L.view===`unit`&&L.unitView?.assignment.id===e.assignment.id&&(L.unitView={...L.unitView,requirements:t},Q())}async function ur(e){let t=e.currentTarget,n=L.unitView;if(!n||n.loading||t.disabled)return;let i=t.dataset.answerKind,a=t.dataset.answerKey,o=t.dataset.answerPart||`reto`,s=i===`exercise`||i===`flashcard`?`exercise:${a}`:`quiz:${o}:${a}`;if(!a)return;if(i===`flashcard`){L.error=``,L.notice=``,t.disabled=!0;try{let{data:e,error:i}=await r.rpc(`app_record_exercise_attempt`,{p_assignment_id:n.assignment.id,p_exercise_key:a,p_answer:{text:t.dataset.answerText||`x`},p_duration_ms:null});if(i)throw i;if(L.view!==`unit`||L.unitView?.assignment.id!==n.assignment.id)return;L.unitResults[s]=e,e.progress&&(L.unitView.progress=e.progress)}catch{if(L.view!==`unit`||L.unitView?.assignment.id!==n.assignment.id)return;V(`No se pudo guardar tu respuesta. Revisa la conexión e intenta de nuevo.`)}Q();return}let c=Number(t.dataset.answerIndex);if(!Number.isNaN(c)){L.error=``,L.notice=``,t.disabled=!0;try{let{data:e,error:t}=i===`exercise`?await r.rpc(`app_record_exercise_attempt`,{p_assignment_id:n.assignment.id,p_exercise_key:a,p_answer:{index:c},p_duration_ms:null}):await r.rpc(`app_submit_quiz_answer`,{p_assignment_id:n.assignment.id,p_part:o,p_question_key:a,p_selected_index:c});if(t)throw t;if(L.view!==`unit`||L.unitView?.assignment.id!==n.assignment.id)return;L.unitResults[s]={...e,selected_index:c},e.progress&&(L.unitView.progress=e.progress)}catch{if(L.view!==`unit`||L.unitView?.assignment.id!==n.assignment.id)return;V(`No se pudo guardar tu respuesta. Revisa la conexión e intenta de nuevo.`)}Q(),lr()}}async function dr(){let e=L.unitView;if(!e||e.loading)return;let t=R.querySelector(`#complete-unit-btn`);t&&(t.disabled=!0,t.textContent=`Guardando…`),L.error=``,L.notice=``;let{data:n,error:i}=await r.rpc(`app_complete_unit`,{p_assignment_id:e.assignment.id});i?(V(i.message||`No se pudo completar la unidad. Revisa la conexión e intenta de nuevo.`),Q()):L.view===`unit`&&L.unitView?.assignment.id===e.assignment.id&&(L.unitView.progress=n,H(`Unidad marcada como completada.`),Q())}function fr(e,t){let n=(L.dashboard?.groups||[]).find(t=>t.id===e),r=new Set((t?.overrides||[]).filter(e=>e.status===`closed`).map(e=>e.student_id));return(n?.students||[]).map(e=>({id:e.id,full_name:e.full_name||`Alumno sin nombre`,student_code:e.student_code||``,selected:!r.has(e.id)}))}function pr({mode:e,unitId:t,versionId:n,groupId:r,assignmentId:i=null}){let a=L.dashboard,o=i?(a?.assignments||[]).find(e=>e.id===i):null,s=r||o?.group_id,c=t||o?.unit_id,l=n||o?.unit_version_id,u=(a?.groups||[]).find(e=>e.id===s);if(!u||!c){V(`No se pudo identificar la unidad o el grupo.`);return}let d=(a?.publishedUnits||[]).find(e=>e.id===c),f=fr(s,o);L.unitAssign={mode:e,unitId:c,versionId:l||Xt(a,c),groupId:s,assignmentId:i,unitTitle:d?.title||`Unidad`,groupName:u.name,students:f,closesAt:o?.closes_at?String(o.closes_at).slice(0,10):``,saving:!1,escHandler:null},gr()}function mr(){let e=L.unitAssign;if(!e)return``;let t=e.students.filter(e=>e.selected).length,n=t===e.students.length,r=t===0;return`
    <div class="unit-assign-overlay" data-unit-assign-overlay>
      <section class="unit-assign-dialog" role="dialog" aria-modal="true" aria-labelledby="unit-assign-title">
        <button type="button" class="ficha-close" data-unit-assign-close aria-label="Cerrar">✕</button>

        <header class="unit-assign-head">
          <span class="card-label">${e.mode===`activate`?`Activar unidad`:`Alumnos de la unidad`}</span>
          <h2 id="unit-assign-title">${B(e.unitTitle)}</h2>
          <p class="muted">${B(e.groupName)} · elige a qué alumnos se activa esta unidad.</p>
        </header>

        <div class="unit-assign-toolbar">
          <span class="pill ${t?`success`:`pill-red`}">${t}/${e.students.length} alumnos seleccionados</span>
          <div class="row">
            <button type="button" class="btn-mini" data-unit-assign-all ${n?`disabled`:``}>Todos</button>
            <button type="button" class="btn-mini" data-unit-assign-none ${r?`disabled`:``}>Ninguno</button>
          </div>
        </div>

        ${e.students.length?`
          <div class="unit-assign-list">
            ${e.students.map(e=>`
              <label class="unit-assign-row ${e.selected?`selected`:``}">
                <input type="checkbox" data-unit-assign-student="${B(e.id)}" ${e.selected?`checked`:``}>
                <span class="unit-assign-avatar" aria-hidden="true">${B((e.full_name||`A`).trim().slice(0,1).toUpperCase())}</span>
                <span class="unit-assign-name">
                  <strong>${B(e.full_name)}</strong>
                  <small>${B(e.student_code||`Sin matrícula`)}</small>
                </span>
                <span class="unit-assign-state">${e.selected?`Incluido`:`Excluido`}</span>
              </label>
            `).join(``)}
          </div>
        `:`<p class="ficha-empty">Este grupo todavía no tiene alumnos.</p>`}

        <label class="field unit-assign-date">
          <span>Fecha de cierre (opcional)</span>
          <input type="date" data-unit-assign-closes value="${B(e.closesAt)}">
          <small class="hint">Si la dejas vacía, la unidad quedará abierta hasta que la cierres.</small>
        </label>

        <div class="unit-assign-error" data-unit-assign-error hidden></div>

        <footer class="unit-assign-foot">
          <button type="button" class="btn ghost" data-unit-assign-close>Cancelar</button>
          <button type="button" class="btn primary" data-unit-assign-save ${t?``:`disabled`}>
            ${e.mode===`activate`?`Activar para ${t} ${t===1?`alumno`:`alumnos`}`:`Guardar cambios`}
          </button>
        </footer>
      </section>
    </div>
  `}function hr(){let e=document.querySelector(`[data-unit-assign-overlay]`),t=L.unitAssign;if(!e||!t)return;let n=()=>_r();e.querySelectorAll(`[data-unit-assign-close]`).forEach(e=>{e.addEventListener(`click`,n)}),e.addEventListener(`click`,t=>{t.target===e&&n()}),t.escHandler=Ve(e,n),e.querySelectorAll(`[data-unit-assign-student]`).forEach(e=>{e.addEventListener(`change`,()=>{let n=t.students.find(t=>t.id===e.dataset.unitAssignStudent);n&&(n.selected=e.checked),gr()})}),e.querySelector(`[data-unit-assign-all]`)?.addEventListener(`click`,()=>{t.students.forEach(e=>{e.selected=!0}),gr()}),e.querySelector(`[data-unit-assign-none]`)?.addEventListener(`click`,()=>{t.students.forEach(e=>{e.selected=!1}),gr()});let r=e.querySelector(`[data-unit-assign-closes]`);r&&r.addEventListener(`change`,()=>{t.closesAt=r.value}),e.querySelector(`[data-unit-assign-save]`)?.addEventListener(`click`,e=>{vr(e.currentTarget)})}function gr(){document.querySelectorAll(`[data-unit-assign-overlay]`).forEach(e=>e.remove()),L.unitAssign?.escHandler&&(L.unitAssign.escHandler(),L.unitAssign.escHandler=null);let e=mr();e?(document.body.insertAdjacentHTML(`beforeend`,e),document.body.classList.add(`unit-assign-open`),hr(),requestAnimationFrame(()=>{document.querySelector(`[data-unit-assign-close]`)?.focus()})):document.body.classList.remove(`unit-assign-open`)}function _r(){L.unitAssign?.escHandler&&L.unitAssign.escHandler(),L.unitAssign=null,document.querySelectorAll(`[data-unit-assign-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`unit-assign-open`)}async function vr(e){let t=L.unitAssign;if(!t||t.saving)return;let n=t.students.filter(e=>e.selected);if(!n.length)return;let i=document.querySelector(`[data-unit-assign-error]`),a=()=>{t.saving=!1,e&&(e.disabled=!1,e.textContent=t.mode===`activate`?`Activar para ${n.length} ${n.length===1?`alumno`:`alumnos`}`:`Guardar cambios`)};i&&(i.hidden=!0,i.textContent=``),t.saving=!0,e&&(e.disabled=!0,e.textContent=`Guardando…`);let o=t.closesAt?`${t.closesAt}T23:59:59`:null;try{let e=t.assignmentId;if(t.mode===`activate`){if(!t.versionId)throw Error(`La unidad no tiene una versión publicada.`);let{data:n,error:i}=await r.from(`unit_assignments`).insert({group_id:t.groupId,unit_id:t.unitId,unit_version_id:t.versionId,status:`active`,visible:!0,opens_at:new Date().toISOString(),closes_at:o,created_by:L.profile?.id??null}).select(`id`).single();if(i)throw i;e=n.id}else{let{error:t}=await r.from(`unit_assignments`).update({closes_at:o}).eq(`id`,e);if(t)throw t}let i=t.students.filter(e=>!e.selected);if(i.length){let t=i.map(t=>({assignment_id:e,student_id:t.id,status:`closed`,created_by:L.profile?.id??null})),{error:n}=await r.from(`student_unit_overrides`).upsert(t,{onConflict:`assignment_id,student_id`});if(n)throw n}if(t.mode===`manage`&&n.length){let{error:t}=await r.from(`student_unit_overrides`).update({status:`active`}).eq(`assignment_id`,e).in(`student_id`,n.map(e=>e.id));if(t)throw t}let a=n.length;_r(),H(t.mode===`activate`?`Unidad activada para ${a} ${a===1?`alumno`:`alumnos`}.`:`Alumnos de la unidad actualizados.`),await G(L.profile)}catch(e){a(),i&&(i.hidden=!1,i.textContent=e?.message||`No se pudo guardar la activación.`)}}function yr(e){let[t,n]=String(e.dataset.activateUnit||``).split(`:`),r=e.dataset.unitGroup||e.closest(`[data-group-id]`)?.dataset.groupId||L.subjectsGroupId;!t||!n||!r||e.disabled?V(`No se pudo identificar la unidad o el grupo.`):(L.error=``,L.notice=``,pr({mode:`activate`,unitId:t,versionId:n,groupId:r}))}function br(e){let t=e.dataset.manageAssignment,n=e.dataset.unitGroup;t&&!e.disabled&&(L.error=``,L.notice=``,pr({mode:`manage`,assignmentId:t,groupId:n}))}async function xr(e,t){let n=e.dataset.closeAssignment||e.dataset.reopenAssignment;if(!n||e.disabled)return;let i=t===`active`;L.error=``,L.notice=``,e.disabled=!0,e.textContent=i?`Reabriendo…`:`Cerrando…`;try{let{error:e}=await r.from(`unit_assignments`).update({status:t,...i?{closes_at:null,opens_at:new Date().toISOString()}:{}}).eq(`id`,n);if(e)throw e;H(i?`Unidad reabierta. Los alumnos pueden continuar.`:`Unidad cerrada. El progreso de los alumnos se conserva.`),await G(L.profile)}catch(t){V(t?.message||`No se pudo ${i?`reabrir`:`cerrar`} la unidad.`),e.disabled=!1,e.textContent=i?`Reabrir`:`Cerrar`}}function Sr(e){return Array.isArray(e)?e.filter(Boolean).map(Cr).join(`, `):``}function Cr(e){return typeof e==`string`?e:e&&typeof e==`object`&&e.name?e.name:``}function wr(e){let t=(Array.isArray(e)?e:[]).map(e=>({name:typeof e==`string`?e:e?.name,matches:Array.isArray(e?.matches)?e.matches.map(String):[]})).filter(e=>!!e.name),n={};for(let e of Me)for(let t of e.tags)n[t]=(n[t]||0)+1;let r=t.map(e=>({...e,weight:e.matches.reduce((e,t)=>e+1/(n[t]||1),0)})).sort((e,t)=>t.weight-e.weight||e.name.localeCompare(t.name)),i=r[0]?.weight||1;return r.map(e=>({name:e.name,matches:e.matches,score:Math.round(e.weight/i*100)}))}function Tr(e){return`<div class="ficha-loading"><span class="spinner" aria-hidden="true"></span><span>${B(e)}</span></div>`}function Er(e,t,n,r,i){return`
    <div class="ficha-stat ${B(r||``)}">
      <span class="ficha-stat-icon" aria-hidden="true">${e}</span>
      <div class="ficha-stat-copy">
        <strong data-ficha-stat="${B(i)}">${B(t)}</strong>
        <small data-ficha-stat-label="${B(i)}">${B(n)}</small>
      </div>
    </div>
  `}function Dr(e,{mini:t=!1,hidden:n=!1}={}){let r=Math.max(0,Math.min(100,Math.round(Number(e)||0))),i=2*Math.PI*42,a=i*(1-r/100),o=t?`score-ring`:`ficha-ring`,s=t?`<strong>${r}</strong>`:`<div class="ficha-ring-center"><strong>${r}</strong><small>/100</small></div>`;return`
    <div class="${o} ${Bt(r)}" ${n?`aria-hidden="true"`:`role="img" aria-label="Score general ${r} de 100"`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle class="ring-track" cx="50" cy="50" r="42" />
        <circle class="ring-fill" cx="50" cy="50" r="42" style="--dash:${i.toFixed(2)};--offset:${a.toFixed(2)}" />
      </svg>
      ${s}
    </div>
  `}function Or(e){return e.length?`
    <div class="ficha-subject-list">
      ${e.map(e=>{let t=e.total?Math.round(e.done/e.total*100):0;return`
          <div class="ficha-subject">
            <div class="ficha-subject-head">
              <strong>${B(e.subject)}</strong>
              <span>${e.done}/${e.total} · ${t}%</span>
            </div>
            <div class="ficha-bar" aria-hidden="true">
              <div class="ficha-bar-fill" style="--bar-color:${B(e.color||`var(--brand)`)};--bar-scale:${(t/100).toFixed(3)}"></div>
            </div>
            <div class="ficha-subject-meta">
              ${e.accuracy==null?`Sin precisión registrada`:`🎯 ${e.accuracy}% precisión`}
              · ${e.done===e.total?`materia completa`:`${e.total-e.done} por completar`}
            </div>
          </div>
        `}).join(``)}
    </div>
  `:`<p class="ficha-empty">Sin avance registrado todavía. Cuando empiece una unidad aparecerá aquí.</p>`}function kr(e){return e?`
    <article class="ficha-card ficha-focus">
      <span class="card-label">Siguiente paso</span>
      <h3>⏭️ ${B(e)}</h3>
      <p class="card-sub">Recomendación: abrir esta unidad en la siguiente sesión y revisar los ejercicios con menor precisión.</p>
      <span class="ficha-focus-chip">Enfoque sugerido</span>
    </article>
  `:`
      <article class="ficha-card ficha-focus ficha-focus-done">
        <span class="card-label">Siguiente paso</span>
        <h3>🎉 ¡Al día!</h3>
        <p class="card-sub">No le falta ninguna unidad por empezar. Aprovecha para reforzar las materias con menor precisión.</p>
      </article>
    `}function Ar(e){return new Map((e.board||[]).map(e=>[e.id,e.name]))}function jr(e,t){let n=Array.isArray(t?.units)?t.units:[],r=Ar(e);return n.length?`
    <div class="ficha-unit-list">
      ${n.map(e=>{let t=e.status||`not_started`,n=t===`completed`||t===`mastered`?`success`:t===`in_progress`?`pill-blue`:``;return`
          <div class="ficha-unit-row">
            <div class="ficha-unit-main">
              <strong>${B(e.unit||`Unidad`)}</strong>
              <small>${B(r.get(e.subject)||`Materia`)} · ${e.attempts||0} intentos${e.accuracy==null?``:` · 🎯 ${Math.round(e.accuracy)}%`}</small>
            </div>
            <span class="pill ${n}">${B(xe[t]||t)}</span>
            <small class="ficha-unit-when">${e.last?B(J(e.last)):`Sin actividad`}</small>
          </div>
        `}).join(``)}
    </div>
  `:`<p class="ficha-empty">Este alumno no tiene unidades asignadas.</p>`}function Mr(e,t,n){let r=Array.isArray(n?.recent)?n.recent:[],i=(e.overview?.recent||[]).filter(e=>e.student===t.student_code).map(e=>({ts:e.ts,kind:e.kind===`completed`?`unidad`:`ejercicio`,text:e.text,ok:e.ok})),a=[...r,...i].filter(e=>e.ts).sort((e,t)=>new Date(t.ts)-new Date(e.ts)).slice(0,10);return a.length?`
    <div class="ficha-timeline">
      ${a.map(e=>{let t=e.kind===`quiz`?`🧠`:e.kind===`unidad`?`📚`:`✏️`;return`
          <div class="ficha-timeline-item">
            <span class="ficha-timeline-dot ${e.ok?`ok`:`bad`}" aria-hidden="true">${e.ok?`✓`:`✗`}</span>
            <div class="ficha-timeline-copy">
              <strong>${B(e.text)}</strong>
              <small>${B(J(e.ts))}</small>
            </div>
            <span class="ficha-timeline-emoji" aria-hidden="true">${t}</span>
          </div>
        `}).join(``)}
    </div>
  `:`<p class="ficha-empty">Sin actividad registrada todavía.</p>`}function Nr(e,t){let n=Array.isArray(t)?t.map(Cr).filter(Boolean):[];return n.length?`
    <div class="ficha-tag-group">
      <span class="card-label">${B(e)}</span>
      <div class="ficha-tags">
        ${n.map(e=>`<span class="ficha-tag">${B(e)}</span>`).join(``)}
      </div>
    </div>
  `:``}function Pr(e){let t=e.personality&&typeof e.personality==`object`?e.personality:null,n=e.aptitude&&typeof e.aptitude==`object`?e.aptitude:null,r=!!t?.completed_at,i=!!n?.completed_at,a=t?.scores||{},o=Array.isArray(n?.career_suggestions)?n.career_suggestions:[],s=Array.isArray(n?.interests)?n.interests:[];return`
    <div class="ficha-test-results">
      <article class="ficha-card">
        <div class="ficha-card-head">
          <div>
            <h3>🧠 Test de personalidad</h3>
            <p class="card-sub">${r?`Respondido ${B(J(t.completed_at))}`:`El alumno todavía no ha respondido este test.`}</p>
          </div>
          <span class="pill ${r?`success`:``}">${r?`Completado`:`Pendiente`}</span>
        </div>
        ${r?`
          <div class="test-score-list">
            ${Object.entries(ke).map(([e,t])=>{let n=Number(a[e]??0);return`
                <div class="test-score">
                  <div class="test-score-head">
                    <span>${t.emoji} ${B(t.label)}</span>
                    <strong>${n}%</strong>
                  </div>
                  <div class="ficha-bar" aria-hidden="true">
                    <div class="ficha-bar-fill" style="--bar-color:${n>=70?`var(--good)`:n>=40?`var(--brand)`:`var(--amber)`};--bar-scale:${(Math.max(0,Math.min(100,n))/100).toFixed(3)}"></div>
                  </div>
                </div>
              `}).join(``)}
          </div>
        `:`<p class="ficha-empty">Cuando lo complete, aquí verás sus rasgos principales.</p>`}
      </article>

      <article class="ficha-card">
        <div class="ficha-card-head">
          <div>
            <h3>🧭 Orientación vocacional</h3>
            <p class="card-sub">${i?`Respondido ${B(J(n.completed_at))}`:`El alumno todavía no ha respondido este test.`}</p>
          </div>
          <span class="pill ${i?`success`:``}">${i?`Completado`:`Pendiente`}</span>
        </div>
        ${i?`
          ${o.length?`
            <div class="test-career-results">
              ${wr(o).slice(0,6).map(e=>`
                  <div class="test-career-row">
                    <div>
                      <strong>${B(e.name)}</strong>
                      <small>${e.matches.map(e=>B(e)).join(` · `)||`Coincide con su perfil`}</small>
                    </div>
                    <div class="test-career-score">
                      <div class="ficha-bar" aria-hidden="true">
                        <div class="ficha-bar-fill" style="--bar-color:var(--brand-2);--bar-scale:${(Math.max(0,Math.min(100,e.score))/100).toFixed(3)}"></div>
                      </div>
                      <strong>${e.score}%</strong>
                    </div>
                  </div>
                `).join(``)}
            </div>
          `:``}
          ${s.length?`
            <div class="test-summary-block">
              <span class="card-label">Intereses detectados</span>
              <div class="ficha-tags">${s.slice(0,12).map(e=>`<span class="ficha-tag">${B(e)}</span>`).join(``)}</div>
            </div>
          `:``}
        `:`<p class="ficha-empty">Cuando lo complete, aquí verás sus intereses y carreras sugeridas.</p>`}
      </article>
    </div>
  `}function Fr(e,t){let n=[[`Carreras sugeridas`,t.career_suggestions],[`Intereses`,t.interests],[`Aptitudes`,t.aptitudes],[`Fortalezas`,t.strengths],[`Áreas a trabajar`,t.weaknesses]].map(([e,t])=>Nr(e,t)).filter(Boolean).join(``);return`
    <div class="ficha-profile-summary">
      <div class="ficha-profile-career">
        <span class="card-label">Meta vocacional</span>
        <h3>${B(t.career_choice||`Aún sin definir`)}</h3>
        <p class="card-sub">${t.career_choice?`Carrera objetivo registrada para orientar su ruta.`:`Define la carrera que quiere estudiar para personalizar el acompañamiento.`}</p>
      </div>
      ${n?`<div class="ficha-tag-groups">${n}</div>`:`<p class="ficha-empty">Todavía no hay intereses ni aptitudes registradas.</p>`}
    </div>

    ${Pr(t)}

    <form class="form ficha-profile-form" data-save-profile="${B(e.id)}">
      <div class="ficha-form-grid">
        <label class="field"><span>Carrera que quiere</span><input name="career_choice" value="${B(t.career_choice||``)}" placeholder="ej. Medicina"></label>
        <label class="field"><span>Áreas a trabajar (separadas por coma)</span><input name="weaknesses" value="${B(Sr(t.weaknesses))}" placeholder="organización, ansiedad…"></label>
        <label class="field wide"><span>Notas de orientación vocacional</span><textarea name="vocational_notes" placeholder="Acuerdos, seguimiento y observaciones de orientación…">${B(t.vocational_notes||``)}</textarea></label>
      </div>
      <p class="hint">🔒 Carreras sugeridas, intereses, aptitudes y fortalezas salen de los tests del alumno; no se editan a mano.</p>
      <div class="ficha-form-actions">
        <button class="btn primary" type="submit">Guardar perfil profesional</button>
      </div>
    </form>
  `}function Ir(e){return`
    <div class="ficha-observations-layout">
      <article class="ficha-card">
        <div class="ficha-card-head">
          <div><h3>✍️ Nueva observación</h3><p class="card-sub">Registra acuerdos, avances o situaciones a dar seguimiento.</p></div>
        </div>
        <form class="form" data-add-observation="${B(e.id)}">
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
        <div data-observations-list="${B(e.id)}">${Tr(`Cargando observaciones…`)}</div>
      </article>
    </div>
  `}function Lr(e,t,n=null){let r=e.studentProfiles?.get(t.id)||{},i=Vt(e,t.student_code),a=Ht(e,t.student_code),o=(e.overview?.scores?.students||[]).find(e=>e.code===t.student_code)||{},s=n?.stats||{},c=Number(o.score??0),l=Number(s.xp??o.xp??t.stats?.xp_total??0),u=Number(s.streak??t.stats?.current_streak??0),d=Number(s.best??t.stats?.best_streak??0),f=Number(s.units??o.units_done??t.stats?.units_completed??0),p=Number(o.units_total??e.overview?.published_units_total??0),m=s.accuracy??o.accuracy??null,h=Number(o.absences??0),g=s.last||t.stats?.last_activity_date||null,_=(t.full_name||`A`).trim().slice(0,1).toUpperCase(),v=t.status||`active`,y=v===`active`?`Activa`:v===`inactive`?`Inactiva`:v;return`
    <div class="ficha-overlay" data-ficha-overlay>
      <section class="ficha-dialog" role="dialog" aria-modal="true" aria-labelledby="ficha-title" data-ficha-dialog="${B(t.id)}" data-detail-loaded="${n?`1`:`0`}">
        <button type="button" class="ficha-close" data-ficha-close aria-label="Cerrar ficha">✕</button>

        <header class="ficha-hero">
          <div class="ficha-hero-main">
            <div class="ficha-avatar" aria-hidden="true">${B(_)}</div>
            <div class="ficha-identity">
              <span class="ficha-eyebrow">Ficha del alumno</span>
              <h2 id="ficha-title">${B(t.full_name||`Alumno sin nombre`)}</h2>
              <div class="ficha-meta">
                <span class="ficha-chip">🎓 ${B(t.student_code||`—`)}</span>
                <span class="ficha-chip">👥 ${B(t.group_name||`Sin grupo`)}</span>
                <span class="ficha-chip ${v===`active`?`success`:``}">${B(y)}</span>
              </div>
            </div>
          </div>
          <div class="ficha-score">
            ${Dr(c)}
            <span>Score general</span>
            <small data-ficha-last>${g?`Última actividad ${B(J(g))}`:`Sin actividad registrada`}</small>
          </div>
        </header>

        <div class="ficha-stat-grid">
          ${Er(`⚡`,l.toLocaleString(`es-MX`),`XP acumulados`,`violet`,`xp`)}
          ${Er(`🔥`,u,d?`Racha actual · récord ${d}`:`Racha actual`,`amber`,`streak`)}
          ${Er(`📚`,p?`${f}/${p}`:f,`Unidades completadas`,`blue`,`units`)}
          ${Er(`🎯`,m==null?`—`:`${Math.round(m)}%`,`Precisión en ejercicios`,`green`,`accuracy`)}
          ${Er(`🗓️`,h,`Faltas registradas`,h?`red`:`green`,`absences`)}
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
                ${Or(i)}
              </article>

              ${kr(a)}

              <article class="ficha-card ficha-span-2">
                <div class="ficha-card-head">
                  <div><h3>🧩 Unidades asignadas</h3><p class="card-sub">Estatus, intentos y precisión por unidad.</p></div>
                </div>
                <div data-ficha-units>${n?jr(e,n):Tr(`Cargando unidades…`)}</div>
              </article>

              <article class="ficha-card ficha-span-2">
                <div class="ficha-card-head">
                  <div><h3>🕒 Actividad reciente</h3><p class="card-sub">Últimos ejercicios y quizzes registrados.</p></div>
                </div>
                <div data-ficha-activity>${n?Mr(e,t,n):Tr(`Cargando actividad…`)}</div>
              </article>
            </div>
          </section>

          <section class="ficha-panel hidden" data-ficha-panel="perfil" id="ficha-panel-perfil" role="tabpanel">
            <div data-ficha-profile-panel>${Fr(t,r)}</div>
          </section>

          <section class="ficha-panel hidden" data-ficha-panel="observaciones" id="ficha-panel-observaciones" role="tabpanel">
            ${Ir(t)}
          </section>
        </div>
      </section>
    </div>
  `}function Rr(e,t=`ok`){if(!document.querySelector(`.ficha-dialog`)){t===`error`?V(e):H(e);return}let n=document.querySelector(`[data-ficha-toast]`);n||(n=document.createElement(`div`),n.dataset.fichaToast=``,document.body.appendChild(n)),n.className=`ficha-toast ${t}`,n.textContent=e,clearTimeout(n._hideTimer),n._hideTimer=setTimeout(()=>n.remove(),4200)}function zr(e,t=document){let n=t.querySelector(`[data-save-profile="${e}"]`);n&&n.addEventListener(`submit`,t=>Gr(t,e))}function Br(e){let t=document.querySelector(`[data-ficha-overlay]`);if(!t)return;let n=()=>Vr();t.querySelectorAll(`[data-ficha-close]`).forEach(e=>{e.addEventListener(`click`,n)}),t.addEventListener(`click`,e=>{e.target===t&&n()}),t.querySelectorAll(`[data-ficha-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.fichaTab;t.querySelectorAll(`[data-ficha-tab]`).forEach(t=>{let n=t===e;t.classList.toggle(`active`,n),t.setAttribute(`aria-selected`,String(n))}),t.querySelectorAll(`[data-ficha-panel]`).forEach(e=>{e.classList.toggle(`hidden`,e.dataset.fichaPanel!==n)})})}),zr(e,t);let r=t.querySelector(`[data-add-observation="${e}"]`);r&&r.addEventListener(`submit`,t=>qr(t,e)),L.fichaEscHandler=Ve(t,n),Kr(e)}function Vr({silent:e=!1}={}){let t=document.querySelector(`[data-ficha-overlay]`);t&&t.remove(),document.querySelectorAll(`[data-ficha-toast]`).forEach(e=>e.remove()),document.body.classList.remove(`ficha-open`),L.fichaEscHandler&&=(L.fichaEscHandler(),null);let n=L.fichaTrigger;L.fichaStudentId=null,L.fichaTrigger=null,!e&&n?.isConnected&&n.focus()}function Hr(e,t=null){let n=L.dashboard,r=(n?.students||[]).find(t=>t.id===e);r&&(Vr({silent:!0}),L.fichaStudentId=e,L.fichaTrigger=t,document.body.insertAdjacentHTML(`beforeend`,Lr(n,r)),document.body.classList.add(`ficha-open`),Br(e),Wr(e),requestAnimationFrame(()=>{document.querySelector(`[data-ficha-close]`)?.focus()}))}function Ur(e,t,n){let r=[...document.querySelectorAll(`[data-ficha-dialog]`)].find(e=>e.dataset.fichaDialog===t.id);if(!r)return;let i=n?.stats||{},a=(e.overview?.scores?.students||[]).find(e=>e.code===t.student_code)||{},o=Number(a.units_total??e.overview?.published_units_total??0),s=(e,t)=>{let n=r.querySelector(`[data-ficha-stat="${e}"]`);n&&(n.textContent=t)};s(`xp`,Number(i.xp??a.xp??0).toLocaleString(`es-MX`)),s(`streak`,String(i.streak??0)),i.best!=null&&((e,t)=>{let n=r.querySelector(`[data-ficha-stat-label="${e}"]`);n&&(n.textContent=t)})(`streak`,`Racha actual · récord ${i.best}`),s(`units`,o?`${i.units??0}/${o}`:String(i.units??0)),s(`accuracy`,i.accuracy==null?`—`:`${Math.round(i.accuracy)}%`);let c=r.querySelector(`[data-ficha-last]`);c&&(c.textContent=i.last?`Última actividad ${J(i.last)}`:`Sin actividad registrada`);let l=r.querySelector(`[data-ficha-units]`);l&&(l.innerHTML=jr(e,n));let u=r.querySelector(`[data-ficha-activity]`);u&&(u.innerHTML=Mr(e,t,n)),r.dataset.detailLoaded=`1`}async function Wr(e){let{data:t,error:n}=await r.rpc(`app_student_detail`,{p_student_id:e}),i=[...document.querySelectorAll(`[data-ficha-dialog]`)].find(t=>t.dataset.fichaDialog===e);if(!i)return;if(n||!t){let e=`No se pudo cargar el detalle: ${n?.message||`error`}`,t=i.querySelector(`[data-ficha-units]`),r=i.querySelector(`[data-ficha-activity]`);t&&(t.innerHTML=`<p class="ficha-empty">${B(e)}</p>`),r&&(r.innerHTML=`<p class="ficha-empty">${B(e)}</p>`);return}let a=(L.dashboard?.students||[]).find(t=>t.id===e);a&&Ur(L.dashboard,a,t)}async function Gr(e,t){e.preventDefault();let n=e.currentTarget,i=new FormData(n),a=e=>String(e||``).split(`,`).map(e=>e.trim()).filter(Boolean),o=e=>{let t=String(e||``).trim();if(!t)return{};try{let e=JSON.parse(t);return e&&typeof e==`object`?e:{nota:t}}catch{return{nota:t}}},s={student_id:t,career_choice:String(i.get(`career_choice`)||``).trim()||null,weaknesses:a(i.get(`weaknesses`)),vocational_notes:String(i.get(`vocational_notes`)||``).trim()||null,updated_at:new Date().toISOString()};i.has(`career_suggestions`)&&(s.career_suggestions=a(i.get(`career_suggestions`))),i.has(`interests`)&&(s.interests=a(i.get(`interests`))),i.has(`aptitudes`)&&(s.aptitudes=a(i.get(`aptitudes`))),i.has(`strengths`)&&(s.strengths=a(i.get(`strengths`))),i.has(`personality`)&&(s.personality=o(i.get(`personality`))),i.has(`aptitude`)&&(s.aptitude=o(i.get(`aptitude`))),L.error=``,L.notice=``;let c=n.querySelector(`button[type="submit"]`);c&&(c.disabled=!0);let{error:l}=await r.from(`student_profiles`).upsert(s,{onConflict:`student_id`});if(c&&(c.disabled=!1),l){Rr(l?.message||`No se pudo guardar el perfil profesional.`,`error`);return}if(L.dashboard?.studentProfiles){let e=L.dashboard.studentProfiles.get(t)||{};L.dashboard.studentProfiles.set(t,{...e,...s})}let u=document.querySelector(`[data-ficha-profile-panel]`),d=(L.dashboard?.students||[]).find(e=>e.id===t);u&&d&&L.dashboard?.studentProfiles&&(u.innerHTML=Fr(d,L.dashboard.studentProfiles.get(t)||{}),zr(t,u)),Rr(`Perfil profesional guardado.`,`ok`)}async function Kr(e){let t=document.querySelector(`[data-observations-list="${e}"]`);if(!t)return;let{data:n,error:i}=await r.from(`observations`).select(`id,category,body,visibility,created_at,author_id`).eq(`student_id`,e).is(`deleted_at`,null).order(`created_at`,{ascending:!1});t.innerHTML=i||!n?.length?i?`<p class="ficha-empty">No se pudieron cargar las observaciones: ${B(i.message||`error`)}</p>`:`<p class="ficha-empty">Sin observaciones todavía. La primera que registres aparecerá aquí.</p>`:`
    <div class="ficha-observation-list">
      ${n.map(e=>`
        <article class="ficha-observation">
          <div class="ficha-observation-head">
            <span class="ficha-chip">${B(e.category||`General`)}</span>
            <span class="ficha-chip ${e.visibility===`family`?`success`:``}">${e.visibility===`family`?`👨‍👩‍👧 Tutor`:`🔒 Interno`}</span>
            <small>${B(J(e.created_at))}</small>
          </div>
          <p>${B(e.body)}</p>
        </article>
      `).join(``)}
    </div>
  `}async function qr(e,t){e.preventDefault();let n=e.currentTarget,i=new FormData(n),a=String(i.get(`category`)||``).trim(),o=String(i.get(`body`)||``).trim(),s=String(i.get(`visibility`)||`internal`);if(!o)return;let c=n.querySelector(`button[type="submit"]`);c&&(c.disabled=!0),L.error=``,L.notice=``;let{error:l}=await r.from(`observations`).insert({student_id:t,author_id:L.profile?.id??null,category:a||null,body:o,visibility:s});l?(Rr(l?.message||`No se pudo guardar la observación.`,`error`),c&&(c.disabled=!1)):(n.reset(),c&&(c.disabled=!1),await Kr(t),Rr(`Observación guardada.`,`ok`))}async function Jr(e){let t=e.dataset.saveGrade,n=e.dataset.student,i=e.closest(`.assessment-box`)?.querySelector(`[data-grade-student="${n}"]`);if(!t||!n||!i||e.disabled)return;let a=i.value.trim(),o=a===``?null:Number(a);if(o!==null&&(Number.isNaN(o)||o<0)){V(`El puntaje debe ser un número válido.`);return}L.error=``,L.notice=``,e.disabled=!0,e.textContent=`…`;let{error:s}=await r.from(`grades`).upsert({assessment_id:t,student_id:n,score:o,status:o===null?`pending`:`recorded`,recorded_by:L.profile?.id??null,recorded_at:new Date().toISOString()},{onConflict:`assessment_id,student_id`});s?(V(s?.message||`No se pudo guardar la calificación.`),e.disabled=!1,e.textContent=`Guardar`):(H(`Calificación guardada.`),e.disabled=!1,e.textContent=`Guardar`)}async function Yr(e){e.preventDefault();let t=e.currentTarget,n=new FormData(t),i=t.dataset.createAssessment,a=t.dataset.group,o=String(n.get(`name`)||``).trim(),s=String(n.get(`type`)||`other`),c=Number(n.get(`max_score`)||0),l=String(n.get(`assessment_date`)||``).trim()||null,u=String(n.get(`term_id`)||``);if(!o||!c||c<=0||!a){V(`Completa nombre, puntaje máximo y grupo.`);return}if(u||=L.dashboard?.terms?.[0]?.id,!u){V(`No hay un trimestre configurado para esta evaluación.`);return}let d=t.querySelector(`button[type="submit"]`);d&&(d.disabled=!0),L.error=``,L.notice=``;let{error:f}=await r.from(`assessments`).insert({group_id:a,subject_id:i,term_id:u,name:o,type:s,max_score:c,assessment_date:l,created_by:L.profile?.id??null});f?(V(f?.message?.includes(`duplicate`)||f?.code===`23505`?`Ya existe una evaluación con ese nombre en la materia.`:f?.message||`No se pudo crear la evaluación.`),d&&(d.disabled=!1)):(H(`Evaluación creada. Ahora puedes calificar a cada alumno.`),await G(L.profile))}async function Xr(e){e.preventDefault();let t=e.currentTarget,n=new FormData(t),i=String(n.get(`group_id`)||``),a=String(n.get(`subject_id`)||``),o=String(n.get(`unit_id`)||``).trim(),s=String(n.get(`title`)||``).trim(),c=String(n.get(`instructions`)||``).trim(),l=String(n.get(`task_type`)||`project`),u=Number(n.get(`max_score`)||0),d=String(n.get(`due_at`)||``).trim();if(!i||!a||!s||!u||u<=0){V(`Completa grupo, materia, título y puntaje máximo.`);return}let f=t.querySelector(`button[type="submit"]`);f&&(f.disabled=!0,f.textContent=`Creando…`),L.error=``,L.notice=``;let{error:p}=await r.from(`tasks`).insert({group_id:i,subject_id:a,unit_id:o||null,title:s,instructions:c||null,task_type:l,due_at:d?new Date(d).toISOString():null,max_score:u,created_by:L.profile?.id??null});p?(V(p?.message||`No se pudo crear la tarea.`),f&&(f.disabled=!1,f.textContent=`Crear tarea`)):(H(`Tarea creada. Ya puedes registrar entregas y calificaciones.`),await Zr(),await Qr().catch(()=>{}),$())}async function Zr(){let{data:e,error:t}=await r.rpc(`app_staff_tasks`);if(t)throw t;L.dashboard&&(L.dashboard.tasks=(e||{}).tasks||[])}async function Qr(){let{data:e,error:t}=await r.rpc(`app_activity_log`,{p_limit:80});if(t)throw t;L.dashboard&&(L.dashboard.activity=(e||{}).entries||[])}async function $r(e){let t=e.closest(`[data-task-row]`);if(!t)return;let n=t.dataset.taskId,i=t.dataset.studentId,a=t.dataset.status||`pending`,o=t.querySelector(`[data-task-score]`),s=String(o?.value||``).trim(),c=s===``?null:Number(s),l=Number(o?.max||0);if(c!==null&&Number.isNaN(c)){V(`El puntaje debe ser un número.`);return}if(c!==null&&l&&c>l){V(`El puntaje no puede superar ${l}.`);return}e.disabled=!0;let u=e.textContent;e.textContent=`…`,L.error=``,L.notice=``;let d=a===`pending`?null:new Date().toISOString(),{error:f}=await r.from(`task_submissions`).upsert({task_id:n,student_id:i,status:a,score:c,submitted_at:d,recorded_by:L.profile?.id??null,updated_at:new Date().toISOString()},{onConflict:`task_id,student_id`});if(f){V(f?.message||`No se pudo guardar la entrega.`),e.disabled=!1,e.textContent=u;return}let p=(L.dashboard?.tasks||[]).find(e=>e.id===n);if(p){let e=(p.submissions||[]).find(e=>e.student_id===i);e&&(e.status=a,e.score=c,e.submitted_at=d,e.updated_at=new Date().toISOString());let t=(p.submissions||[]).filter(e=>e.status===`submitted`||e.status===`late`).length,r=R.querySelector(`[data-task-count="${n}"]`);r&&(r.textContent=`${t}/${(p.submissions||[]).length} entregadas`)}await Qr().catch(()=>{}),e.disabled=!1,e.textContent=`✓ Guardado`,window.setTimeout(()=>{e.textContent=u},1600)}function ei(e){let t=L.dashboard;if(!t)return[];let n=(t.groups||[]).find(t=>t.id===e);return Array.isArray(n?.students)&&n.students.length?n.students:(t.students||[]).filter(t=>t.group_id===e)}async function ti(e,t){let n=R.querySelector(`[data-history-box="${e}"]`);if(!n)return;if(!n.classList.contains(`hidden`)){n.classList.add(`hidden`),t.textContent=`Ver historial`;return}n.classList.remove(`hidden`),t.textContent=`Ocultar historial`,n.innerHTML=`<div class="spinner" aria-hidden="true"></div>`;let i=ei(e),{data:a,error:o}=await r.from(`attendance_sessions`).select(`id,session_date`).eq(`group_id`,e).order(`session_date`,{ascending:!1}).limit(12);if(o||!a?.length){n.innerHTML=`<p class="empty-state">Todavía no hay sesiones de asistencia registradas.</p>`;return}let s=a.map(e=>e.id),{data:c,error:l}=await r.from(`attendance`).select(`session_id,student_id,status`).in(`session_id`,s);if(l){n.innerHTML=`<p class="empty-state">No se pudo cargar el historial.</p>`;return}let u={present:`✅`,late:`⏰`,excused:`✳️`,absent:`❌`},d=new Map;for(let e of i)d.set(e.id,{name:e.full_name,code:e.student_code,cells:new Map,absences:0});for(let e of c||[]){let t=d.get(e.student_id);t&&(t.cells.set(e.session_id,e.status),e.status===`absent`&&(t.absences+=1))}n.innerHTML=`
    <table class="attendance-history-table">
      <thead>
        <tr>
          <th>Alumno</th>
          ${a.map(e=>`<th>${B(q(String(e.session_date).slice(0,10)))}</th>`).join(``)}
          <th>Faltas</th>
        </tr>
      </thead>
      <tbody>
        ${[...d.values()].map(e=>`
          <tr>
            <td><strong>${B(e.name)}</strong><div class="muted"><small>${B(e.code)}</small></div></td>
            ${a.map(t=>`<td>${u[e.cells.get(t.id)]||`·`}</td>`).join(``)}
            <td>${e.absences}</td>
          </tr>
        `).join(``)}
      </tbody>
    </table>
    <p class="muted"><small>✅ presente · ⏰ tarde · ✳️ justificado · ❌ falta · · sin registro</small></p>
  `}function $(){Vr({silent:!0}),Vn({silent:!0}),_r(),pn(),R.innerHTML=Jn(L.profile),R.querySelector(`#logout-btn`).addEventListener(`click`,Di);let e=(e={})=>k(R,{onClose:()=>{$(),G(L.profile)},...e});R.querySelectorAll(`[data-open-final-exam]`).forEach(t=>{t.addEventListener(`click`,()=>e())}),R.querySelectorAll(`[data-resume-final-exam]`).forEach(t=>{t.addEventListener(`click`,()=>e({resume:!0}))}),R.querySelectorAll(`[data-preview-final-exam]`).forEach(e=>{e.addEventListener(`click`,()=>{k(R,{preview:!0,onClose:$})})}),R.querySelectorAll(`[data-open-unit]`).forEach(e=>{e.addEventListener(`click`,()=>cr(e.dataset.openUnit))}),R.querySelectorAll(`[data-subject-filter]`).forEach(e=>{e.addEventListener(`click`,()=>{L.subjectFilter=e.dataset.subjectFilter||`all`,$()})}),R.querySelectorAll(`[data-consent-ack]`).forEach(e=>{e.addEventListener(`change`,()=>{R.querySelectorAll(`[data-consent-student]`).forEach(t=>{t.disabled=!e.checked})})}),R.querySelectorAll(`[data-consent-student]`).forEach(e=>{e.addEventListener(`click`,()=>Ti(e.dataset.consentStudent,e))}),R.querySelectorAll(`[data-revoke-consent]`).forEach(e=>{e.addEventListener(`click`,()=>{Ei(e.dataset.revokeConsent,e.dataset.revokeName||``,e)})}),R.querySelectorAll(`[data-invite-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=R.querySelector(`[data-invite-form="${e.dataset.inviteToggle}"]`);t&&t.classList.toggle(`hidden`)})}),R.querySelectorAll(`[data-invite-cancel]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=R.querySelector(`[data-invite-form="${e.dataset.inviteCancel}"]`);t&&t.classList.add(`hidden`)})}),R.querySelectorAll(`[data-invite-form]`).forEach(e=>{e.addEventListener(`submit`,wi)}),R.querySelectorAll(`[data-staff-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{L.staffTab=e.dataset.staffTab,L.error=``,L.notice=``,$()})}),R.querySelectorAll(`[data-pagination]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.page);!Number.isFinite(t)||t<1||(e.dataset.pagination===`payments`&&(L.paymentsPage=t),$(),R.querySelector(`[data-pagination]`)?.scrollIntoView({block:`nearest`}))})}),R.querySelectorAll(`[data-ficha-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>Hr(e.dataset.fichaToggle,e))}),R.querySelectorAll(`[data-toggle-grades]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=R.querySelector(`[data-grades-editor="${e.dataset.toggleGrades}"]`);t&&t.classList.toggle(`hidden`)})}),R.querySelectorAll(`[data-save-grade]`).forEach(e=>{e.addEventListener(`click`,()=>Jr(e))}),R.querySelectorAll(`[data-create-assessment]`).forEach(e=>{e.addEventListener(`submit`,Yr)}),R.querySelectorAll(`[data-history-open]`).forEach(e=>{e.addEventListener(`click`,()=>ti(e.dataset.historyOpen,e))});let t=R.querySelector(`#create-teacher-form`);t&&t.addEventListener(`submit`,si);let n=R.querySelector(`#create-group-form`);n&&n.addEventListener(`submit`,ni),R.querySelectorAll(`[data-group-schedule-form]`).forEach(e=>{e.addEventListener(`submit`,t=>ri(t,e.dataset.groupScheduleForm))}),R.querySelectorAll(`[data-toggle-group-exam]`).forEach(e=>{e.addEventListener(`click`,()=>ii(e))}),R.querySelectorAll(`[data-save-group-attempts]`).forEach(e=>{e.addEventListener(`click`,()=>oi(e))}),R.querySelector(`[data-save-global-attempts]`)?.addEventListener(`click`,e=>{ai(e.currentTarget)}),R.querySelectorAll(`[data-invite-student-form]`).forEach(e=>{e.addEventListener(`submit`,t=>{hi(t,e.querySelector(`[data-invite-groups]`)?.value||e.dataset.inviteGroupDefault||``)})}),R.querySelectorAll(`[data-copy-invitation]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=e.closest(`[data-student-invitation]`)?.querySelector(`[data-invitation-url]`);if(t)try{await navigator.clipboard.writeText(t.value),e.textContent=`Copiado ✓`,setTimeout(()=>{e.textContent=`Copiar enlace`},2e3)}catch{t.select(),e.textContent=`Copia manual`}})}),R.querySelectorAll(`[data-dismiss-invitation]`).forEach(e=>{e.addEventListener(`click`,()=>{L.studentInvitation=null,$()})}),R.querySelectorAll(`[data-reset-student]`).forEach(e=>{e.addEventListener(`click`,()=>ci(e.dataset.resetStudent,e))}),R.querySelectorAll(`[data-reissue-invite]`).forEach(e=>{e.addEventListener(`click`,()=>gi(e.dataset.reissueInvite,e))}),R.querySelectorAll(`[data-toggle-user]`).forEach(e=>{e.addEventListener(`click`,()=>li(e))}),R.querySelectorAll(`[data-ban-account]`).forEach(e=>{e.addEventListener(`click`,()=>ui(e))}),R.querySelectorAll(`[data-save-setting]`).forEach(e=>{e.addEventListener(`click`,()=>di(e.dataset.saveSetting,e))}),R.querySelectorAll(`[data-resolve-request]`).forEach(e=>{e.addEventListener(`click`,()=>Ot(e))}),R.querySelectorAll(`[data-create-student-group]`).forEach(e=>{e.addEventListener(`submit`,t=>fi(t,e.dataset.createStudentGroup))});let r=R.querySelector(`#admin-create-student-form`);r&&r.addEventListener(`submit`,e=>{fi(e,r.querySelector(`[data-admin-groups]`)?.value)}),R.querySelectorAll(`[data-advise-student]`).forEach(e=>{e.addEventListener(`click`,()=>_i(e.dataset.adviseStudent))}),R.querySelectorAll(`[data-attendance-open]`).forEach(e=>{e.addEventListener(`click`,()=>yi(e.dataset.attendanceOpen))}),R.querySelectorAll(`[data-attendance-close]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=R.querySelector(`[data-attendance-area="${e.dataset.attendanceClose}"]`);t&&t.classList.add(`hidden`),e.style.display=`none`;let n=R.querySelector(`[data-attendance-open="${e.dataset.attendanceClose}"]`);n&&(n.style.display=``)})}),R.querySelectorAll(`[data-student-detail]`).forEach(e=>{e.addEventListener(`click`,()=>Hr(e.dataset.studentDetail,e))}),R.querySelectorAll(`[data-start-test]`).forEach(e=>{e.addEventListener(`click`,()=>Bn(e.dataset.startTest))}),R.querySelectorAll(`[data-activate-unit]`).forEach(e=>{e.addEventListener(`click`,()=>yr(e))}),R.querySelectorAll(`[data-manage-assignment]`).forEach(e=>{e.addEventListener(`click`,()=>br(e))}),R.querySelectorAll(`[data-open-pay-dialog]`).forEach(e=>{e.addEventListener(`click`,()=>dn(e.dataset.openPayDialog,e.dataset.payMode||`payment`))}),R.querySelectorAll(`[data-void-payment]`).forEach(e=>{e.addEventListener(`click`,()=>mn(e))}),R.querySelectorAll(`[data-receipt-payment]`).forEach(e=>{e.addEventListener(`click`,()=>hn(e.dataset.receiptPayment))});let i=R.querySelector(`[data-subjects-group]`);i&&i.addEventListener(`change`,()=>{L.subjectsGroupId=i.value,$()}),R.querySelectorAll(`[data-close-assignment]`).forEach(e=>{e.addEventListener(`click`,()=>xr(e,`closed`))}),R.querySelectorAll(`[data-reopen-assignment]`).forEach(e=>{e.addEventListener(`click`,()=>xr(e,`active`))});let a=R.querySelector(`#sidebar-toggle`);a&&a.addEventListener(`click`,()=>{L.sidebarCollapsed=!L.sidebarCollapsed,localStorage.setItem(`ecoems_sidebar`,L.sidebarCollapsed?`collapsed`:`open`);let e=R.querySelector(`.staff-app`);e&&e.classList.toggle(`collapsed`,L.sidebarCollapsed);let t=!L.sidebarCollapsed;a.setAttribute(`aria-expanded`,String(t)),a.title=t?`Ocultar menú`:`Mostrar menú`;let n=a.querySelector(`.nav-emoji`),r=a.querySelector(`.nav-text`);n&&(n.textContent=t?`«`:`»`),r&&(r.textContent=t?`Ocultar menú`:`Mostrar menú`)}),R.querySelectorAll(`[data-subject-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.subjectToggle;Le(t);let n=e.closest(`.board-subject`);if(!n)return;let r=L.collapsedSubjects.has(t);n.classList.toggle(`collapsed`,r),e.setAttribute(`aria-expanded`,String(!r))})}),R.querySelectorAll(`[data-activity-filter]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.activityFilter;R.querySelectorAll(`[data-activity-filter]`).forEach(t=>{t.classList.toggle(`active`,t===e)}),R.querySelectorAll(`[data-activity-kind]`).forEach(e=>{e.classList.toggle(`hidden`,t!==`todo`&&e.dataset.activityKind!==t)})})});let o=R.querySelector(`#create-task-form`);o&&o.addEventListener(`submit`,Xr),R.querySelectorAll(`[data-task-status]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.closest(`[data-task-row]`);t&&(t.dataset.status=e.dataset.taskStatus,t.querySelectorAll(`[data-task-status]`).forEach(t=>{t.classList.toggle(`active`,t===e)}))})}),R.querySelectorAll(`[data-save-task-submission]`).forEach(e=>{e.addEventListener(`click`,()=>$r(e))}),Ke(),L.staffTab===`asistencia`&&$t()}async function ni(e){e.preventDefault();let t=e.currentTarget,n=new FormData(t),i=String(n.get(`name`)||``).trim(),a=String(n.get(`level`)||``).trim(),o=String(n.get(`teacher_id`)||``).trim(),s=L.dashboard?.activeYear?.id||L.dashboard?.year?.id;if(!i||!o||!s){V(`Completa el nombre, el profesor y asegúrate de tener un año escolar activo.`);return}let c=t.querySelector(`button[type="submit"]`);c&&(c.disabled=!0,c.textContent=`Creando…`),L.error=``,L.notice=``;try{let{error:e}=await r.from(`groups`).insert({academic_year_id:s,name:i,level:a||null,teacher_id:o,active:!0});if(e)throw e;H(`Grupo ${i} creado. Ahora puedes configurar su horario y examen.`),t.reset(),await G(L.profile)}catch(e){V(e?.message||`No se pudo crear el grupo.`),c&&(c.disabled=!1,c.textContent=`Crear grupo`)}}async function ri(e,t){e.preventDefault();let n=e.currentTarget,i=[...n.querySelectorAll(`input[name="days"]:checked`)].map(e=>Number(e.value)).sort((e,t)=>e-t),a=n.querySelector(`input[name="start"]`)?.value||null,o=n.querySelector(`input[name="end"]`)?.value||null,s=n.querySelector(`button[type="submit"]`);s&&(s.disabled=!0,s.textContent=`Guardando…`),L.error=``,L.notice=``;try{let{error:e}=await r.rpc(`app_set_group_schedule`,{p_group_id:t,p_schedule_days:i,p_schedule_start:a,p_schedule_end:o});if(e)throw e;H(`Horario del grupo guardado.`),await G(L.profile)}catch(e){V(e?.message||`No se pudo guardar el horario.`),s&&(s.disabled=!1,s.textContent=`Guardar horario`)}}async function ii(e){let t=e.dataset.toggleGroupExam,n=e.dataset.enabled!==`1`;if(t&&!e.disabled){L.error=``,L.notice=``,e.disabled=!0,e.textContent=`Guardando…`;try{let{error:e}=await r.rpc(`app_upsert_group_exam_config`,{p_group_id:t,p_exam_enabled:n});if(e)throw e;H(n?`Examen activado para este grupo.`:`Examen desactivado para este grupo.`),await G(L.profile)}catch(t){V(t?.message||`No se pudo actualizar el examen del grupo.`),e.disabled=!1,e.textContent=n?`Activar para este grupo`:`Desactivar para este grupo`}}}async function ai(e){let t=R.querySelector(`[data-global-attempts-value]`);if(!t||e.disabled)return;let n=Number(t.value);if(!Number.isInteger(n)||n<0||n>999)V(`Los intentos deben ser un número entero entre 0 (ilimitado) y 999.`);else{L.error=``,L.notice=``,e.disabled=!0,e.textContent=`Guardando…`;try{let{error:e}=await r.rpc(`app_set_final_exam_max_attempts`,{p_max_attempts:n});if(e)throw e;H(n?`Límite global guardado: ${n} intentos.`:`Límite global guardado: ilimitado.`),await G(L.profile)}catch(t){V(t?.message||`No se pudo guardar el límite global de intentos.`),e.disabled=!1,e.textContent=`Guardar límite global`}}}async function oi(e){let t=e.dataset.saveGroupAttempts,n=R.querySelector(`[data-group-attempts-value="${t}"]`);if(!t||!n||e.disabled)return;let i=Number(n.value);if(!Number.isInteger(i)||i<0||i>999)V(`Los intentos deben ser un número entero entre 0 (ilimitado) y 999.`);else{L.error=``,L.notice=``,e.disabled=!0,e.textContent=`Guardando…`;try{let{error:e}=await r.rpc(`app_set_group_exam_attempts`,{p_group_id:t,p_max_attempts:i});if(e)throw e;H(i?`Intentos del grupo guardados: ${i}.`:`Intentos del grupo guardados: ilimitados.`),await G(L.profile)}catch(t){V(t?.message||`No se pudieron guardar los intentos del grupo.`),e.disabled=!1,e.textContent=`Guardar intentos`}}}async function si(e){e.preventDefault();let t=e.currentTarget,n=new FormData(t),i=String(n.get(`full_name`)||``).trim(),a=String(n.get(`email`)||``).trim().toLowerCase(),o=String(n.get(`password`)||``);if(!i||!a||o.length<12||!/[a-z]/.test(o)||!/[A-Z]/.test(o)||!/\d/.test(o)){V(`Completa los datos: nombre, correo y contraseña de al menos 12 caracteres con mayúscula, minúscula y número.`);return}let s=t.querySelector(`button[type="submit"]`);s.disabled=!0,s.textContent=`Creando…`,L.error=``,L.notice=``;try{let{data:e,error:n}=await r.functions.invoke(`admin-create-teacher`,{body:{full_name:i,email:a,password:o}});if(n)throw n;if(!e?.ok)throw Error(e?.error||`No se pudo crear el profesor`);H(`Profesor ${e.profile.full_name} creado. Entrégale el correo y la contraseña.`),t.reset(),await G(L.profile)}catch(e){V(e?.message||`No se pudo crear el profesor.`),s.disabled=!1,s.textContent=`Crear profesor`}}async function ci(e,t){if(e&&!t.disabled){L.error=``,L.notice=``,t.disabled=!0,t.textContent=`Generando…`;try{let{data:n,error:i}=await r.functions.invoke(`admin-reset-student-password`,{body:{student_id:e}});if(i)throw i;if(!n?.temporary_password)throw Error(n?.error||`No se pudo restablecer la contraseña`);H(`Contraseña temporal de ${t.dataset.studentName||n.username||`el alumno`} (${n.username}): ${n.temporary_password}. Entrégala una sola vez.`),t.disabled=!1,t.textContent=`Nueva contraseña`}catch(e){V(e?.message||`No se pudo restablecer la contraseña.`),t.disabled=!1,t.textContent=`Nueva contraseña`}}}async function li(e){let t=e.dataset.toggleUser,n=e.dataset.active===`1`;if(!t||e.disabled)return;let i=e.closest(`li`)?.querySelector(`strong`)?.textContent||`usuario`;if((n||window.confirm(`¿Activar la cuenta de ${i}?`))&&(!n||window.confirm(`¿Desactivar la cuenta de ${i}? Perderá el acceso de inmediato.`))){L.error=``,L.notice=``,e.disabled=!0;try{let{data:e,error:a}=await r.functions.invoke(`deactivate-user`,{body:{user_id:t,active:!n}});if(a)throw a;if(!e?.ok)throw Error(e?.error||`No se pudo actualizar la cuenta`);H(`Cuenta de ${i} ${e.active?`activada`:`desactivada`}.`),await G(L.profile)}catch(t){V(t?.message||`No se pudo actualizar la cuenta.`),e.disabled=!1}}}async function ui(e){let t=e.dataset.banAccount,n=e.dataset.ban===`1`;if(!t||e.disabled)return;let i=e.closest(`li`)?.querySelector(`strong`)?.textContent||`la cuenta`;if(window.confirm(n?`¿Bloquear ${i}? No podrá iniciar sesión con esa cuenta.`:`¿Desbloquear ${i}? Volverá a poder iniciar sesión (seguirá sin ver contenido hasta que se vincule).`)){L.error=``,L.notice=``,e.disabled=!0;try{let{data:e,error:a}=await r.rpc(`app_ban_account`,{p_user_id:t,p_ban:n});if(a)throw a;if(!e?.ok)throw Error(e?.error||`No se pudo actualizar la cuenta`);H(`Cuenta ${i} ${n?`bloqueada`:`desbloqueada`}.`),await G(L.profile)}catch(t){V(t?.message||`No se pudo actualizar la cuenta.`),e.disabled=!1}}}async function di(e,t){let n=R.querySelector(`[data-setting-value="${e}"]`);if(!n||t.disabled)return;let i;try{i=JSON.parse(n.value)}catch{V(`El valor de ${e} debe ser JSON válido.`);return}L.error=``,L.notice=``,t.disabled=!0,t.textContent=`Guardando…`;try{let{error:n}=await r.from(`settings`).upsert({key:e,value:i,updated_by:L.profile?.id??null});if(n)throw n;H(`Configuración ${e} guardada.`),t.disabled=!1,t.textContent=`Guardar`}catch(n){V(n?.message||`No se pudo guardar ${e}.`),t.disabled=!1,t.textContent=`Guardar`}}async function fi(e,t){e.preventDefault();let n=e.currentTarget,i=new FormData(n),a=String(i.get(`full_name`)||``).trim(),o=String(i.get(`username`)||``).trim().toLowerCase(),s=String(i.get(`password`)||``),c=String(i.get(`student_code`)||``).trim().toUpperCase();if(!t){V(`Selecciona un grupo para el alumno.`);return}if(!a){V(`Escribe el nombre completo del alumno.`);return}if(s.length<12||!/[a-z]/.test(s)||!/[A-Z]/.test(s)||!/\d/.test(s)){V(`Completa los datos: nombre y contraseña temporal (12+ caracteres, con mayúscula, minúscula y número). El usuario se genera del nombre si lo dejas vacío.`);return}let l=n.querySelector(`button[type="submit"]`);l&&(l.disabled=!0,l.textContent=`Dando de alta…`),L.error=``,L.notice=``;try{let e=n.querySelector(`[data-create-result]`),{data:i,error:l}=await r.functions.invoke(`admin-create-student`,{body:{full_name:a,username:o||null,password:s,group_id:t,student_code:c||null}});if(l)throw l;if(!i?.ok)throw Error(i?.error||`No se pudo dar de alta al alumno`);e&&(e.innerHTML=`
        <div class="answer-box correct">
          <strong>Alumno dado de alta</strong>
          <p>Usuario: <b>${B(i.access.username)}</b><br>
          Contraseña temporal: <b>${B(s)}</b><br>
          <small>Entrégaselas una vez. En su primer ingreso, el alumno deberá crear su propia contraseña.</small></p>
        </div>
      `),H(`Alumno ${i.student?.student_code||o} dado de alta en el grupo.`),n.reset(),await G(L.profile)}catch(e){V(e?.message||`No se pudo dar de alta al alumno.`),l&&(l.disabled=!1,l.textContent=`Dar de alta`)}}function pi(e){let t=new URL(window.location.href);return t.search=``,t.hash=``,t.searchParams.set(`link_token`,e),t.toString()}function mi(e){let t=new Date(e||``);return Number.isNaN(t.getTime())?``:t.toLocaleString(`es-MX`,{dateStyle:`medium`,timeStyle:`short`})}async function hi(e,t){e.preventDefault();let n=e.currentTarget,i=new FormData(n),a=String(i.get(`full_name`)||``).trim(),o=String(i.get(`username`)||``).trim().toLowerCase(),s=String(i.get(`student_code`)||``).trim().toUpperCase();if(!t){V(`Selecciona un grupo para el alumno.`);return}if(!a){V(`Escribe el nombre completo del alumno.`);return}let c=n.querySelector(`button[type="submit"]`);c&&(c.disabled=!0,c.textContent=`Generando…`),L.error=``,L.notice=``,L.studentInvitation=null;try{let{data:e,error:n}=await r.functions.invoke(`issue-student-link-token`,{body:{full_name:a,username:o||null,group_id:t,student_code:s||null}});if(n)throw n;if(!e?.ok)throw Error(e?.error||`No se pudo generar la invitación`);let i=e.invitation?.token;if(!i)throw Error(`La invitación llegó sin token.`);let c=pi(i);L.studentInvitation={fullName:a,username:e.access?.username||``,studentCode:e.student?.student_code||s||``,redeemUrl:c,expiresAtLabel:mi(e.invitation?.expires_at)},H(`Invitación generada para ${a}. Comparte el enlace; vence en 72 h.`),await G(L.profile)}catch(e){V(await ut(e,`No se pudo generar la invitación.`)),$()}}async function gi(e,t){if(e&&!t.disabled){L.error=``,L.notice=``,t.disabled=!0,t.textContent=`Generando…`;try{let{data:n,error:i}=await r.functions.invoke(`issue-student-link-token`,{body:{student_id:e}});if(i)throw i;if(!n?.ok)throw Error(n?.error||`No se pudo generar el enlace`);let a=n.invitation?.token;if(!a)throw Error(`La invitación llegó sin token.`);let o=pi(a),s=n.access?.full_name||t.dataset.studentName||`el alumno`;L.studentInvitation={fullName:s,username:n.access?.username||``,studentCode:n.student?.student_code||``,redeemUrl:o,expiresAtLabel:mi(n.invitation?.expires_at)},L.staffTab=`alumnos`,H(`Enlace de acceso generado para ${s}. Compártelo; vence en 72 h.`),await G(L.profile)}catch(e){V(await ut(e,`No se pudo generar el enlace de acceso.`)),t.disabled=!1,t.textContent=`Enlace de acceso`}}}function _i(e){let t=R.querySelector(`[data-advise-form="${e}"]`);if(!t)return;let n=(L.dashboard?.groups||[]).find(t=>t.students.some(t=>t.id===e))?.students.find(t=>t.id===e),r=n?.guardians||[];t.classList.toggle(`hidden`),t.classList.contains(`hidden`)||(r.length?(t.innerHTML=`
    <span class="card-label">Aviso para ${B(n?.full_name||`el alumno`)}</span>
    <select data-advise-guardian>
      ${r.map(e=>`
        <option value="${B(e.id)}" data-phone="${B(e.phone||``)}">
          ${B(e.full_name)}${e.relationship?` (${B(e.relationship)})`:``}
        </option>
      `).join(``)}
    </select>
    <textarea data-advise-body rows="3" placeholder="Escribe el aviso que quieres enviar…"></textarea>
    <div class="row">
      <button class="btn primary" data-advise-send="${B(e)}">Enviar por WhatsApp</button>
      <button class="btn ghost" data-advise-close="${B(e)}">Cerrar</button>
    </div>
  `,t.querySelector(`[data-advise-send]`).addEventListener(`click`,()=>vi(e,n)),t.querySelector(`[data-advise-close]`).addEventListener(`click`,()=>t.classList.add(`hidden`))):t.innerHTML=`<p class="empty-state">Este alumno no tiene tutores vinculados. Usa "Invitar tutor" primero.</p>`)}async function vi(e,t){let n=R.querySelector(`[data-advise-form="${e}"]`);if(!n)return;let i=n.querySelector(`[data-advise-guardian]`),a=n.querySelector(`[data-advise-body]`),o=i?.selectedOptions?.[0],s=i?.value,c=o?.dataset?.phone||``,l=o?.textContent?.trim()||`el tutor`,u=String(a?.value||``).trim();if(!u){V(`Escribe el aviso que quieres enviar.`);return}if(!c){V(`El tutor no tiene teléfono registrado. Edita su ficha o comparte el aviso por otro medio.`);return}let d=`Aviso sobre ${t?.full_name||`el alumno`}`;try{let{error:t}=await r.from(`guardian_messages`).insert({student_id:e,guardian_id:s,channel:`whatsapp`,subject:d,body:u,status:`sent`,sent_at:new Date().toISOString()});if(t)throw t;let i=[`Hola ${l} 👋`,d+`:`,u].join(`
`);window.open(`https://wa.me/${c.replace(/[^\d]/g,``)}?text=${encodeURIComponent(i)}`,`_blank`,`noopener`),H(`Aviso registrado. Se abrió WhatsApp para enviarlo.`),n.classList.add(`hidden`),await G(L.profile)}catch(e){V(e?.message||`No se pudo registrar el aviso.`)}}async function yi(e,t){let n=R.querySelector(`[data-attendance-area="${e}"]`);if(!n)return;let r=R.querySelector(`[data-attendance-open="${e}"]`);if(!n.classList.contains(`hidden`)&&!t){n.classList.add(`hidden`),n.innerHTML=``,r&&(r.style.display=``);return}let i=ei(e);if(!i.length){V(`El grupo no tiene alumnos.`);return}n.classList.remove(`hidden`),n.innerHTML=`<div class="spinner" aria-hidden="true"></div>`,r&&(r.style.display=`none`),L.error=``,L.notice=``;let a=new Date().toISOString().slice(0,10);await bi(e,i,n,t||a)}async function bi(e,t,n,i){try{let{data:a,error:o}=await r.from(`attendance_sessions`).select(`id,session_date`).eq(`group_id`,e).eq(`session_date`,i).order(`created_at`,{ascending:!0}).limit(1).maybeSingle();if(o)throw o;if(!a){let t=await r.from(`attendance_sessions`).insert({group_id:e,session_date:i,created_by:L.profile?.id??null}).select(`id,session_date`).single();if(t.error)throw t.error;a=t.data}let s=await r.from(`attendance`).select(`student_id,status`).eq(`session_id`,a.id);if(s.error)throw s.error;let c=new Map((s.data||[]).map(e=>[e.student_id,e.status])),l=new Date().toISOString().slice(0,10);n.innerHTML=`
      <div class="attendance-toolbar">
        <label class="attendance-date">
          <span>Fecha</span>
          <input type="date" value="${B(i)}" max="${B(l)}" data-attendance-date>
        </label>
        <div class="attendance-bulk">
          <button class="btn-mini" type="button" data-attendance-all="present">Todos presentes</button>
          <button class="btn-mini" type="button" data-attendance-all="absent">Todos ausentes</button>
        </div>
        <button class="btn-mini ghost" type="button" data-attendance-dismiss>Listo</button>
      </div>
      <div class="attendance-summary" data-attendance-summary></div>
      <ul class="attendance-list">
        ${t.map(e=>{let t=c.get(e.id)||`present`;return`
            <li class="attendance-row" data-attendance-row data-student-id="${B(e.id)}" data-status="${B(t)}">
              <div class="attendance-who">
                <span class="avatar small">${B((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                <div>
                  <strong>${B(e.full_name)}</strong>
                  <small>${B(e.student_code)}</small>
                </div>
              </div>
              <div class="status-seg" role="group" aria-label="Estado de ${B(e.full_name)}">
                ${Object.entries(De).map(([e,n])=>`
                  <button class="status-btn ${t===e?`active`:``}" type="button" data-att-status="${e}">${B(n)}</button>
                `).join(``)}
              </div>
            </li>
          `}).join(``)}
      </ul>
      <div class="row end attendance-actions">
        <span class="muted" data-attendance-save-note><small>Los cambios se guardan por fecha.</small></span>
        <button class="btn primary" data-attendance-save="${B(a.id)}" data-attendance-group="${B(e)}">Guardar asistencia</button>
      </div>
    `,xi(n,e,t),Si(n)}catch(e){n.innerHTML=`<p class="empty-state">No se pudo cargar la asistencia: ${B(e?.message||`error`)}</p>`}}function xi(e,t,n){let r=e.querySelector(`[data-attendance-date]`);r&&r.addEventListener(`change`,()=>{let i=r.value||new Date().toISOString().slice(0,10);e.innerHTML=`<div class="spinner" aria-hidden="true"></div>`,bi(t,n,e,i)}),e.querySelectorAll(`[data-att-status]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.closest(`[data-attendance-row]`);n&&(n.dataset.status=t.dataset.attStatus,n.querySelectorAll(`[data-att-status]`).forEach(e=>{e.classList.toggle(`active`,e===t)}),Si(e))})}),e.querySelectorAll(`[data-attendance-all]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.dataset.attendanceAll;e.querySelectorAll(`[data-attendance-row]`).forEach(e=>{e.dataset.status=n,e.querySelectorAll(`[data-att-status]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.attStatus===n)})}),Si(e)})});let i=e.querySelector(`[data-attendance-dismiss]`);i&&i.addEventListener(`click`,()=>{e.classList.add(`hidden`),e.innerHTML=``;let n=R.querySelector(`[data-attendance-open="${t}"]`);n&&(n.style.display=``)});let a=e.querySelector(`[data-attendance-save]`);a&&a.addEventListener(`click`,()=>Ci(a.dataset.attendanceSave,t,a,e))}function Si(e){let t=e.querySelector(`[data-attendance-summary]`);if(!t)return;let n={present:0,late:0,excused:0,absent:0};e.querySelectorAll(`[data-attendance-row]`).forEach(e=>{let t=e.dataset.status||`present`;n[t]!=null&&(n[t]+=1)});let r=Object.values(n).reduce((e,t)=>e+t,0);t.innerHTML=`
    <span class="pill pill-green">${n.present} presentes</span>
    <span class="pill pill-amber">${n.late} tarde</span>
    <span class="pill">${n.excused} justificados</span>
    <span class="pill pill-red">${n.absent} faltas</span>
    <span class="pill pill-blue">${r} alumnos</span>
  `}async function Ci(e,t,n,i){if(i){n.disabled=!0,n.textContent=`Guardando…`,L.error=``,L.notice=``;try{let t=[...i.querySelectorAll(`[data-attendance-row]`)],a=t.map(t=>r.from(`attendance`).upsert({session_id:e,student_id:t.dataset.studentId,status:t.dataset.status||`present`,recorded_by:L.profile?.id??null},{onConflict:`session_id,student_id`})),o=(await Promise.all(a)).find(e=>e.error)?.error;if(o)throw o;let s=i.querySelector(`[data-attendance-save-note]`);s&&(s.innerHTML=`<small>Guardado a las ${B(new Date().toLocaleTimeString(`es-MX`,{hour:`2-digit`,minute:`2-digit`}))} · ${t.length} alumnos.</small>`),n.disabled=!1,n.textContent=`Guardar asistencia`}catch(e){V(e?.message||`No se pudo guardar la asistencia.`),n.disabled=!1,n.textContent=`Guardar asistencia`}}}async function wi(e){e.preventDefault();let t=e.currentTarget,n=t.dataset.inviteForm,i=String(t.dataset.studentCode||`alumno`).toLowerCase(),a=new FormData(t),o=String(a.get(`full_name`)||``).trim(),s=String(a.get(`phone`)||``).trim(),c=String(a.get(`relationship`)||``).trim(),l=String(a.get(`email`)||``).trim().toLowerCase()||`tutor.${i}@tutores.ecoems.mx`;if(!o)return;let u=t.querySelector(`button[type="submit"]`);u&&(u.disabled=!0,u.textContent=`Creando…`),L.error=``,L.notice=``;try{let{data:e,error:i}=await r.functions.invoke(`invite-guardian`,{body:{student_id:n,full_name:o,phone:s||null,relationship:c||null,email:l}});if(i)throw i;if(!e?.ok)throw Error(e?.error||`No se pudo crear la invitación`);t.classList.add(`hidden`);let a=R.querySelector(`[data-invite-result="${n}"]`);a&&(a.classList.remove(`hidden`),a.innerHTML=`
        <span class="card-label">Invitación enviada · ${B(o)}</span>
        <p>${B(e.message||`Correo encolado para ${e.email||`el tutor`}.`)}</p>
        <p class="hint">El enlace de acceso viaja en el correo, no en esta pantalla ni en un chat. Si caduca, vuelve a generarlo con el mismo botón.</p>
      `)}catch(e){V(e?.message||`No se pudo crear la invitación. Revisa la conexión.`),u&&(u.disabled=!1,u.textContent=`Crear invitación`)}}async function Ti(e,t){if(!e||t.disabled)return;if(!R.querySelector(`[data-consent-ack]`)?.checked){V(`Marca la casilla “He leído y entiendo” antes de aceptar el aviso de privacidad.`);return}L.error=``,L.notice=``,t.disabled=!0,t.textContent=`Enviando…`;let n=L.dashboard?.privacy?.version||Ce;try{let{data:t,error:i}=await r.functions.invoke(`guardian-consent`,{body:{student_id:e,document_version:n,accepted:!0,acknowledged:!0}});if(i)throw i;if(t?.status!==`accepted`)throw Error(t?.error||`No se pudo registrar el consentimiento`);L.notice=`Consentimiento registrado. Gracias por confiar en nosotros.`,await G(L.profile)}catch(e){V(await ut(e,`No se pudo registrar el consentimiento. Revisa la conexión e intenta de nuevo.`)),t.disabled=!1,t.textContent=`Aceptar y ver datos`}}async function Ei(e,t,n){if(!e||n.disabled)return;let i=t?`a ${t}`:`a este alumno`;if(typeof window.confirm==`function`&&window.confirm(`¿Revocar el consentimiento ${i}? Dejarás de ver su información hasta que vuelvas a aceptar el aviso de privacidad.`)){L.error=``,L.notice=``,n.disabled=!0,n.textContent=`Revocando…`;try{let{data:t,error:n}=await r.functions.invoke(`guardian-consent`,{body:{student_id:e,revoke:!0,confirm:!0}});if(n)throw n;if(t?.status!==`revoked`)throw Error(t?.error||`No se pudo revocar el consentimiento`);L.notice=`Consentimiento revocado. La información del alumno ya no se muestra.`,await G(L.profile)}catch(e){V(await ut(e,`No se pudo revocar el consentimiento. Intenta de nuevo.`)),n.disabled=!1,n.textContent=`Revocar consentimiento`}}}async function Di(){await r.auth.signOut(),Be(),We(),L.session=null,L.profile=null,L.dashboard=null,L.dashboardError=``,L.error=``,L.notice=``,L.mode=`student`,z=null,W()}function Oi(e){if(!e)return;if(R=e,We(),!t){Je();return}let n=new URLSearchParams(window.location.search).get(`link_token`);n?(r.auth.signOut().catch(()=>{}),ct(n)):(qe(),document.addEventListener(`click`,e=>{e.target.closest(`#data-request-btn`)&&nt()}),window.addEventListener(`hashchange`,pt),r.auth.getSession().then(({data:e})=>{e.session?ft(e.session):W()}),r.auth.onAuthStateChange((e,t)=>{e===`SIGNED_OUT`?(Be(),We(),L.session=null,L.profile=null,L.dashboard=null,L.dashboardError=``,L.view=`dashboard`,L.unitView=null,L.unitResults={},z=null,W()):e===`PASSWORD_RECOVERY`&&t?(async()=>{await ft(t),L.profile&&(L.passwordRecovery=!0,L.view=`change-password`,at())})():t&&(e===`SIGNED_IN`||e===`TOKEN_REFRESHED`)&&ft(t)}))}Oi(document.querySelector(`#app`));