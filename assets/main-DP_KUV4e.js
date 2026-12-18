import{a as e,i as t,n,r,t as i}from"./supabase-7ZEGS8Ys.js";import{n as a}from"./vocational-DeeQSnZz.js";var o=612,s=792,c=56;function l(e){return String(e??``).split(``).map(e=>e.codePointAt(0)<=255?e:`?`).join(``)}function u(e){return l(e).replace(/\\/g,`\\\\`).replace(/\(/g,`\\(`).replace(/\)/g,`\\)`).replace(/[\r\n]+/g,` `).trim()}function d(e){let t=0;for(let n=0;n<e.length;n++)t+=e.charCodeAt(n)<=255?1:2;return t}function f(e){let t=new Uint8Array(d(e)),n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<=255?t[n++]=i:(t[n++]=63,i>65535&&(t[n++]=63))}return t}function p(e,t,n,{size:r=11,bold:i=!1,x:a=c}={}){e.push(`BT /${i?`F2`:`F1`} ${r} Tf 1 0 0 1 ${a} ${n} Tm (${u(t)}) Tj ET`)}function m(e,t){e.push(`0.6 w ${c} ${t} m 556 ${t} l S`)}function h(e,t,n,r){p(e,t,r,{size:9,bold:!0}),p(e,n,r-15,{size:11})}function g(e){let t=e||{},n=t.status===`voided`,r=[];p(r,`ECOEMS`,722,{size:22,bold:!0}),p(r,`Recibo de pago`,696,{size:13}),n&&p(r,`PAGO ANULADO`,670,{size:14,bold:!0}),m(r,656),h(r,`FOLIO`,t.receipt_no||t.id||`SIN FOLIO`,628),h(r,`ALUMNO`,t.student_name||`—`,582),h(r,`CODIGO Y GRUPO`,`${t.student_code||`—`}${t.group_name?` · ${t.group_name}`:``}`,536),h(r,`FECHA DE PAGO`,t.paid_at||`—`,490),h(r,`METODO`,t.method||`—`,444),h(r,`PERIODO CUBIERTO`,t.period_start||t.period?`${t.period_start||t.period}${t.period_end?` — ${t.period_end}`:``}`:`No especificado`,398),h(r,`PLAN`,t.plan||`No especificado`,352),h(r,`ESTADO`,n?`Anulado`:`Pagado`,306),n&&t.void_reason&&h(r,`MOTIVO DE ANULACION`,t.void_reason,260),m(r,250),p(r,`Importe pagado`,226,{size:12,bold:!0}),p(r,l(t.amount||`—`),226,{size:16,bold:!0,x:420}),m(r,208),p(r,`Documento generado por la plataforma ECOEMS. Conserve este recibo para sus registros.`,176,{size:9}),p(r,`Folio: ${t.receipt_no||t.id||`SIN FOLIO`}`,158,{size:9});let i=r.join(`
`)+`
`,a=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${o} ${s}] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>`,`<< /Length ${d(i)} >>\nstream\n${i}endstream`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>`],c=`%PDF-1.4
%âãÏÓ
`,u=[0];a.forEach((e,t)=>{u[t+1]=d(c),c+=`${t+1} 0 obj\n${e}\nendobj\n`});let g=d(c),_=a.length+1;c+=`xref\n0 ${_}\n0000000000 65535 f\r\n`;for(let e=1;e<_;e++)c+=`${String(u[e]).padStart(10,`0`)} 00000 n\r\n`;return c+=`trailer\n<< /Size ${_} /Root 1 0 R >>\nstartxref\n${g}\n%%EOF\n`,f(c)}function _(e){return`recibo-${String(e?.receipt_no||e?.id||`recibo`).replace(/[^A-Za-z0-9._-]+/g,`-`).replace(/^-+|-+$/g,``)||`ecoems`}.pdf`}function v(e){let t=new Blob([g(e)],{type:`application/pdf`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=_(e),document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}var y=`./guia-examen-espanol.html`,b=`/CursosProfeLuis/`,x=[`A`,`B`,`C`,`D`,`E`,`F`];function S(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function C(e){let t=Math.max(0,Math.round(Number(e||0)/1e3)),n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function w(e){if(!e)return`—`;let t=new Date(e);return Number.isNaN(t.getTime())?`—`:t.toLocaleString(`es-MX`,{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}async function T(){let e={available:!1,enabled:!1,last:null,sessions:[],best:null,inProgress:null,status:null,maxAttempts:0,attemptsUsed:0,attemptsRemaining:null};if(!t)return e;try{let[e,n]=await Promise.all([t.rpc(`app_effective_final_exam_status`),t.from(`final_exam_sessions`).select(`id,started_at,finished_at,status,score,correct_answers,total_questions,answered_questions`).order(`started_at`,{ascending:!1}).limit(200)]);if(e.error){let n=await t.rpc(`app_final_exam_status`);if(n.error)throw n.error;e.data=n.data}if(n.error)throw n.error;let r=e.data||{},i=Array.isArray(n.data)?n.data:[],a=i.filter(e=>e?.status===`completed`),o=i.find(e=>e?.status===`in_progress`)||null,s=a.filter(e=>e.score!=null).reduce((e,t)=>!e||Number(t.score)>Number(e.score)?t:e,null),c=Math.max(0,Number(r.maxAttempts??0)||0),l=Number.isFinite(Number(r.attemptsUsed))?Number(r.attemptsUsed):a.length,u=r.attemptsRemaining==null?c>0?Math.max(c-l,0):null:Math.max(0,Number(r.attemptsRemaining)||0);return{available:!0,status:r,enabled:!!r.enabled,last:i[0]||null,sessions:i,best:s,inProgress:o,maxAttempts:c,attemptsUsed:l,attemptsRemaining:u}}catch{return e}}function E(e){if(!e?.available)return``;let t=!!e.enabled,n=(e.sessions||[]).find(e=>e?.status===`completed`)||null,r=e.inProgress;e.best;let i=Number(e.maxAttempts)||0,a=Number(e.attemptsUsed)||0,o=i>0&&Number(e.attemptsRemaining)<=0,s=e.status||{},c=s.sections??13,l=s.questions??136;i>0&&Math.max(0,i-a);let u=[r?{tone:`warning`,html:`Tienes un examen en curso desde ${S(w(r.started_at))}. Tus respuestas siguen guardadas.`}:null,n?{tone:(e=>Number(e)>=70?`success`:Number(e)>=60?`warning`:`danger`)(n.score),html:`Último resultado: <strong>${Number(n.score).toFixed(2)}%</strong> · ${n.correct_answers}/${n.total_questions} aciertos`}:null].filter(Boolean),d=t?o?`Intentos agotados`:r?`Continuar examen`:a?`Nuevo intento`:`Contestar examen`:`No disponible`,f=!t||o&&!r?`disabled`:``;return`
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
          <span class="pill ${t?`success`:``}">${t?`Disponible`:`Desactivado`}</span>
        </div>
        <p class="muted" style="margin-top:16px">${t?`13 secciones con temas vistos en desorden. Tus respuestas, aciertos y tiempos quedan registrados en el servidor.`:`El examen se abrirá cuando se active oficialmente. Mientras tanto, ya puedes estudiar con la guía.`}</p>
        <div class="exam-ref-stats">
          <div class="exam-ref-stat"><div class="exam-ref-stat-value">${c}</div><div class="exam-ref-stat-label">secciones</div></div>
          <div class="exam-ref-stat"><div class="exam-ref-stat-value">${l}</div><div class="exam-ref-stat-label">preguntas</div></div>
          <div class="exam-ref-stat"><div class="exam-ref-stat-value">—</div><div class="exam-ref-stat-label">minutos</div></div>
        </div>
        ${u.map(e=>`
          <div class="exam-result-banner tone-${e.tone}" style="margin-top:12px">
            ${e.tone===`success`?`🏅`:e.tone===`warning`?`⏱`:`⚠️`} ${e.html}
          </div>
        `).join(``)}
        <div class="exam-ref-footer">
          <div class="exam-attempts-note">
            ${i>0?`<strong>${a} de ${i} ${i===1?`intento usado`:`intentos usados`}</strong>`:`<strong>Intentos ilimitados</strong>`}
            <small>Aviso al salir de pantalla completa · Pantalla completa al contestar</small>
          </div>
          <div class="exam-card-buttons">
            ${r?`<button class="btn primary" data-resume-final-exam>Continuar examen →</button>`:`<button class="btn primary" data-open-final-exam ${f}>🔒 ${d}</button>`}
            <a class="btn ghost" href="${y}" target="_blank" rel="noopener">Guía</a>
          </div>
        </div>
      </div>
    </article>
  `}function D(){return`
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
  `}async function O(){let e={available:!1,enabled:!1,inProgressSessionId:null,lastScore:null,lastCorrectAnswers:null,lastTotalQuestions:null,lastFinishedAt:null,attemptsUsed:0,maxAttempts:0};if(!t)return e;try{let{data:n,error:r}=await t.rpc(`app_effective_hv_exam_status`);return r||!n?e:{available:!0,enabled:!!n.enabled,inProgressSessionId:n.inProgressSessionId||null,lastScore:n.lastScore==null?null:Number(n.lastScore),lastCorrectAnswers:n.lastCorrectAnswers,lastTotalQuestions:n.lastTotalQuestions,lastFinishedAt:n.lastFinishedAt,attemptsUsed:Number(n.attemptsUsed??0)||0,maxAttempts:Math.max(0,Number(n.maxAttempts??0)||0)}}catch{return e}}async function k(){let e={available:!1,enabled:!1,inProgressSessionId:null,attemptsUsed:0,maxAttempts:0};if(!t)return e;try{let{data:n,error:r}=await t.rpc(`app_effective_reading_exam_status`);return r||!n?e:{available:!0,enabled:!!n.enabled,inProgressSessionId:n.inProgressSessionId||null,attemptsUsed:Number(n.attemptsUsed??0)||0,maxAttempts:Math.max(0,Number(n.maxAttempts??0)||0)}}catch{return e}}function A(e={}){let t=e?.lastScore!=null,n=t?{tone:(e=>Number(e)>=70?`success`:Number(e)>=60?`warning`:`danger`)(e.lastScore),html:`Último resultado: <strong>${Number(e.lastScore).toFixed(2)}%</strong> · ${e.lastCorrectAnswers}/${e.lastTotalQuestions} aciertos`}:null;return`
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
        ${n?`
          <div class="exam-result-banner tone-${n.tone}" style="margin-top:12px">
            ${n.tone===`success`?`🏅`:n.tone===`warning`?`⏱`:`⚠️`} ${n.html}
          </div>
        `:``}
        <div class="exam-ref-footer">
          <div class="exam-attempts-note">
            <strong>${t?`Resultado guardado`:`Intentos ilimitados`}</strong>
            <small>${t?`Entregado el ${S(w(e.lastFinishedAt))}`:`Formato ECOEMS · 16 reactivos tipo examen · Se guarda tu resultado`}</small>
          </div>
          <div class="exam-card-buttons">
            <a class="btn primary" href="./habilidad-examen.html">${t?`Volver a intentar`:`Contestar examen`}</a>
          </div>
        </div>
      </div>
    </article>
  `}var j=null;function M(e,{onClose:t,preview:n=!1,resume:r=!1}={}){ee(),j={root:e,onClose:t,preview:n,resume:r,loading:!1,view:`intro`,error:``,status:null,summary:null,sessionId:null,sections:[],questions:[],index:0,answers:new Map,questionStart:0,result:null,startedAt:0,sessionStart:0,timerId:null,away:!1,pendingFinish:!1,guardsWired:!1},I(),r&&!n?pe():F()}function ee(){j&&(N(),j.guardsWired&&(document.removeEventListener(`fullscreenchange`,re),document.removeEventListener(`visibilitychange`,ie),window.removeEventListener(`blur`,P)))}function te(){N(),j.timerId=setInterval(()=>{let e=j?.root?.querySelector(`#exam-timer`);e&&(e.textContent=C(performance.now()-j.sessionStart))},1e3)}function N(){j?.timerId&&(clearInterval(j.timerId),j.timerId=null)}function ne(e){j&&j.view===`question`&&(j.away=e,j.root.querySelectorAll(`.exam-away`).forEach(t=>{t.classList.toggle(`hidden`,!e)}))}function re(){ne(!document.fullscreenElement)}function ie(){ne(document.hidden)}function P(){ne(!0)}function ae(){!j||j.guardsWired||j.preview||(j.guardsWired=!0,document.addEventListener(`fullscreenchange`,re),document.addEventListener(`visibilitychange`,ie),window.addEventListener(`blur`,P))}function oe(){try{document.fullscreenElement||document.documentElement.requestFullscreen?.()}catch{}}async function F(){if(!j||j.preview)return;let e=await T();j&&j.view===`intro`&&(j.summary=e,j.status=e.status,e.enabled||(j.error=`El examen todavía no está activo. Puedes seguir estudiando con la guía.`),I())}function se(e){return`
    <div class="shell">
      <header class="top">
        <a class="brand" href="${b}" aria-label="ECOEMS inicio">
          <span class="brand-mark">E</span>
          <span>ECOEMS <small>Plataforma</small></span>
        </a>
        <div class="top-actions">
          ${j.view===`question`&&!j.preview?`
      <span class="exam-timer mono" id="exam-timer" role="timer" aria-label="Tiempo de sesión">00:00</span>
      <button class="btn ghost exam-fullscreen-btn" id="exam-fullscreen" type="button" aria-label="Entrar a pantalla completa" title="Pantalla completa">⛶</button>
    `:``}
          <button class="btn ghost" id="exam-back">← Volver al panel</button>
        </div>
      </header>
      <main id="main-content" tabindex="-1" class="dashboard exam-main">
        ${j.error?`<div class="alert error" role="alert">${S(j.error)}</div>`:``}
        ${e}
      </main>
    </div>
  `}function I(){if(!j)return;j.view!==`question`&&N();let e=j.view===`question`?le():j.view===`results`?ye():ce();j.root.innerHTML=se(e),j.root.querySelector(`#exam-back`)?.addEventListener(`click`,()=>{!j.preview&&j.view===`question`&&!j.pendingFinish&&!j.pendingExit?(j.pendingExit=!0,I()):(ee(),j.onClose?.())}),j.root.querySelector(`#exam-fullscreen`)?.addEventListener(`click`,oe),j.root.querySelectorAll(`[data-exam-action]`).forEach(e=>{e.addEventListener(`click`,()=>de(e.dataset.examAction,e.dataset))}),j.view===`question`&&ae()}function ce(){let e=j.status,t=j.summary||{},n=!!e?.enabled,r=e?.sections??13,i=e?.questions??136,a=j.preview,o=Number(t.maxAttempts??e?.maxAttempts??0)||0,s=Number(t.attemptsUsed??e?.attemptsUsed??0)||0,c=!a&&o>0&&Number(t.attemptsRemaining??e?.attemptsRemaining??0)<=0,l=t.best,u=t.inProgress;return`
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
        ${u&&!a?`<button class="btn primary" data-exam-action="resume" ${j.loading?`disabled`:``}>${j.loading?`Continuando…`:`Continuar examen →`}</button>`:c?`<button class="btn primary" disabled>Ya usaste todos tus intentos</button>`:a||n?`<button class="btn primary" data-exam-action="start">${a?`Ver el examen →`:`Comenzar examen →`}</button>`:`<button class="btn primary" disabled>Examen pendiente de activación</button>`}
        <a class="btn ghost" href="${y}" target="_blank" rel="noopener">📖 Estudiar con la guía</a>
      </div>
      ${a||n?``:`<p class="muted"><small>Cuando se active, regresa aquí y podrás contestarlo en la plataforma. La guía ya está lista para estudiar en casa.</small></p>`}
    </article>
  `}function L(e){return j.sections.find(t=>t.key===e.sectionKey)}function le(){let e=j.questions[j.index];if(!e)return ye();let t=L(e),n=j.questions.filter(t=>t.sectionKey===e.sectionKey&&j.answers.get(t.id)?.selected!=null).length,r=j.questions.filter(t=>t.sectionKey===e.sectionKey).length,i=j.answers.get(e.id)?.selected,a=j.questions.filter(e=>j.answers.get(e.id)?.selected!=null).length,o=j.questions.length-a;return`
    <div class="exam-layout">
      <aside class="exam-aside">
        <span class="card-label">Navegador</span>
        <div class="exam-navigator" role="navigation" aria-label="Ir a pregunta">
          ${j.questions.map((e,t)=>{let n=j.answers.get(e.id)?.selected!=null;return`
              <button
                type="button"
                data-exam-action="jump"
                data-index="${t}"
                class="${t===j.index?`current`:``} ${n?`answered`:``}"
                aria-label="Pregunta ${t+1}${n?` respondida`:``}"
              >${t+1}</button>
            `}).join(``)}
        </div>
        <span class="card-label">Secciones</span>
        <ol class="exam-section-list">
          ${j.sections.map(t=>{let n=j.questions.filter(e=>e.sectionKey===t.key).length,r=j.questions.filter(e=>e.sectionKey===t.key&&j.answers.get(e.id)?.selected!=null).length;return`
              <li>
                <button data-exam-action="jump" data-index="${j.questions.findIndex(e=>e.sectionKey===t.key)}" class="${t.key===e.sectionKey?`active`:``}">
                  <span>${S(t.title)}</span>
                  <small>${r}/${n} · ${C(ue(t.key))}</small>
                </button>
              </li>
            `}).join(``)}
        </ol>
      </aside>

      <section class="card exam-question">
        <div class="exam-progress-top">
          <span>Pregunta ${j.index+1} de ${j.questions.length}</span>
          <span>Sección ${t?.order??`—`} · ${S(t?.title||`Tema`)} (${n}/${r})</span>
          <span class="pill ${i==null?``:`success`}">${i==null?`Sin responder`:`Respondida`}</span>
        </div>
        <progress class="exam-progress" max="${j.questions.length}" value="${a}"></progress>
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
          <button class="btn ghost" data-exam-action="prev" ${j.index===0?`disabled`:``}>← Anterior</button>
          <span class="muted"><small>${a} contestadas${o?` · ${o} por contestar`:``}</small></span>
          ${j.index===j.questions.length-1?`<button class="btn primary" data-exam-action="finish">Terminar examen ✓</button>`:`<button class="btn primary" data-exam-action="next">Siguiente →</button>`}
        </div>
      </section>
    </div>

    ${j.preview?``:`
      <div class="exam-away ${j.away?``:`hidden`}" aria-hidden="${j.away?`false`:`true`}">
        <div class="exam-away-card">
          <span class="exam-away-icon" aria-hidden="true">👀</span>
          <strong>Regresa al modo examen</strong>
          <p>Saliste de la ventana o de pantalla completa. El examen sigue activo: vuelve y continúa donde estabas.</p>
        </div>
      </div>

      ${j.pendingExit?`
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

      ${j.pendingFinish?`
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
  `}function ue(e){let t=0;for(let n of j.questions)n.sectionKey===e&&(t+=j.answers.get(n.id)?.elapsed||0,n.id===j.questions[j.index]?.id&&(t+=Math.max(0,Math.round(performance.now()-j.questionStart))));return t}async function de(e,t){if(e===`start`)return fe();if(e===`resume`)return pe();if(e===`answer`)return he(Number(t.option));if(e===`next`)return ge(j.index+1);if(e===`prev`)return ge(j.index-1);if(e===`jump`)return ge(Number(t.index));if(e===`finish`)return j.pendingFinish?void 0:(j.pendingFinish=!0,I());if(e===`cancel-finish`)return j.pendingFinish=!1,I();if(e===`confirm-finish`)return j.pendingFinish=!1,_e();if(e===`cancel-exit`)return j.pendingExit=!1,I();if(e===`confirm-exit`)return ee(),j.onClose?.();if(e===`retry`)return M(j.root,{onClose:j.onClose,preview:j.preview})}async function fe(){if(j.error=``,j.preview||oe(),!t)return j.error=`La plataforma no está conectada a la base de datos.`,I();let{data:e,error:n}=await t.rpc(j.preview?`app_preview_final_exam`:`app_start_final_exam`);if(n)return j.error=n.message||`No se pudo iniciar el examen.`,I();j.sessionId=j.preview?null:e.sessionId,j.questions=e.questions||[],j.sections=e.sections||[],j.startedAt=Date.now(),j.answers=new Map,j.index=0,j.view=`question`,j.error=``,j.questionStart=performance.now(),j.sessionStart=performance.now(),I(),te()}async function pe(){if(!(!j||j.preview||j.loading)){j.loading=!0,j.error=``,I(),oe();try{if(!t)throw Error(`La plataforma no está conectada a la base de datos.`);let{data:e,error:n}=await t.rpc(`app_resume_final_exam`);if(n)throw n;if(!e?.sessionId)throw Error(`No se pudo recuperar el examen en curso.`);let r=new Map((Array.isArray(e.answers)?e.answers:[]).map(e=>[Number(e.questionId),{selected:e.selected==null?null:Number(e.selected),elapsed:Math.max(0,Number(e.elapsed)||0)}]));if(j.sessionId=e.sessionId,j.questions=Array.isArray(e.questions)?e.questions:[],j.sections=Array.isArray(e.sections)?e.sections:[],j.answers=r,!j.questions.length)throw Error(`El examen en curso no tiene preguntas. Vuelve al panel e inténtalo de nuevo.`);let i=j.questions.findIndex(e=>r.get(Number(e.id))?.selected==null);j.index=i>=0?i:j.questions.length-1;let a=Date.parse(e.startedAt);j.startedAt=Number.isFinite(a)?a:Date.now(),j.result=null,j.view=`question`,j.questionStart=performance.now(),j.sessionStart=performance.now(),j.error=``}catch(e){let t=e?.message||`No se pudo continuar el examen.`;j.view=`intro`,await F(),j.error=t}finally{j.loading=!1,I(),j.view===`question`&&te()}}}function me(){let e=j.questions[j.index];if(!e)return;let t=Math.max(0,Math.round(performance.now()-j.questionStart)),n=j.answers.get(e.id)||{selected:null,elapsed:0};n.elapsed+=t,j.answers.set(e.id,n),j.questionStart=performance.now()}async function he(e){let n=j.questions[j.index];if(!n||!Number.isInteger(e))return;let r=j.answers.get(n.id)||{selected:null,elapsed:0},i=r.selected,a=Math.max(0,Math.round(performance.now()-j.questionStart));if(j.questionStart=performance.now(),j.answers.set(n.id,{selected:e,elapsed:r.elapsed+a}),j.root.querySelectorAll(`.exam-option`).forEach(t=>{t.classList.toggle(`selected`,Number(t.dataset.option)===e)}),j.preview)return;let{error:o}=await t.rpc(`app_answer_final_exam`,{p_session_id:j.sessionId,p_question_id:n.id,p_selected_index:e,p_duration_ms:r.elapsed+a});o?(j.answers.set(n.id,{selected:i,elapsed:r.elapsed}),j.error=o.message||`No se pudo guardar la respuesta; vuelve a intentarlo.`,I()):j.root.querySelector(`.exam-question`)?.querySelectorAll(`.exam-option`).forEach(t=>{t.classList.toggle(`selected`,Number(t.dataset.option)===e)})}function ge(e){e<0||e>=j.questions.length||(me(),j.index=e,j.error=``,I(),j.root.querySelector(`.exam-question h2`)?.scrollIntoView({block:`start`,behavior:`smooth`}))}async function _e(){if(me(),j.preview){j.result=ve(),j.view=`results`,j.error=``,I();return}let{data:e,error:n}=await t.rpc(`app_finish_final_exam`,{p_session_id:j.sessionId});if(n)return j.error=n.message||`No se pudo terminar el examen.`,I();j.result=e,j.view=`results`,j.error=``,I()}function ve(){let e=j.questions.map(e=>{let t=j.answers.get(e.id)||{selected:null,elapsed:0},n=Number(e.correctIndex);return{id:e.id,prompt:e.prompt,selectedIndex:t.selected??null,correctIndex:n,isCorrect:t.selected===n,durationMs:t.elapsed||0,explanation:e.explanation||``}}),t=e.filter(e=>e.isCorrect).length,n=e.length,r=j.sections.map(t=>{let n=j.questions.map((t,n)=>({question:t,answer:e[n]})).filter(e=>e.question.sectionKey===t.key);return{num:t.order??t.num,title:t.title,correct:n.filter(e=>e.answer.isCorrect).length,total:n.length,answered:n.filter(e=>e.answer.selectedIndex!=null).length,timeMs:n.reduce((e,t)=>e+t.answer.durationMs,0)}});return{sessionId:`Vista previa · no guardada`,score:n?Math.round(t*1e4/n)/100:0,correct:t,total:n,answered:e.filter(e=>e.selectedIndex!=null).length,durationMs:e.reduce((e,t)=>e+t.durationMs,0),sections:r,answers:e}}function ye(){let e=j.result;if(!e)return ce();let t=Date.now()-j.startedAt,n=Number(e.score||0),r=n>=70?`good`:n>=60?`fair`:`bad`;return`
    <article class="card wide exam-result">
      ${j.preview?`<p class="pill">Vista previa: nada se guardó en la base ni en el panel de resultados.</p>`:``}
      <div class="exam-result-head">
        <div>
          <span class="card-label">${j.preview?`Revisión del profesorado`:`Resultado`}</span>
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
  `}var be={admin:`Administrador`,teacher:`Profesor`,student:`Alumno`,guardian:`Tutor`},xe={admin:`Administra usuarios, contenido y configuración del piloto.`,teacher:`Activa unidades, registra asistencia y da seguimiento a tu grupo.`,student:`Tus unidades activas aparecerán aquí cuando el profesor las abra.`,guardian:`Aquí verás el avance de tus hijos cuando la cuenta esté vinculada.`},Se={not_started:`Sin empezar`,in_progress:`En progreso`,completed:`Completada`,mastered:`Dominada`},Ce={tipo:`Preguntas tipo examen`,reto:`Reto final`,capitulo:`Repaso por conceptos`},we=`v3-2026`,Te=`v9-grupos`,Ee=20,De={dashboard:`📊 Dashboard`,grupos:`🏫 Grupos`,alumnos:`👥 Alumnos`,examen:`🎓 Exámenes`,materias:`📚 Materias`,asistencia:`📅 Asistencia`,pagos:`💳 Pagos`,tareas:`📝 Tareas`,actividad:`📈 Actividad`,tutores:`💬 Tutores`,usuarios:`🛠️ Usuarios`,contenido:`🗂️ Contenido`,auditoria:`🧾 Auditoría`,configuracion:`⚙️ Configuración`},R=`xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`,Oe={dashboard:`<svg ${R}><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>`,grupos:`<svg ${R}><path d="M14 22v-4a2 2 0 1 0-4 0v4"/><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2"/><path d="M18 5v17"/><path d="m12 3 10 5-10 5L2 8Z"/></svg>`,alumnos:`<svg ${R}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,examen:`<svg ${R}><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>`,materias:`<svg ${R}><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>`,asistencia:`<svg ${R}><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>`,pagos:`<svg ${R}><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,tareas:`<svg ${R}><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>`,actividad:`<svg ${R}><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>`,tutores:`<svg ${R}><path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/></svg>`,usuarios:`<svg ${R}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,contenido:`<svg ${R}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>`,auditoria:`<svg ${R}><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3"/><path d="m9 18-1.5-1.5"/><circle cx="5" cy="14" r="3"/></svg>`,configuracion:`<svg ${R}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,vocacional:`<svg ${R}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,collapse:`<svg ${R}><path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/></svg>`,expand:`<svg ${R}><path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/></svg>`,logout:`<svg ${R}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`};function ke(e){return Oe[e]||Oe.dashboard}var Ae={present:`Presente`,late:`Tarde`,excused:`Justificado`,absent:`Falta`},je={diagnostic:`Diagnóstico`,quiz:`Examen corto`,exam:`Examen`,project:`Tarea / Proyecto`,participation:`Participación`,other:`Otra`},Me={apertura:{label:`Apertura a la experiencia`,emoji:`💡`,copy:`Curiosidad, imaginación y ganas de aprender cosas nuevas.`},responsabilidad:{label:`Responsabilidad`,emoji:`🎯`,copy:`Constancia, orden y cumplimiento de tus metas.`},extraversion:{label:`Extraversión`,emoji:`🗣️`,copy:`Energía social y facilidad para conectar con otras personas.`},amabilidad:{label:`Amabilidad`,emoji:`🤝`,copy:`Empatía, respeto y ganas de colaborar.`},estabilidad:{label:`Estabilidad emocional`,emoji:`🌊`,copy:`Calma y manejo de la presión en momentos difíciles.`}},Ne=[{id:`p1`,dim:`apertura`,text:`Me gusta probar cosas nuevas y aprender temas distintos.`},{id:`p2`,dim:`apertura`,text:`Soy imaginativo/a y disfruto crear ideas, historias o proyectos.`},{id:`p3`,dim:`apertura`,reverse:!0,text:`Prefiero quedarme con las rutinas de siempre antes que probar novedades.`},{id:`p4`,dim:`responsabilidad`,text:`Cumplo mis tareas aunque no tenga muchas ganas.`},{id:`p5`,dim:`responsabilidad`,text:`Organizo mi tiempo y mis materiales con anticipación.`},{id:`p6`,dim:`responsabilidad`,reverse:!0,text:`Dejo las cosas para el último momento.`},{id:`p7`,dim:`extraversion`,text:`Disfruto hablar con gente nueva y hacer amigos.`},{id:`p8`,dim:`extraversion`,text:`Me siento con energía cuando estoy en grupo.`},{id:`p9`,dim:`extraversion`,reverse:!0,text:`Prefiero quedarme callado/a en reuniones grandes.`},{id:`p10`,dim:`amabilidad`,text:`Escucho y ayudo cuando alguien tiene un problema.`},{id:`p11`,dim:`amabilidad`,reverse:!0,text:`Me cuesta ponerme en el lugar de los demás.`},{id:`p12`,dim:`amabilidad`,text:`Trato con respeto a quienes piensan distinto a mí.`},{id:`p13`,dim:`estabilidad`,text:`Me recupero rápido cuando algo me sale mal.`},{id:`p14`,dim:`estabilidad`,reverse:!0,text:`Me preocupo mucho por cosas que todavía no pasan.`},{id:`p15`,dim:`estabilidad`,text:`Mantengo la calma en situaciones de presión.`}],Pe=[{label:`Nada`,emoji:`😐`},{label:`Poco`,emoji:`🙂`},{label:`A veces`,emoji:`😌`},{label:`Bastante`,emoji:`😄`},{label:`Mucho`,emoji:`🤩`}],z=[{id:`series`,title:`Contenido que disfrutas`,prompt:`¿Qué series, películas o videos sueles ver?`,help:`Elige todo lo que de verdad ves. Tus gustos nos ayudan a detectar áreas de interés.`,options:[{label:`Novelas y K-dramas`,tags:[`personas`,`emociones`]},{label:`Series de policías, crimen o misterio`,tags:[`análisis`,`lógica`,`justicia`]},{label:`Anime`,tags:[`creatividad`,`arte`]},{label:`Ciencia ficción y fantasía`,tags:[`ciencia`,`tecnología`,`creatividad`]},{label:`Documentales de naturaleza`,tags:[`ciencia`,`naturaleza`]},{label:`Documentales de historia`,tags:[`historia`,`cultura`]},{label:`Deportes`,tags:[`deporte`,`equipo`,`salud`]},{label:`Comedia`,tags:[`creatividad`,`personas`]},{label:`Drama`,tags:[`personas`,`emociones`]},{label:`Terror o suspenso`,tags:[`análisis`,`creatividad`]},{label:`Caricaturas`,tags:[`arte`,`creatividad`]},{label:`Reality shows`,tags:[`personas`,`actualidad`]},{label:`Superhéroes`,tags:[`justicia`,`creatividad`]},{label:`Videos de YouTube`,tags:[`actualidad`,`tecnología`]},{label:`Podcasts`,tags:[`cultura`,`actualidad`]},{label:`Videojuegos`,tags:[`tecnología`,`lógica`]},{label:`Contenido de cocina`,tags:[`cocina`,`creatividad`]},{label:`Música y conciertos`,tags:[`música`,`arte`]},{label:`Moda y belleza`,tags:[`diseño`,`creatividad`]},{label:`Tecnología y gadgets`,tags:[`tecnología`,`ciencia`]}]},{id:`subjects`,title:`Materias favoritas`,prompt:`¿Qué materias de la escuela disfrutas o se te dan mejor?`,help:`Piensa en las clases que más te gustan, aunque no seas el mejor de tu grupo.`,options:[{label:`Español y Literatura`,tags:[`lectura`,`escritura`]},{label:`Matemáticas`,tags:[`cálculo`,`lógica`]},{label:`Física y Química`,tags:[`ciencia`,`experimentos`]},{label:`Biología`,tags:[`ciencia`,`naturaleza`]},{label:`Historia`,tags:[`historia`,`cultura`]},{label:`Geografía`,tags:[`naturaleza`,`cultura`]},{label:`Inglés u otros idiomas`,tags:[`idiomas`,`cultura`]},{label:`Computación`,tags:[`tecnología`,`lógica`]},{label:`Artes`,tags:[`arte`,`creatividad`]},{label:`Música`,tags:[`música`,`arte`]},{label:`Educación física`,tags:[`deporte`,`salud`]},{label:`Civismo o Ética`,tags:[`sociedad`,`debate`]},{label:`Tecnología o taller`,tags:[`manualidades`,`construcción`]}]},{id:`activities`,title:`Actividades favoritas`,prompt:`¿Qué actividades disfrutas hacer en tu tiempo libre o en la escuela?`,help:`Marca todas las que realmente disfrutes, no las que creas que deberías elegir.`,options:[{label:`Leer`,tags:[`lectura`,`cultura`]},{label:`Escribir`,tags:[`escritura`,`creatividad`]},{label:`Resolver problemas matemáticos`,tags:[`cálculo`,`lógica`]},{label:`Hacer experimentos`,tags:[`ciencia`,`experimentos`]},{label:`Dibujar o diseñar`,tags:[`arte`,`diseño`]},{label:`Tocar un instrumento o cantar`,tags:[`música`,`arte`]},{label:`Hacer deporte`,tags:[`deporte`,`salud`]},{label:`Bailar`,tags:[`arte`,`deporte`]},{label:`Ayudar a otras personas`,tags:[`ayudar`,`empatía`]},{label:`Usar computadoras o programar`,tags:[`tecnología`,`lógica`]},{label:`Jugar videojuegos`,tags:[`tecnología`,`lógica`]},{label:`Cuidar plantas o animales`,tags:[`naturaleza`,`animales`]},{label:`Cocinar`,tags:[`cocina`,`creatividad`]},{label:`Armar o reparar cosas`,tags:[`manualidades`,`construcción`]},{label:`Debatir`,tags:[`debate`,`sociedad`]},{label:`Organizar eventos`,tags:[`organización`,`liderazgo`]},{label:`Aprender idiomas`,tags:[`idiomas`,`cultura`]},{label:`Vender o emprender`,tags:[`negocios`,`emprendimiento`]}]},{id:`aptitudes`,title:`Aptitudes`,prompt:`¿En qué te sientes bueno/a o crees que destacas?`,help:`Piensa en lo que profesores, familiares o amigos te han reconocido.`,options:[{label:`Cálculo mental`,tags:[`cálculo`]},{label:`Comprensión de lectura`,tags:[`lectura`]},{label:`Escritura`,tags:[`escritura`]},{label:`Memorizar`,tags:[`memoria`]},{label:`Creatividad`,tags:[`creatividad`]},{label:`Comunicación`,tags:[`comunicación`]},{label:`Liderazgo`,tags:[`liderazgo`]},{label:`Organización`,tags:[`organización`]},{label:`Tecnología`,tags:[`tecnología`]},{label:`Deporte`,tags:[`deporte`]},{label:`Música`,tags:[`música`]},{label:`Dibujo o arte`,tags:[`arte`]},{label:`Empatía`,tags:[`empatía`]},{label:`Resolver conflictos`,tags:[`sociedad`,`empatía`]},{label:`Manualidades`,tags:[`manualidades`]},{label:`Análisis de datos`,tags:[`datos`,`análisis`]}]},{id:`workdays`,title:`Un día de trabajo`,prompt:`¿Qué te gustaría hacer en un día de trabajo?`,help:`Imagina tu rutina ideal. Elige las actividades que más te emocionen.`,options:[{label:`Atender y ayudar personas`,tags:[`ayudar`,`personas`]},{label:`Resolver problemas con números`,tags:[`cálculo`,`análisis`]},{label:`Crear diseños o contenido`,tags:[`creatividad`,`diseño`]},{label:`Construir o reparar cosas`,tags:[`construcción`,`manualidades`]},{label:`Investigar y experimentar`,tags:[`ciencia`,`experimentos`]},{label:`Vender o negociar`,tags:[`negocios`,`comunicación`]},{label:`Enseñar o capacitar`,tags:[`comunicación`,`personas`]},{label:`Organizar equipos o eventos`,tags:[`organización`,`liderazgo`]},{label:`Cuidar animales`,tags:[`animales`,`naturaleza`]},{label:`Cuidar la salud de personas`,tags:[`salud`,`ayudar`]},{label:`Programar o crear apps`,tags:[`tecnología`,`lógica`]},{label:`Escribir historias o noticias`,tags:[`escritura`,`lectura`]},{label:`Defender causas o personas`,tags:[`justicia`,`debate`]},{label:`Cocinar o preparar alimentos`,tags:[`cocina`,`creatividad`]},{label:`Producir música o videos`,tags:[`música`,`creatividad`]},{label:`Entrenar o competir`,tags:[`deporte`,`salud`]}]},{id:`environment`,title:`Ambiente de trabajo`,prompt:`¿Cómo te imaginas trabajando en el futuro?`,help:`Puedes elegir varios ambientes. No hay respuestas correctas o incorrectas.`,options:[{label:`Solo/a`,tags:[`autonomía`]},{label:`En equipo`,tags:[`equipo`]},{label:`Al aire libre`,tags:[`naturaleza`]},{label:`En oficina`,tags:[`organización`]},{label:`En laboratorio`,tags:[`experimentos`]},{label:`Con personas`,tags:[`personas`]},{label:`Con animales`,tags:[`animales`]},{label:`Con números y datos`,tags:[`datos`,`cálculo`]},{label:`Con tecnología`,tags:[`tecnología`]},{label:`Creando cosas`,tags:[`creatividad`,`diseño`]},{label:`Ayudando a la comunidad`,tags:[`ayudar`,`sociedad`]},{label:`Liderando proyectos`,tags:[`liderazgo`]}]},{id:`values`,title:`Lo que valoras`,prompt:`¿Qué es lo más importante para ti en un futuro trabajo?`,help:`Elige hasta tres opciones que más te importen.`,options:[{label:`Ayudar a los demás`,tags:[`ayudar`]},{label:`Creatividad`,tags:[`creatividad`]},{label:`Estabilidad económica`,tags:[`estabilidad`]},{label:`Libertad`,tags:[`autonomía`]},{label:`Aprender siempre`,tags:[`ciencia`,`cultura`]},{label:`Liderar`,tags:[`liderazgo`]},{label:`Impacto social`,tags:[`sociedad`]},{label:`Trabajo seguro`,tags:[`estabilidad`]},{label:`Reconocimiento`,tags:[`liderazgo`]},{label:`Tiempo libre`,tags:[`bienestar`]}]},{id:`future`,title:`Tu futuro`,prompt:`¿Cómo te imaginas en el futuro?`,help:`Elige las escenas que más te gustaría vivir dentro de unos años.`,options:[{label:`Ayudando a mi comunidad`,tags:[`ayudar`,`sociedad`]},{label:`Con mi propio negocio`,tags:[`negocios`,`liderazgo`]},{label:`Viviendo de mi arte`,tags:[`arte`,`creatividad`]},{label:`Siendo reconocido en mi profesión`,tags:[`liderazgo`]},{label:`Viajando por mi trabajo`,tags:[`idiomas`,`actualidad`]},{label:`Trabajando con tecnología`,tags:[`tecnología`]},{label:`En un hospital o laboratorio`,tags:[`salud`,`ciencia`]},{label:`En una oficina`,tags:[`organización`,`negocios`]},{label:`Al aire libre`,tags:[`naturaleza`,`deporte`]},{label:`Dando clases`,tags:[`comunicación`,`personas`]},{label:`En un juzgado o despacho`,tags:[`justicia`,`debate`]},{label:`Con estabilidad económica`,tags:[`estabilidad`]}]}],Fe=[{name:`Medicina`,tags:[`salud`,`ciencia`,`ayudar`,`personas`]},{name:`Enfermería`,tags:[`salud`,`ayudar`,`personas`,`equipo`]},{name:`Psicología`,tags:[`personas`,`emociones`,`ayudar`,`ciencia`]},{name:`Nutrición`,tags:[`salud`,`ciencia`,`ayudar`,`bienestar`]},{name:`Veterinaria`,tags:[`animales`,`salud`,`ciencia`,`naturaleza`]},{name:`Biología`,tags:[`ciencia`,`naturaleza`,`experimentos`,`análisis`]},{name:`Química`,tags:[`ciencia`,`experimentos`,`análisis`,`cálculo`]},{name:`Física`,tags:[`ciencia`,`cálculo`,`análisis`,`tecnología`]},{name:`Matemáticas`,tags:[`cálculo`,`análisis`,`datos`,`lógica`]},{name:`Ingeniería en sistemas`,tags:[`tecnología`,`cálculo`,`lógica`,`datos`]},{name:`Ciencia de datos`,tags:[`datos`,`cálculo`,`tecnología`,`análisis`]},{name:`Ingeniería civil`,tags:[`cálculo`,`construcción`,`naturaleza`,`organización`]},{name:`Ingeniería mecánica`,tags:[`cálculo`,`construcción`,`tecnología`,`manualidades`]},{name:`Ingeniería industrial`,tags:[`cálculo`,`organización`,`negocios`,`liderazgo`]},{name:`Arquitectura`,tags:[`arte`,`construcción`,`creatividad`,`diseño`]},{name:`Diseño gráfico`,tags:[`arte`,`creatividad`,`tecnología`,`diseño`]},{name:`Animación y videojuegos`,tags:[`arte`,`tecnología`,`creatividad`,`lógica`]},{name:`Diseño de modas`,tags:[`diseño`,`arte`,`creatividad`,`actualidad`]},{name:`Comunicación`,tags:[`escritura`,`personas`,`creatividad`,`actualidad`]},{name:`Periodismo`,tags:[`escritura`,`lectura`,`actualidad`,`sociedad`]},{name:`Derecho`,tags:[`lectura`,`debate`,`sociedad`,`justicia`]},{name:`Criminología`,tags:[`justicia`,`análisis`,`sociedad`,`lógica`]},{name:`Administración`,tags:[`organización`,`liderazgo`,`negocios`,`datos`]},{name:`Contaduría`,tags:[`cálculo`,`organización`,`datos`,`negocios`]},{name:`Docencia`,tags:[`ayudar`,`personas`,`comunicación`,`lectura`]},{name:`Trabajo social`,tags:[`ayudar`,`sociedad`,`personas`,`empatía`]},{name:`Gastronomía`,tags:[`cocina`,`creatividad`,`manualidades`,`emprendimiento`]},{name:`Música`,tags:[`música`,`arte`,`creatividad`,`disciplina`]},{name:`Artes escénicas`,tags:[`arte`,`creatividad`,`personas`,`comunicación`]},{name:`Ciencias del deporte`,tags:[`deporte`,`salud`,`equipo`,`disciplina`]},{name:`Turismo`,tags:[`personas`,`idiomas`,`organización`,`actualidad`]},{name:`Mercadotecnia`,tags:[`creatividad`,`negocios`,`personas`,`actualidad`]},{name:`Relaciones internacionales`,tags:[`idiomas`,`sociedad`,`debate`,`actualidad`]},{name:`Ciencias políticas`,tags:[`sociedad`,`debate`,`actualidad`,`liderazgo`]},{name:`Historia`,tags:[`historia`,`cultura`,`lectura`,`sociedad`]},{name:`Literatura`,tags:[`lectura`,`escritura`,`cultura`,`creatividad`]},{name:`Lenguas extranjeras`,tags:[`idiomas`,`cultura`,`comunicación`,`lectura`]}],B={mode:`student`,session:null,profile:null,dashboard:null,dashboardError:``,view:`dashboard`,unitView:null,unitResults:{},error:``,notice:``,staffTab:`dashboard`,paymentsPage:1,sidebarCollapsed:localStorage.getItem(`ecoems_sidebar`)===`collapsed`,collapsedSubjects:ze(),fichaStudentId:null,fichaTrigger:null,fichaEscHandler:null,unitAssign:null,payDialog:null,subjectsGroupId:null,activeTest:null,subjectFilter:`all`,loading:!0,pendingLoginUsername:``,studentInvitation:null,passwordRecovery:!1,examAnalytics:null,examPassingScore:70,practiceLogs:[],studentsGroupFilter:`all`,examScope:`all`,examScopeGroup:``,examTopicCohort:`all`,examStatusFilter:`all`,examExpandedStudent:``,examSubjectOpen:`espanol`,examOpen:`espanol:final`,examRulesOpen:``},V=null,Ie=null,Le=null,Re=null;function H(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function ze(){try{let e=JSON.parse(localStorage.getItem(`ecoems_collapsed_subjects`)||`[]`);return new Set(Array.isArray(e)?e:[])}catch{return new Set}}function Be(){localStorage.setItem(`ecoems_collapsed_subjects`,JSON.stringify([...B.collapsedSubjects]))}function Ve(e){B.collapsedSubjects.has(e)?B.collapsedSubjects.delete(e):B.collapsedSubjects.add(e),Be()}function He(e){let[t,...n]=String(e).split(` `);return{emoji:t,text:n.join(` `)}}var Ue=[`ecoems_nav_open`,`ecoems_sidebar_off`,`curso_comipems_v1`,`curso_ecoems_alumnos_v1`,`curso_ecoems_pagos_v1`,`curso_ecoems_asistencia_v1`,`curso_ecoems_plan_v1`,`curso_ecoems_perfiles_v1`,`curso_ecoems_entregas_v1`,`lectura_reto_v1`,`mate_reto_v1`];function We(){let e=new Set;for(let t=0;t<localStorage.length;t+=1){let n=localStorage.key(t);n&&n.startsWith(`ecoems_`)&&e.add(n)}for(let t of Ue)e.add(t);for(let t of e)localStorage.removeItem(t);B.sidebarCollapsed=!1,B.collapsedSubjects=new Set}function U(e){B.error=e,B.notice=``}function W(e){B.notice=e,B.error=``}function Ge(e,t){if(!e)return()=>{};let n=document.activeElement,r=`a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])`,i=n=>{if(n.key===`Escape`){n.preventDefault(),t();return}if(n.key!==`Tab`)return;let i=[...e.querySelectorAll(r)].filter(e=>e.offsetParent!==null||e===document.activeElement);if(!i.length)return;let a=i[0],o=i[i.length-1];n.shiftKey&&document.activeElement===a?(n.preventDefault(),o.focus()):!n.shiftKey&&document.activeElement===o&&(n.preventDefault(),a.focus())};return document.addEventListener(`keydown`,i),requestAnimationFrame(()=>{(e.querySelector(`[autofocus]`)||e.querySelector(r))?.focus()}),()=>{document.removeEventListener(`keydown`,i),n?.isConnected&&typeof n.focus==`function`&&n.focus()}}function Ke(){if(!B.error&&!B.notice)return``;let e=!!B.error,t=e?`error`:`notice`,n=B.error||B.notice;return`<div class="alert ${t}" role="${e?`alert`:`status`}" aria-live="${e?`assertive`:`polite`}">${H(n)}</div>`}function G(){return`
    <header class="top">
      <a class="brand" href="/" aria-label="ECOEMS inicio">
        <span class="brand-mark">E</span>
        <span class="brand-copy">ECOEMS <small>Plataforma</small></span>
      </a>
      <div class="top-actions">
        <span class="env-pill">${H(i)}</span>
        <span class="env-pill" title="Versión del build">${H(Te)}</span>
        <button class="theme-toggle" id="theme-toggle" aria-label="Cambiar tema" title="Cambiar entre modo oscuro y claro">🌓</button>
      </div>
    </header>
  `}function qe(){let e=B.dashboard?.privacy?.version||we;return`
    <footer class="privacy-footer">
      <a href="${H(B.dashboard?.privacy?.url||`/privacidad.html`)}" target="_blank" rel="noopener">Aviso de privacidad</a>
      ${B.session?`
        <span aria-hidden="true">·</span>
        <button class="link-button" type="button" id="data-request-btn">Solicitar mis datos</button>
      `:``}
      <span aria-hidden="true">·</span>
      <span>Versión ${H(e)}</span>
      <span aria-hidden="true">·</span>
      <span>Documento en revisión legal</span>
    </footer>
  `}function Je(){let e=localStorage.getItem(`ecoems_theme`);document.documentElement.setAttribute(`data-theme`,e===`dark`?`dark`:`light`)}function Ye(){let e=(document.documentElement.getAttribute(`data-theme`)===`light`?`light`:`dark`)==`light`?`dark`:`light`;document.documentElement.setAttribute(`data-theme`,e),localStorage.setItem(`ecoems_theme`,e);let t=V.querySelector(`#theme-toggle`);t&&(t.textContent=e===`light`?`☀️`:`🌙`)}function Xe(){let e=V.querySelector(`#theme-toggle`);e&&(e.textContent=document.documentElement.getAttribute(`data-theme`)===`light`?`☀️`:`🌙`,e.addEventListener(`click`,Ye))}function Ze(){V.innerHTML=`
    <div class="shell">
      ${G()}
      <main id="main-content" tabindex="-1" class="center">
        <div class="panel loading-panel">
          <div class="spinner" aria-hidden="true"></div>
          <p>Cargando sesión…</p>
        </div>
      </main>
    </div>
  `}function Qe(){V.innerHTML=`
    <div class="shell">
      ${G()}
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
          <p class="muted">El dominio de alumnos configurado es <strong>${H(r)}</strong>.</p>
          <div class="row">
            <span class="pill">Sin datos reales</span>
            <span class="pill">Sin llaves privadas en el frontend</span>
          </div>
        </section>
      </main>
    </div>
  `}function $e({kicker:e=`Plataforma ECOEMS`,title:t,copy:n,points:r=[],foot:i=``}){return`
    <aside class="auth-aside">
      <span class="kicker">${H(e)}</span>
      <div class="auth-aside-copy">
        <p class="auth-aside-title">${H(t)}</p>
        <p>${H(n)}</p>
      </div>
      <ul class="auth-points">
        ${r.map(([e,t,n])=>`
          <li>
            <span class="auth-point-icon" aria-hidden="true">${e}</span>
            <div><strong>${H(t)}</strong><small>${H(n)}</small></div>
          </li>
        `).join(``)}
      </ul>
      ${i?`<p class="auth-aside-foot">${H(i)}</p>`:``}
    </aside>
  `}function K(){let e=B.mode===`student`,t=B.mode===`guardian`,n=B.pendingLoginUsername||``;B.pendingLoginUsername=``,V.innerHTML=`
    <div class="shell">
      ${G()}
      <main id="main-content" tabindex="-1" class="center auth-center">
        <div class="auth-shell">
          ${$e({title:`Todo tu avance, en un solo lugar.`,copy:`Entra para consultar tus unidades, calificaciones, asistencia y resultados del examen final.`,points:[[`📚`,`Ruta de estudio`,`Unidades, ejercicios y quizzes con tu avance al día.`],[`🎓`,`Examen final`,`Resultados, intentos y guía de estudio en un mismo panel.`],[`👪`,`Seguimiento familiar`,`Los tutores consultan el avance con consentimiento.`]],foot:`Sin autorregistro · Las cuentas las crea la institución.`})}
          <div class="auth-panel">
        <section class="panel login-panel">
          <span class="kicker">Acceso al piloto</span>
          <h1>Entra a tu cuenta</h1>
          <p class="muted">Sin autorregistro. Las cuentas las crea el profesor o el administrador.</p>

          <div class="mode-tabs" role="tablist" aria-label="Tipo de acceso">
            <button class="mode-tab ${e?`active`:``}" data-mode="student" role="tab" aria-selected="${e}">Alumno</button>
            <button class="mode-tab ${B.mode===`teacher`?`active`:``}" data-mode="teacher" role="tab" aria-selected="${B.mode===`teacher`}">Profesor</button>
            <button class="mode-tab ${t?`active`:``}" data-mode="guardian" role="tab" aria-selected="${t}">Tutor</button>
          </div>

          ${Ke()}

          <form id="login-form" class="form">
            ${e?`
              <label class="field">
                <span>Usuario</span>
                <input name="username" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="ana.martinez o tu correo" value="${H(n)}" required>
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
          ${qe()}
        </section>
          </div>
        </div>
      </main>
    </div>
  `,V.querySelectorAll(`[data-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{B.mode=e.dataset.mode,B.error=``,B.notice=``,K()})}),V.querySelector(`#login-form`).addEventListener(`submit`,ht),V.querySelector(`#forgot-password-btn`)?.addEventListener(`click`,nt),Xe()}function et(e){return`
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
            <input name="email" type="email" autocomplete="email" value="${H(e)}" placeholder="tu@correo.com" required>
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
  `}function tt(){let t=V.querySelector(`#login-form input[name="username"], #login-form input[name="email"]`),n=String(t?.value||``).trim();return n?n.includes(`@`)?n.toLowerCase():e(n):``}function nt(){rt(),document.body.insertAdjacentHTML(`beforeend`,et(tt())),document.body.classList.add(`unit-assign-open`);let e=document.querySelector(`[data-password-reset-overlay]`);Le=Ge(e,rt),e.querySelectorAll(`[data-password-reset-close]`).forEach(e=>{e.addEventListener(`click`,rt)}),e.addEventListener(`click`,t=>{t.target===e&&rt()}),e.querySelector(`#password-reset-form`).addEventListener(`submit`,it)}function rt(){Le&&=(Le(),null),document.querySelectorAll(`[data-password-reset-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`unit-assign-open`)}async function it(e){e.preventDefault();let n=e.currentTarget,r=String(new FormData(n).get(`email`)||``).trim().toLowerCase(),i=n.querySelector(`#password-reset-submit`),a=n.querySelector(`[data-password-reset-error]`);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r))a&&(a.textContent=`Escribe un correo válido.`,a.hidden=!1);else{i.disabled=!0,i.textContent=`Enviando…`;try{let{error:e}=await t.auth.resetPasswordForEmail(r,{redirectTo:window.location.href.split(`#`)[0]});if(e)throw e}catch{a&&(a.textContent=`No se pudo enviar el enlace. Intenta de nuevo en unos minutos.`,a.hidden=!1),i.disabled=!1,i.textContent=`Enviar enlace`;return}rt(),W(`Si el correo está registrado, ya recibiste las instrucciones para crear tu contraseña.`),K()}}function at(){return`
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
  `}function ot(){st(),document.body.insertAdjacentHTML(`beforeend`,at()),document.body.classList.add(`unit-assign-open`);let e=document.querySelector(`[data-data-request-overlay]`);Re=Ge(e,st),e.querySelectorAll(`[data-data-request-close]`).forEach(e=>{e.addEventListener(`click`,st)}),e.addEventListener(`click`,t=>{t.target===e&&st()}),e.querySelector(`#data-request-form`).addEventListener(`submit`,ct)}function st(){Re&&=(Re(),null),document.querySelectorAll(`[data-data-request-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`unit-assign-open`)}async function ct(e){e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=n.querySelector(`[data-data-request-error]`),a=n.querySelector(`button[type="submit"]`);a.disabled=!0,a.textContent=`Enviando…`;let o;try{let e=await t.rpc(`app_create_data_request`,{p_kind:String(r.get(`kind`)||``),p_details:String(r.get(`details`)||``).trim()||null});if(e.error)throw e.error;o=e.data}catch(e){i&&(i.textContent=e?.message||`No se pudo registrar la solicitud. Intenta de nuevo.`,i.hidden=!1),a.disabled=!1,a.textContent=`Enviar solicitud`;return}st(),W(`Solicitud registrada. Plazo de respuesta: ${Y(String(o?.due_at||``).slice(0,10))}.`),$()}function lt(){let e=B.profile?.full_name||``,t=!!B.passwordRecovery;V.innerHTML=`
    <div class="shell">
      ${G()}
      <main id="main-content" tabindex="-1" class="center auth-center">
        <div class="auth-shell">
          ${$e({kicker:`Seguridad`,title:t?`Protege tu cuenta.`:`Un último paso para entrar.`,copy:`Crea una contraseña nueva que solo tú conozcas. La usarás en cada inicio de sesión.`,points:[[`🔐`,`Mínimo 12 caracteres`,`Incluye mayúscula, minúscula y número.`],[`🙈`,`No la compartas`,`Ni con compañeros ni por mensaje.`],[`♻️`,`Puedes cambiarla`,`Si algo no cuadra, pide apoyo a la institución.`]],foot:`Tu contraseña se guarda cifrada en Supabase.`})}
          <div class="auth-panel">
        <section class="panel login-panel">
          <span class="kicker">${t?`Recuperación de acceso`:`Primer ingreso`}</span>
          <h1>${t?`Elige una nueva contraseña`:`Hola, ${H(e.split(` `)[0]||`alumno`)} 👋`}</h1>
          <p class="muted">${t?`Usamos el enlace de recuperación que enviamos a tu correo. Crea una contraseña nueva para entrar.`:`Tu contraseña actual es temporal. Crea una nueva que solo tú conozcas para continuar.`}</p>

          ${Ke()}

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
          ${qe()}
        </section>
          </div>
        </div>
      </main>
    </div>
  `,V.querySelector(`#change-password-form`).addEventListener(`submit`,ut),Xe()}async function ut(e){e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=V.querySelector(`#change-password-btn`),a=String(r.get(`password`)||``),o=String(r.get(`confirm`)||``);if(B.error=``,B.notice=``,a.length<12)U(`La contraseña debe tener al menos 12 caracteres.`),lt();else if(!/[a-z]/.test(a)||!/[A-Z]/.test(a)||!/\d/.test(a))U(`La contraseña debe incluir al menos una minúscula, una mayúscula y un número.`),lt();else if(a!==o)U(`Las contraseñas no coinciden.`),lt();else{i.disabled=!0,i.textContent=`Guardando…`;try{let{data:e,error:n}=await t.rpc(`app_change_password`,{p_new_password:a});if(n)throw n;if(!e?.ok)throw Error(e?.error||`No se pudo actualizar la contraseña`);B.profile={...B.profile||{},must_change_password:!1},B.passwordRecovery=!1,W(`Contraseña actualizada. ¡Bienvenido!`),B.view=`dashboard`,$(),await q(B.profile),bt()}catch(e){U(e?.message||`No se pudo actualizar la contraseña. Intenta de nuevo.`),lt()}}}function dt(){let e=new URL(window.location.href);e.searchParams.has(`link_token`)&&(e.searchParams.delete(`link_token`),window.history.replaceState({},``,e.pathname+e.search+e.hash))}function ft(e){V.innerHTML=`
    <div class="shell">
      ${G()}
      <main id="main-content" tabindex="-1" class="center auth-center">
        <div class="auth-shell">
          ${$e({kicker:`Invitación de alumno`,title:`Activa tu cuenta.`,copy:`Este enlace es de un solo uso. Al crear tu contraseña podrás entrar a la plataforma.`,points:[[`🎓`,`Tu cuenta de alumno`,`Con acceso a unidades, tareas y examen.`],[`🔐`,`Contraseña personal`,`Mínimo 12 caracteres, con mayúscula, minúscula y número.`],[`⏳`,`Enlace temporal`,`Si venció, tu profesor puede generar otro.`]],foot:`No compartas este enlace: cualquiera podría activar la cuenta.`})}
          <div class="auth-panel">
        <section class="panel login-panel">
          <span class="kicker">Invitación de alumno</span>
          <h1>Crea tu contraseña</h1>
          <p class="muted">Tu profesor generó este enlace de un solo uso. Elige una contraseña que solo tú conozcas.</p>

          ${Ke()}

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
          ${qe()}
        </section>
          </div>
        </div>
      </main>
    </div>
  `,V.querySelector(`#link-redeem-form`).addEventListener(`submit`,t=>{pt(t,e)}),V.querySelector(`#link-redeem-cancel`).addEventListener(`click`,()=>{dt(),B.error=``,B.notice=``,K()}),Xe()}async function pt(e,n){e.preventDefault();let r=e.currentTarget,i=new FormData(r),a=V.querySelector(`#link-redeem-btn`),o=String(i.get(`password`)||``),s=String(i.get(`confirm`)||``);if(B.error=``,B.notice=``,o.length<12)U(`La contraseña debe tener al menos 12 caracteres.`),ft(n);else if(!/[a-z]/.test(o)||!/[A-Z]/.test(o)||!/\d/.test(o))U(`La contraseña debe incluir al menos una minúscula, una mayúscula y un número.`),ft(n);else if(o!==s)U(`Las contraseñas no coinciden.`),ft(n);else{a.disabled=!0,a.textContent=`Guardando…`;try{let{data:e,error:r}=await t.functions.invoke(`redeem-student-link-token`,{body:{token:n,new_password:o}});if(r)throw r;if(!e?.ok)throw Error(e?.error||`No se pudo canjear la invitación`);dt(),B.mode=`student`,B.pendingLoginUsername=e.username||e.email||``,W(`Contraseña creada. Entra con tu usuario ${e.username||e.email}.`),K()}catch(e){U(await mt(e,`No se pudo canjear la invitación. Pide un enlace nuevo.`)),ft(n)}}}async function mt(e,t){try{let t=e?.context;if(t&&typeof t.clone==`function`){let e=await t.clone().json();if(e?.error)return String(e.error)}}catch{}return e?.message||t}async function ht(n){n.preventDefault();let r=n.currentTarget,i=V.querySelector(`#submit-btn`),a=new FormData(r);B.error=``,B.notice=``,i.disabled=!0,i.textContent=`Conectando…`;try{let n=String(a.get(`username`)||``).trim(),r=B.mode===`student`?n.includes(`@`)?n.toLowerCase():e(n):String(a.get(`email`)||``).trim().toLowerCase();if(!r)throw Error(`Escribe un usuario válido.`);let{data:i,error:o}=await t.auth.signInWithPassword({email:r,password:String(a.get(`password`)||``)});if(o)throw o;i.session&&await gt(i.session)}catch(e){let t=String(e?.message||``);t.toLowerCase().includes(`invalid login`)?U(`Usuario o contraseña incorrectos.`):t.toLowerCase().includes(`email not confirmed`)?U(`La cuenta aún no está confirmada. Pide apoyo al administrador.`):t.toLowerCase().includes(`rate limit`)?U(`Demasiados intentos. Espera un momento y vuelve a probar.`):U(`No se pudo iniciar sesión. Revisa tus datos o consulta a soporte.`),K()}finally{i.disabled=!1,i.textContent=`Entrar`}}async function gt(e){if(!e){B.session=null,B.profile=null,B.dashboard=null,B.dashboardError=``,B.view=`dashboard`,B.unitView=null,B.unitResults={},Ie=null,K();return}if(Ie===e.access_token)return;Ie=e.access_token,B.session=e;let{data:n,error:r}=await t.from(`profiles`).select(`id, role, full_name, username, email, active, must_change_password`).eq(`id`,e.user.id).maybeSingle();r?(Ie=null,U(`No se pudo cargar tu perfil. Revisa la conexión con Supabase.`),kt(`No se pudo cargar el perfil`,B.error)):n?n.active?(B.profile=n,B.dashboard=null,B.dashboardError=``,B.view=`dashboard`,B.unitView=null,B.unitResults={},B.error=``,B.notice=``,n.must_change_password?(B.view=`change-password`,lt()):($(),await q(n),bt())):(await t.auth.signOut(),Ie=null,U(`Tu cuenta está inactiva. Consulta a la institución.`),K()):(await t.auth.signOut(),Ie=null,U(`Tu cuenta existe, pero no tiene perfil. Pide al administrador que la complete.`),K())}async function q(e){try{let t=await St(e);if(B.profile?.id!==e.id)return;B.dashboard=t,B.dashboardError=``}catch(t){if(B.profile?.id!==e.id)return;console.error(`dashboard_error`,t?.message||t),B.dashboard=null,B.dashboardError=`No se pudieron cargar los datos de tu panel. ${t?.message||``}`}$(),(B.profile?.role===`teacher`||B.profile?.role===`admin`)&&Et().then(()=>{B.profile?.id===e.id&&B.staffTab===`dashboard`&&$()})}var _t={dashboard:`dashboard`,grupos:`grupos`,alumnos:`alumnos`,examen:`examenes`,materias:`materias`,asistencia:`asistencia`,pagos:`pagos`,tareas:`tareas`,actividad:`actividad`,tutores:`tutores`,usuarios:`usuarios`,contenido:`contenido`,auditoria:`auditoria`,configuracion:`configuracion`,vocacional:`vocacional`},vt=[`mis-unidades`,`examenes`,`vocacional`];function yt(){return String(window.location.hash||``).replace(/^#\/?/,``).split(`?`)[0].toLowerCase()}function bt(){let e=yt();if(B.session&&B.profile&&B.view!==`change-password`){if(e===`examen`||e===`final-exam`){if(B.profile.role!==`student`)return;window.history.replaceState({},``,window.location.pathname+window.location.search),M(V,{onClose:()=>{$(),q(B.profile)}})}else if(e===`vocacional`||e===`vocational`){if(B.profile.role!==`teacher`&&B.profile.role!==`admin`){window.history.replaceState({},``,window.location.pathname+window.location.search),window.location.assign(new URL(`vocacional.html`,window.location.href).href);return}B.staffTab=`vocacional`,B.error=``,B.notice=``,$()}else if(B.profile.role===`teacher`||B.profile.role===`admin`){let t=Object.keys(_t).find(t=>_t[t]===e);t&&(B.staffTab=t,B.error=``,B.notice=``,$(),t===`examen`&&Tt().then(()=>{B.staffTab===`examen`&&$()}))}else if(B.profile.role===`student`){let t=vt.find(t=>t===e);t&&requestAnimationFrame(()=>{let e=document.getElementById(t);e&&e.scrollIntoView({behavior:`smooth`,block:`start`})})}}}function xt(e){let t=`#/${e}`;window.location.hash!==t&&window.history.replaceState({},``,window.location.pathname+window.location.search+t)}function J(e){if(e)throw e}async function St(e){return e.role===`admin`?Ct():e.role===`teacher`?wt(e.id):e.role===`guardian`?Ot(e):Dt(e.id)}async function Ct(){let[e,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D]=await Promise.all([t.from(`academic_years`).select(`name,starts_on,ends_on`).eq(`is_active`,!0).maybeSingle(),t.from(`groups`).select(`id,name,level,schedule,schedule_days,schedule_start,schedule_end,active,teacher_id`).order(`name`),t.from(`profiles`).select(`id,role,full_name,email,username,active,phone,created_at`).order(`created_at`),t.from(`students`).select(`id,student_code,group_id,profile_id,status`).order(`student_code`),t.from(`guardians`).select(`id,profile_id,email,full_name,phone,active`).order(`email`),t.from(`student_guardians`).select(`student_id,guardian_id`),t.from(`settings`).select(`key,value,updated_at,updated_by`).order(`key`),t.rpc(`app_admin_content_stats`),t.from(`units`).select(`id,subject_id,num,title,status`).order(`num`),t.rpc(`app_staff_dashboard`),t.rpc(`app_subject_board`),t.from(`student_profiles`).select(`*`),t.from(`terms`).select(`id,academic_year_id,name,starts_on,ends_on`).order(`starts_on`),t.from(`unit_assignments`).select(`id,group_id,unit_id,unit_version_id,status,visible,opens_at,closes_at`),t.from(`unit_versions`).select(`id,unit_id,version,published_at`).not(`published_at`,`is`,null).order(`version`,{ascending:!1}),t.from(`student_unit_overrides`).select(`assignment_id,student_id,status,opens_at,closes_at`),t.rpc(`app_staff_tasks`),t.rpc(`app_activity_log`,{p_limit:80}),t.rpc(`app_external_accounts`),t.from(`student_billing`).select(`*`),t.from(`payments`).select(`id,student_id,amount,paid_at,method,period,notes,period_start,period_end,status,receipt_no,voided_at,void_reason`).order(`paid_at`,{ascending:!1}).limit(600),t.from(`student_billing_status`).select(`*`),t.from(`audit_log`).select(`id,actor_id,action,entity_type,entity_id,created_at`).order(`created_at`,{ascending:!1}).limit(200),t.from(`data_requests`).select(`id,profile_id,student_id,kind,details,status,received_at,due_at,resolved_at,resolution`).order(`received_at`,{ascending:!1}).limit(200),t.from(`final_exam_sessions`).select(`id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at`).order(`started_at`,{ascending:!1}).limit(300),t.from(`group_exam_config`).select(`group_id,exam_enabled,max_attempts`),t.from(`academic_years`).select(`id,name`).eq(`is_active`,!0).maybeSingle()]);J(e.error),J(n.error),J(r.error),J(i.error),J(a.error),J(o.error),J(s.error),J(c.error),J(l.error),J(u.error),J(d.error),J(f.error),J(p.error),J(m.error),J(h.error),J(g.error),J(_.error),J(v.error),J(y.error),J(b.error),J(x.error),J(S.error),J(C.error),J(w.error),J(T.error),J(E.error),J(D.error);let O=[];if(A.length){let e=A.map(e=>e.id),n=await t.from(`reading_exam_sessions`).select(`id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at`).in(`student_id`,e).order(`started_at`,{ascending:!1}).limit(300);n.error||(O=n.data||[])}let k=r.data||[],A=i.data||[],j=a.data||[],M=n.data||[],ee=l.data||[],te=new Map((c.data||[]).map(e=>[e.subject_id,e.subject_name])),N=new Map;for(let e of h.data||[])N.has(e.unit_id)||N.set(e.unit_id,[]),N.get(e.unit_id).push(e);let ne=ee.filter(e=>e.status===`published`).map(e=>({...e,subject_name:te.get(e.subject_id)||e.subject_id,versions:N.get(e.id)||[]})),re=new Map;for(let e of g.data||[])re.has(e.assignment_id)||re.set(e.assignment_id,[]),re.get(e.assignment_id).push(e);let ie=k.reduce((e,t)=>(e[t.role]=(e[t.role]||0)+1,e),{}),P=new Map(k.map(e=>[e.id,e.full_name])),ae=new Map(M.map(e=>[e.id,e.name])),oe=new Map(k.map(e=>[e.id,e.full_name])),F=new Map(A.map(e=>[e.id,e.student_code])),se=new Map(A.map(e=>[e.id,e])),I=new Map;for(let e of o.data||[])I.has(e.guardian_id)||I.set(e.guardian_id,[]),I.get(e.guardian_id).push(F.get(e.student_id)||`?`);return{kind:`admin`,year:e.data,activeYear:D.data,groups:M.map(e=>({...e,exam_enabled:!!(E.data||[]).find(t=>t.group_id===e.id)?.exam_enabled,max_attempts:Math.max(0,Number((E.data||[]).find(t=>t.group_id===e.id)?.max_attempts)||0),teacher_name:oe.get(e.teacher_id)||`Sin profesor`})),profiles:k,students:A.map(e=>({...e,full_name:P.get(e.profile_id)||`Alumno sin nombre`,group_name:ae.get(e.group_id)||`Sin grupo`})),guardians:j.map(e=>({...e,students:I.get(e.id)||[]})),settings:s.data||[],stats:c.data||[],units:ee,overview:u.data||null,board:(d.data||{}).subjects||[],assignments:(m.data||[]).map(e=>({...e,overrides:re.get(e.id)||[]})),publishedUnits:ne,tasks:(_.data||{}).tasks||[],activity:(v.data||{}).entries||[],externalAccounts:y.data||[],billingByStudent:new Map((b.data||[]).map(e=>[e.student_id,e])),payments:x.data||[],billingStatusByStudent:new Map((S.data||[]).map(e=>[e.student_id,e])),auditLog:C.data||[],dataRequests:w.data||[],examSessions:[...(T.data||[]).map(e=>{let t=se.get(e.student_id)||{};return{...e,kind:`final`,exam_label:`Examen final`,student_name:P.get(t.profile_id)||`Alumno sin nombre`,student_code:F.get(e.student_id)||`—`,group_name:ae.get(t.group_id)||`Sin grupo`}}),...O.map(e=>{let t=se.get(e.student_id)||{};return{...e,kind:`reading`,exam_label:`Lectura y comprensión`,student_name:P.get(t.profile_id)||`Alumno sin nombre`,student_code:F.get(e.student_id)||`—`,group_name:ae.get(t.group_id)||`Sin grupo`}})].sort((e,t)=>new Date(t.started_at||0)-new Date(e.started_at||0)),studentProfiles:new Map((f.data||[]).map(e=>[e.student_id,e])),terms:p.data||[],subjectNames:new Map((c.data||[]).map(e=>[e.subject_id,e.subject_name])),counts:{profiles:k.length,students:A.length,...ie}}}async function wt(e){let n=await t.from(`groups`).select(`id,name,level,schedule,schedule_days,schedule_start,schedule_end,active`).eq(`teacher_id`,e).order(`name`);J(n.error);let r=n.data||[],i=r.map(e=>e.id),a=[],[o,s]=await Promise.all([i.length?t.from(`students`).select(`id,student_code,group_id,profile_id`).in(`group_id`,i).order(`student_code`):Promise.resolve({data:[],error:null}),t.rpc(`app_teacher_students`)]);J(o.error),a=o.data||[];let c=s.error?[]:Array.isArray(s.data)?s.data:[],l=new Set(a.map(e=>e.id));for(let e of c)e?.groupId==null&&!l.has(e.id)&&a.push({id:e.id,student_code:e.studentCode,group_id:null,profile_id:e.profileId});let u=a.map(e=>e.id),d=[...new Set(a.map(e=>e.profile_id))],f=[];if(d.length){let e=await t.from(`profiles`).select(`id,full_name`).in(`id`,d);J(e.error),f=e.data||[]}for(let e of c)e?.profileId&&e?.fullName&&!f.some(t=>t.id===e.profileId)&&f.push({id:e.profileId,full_name:e.fullName});let[p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,ee]=await Promise.all([t.from(`units`).select(`id,title,subject_id,estimated_minutes`).eq(`status`,`published`).order(`title`),t.from(`unit_versions`).select(`id,unit_id,version,published_at`).not(`published_at`,`is`,null).order(`version`,{ascending:!1}),i.length?t.from(`unit_assignments`).select(`id,group_id,unit_id,unit_version_id,status,visible,opens_at,closes_at`).in(`group_id`,i).order(`created_at`,{ascending:!1}):Promise.resolve({data:[],error:null}),i.length?t.from(`student_unit_overrides`).select(`assignment_id,student_id,status,opens_at,closes_at`):Promise.resolve({data:[],error:null}),t.from(`subjects`).select(`id,name`).order(`name`),t.rpc(`app_staff_dashboard`),u.length?t.from(`student_stats`).select(`student_id,xp_total,current_streak,best_streak,units_completed,last_activity_date`).in(`student_id`,u):Promise.resolve({data:[],error:null}),u.length?t.from(`student_guardians`).select(`student_id,guardian_id`).in(`student_id`,u):Promise.resolve({data:[],error:null}),t.from(`guardians`).select(`id,full_name,email,phone,relationship`),t.rpc(`app_subject_board`),u.length?t.from(`student_profiles`).select(`*`).in(`student_id`,u):Promise.resolve({data:[],error:null}),t.from(`terms`).select(`id,academic_year_id,name,starts_on,ends_on`).order(`starts_on`),t.rpc(`app_staff_tasks`),t.rpc(`app_activity_log`,{p_limit:80}),u.length?t.from(`student_billing`).select(`*`).in(`student_id`,u):Promise.resolve({data:[],error:null}),u.length?t.from(`payments`).select(`id,student_id,amount,paid_at,method,period,notes,period_start,period_end,status,receipt_no,voided_at,void_reason`).in(`student_id`,u).order(`paid_at`,{ascending:!1}).limit(400):Promise.resolve({data:[],error:null}),u.length?t.from(`student_billing_status`).select(`*`).in(`student_id`,u):Promise.resolve({data:[],error:null}),u.length?t.from(`final_exam_sessions`).select(`id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at`).in(`student_id`,u).order(`started_at`,{ascending:!1}).limit(300):Promise.resolve({data:[],error:null}),i.length?t.from(`group_exam_config`).select(`group_id,exam_enabled,max_attempts`).in(`group_id`,i):Promise.resolve({data:[],error:null}),t.from(`academic_years`).select(`id,name`).eq(`is_active`,!0).maybeSingle(),t.rpc(`app_get_final_exam_max_attempts`)]);J(p.error),J(m.error),J(h.error),J(g.error),J(_.error),J(v.error),J(y.error),J(b.error),J(x.error),J(S.error),J(C.error),J(w.error),J(T.error),J(E.error),J(D.error),J(O.error),J(k.error),J(A.error),J(j.error),J(M.error);let te=[];if(u.length){let e=await t.from(`reading_exam_sessions`).select(`id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at`).in(`student_id`,u).order(`started_at`,{ascending:!1}).limit(300);e.error||(te=e.data||[])}let N=new Map(f.map(e=>[e.id,e.full_name])),ne=new Map(a.map(e=>[e.id,e])),re=new Map(r.map(e=>[e.id,e.name])),ie=new Map((_.data||[]).map(e=>[e.id,e.name])),P=new Map;for(let e of m.data||[])P.has(e.unit_id)||P.set(e.unit_id,[]),P.get(e.unit_id).push(e);let ae=(p.data||[]).map(e=>({...e,subject_name:ie.get(e.subject_id)||e.subject_id,versions:P.get(e.id)||[]})),oe=new Map(ae.map(e=>[e.id,e.title])),F=new Map;for(let e of g.data||[])F.has(e.assignment_id)||F.set(e.assignment_id,[]),F.get(e.assignment_id).push(e);let se=(h.data||[]).map(e=>({...e,unit_title:oe.get(e.unit_id)||`Unidad`,overrides:F.get(e.id)||[]})),I=new Map((y.data||[]).map(e=>[e.student_id,e])),ce=new Map((x.data||[]).map(e=>[e.id,e])),L=new Map;for(let e of b.data||[]){L.has(e.student_id)||L.set(e.student_id,[]);let t=ce.get(e.guardian_id);t&&L.get(e.student_id).push(t)}return{kind:`teacher`,globalMaxAttempts:Number(ee?.data??0)||0,overview:v.data||null,board:(S.data||{}).subjects||[],tasks:(T.data||{}).tasks||[],activity:(E.data||{}).entries||[],billingByStudent:new Map((D.data||[]).map(e=>[e.student_id,e])),payments:O.data||[],billingStatusByStudent:new Map((k.data||[]).map(e=>[e.student_id,e])),examSessions:[...(A.data||[]).map(e=>{let t=ne.get(e.student_id)||{};return{...e,kind:`final`,exam_label:`Examen final`,student_name:N.get(t.profile_id)||`Alumno sin nombre`,student_code:t.student_code||`—`,group_name:re.get(t.group_id)||`Sin grupo`}}),...te.map(e=>{let t=ne.get(e.student_id)||{};return{...e,kind:`reading`,exam_label:`Lectura y comprensión`,student_name:N.get(t.profile_id)||`Alumno sin nombre`,student_code:t.student_code||`—`,group_name:re.get(t.group_id)||`Sin grupo`}})].sort((e,t)=>new Date(t.started_at||0)-new Date(e.started_at||0)),studentProfiles:new Map((C.data||[]).map(e=>[e.student_id,e])),terms:w.data||[],activeYear:M.data,groups:r.map(e=>({...e,exam_enabled:!!(j.data||[]).find(t=>t.group_id===e.id)?.exam_enabled,max_attempts:Math.max(0,Number((j.data||[]).find(t=>t.group_id===e.id)?.max_attempts)||0),students:a.filter(t=>t.group_id===e.id).map(e=>({...e,full_name:N.get(e.profile_id)||`Alumno sin nombre`,stats:I.get(e.id)||null,guardians:L.get(e.id)||[]}))})),students:[...r.map(e=>({...e,students:a.filter(t=>t.group_id===e.id).map(t=>({...t,full_name:N.get(t.profile_id)||`Alumno sin nombre`,stats:I.get(t.id)||null,guardians:L.get(t.id)||[],group_name:e.name}))})).flatMap(e=>e.students),...a.filter(e=>e.group_id==null).map(e=>({...e,full_name:N.get(e.profile_id)||`Alumno sin nombre`,stats:I.get(e.id)||null,guardians:L.get(e.id)||[],group_name:`Sin grupo`}))],publishedUnits:ae,assignments:se}}async function Tt(){try{let[e,n]=await Promise.all([t.rpc(`app_teacher_exam_analytics`,{p_subject_id:`espanol`}),t.rpc(`app_teacher_exam_analytics`,{p_subject_id:`habilidad-verbal`})]),r=[];e.error||r.push(...Array.isArray(e.data)?e.data:[]),n.error||r.push(...Array.isArray(n.data)?n.data:[]),B.examAnalytics=r}catch(e){console.error(`exam_analytics_error`,e?.message||e),B.examAnalytics=[]}}async function Et(){try{let{data:e,error:n}=await t.rpc(`app_teacher_practice_logs`,{p_limit:50});if(n)throw n;B.practiceLogs=Array.isArray(e)?e:[]}catch(e){console.error(`practice_logs_error`,e?.message||e),B.practiceLogs=[]}}async function Dt(e){let n=await t.from(`students`).select(`id,student_code,group_id,status`).eq(`profile_id`,e).maybeSingle();if(J(n.error),!n.data)return{kind:`student`,student:null,group:null,units:[],activeAssignments:0};let[r,i,a,o]=await Promise.all([t.from(`groups`).select(`name,level,schedule`).eq(`id`,n.data.group_id).maybeSingle(),t.from(`unit_assignments`).select(`id,unit_id,unit_version_id,instructions,opens_at,closes_at,status,visible`).eq(`group_id`,n.data.group_id).in(`status`,[`active`,`closed`]).eq(`visible`,!0).order(`created_at`),t.from(`student_guidance`).select(`*`).eq(`student_id`,n.data.id).maybeSingle(),t.from(`student_stats`).select(`xp_total,current_streak,best_streak,units_completed,last_activity_date`).eq(`student_id`,n.data.id).maybeSingle()]);J(r.error),J(i.error),J(a.error),J(o.error);let s=i.data||[],c=s.map(e=>e.id),l=[];if(c.length){let e=await t.from(`student_unit_overrides`).select(`assignment_id,status,opens_at,closes_at`).eq(`student_id`,n.data.id).in(`assignment_id`,c);J(e.error),l=e.data||[]}let u=new Map(l.map(e=>[e.assignment_id,e])),d=Date.now(),f=s.filter(e=>{let t=u.get(e.id);if((t?.status||e.status)!==`active`)return!1;let n=t?.opens_at||e.opens_at,r=t?.closes_at||e.closes_at;return!(n&&new Date(n).getTime()>d||r&&new Date(r).getTime()<=d)}),p=[...new Set(f.map(e=>e.unit_id))],m=f.map(e=>e.id),h=[],g=[],_=[];if(p.length){let[e,r,i]=await Promise.all([t.from(`units`).select(`id,title,subject_id,estimated_minutes`).in(`id`,p),t.from(`subjects`).select(`id,name`).order(`name`),t.from(`unit_progress`).select(`assignment_id,status,attempts_count,best_accuracy,completed_at`).eq(`student_id`,n.data.id).in(`assignment_id`,m)]);J(e.error),J(r.error),J(i.error),h=e.data||[],g=r.data||[],_=i.data||[]}let v=new Map(h.map(e=>[e.id,e])),y=new Map(g.map(e=>[e.id,e.name])),b=new Map(_.map(e=>[e.assignment_id,e])),x=f.map(e=>{let t=v.get(e.unit_id);return{...e,unit:t?{...t,subject_name:y.get(t.subject_id)||t.subject_id}:null,progress:b.get(e.id)||null}}),[S,C,w]=await Promise.all([T(),O(),k()]);return{kind:`student`,student:n.data,group:r.data,profile:a.data||{},stats:o.data||{},units:x,activeAssignments:x.length,exam:S,hvExam:C,readingExam:w}}async function Ot(e){let[n,r]=await Promise.all([t.from(`guardians`).select(`id`).eq(`profile_id`,e.id).maybeSingle(),t.from(`privacy_document`).select(`version,url,sha256`).maybeSingle()]);J(n.error);let i=r.error||!r.data?{version:we,url:`/privacidad.html`,sha256:``}:r.data,a=n.data?.id;if(!a)return{kind:`guardian`,privacy:i,billingByStudent:new Map,payments:[],children:[],pending:[]};let o=await t.from(`student_guardians`).select(`student_id`).eq(`guardian_id`,a).order(`student_id`);J(o.error);let s=[...new Set((o.data||[]).map(e=>e.student_id))];if(!s.length)return{kind:`guardian`,privacy:i,billingByStudent:new Map,payments:[],children:[],pending:[]};let c=await t.from(`privacy_consents`).select(`student_id,document_version,accepted_at,revoked_at`).eq(`guardian_id`,a).in(`student_id`,s);J(c.error);let l=i.version||we,u=new Map;for(let e of c.data||[])e.document_version===l&&!e.revoked_at&&u.set(e.student_id,e);let d=s.filter(e=>u.has(e)),f=s.filter(e=>!u.has(e)),p=d.length?await t.from(`students`).select(`id,student_code,group_id,profile_id`).in(`id`,d).order(`student_code`):{data:[],error:null};J(p.error);let m=p.data||[],h=[...new Set(m.map(e=>e.profile_id))],g=[...new Set(m.map(e=>e.group_id))],_=m.map(e=>e.id),[v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,ee,te]=await Promise.all([h.length?t.from(`profiles`).select(`id,full_name`).in(`id`,h):Promise.resolve({data:[],error:null}),g.length?t.from(`groups`).select(`id,name`).in(`id`,g):Promise.resolve({data:[],error:null}),_.length?t.from(`student_billing`).select(`*`).in(`student_id`,_):Promise.resolve({data:[],error:null}),_.length?t.from(`payments`).select(`id,student_id,amount,paid_at,method,period,period_start,period_end,status,receipt_no,voided_at,void_reason`).in(`student_id`,_).order(`paid_at`,{ascending:!1}).limit(120):Promise.resolve({data:[],error:null}),_.length?t.from(`student_billing_status`).select(`*`).in(`student_id`,_):Promise.resolve({data:[],error:null}),_.length?t.from(`student_guidance`).select(`*`).in(`student_id`,_):Promise.resolve({data:[],error:null}),_.length?t.from(`unit_progress`).select(`student_id,assignment_id,status,best_accuracy,completed_at,attempts_count`).in(`student_id`,_):Promise.resolve({data:[],error:null}),g.length?t.from(`unit_assignments`).select(`id,group_id,unit_id,status,visible,opens_at,closes_at`).in(`group_id`,g):Promise.resolve({data:[],error:null}),_.length?t.from(`grades`).select(`student_id,assessment_id,score,status,notes,recorded_at`).in(`student_id`,_):Promise.resolve({data:[],error:null}),g.length?t.from(`assessments`).select(`id,group_id,subject_id,name,type,max_score,assessment_date`).in(`group_id`,g):Promise.resolve({data:[],error:null}),_.length?t.from(`attendance`).select(`student_id,session_id,status,minutes_late`).in(`student_id`,_):Promise.resolve({data:[],error:null}),g.length?t.from(`attendance_sessions`).select(`id,group_id,session_date,topic`).in(`group_id`,g):Promise.resolve({data:[],error:null}),_.length?t.from(`observations`).select(`student_id,category,body,created_at`).in(`student_id`,_).eq(`visibility`,`family`):Promise.resolve({data:[],error:null}),g.length?t.from(`tasks`).select(`id,group_id,subject_id,title,due_at,max_score,task_type`).in(`group_id`,g).is(`archived_at`,null):Promise.resolve({data:[],error:null}),_.length?t.from(`task_submissions`).select(`task_id,student_id,status,score,feedback,submitted_at`).in(`student_id`,_):Promise.resolve({data:[],error:null}),_.length?t.from(`student_stats`).select(`student_id,xp_total,units_completed,units_mastered,accuracy,reading_wpm,reading_comprehension`).in(`student_id`,_):Promise.resolve({data:[],error:null}),t.from(`subjects`).select(`id,name`).order(`name`)]);J(v.error),J(y.error),J(b.error),J(x.error),J(S.error),J(C.error),J(w.error),J(T.error),J(E.error),J(D.error),J(O.error),J(k.error),J(A.error),J(j.error),J(M.error),J(ee.error),J(te.error);let N=[...new Set((T.data||[]).map(e=>e.unit_id).filter(Boolean))],ne=N.length?await t.from(`units`).select(`id,title,subject_id`).in(`id`,N):{data:[],error:null};J(ne.error);let re=new Map((v.data||[]).map(e=>[e.id,e.full_name])),ie=new Map((y.data||[]).map(e=>[e.id,e.name])),P=new Map((te.data||[]).map(e=>[e.id,e.name])),ae=new Map((ne.data||[]).map(e=>[e.id,e])),oe=new Map((T.data||[]).map(e=>[e.id,e])),F=new Map((D.data||[]).map(e=>[e.id,e])),se=new Map((k.data||[]).map(e=>[e.id,e]));new Map((j.data||[]).map(e=>[e.id,e]));let I=new Map((C.data||[]).map(e=>[e.student_id,e])),ce=new Map((ee.data||[]).map(e=>[e.student_id,e])),L=(e,t)=>{let n=new Map;for(let r of e||[]){let e=r[t];n.has(e)||n.set(e,[]),n.get(e).push(r)}return n},le=L(w.data,`student_id`),ue=L(E.data,`student_id`),de=L(O.data,`student_id`),fe=L(A.data,`student_id`),pe=L(M.data,`student_id`),me=new Map(m.map(e=>{let t=(le.get(e.id)||[]).map(e=>{let t=oe.get(e.assignment_id),n=t?ae.get(t.unit_id):null;return{...e,unit_title:n?.title||`Unidad`,subject_name:n?P.get(n.subject_id)||n.subject_id:``,opens_at:t?.opens_at||null,closes_at:t?.closes_at||null}}),n=(ue.get(e.id)||[]).map(e=>{let t=F.get(e.assessment_id);return{...e,assessment_name:t?.name||`Evaluación`,subject_name:t?P.get(t.subject_id)||t.subject_id:``,max_score:t?.max_score??null,assessment_date:t?.assessment_date||null}}).sort((e,t)=>String(t.assessment_date||``).localeCompare(String(e.assessment_date||``))),r=(de.get(e.id)||[]).map(e=>{let t=se.get(e.session_id);return{...e,session_date:t?.session_date||null,topic:t?.topic||``}}).sort((e,t)=>String(t.session_date||``).localeCompare(String(e.session_date||``))),i=(fe.get(e.id)||[]).slice().sort((e,t)=>String(t.created_at||``).localeCompare(String(e.created_at||``))),a=pe.get(e.id)||[],o=(j.data||[]).filter(t=>t.group_id===e.group_id).map(e=>({...e,subject_name:P.get(e.subject_id)||e.subject_id,submission:a.find(t=>t.task_id===e.id)||null})).sort((e,t)=>String(e.due_at||``).localeCompare(String(t.due_at||``)));return[e.id,{guidance:I.get(e.id)||{},stats:ce.get(e.id)||{},progress:t,grades:n,attendance:r,observations:i,tasks:o}]}));return{kind:`guardian`,privacy:i,billingByStudent:new Map((b.data||[]).map(e=>[e.student_id,e])),payments:x.data||[],billingStatusByStudent:new Map((S.data||[]).map(e=>[e.student_id,e])),academics:me,children:m.map(e=>({...e,full_name:re.get(e.profile_id)||`Alumno sin nombre`,group_name:ie.get(e.group_id)||`Sin grupo`,consent_accepted:!0,consent_accepted_at:u.get(e.id)?.accepted_at||null})),pending:f.map((e,t)=>({id:e,label:f.length===1?`el alumno vinculado`:`el alumno ${t+1}`}))}}function kt(e,n){V.innerHTML=`
    <div class="shell">
      ${G()}
      <main id="main-content" tabindex="-1" class="center">
        <section class="panel config-panel">
          <span class="kicker">Error de acceso</span>
          <h1>${H(e)}</h1>
          <p>${H(n)}</p>
          <div class="row">
            <button class="btn primary" id="retry-btn">Reintentar</button>
            <button class="btn ghost" id="fatal-logout">Cerrar sesión</button>
          </div>
        </section>
      </main>
    </div>
  `,V.querySelector(`#retry-btn`).addEventListener(`click`,()=>{B.error=``,Ze(),t.auth.getSession().then(({data:e})=>{e.session?gt(e.session):K()})}),V.querySelector(`#fatal-logout`).addEventListener(`click`,Ki)}function Y(e){if(!e)return``;let[t,n,r]=String(e).split(`-`).map(Number);return!t||!n||!r?String(e):new Intl.DateTimeFormat(`es-MX`,{day:`2-digit`,month:`short`,year:`numeric`,timeZone:`UTC`}).format(new Date(Date.UTC(t,n-1,r)))}function At(e,t,n){return`${e} ${e===1?t:n}`}function jt(e){return Kt(e)}function Mt(e){let t=e.profiles.filter(e=>e.role===`teacher`),n=e.guardians,r=e.externalAccounts||[],i=e.students||[],a=new Set(i.map(e=>e.profile_id)),o=e.profiles.filter(e=>e.role===`student`&&!a.has(e.id));return`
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
          <h2>${t.length?At(t.length,`profesor`,`profesores`):`Sin profesores`}</h2>
        </div>
        <span class="pill">${e.profiles.filter(e=>e.role===`teacher`||e.role===`admin`).length} ${e.profiles.filter(e=>e.role===`teacher`||e.role===`admin`).length===1?`cuenta`:`cuentas`}</span>
      </div>
      <ul class="data-list user-list">
        ${e.profiles.filter(e=>e.role===`teacher`||e.role===`admin`).map(e=>`
    <li class="user-row">
      <div class="user-identity">
        <span class="avatar small">${H((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
        <div class="user-meta">
          <strong>${H(e.full_name)}${e.role===`admin`?` · Tú`:``}</strong>
          <small>${H(e.email||e.username||`Sin identificador`)}</small>
        </div>
      </div>
      ${e.role===`admin`?`
        <span class="pill success">Activo</span>
      `:`
        <div class="user-actions">
          <span class="pill ${e.active?`success`:`pill-red`}">${e.active?`Activo`:`Inactivo`}</span>
          <button class="btn ghost" data-toggle-user="${H(e.id)}" data-active="${e.active?`1`:`0`}">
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
          <h2>${i.length?At(i.length,`alumno`,`alumnos`):`Sin alumnos`}</h2>
        </div>
        <span class="pill">${i.length}</span>
      </div>
      ${i.length?`
        <ul class="data-list user-list">
          ${i.map(e=>`
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${H((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${H(e.full_name)}</strong>
                  <small>${H(e.student_code)} · ${H(e.group_name)} · ${H(e.status)}</small>
                </div>
              </div>
              <div class="user-actions">
                <button class="btn ghost" data-reset-student="${H(e.id)}" data-student-name="${H(e.full_name)}">Nueva contraseña</button>
                <button class="btn ghost" data-reissue-invite="${H(e.id)}" data-student-name="${H(e.full_name)}">Enlace de acceso</button>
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
          <h2>${n.length?At(n.length,`tutor`,`tutores`):`Sin tutores`}</h2>
        </div>
        <span class="pill">${n.length}</span>
      </div>
      ${n.length?`
        <ul class="data-list user-list">
          ${n.map(e=>`
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${H((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${H(e.full_name)}</strong>
                  <small>${H(e.email||e.phone||`Sin contacto`)} · Alumnos: ${e.students.map(H).join(`, `)||`—`}</small>
                </div>
              </div>
              <span class="pill ${e.active?`success`:`pill-red`}">${e.active?`Activo`:`Inactivo`}</span>
            </li>
          `).join(``)}
        </ul>
      `:`<p class="empty-state">Todavía no hay tutores. Invítalos desde el panel del profesor.</p>`}
    </article>

    ${Nt(r,o)}
  `}function Nt(e,t){return`
    <article class="card wide admin-user-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Detección de colados</span>
          <h2>Cuentas externas</h2>
        </div>
        <span class="pill ${e.length?`pill-red`:`success`}">${e.length?At(e.length,`cuenta`,`cuentas`):`Ninguna`}</span>
      </div>
      <p class="muted">Cuentas creadas fuera de la plataforma (sin perfil ni grupo). No pueden ver nada del curso. Aquí puedes <strong>bloquearlas</strong> o vincularlas desde el alta de alumnos con su correo.</p>
      ${e.length?`
        <ul class="data-list user-list">
          ${e.map(e=>`
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${H((e.email||`?`).slice(0,1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${H(e.email)}</strong>
                  <small>
                    ${e.banned?`⛔ Bloqueada`:e.email_confirmed?`Correo confirmado`:`⚠️ Correo sin confirmar`}
                    · Creada ${H(X(e.created_at))}
                    · Último acceso: ${e.last_sign_in_at?H(X(e.last_sign_in_at)):`nunca`}
                  </small>
                </div>
              </div>
              <button class="btn ghost ${e.banned?``:`danger`}" data-ban-account="${H(e.id)}" data-ban="${e.banned?`0`:`1`}">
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
                <span class="avatar small">${H((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${H(e.full_name)}</strong>
                  <small>${H(e.email||e.username||`Sin identificador`)} · Sin ficha de alumno en ningún grupo</small>
                </div>
              </div>
              <button class="btn ghost" data-toggle-user="${H(e.id)}" data-active="${e.active?`1`:`0`}">
                ${e.active?`Desactivar`:`Activar`}
              </button>
            </li>
          `).join(``)}
        </ul>
      </article>
    `:``}
  `}function Pt(e){let t=new Map;for(let n of e.units)t.has(n.subject_id)||t.set(n.subject_id,[]),t.get(n.subject_id).push(n);let n=e.stats.reduce((e,t)=>(e.units+=Number(t.units_total||0),e.published+=Number(t.units_published||0),e.exercises+=Number(t.exercises||0),e.quizzes+=Number(t.quiz_count||0),e),{units:0,published:0,exercises:0,quizzes:0});return`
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
                    <strong>${H(e.subject_name)}</strong>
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
                          <span>${H(e.title)}</span>
                        </div>
                        <span class="pill ${e.status===`published`?`success`:`pill-amber`}">${e.status===`published`?`Publicada`:H(e.status)}</span>
                      </li>
                    `).join(``)}
                  </ul>
                `:`<p class="empty-state">Esta materia aún no tiene unidades.</p>`}
              </section>
            `}).join(``)}
        </div>
      `:`<p class="empty-state">Sin estadísticas de contenido.</p>`}
    </article>
  `}var Ft={access:`Acceso`,rectification:`Rectificación`,cancellation:`Cancelación`,opposition:`Oposición`,portability:`Portabilidad`,revocation:`Revocación`},It={received:`Recibida`,in_progress:`En proceso`,resolved:`Resuelta`,rejected:`Rechazada`};function Lt(e){let t=e.auditLog||[],n=e.dataRequests||[],r=new Map((e.profiles||[]).map(e=>[e.id,e.full_name||e.email||e.id])),i=n.filter(e=>e.status===`received`||e.status===`in_progress`),a=n.filter(e=>e.status===`resolved`);return`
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
              <li class="audit-request status-${H(e.status)}">
                <div class="audit-request-head">
                  <div class="audit-request-copy">
                    <strong>${H(Ft[e.kind]||e.kind)}</strong>
                    <small>
                      Recibida: ${H(Y(String(e.received_at).slice(0,10)))}
                      · Plazo: ${H(Y(String(e.due_at).slice(0,10)))}
                      ${e.resolved_at?`· Resuelta: ${H(Y(String(e.resolved_at).slice(0,10)))}`:``}
                    </small>
                  </div>
                  <span class="pill ${e.status===`resolved`?`success`:e.status===`rejected`?`pill-red`:`pill-amber`}">
                    ${H(It[e.status]||e.status)}
                  </span>
                </div>
                ${e.details?`<p class="audit-request-detail">${H(e.details)}</p>`:``}
                ${e.resolution?`<p class="audit-request-resolution"><strong>Resolución:</strong> ${H(e.resolution)}</p>`:``}
                ${t?`
                  <div class="audit-request-actions">
                    <select data-request-status="${H(e.id)}" aria-label="Nuevo estado">
                      <option value="in_progress">En proceso</option>
                      <option value="resolved">Resuelta</option>
                      <option value="rejected">Rechazada</option>
                    </select>
                    <input data-request-resolution="${H(e.id)}" placeholder="Motivo de la resolución (mín. 10)" minlength="10" aria-label="Motivo de la resolución">
                    <button class="btn primary" data-resolve-request="${H(e.id)}">Resolver</button>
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
                <strong>${H(e.action)}</strong>
                <small>${H(r.get(e.actor_id)||`Sistema`)} · ${H(e.entity_type)}${e.entity_id?` · ${H(e.entity_id)}`:``}</small>
              </div>
              <span class="pill">${H(Y(String(e.created_at).slice(0,10)))}</span>
            </li>
          `).join(``)}
        </ul>
      `:`<p class="empty-state">Todavía no hay eventos auditados.</p>`}
    </article>
  `}async function Rt(e){let n=e.dataset.resolveRequest,r=V.querySelector(`[data-request-status="${n}"]`)?.value,i=String(V.querySelector(`[data-request-resolution="${n}"]`)?.value||``).trim();if(r!==`in_progress`&&r!==`resolved`&&r!==`rejected`){U(`Selecciona un estado válido.`),$();return}if(r!==`in_progress`&&i.length<10){U(`Escribe una resolución de al menos 10 caracteres.`),$();return}e.disabled=!0,e.textContent=`Guardando…`;let{error:a}=await t.rpc(`app_resolve_data_request`,{p_request_id:n,p_status:r,p_resolution:i||`Solicitud tomada en atención.`});a?U(a.message||`No se pudo actualizar la solicitud.`):W(`Solicitud actualizada y registrada en auditoría.`),$(),await q(B.profile)}function zt(e){return`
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
        <div class="stat-num stat-num-sm">${H(i)}</div>
        <p class="stat-note">GitHub Pages.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Aviso de privacidad</span><span class="stat-icon" aria-hidden="true">🔒</span></div>
        <div class="stat-num stat-num-sm">${H(we)}</div>
        <p class="stat-note">Versión vigente.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Supabase</span><span class="stat-icon" aria-hidden="true">🗄️</span></div>
        <div class="stat-num stat-num-sm">${H(Bt())}</div>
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
                <strong>${H(e.key)}</strong>
                <small>Actualizado: ${H(e.updated_at?new Date(e.updated_at).toLocaleString():`—`)}</small>
              </div>
              <div class="row setting-edit">
                <input data-setting-value="${H(e.key)}" value="${H(JSON.stringify(e.value))}">
                <button class="btn primary" data-save-setting="${H(e.key)}">Guardar</button>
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
        <li><span>App</span><strong>${H(i)} · GitHub Pages</strong></li>
        <li><span>Supabase</span><strong>${H(Bt())}</strong></li>
        <li><span>Aviso de privacidad vigente</span><strong>${H(we)}</strong></li>
      </ul>
    </article>
  `}function Bt(){try{return new URL(`https://ioikcrdxneuydylyhvwi.supabase.co`).host}catch{return`sin configurar`}}function Vt(e){if(!e)return``;let t=new Date(`${String(e).slice(0,10)}T12:00:00`);return Number.isNaN(t.getTime())?``:t.toLocaleDateString(`es-MX`,{weekday:`short`,day:`numeric`})}function X(e){if(!e)return``;let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=Math.max(0,Math.round((Date.now()-t.getTime())/1e3));if(n<60)return`ahora`;let r=Math.round(n/60);if(r<60)return`hace ${r} min`;let i=Math.round(r/60);if(i<24)return`hace ${i} h`;let a=Math.round(i/24);return a===1?`ayer`:a<30?`hace ${a} días`:t.toLocaleDateString(`es-MX`)}function Ht(e){let t=[],n=e?.pending_consent||[],r=e?.inactive_students||[],i=e?.assignments_ending_soon||[];n.length&&t.push(`
      <div class="attention-item attention-warning">
        <span class="dot dot-amber"></span>
        <div><strong>${n.length} ${n.length===1?`tutor sin consentimiento`:`tutores sin consentimiento`}</strong>
        <div class="muted"><small>${n.slice(0,4).map(e=>`${H(e.student)} · ${H(e.guardian)}`).join(` · `)}${n.length>4?`…`:``}</small></div></div>
      </div>
    `);for(let e of r.slice(0,3))t.push(`
      <div class="attention-item attention-danger">
        <span class="dot dot-red"></span>
        <div><strong>${H(e.name||e.student)}</strong> sin actividad reciente
        <div class="muted"><small>${e.days?`última actividad hace ${e.days} días`:`sin actividad registrada`} · ${H(e.student)}</small></div></div>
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
      <div><strong>«${H(e.unit)}» por cerrar</strong>
      <div class="muted"><small>${H(e.group)} · cierra ${H(Y(String(e.closes).slice(0,10)))}</small></div></div>
    `);return t.length?t.join(``):`<div class="attention-item attention-success"><span class="dot dot-green"></span><div><strong>Todo en orden 🎉</strong><div class="muted"><small>No hay pendientes que requieran tu atención.</small></div></div></div>`}function Ut(e){let t=Array.isArray(e)?e:[];return t.length?`
    <div class="feed-list">
      ${t.map(e=>`
        <div class="feed-item">
          <span class="feed-emoji">${e.kind===`completed`?`🏆`:`✏️`}</span>
          <div>
            <strong>${H(e.name||e.student)}</strong> ${H(e.text)}
            <div><small>${H(e.student)} · ${H(X(e.ts))}</small></div>
          </div>
          <span class="${e.ok?`feed-ok`:`feed-bad`}">${e.ok?`✓`:`✗`}</span>
        </div>
      `).join(``)}
    </div>
  `:`<p class="empty-state">Todavía no hay actividad reciente. Cuando los alumnos trabajen, aparecerá aquí.</p>`}function Wt(e){if(!e)return``;let t=e.counts||{},n=e.activity||{};return`
    <div class="dash-stats">
      ${[{label:`Alumnos activos`,value:t.students??0,icon:`👥`,tone:`blue`},{label:`Unidades publicadas`,value:t.published_units??0,icon:`📘`,tone:`violet`},{label:`Intentos hoy`,value:n.today_attempts??0,icon:`📈`,tone:`green`},{label:`Completadas · 7 días`,value:n.week_completions??0,icon:`✅`,tone:`amber`},{label:`XP del grupo`,value:n.xp_total??0,icon:`⚡`,tone:`pink`}].map(e=>`
        <article class="stat-card stat-${e.tone}">
          <div class="stat-top">
            <span class="stat-label">${H(e.label)}</span>
            <span class="stat-icon" aria-hidden="true">${e.icon}</span>
          </div>
          <span class="stat-num">${H(String(e.value))}</span>
        </article>
      `).join(``)}
    </div>
  `}function Gt(e){if(!e)return``;let t=e.activity||{},n=Array.isArray(t.series)?t.series:[],r=Math.max(1,...n.map(e=>Math.max(e.attempts||0,e.completions||0)));return`
    <div class="dash-grid dash-grid-even">
      <article class="card">
        <div class="card-heading">
          <div><span class="card-label">Actividad</span><h2>Últimos 7 días</h2></div>
          <span class="pill pill-blue">${t.week_attempts??0} intentos</span>
        </div>
        <p class="dash-hint">Intentos de práctica registrados por día.</p>
        <div class="mini-chart" role="img" aria-label="Intentos de práctica de los últimos 7 días">
          ${n.map(e=>{let t=e.attempts||0;return`
              <div class="bar-wrap" title="${H(Vt(e.day))}: ${t} intentos">
                <span class="bar-count">${t}</span>
                <div class="bar-track">
                  <div class="bar" style="height:${Math.max(4,Math.round(t/r*100))}%"></div>
                </div>
                <span class="bar-label">${H(Vt(e.day))}</span>
              </div>
            `}).join(``)}
        </div>
      </article>

      <article class="card">
        <div class="card-heading">
          <div><span class="card-label">Recordatorios</span><h2>Requiere tu atención</h2></div>
        </div>
        <div class="attention-list">${Ht(e.attention)}</div>
      </article>
    </div>
  `}function Kt(e){let t=B.profile?.role===`admin`,n=B.staffTab||`dashboard`,r=!!B.sidebarCollapsed;return`
    <div class="staff-app ${r?`collapsed`:``}">
      <aside class="staff-sidebar" aria-label="Secciones">
        <a class="brand staff-brand" href="/" aria-label="ECOEMS inicio">
          <span class="brand-mark">E</span>
          <span class="brand-copy">ECOEMS <small>Plataforma</small></span>
        </a>

        <nav class="staff-nav">
          <span class="side-label">${t?`Administración`:`Mi espacio`}</span>
          ${(t?[`dashboard`,`grupos`,`alumnos`,`examen`,`materias`,`asistencia`,`pagos`,`tareas`,`actividad`,`usuarios`,`contenido`,`auditoria`,`configuracion`,`vocacional`]:[`dashboard`,`grupos`,`alumnos`,`examen`,`materias`,`asistencia`,`pagos`,`tareas`,`actividad`,`tutores`,`vocacional`]).map(e=>{let t=He(De[e]);return`
              <button class="staff-tab-btn ${n===e?`active`:``}" data-staff-tab="${e}" title="${H(t.text)}">
                <span class="nav-icon" aria-hidden="true">${ke(e)}</span>
                <span class="nav-text">${H(t.text)}</span>
              </button>
            `}).join(``)}

          <span class="side-label">Orientación</span>
          <a class="staff-tab-btn" href="#" data-staff-tab="vocacional" title="Abrir taller vocacional">
            <span class="nav-icon" aria-hidden="true">${ke(`vocacional`)}</span>
            <span class="nav-text">Taller vocacional</span>
          </a>
        </nav>

        <div class="staff-sidebar-footer">
          <button class="staff-tab-btn sidebar-toggle" id="sidebar-toggle" title="${r?`Mostrar menú`:`Ocultar menú`}" aria-label="${r?`Mostrar menú`:`Ocultar menú`}" aria-expanded="${r?`false`:`true`}">
            <span class="nav-icon" aria-hidden="true">${ke(r?`expand`:`collapse`)}</span>
            <span class="nav-text">${r?`Mostrar menú`:`Ocultar menú`}</span>
          </button>
          <button class="theme-toggle" id="theme-toggle" aria-label="Cambiar tema" title="Cambiar entre modo oscuro y claro">🌓</button>
          <button class="staff-tab-btn" id="logout-btn" title="Cerrar sesión">
            <span class="nav-icon" aria-hidden="true">${ke(`logout`)}</span>
            <span class="nav-text">Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <div class="staff-main">
        <main id="main-content" tabindex="-1" class="staff-content">
          ${Ke()}
          ${qt(e,n)}
          ${qe()}
        </main>
      </div>
    </div>
  `}function qt(e,t){return e?t===`grupos`?nn(e):t===`alumnos`?rn(e):t===`examen`?an(e):t===`materias`?ln(e):t===`asistencia`?un(e):t===`pagos`?xn(e):t===`tareas`?kn(e):t===`actividad`?An(e):t===`vocacional`?jn(e):t===`tutores`?Mn(e):t===`usuarios`?Mt(e):t===`contenido`?Pt(e):t===`auditoria`?Lt(e):t===`configuracion`?zt(e):Xt(e):B.dashboardError?`
        <article class="card wide">
          <span class="card-label">Panel</span>
          <h2>No se pudo cargar</h2>
          <p>${H(B.dashboardError)}</p>
        </article>
      `:`
      <article class="card wide">
        <span class="card-label">Panel</span>
        <h2>Cargando datos…</h2>
        <p>Estamos consultando tu grupo y tu avance.</p>
      </article>
    `}function Jt(){let e=B.profile;if(!e)return``;let t=be[e.role]||`Usuario`,n=e.full_name||e.username||e.email||`Sin nombre`,r=e.username?`@${e.username}`:e.email||`Sin identificador`;return`
    <section class="welcome staff-greeting">
      <div class="welcome-copy">
        <span class="kicker">Sesión activa</span>
        <h1>Hola, ${H(n.split(` `)[0])} 👋</h1>
        <p class="muted">${H(xe[e.role]||`Tu cuenta está conectada.`)}</p>
      </div>
      <div class="identity">
        <span class="avatar">${H(n.slice(0,1).toUpperCase())}</span>
        <div class="identity-copy">
          <strong>${H(n)}</strong>
          <small>${H(t)} · ${H(r)}</small>
        </div>
      </div>
    </section>
  `}function Yt(){let e=Array.isArray(B.practiceLogs)?B.practiceLogs.slice(0,15):[],t={lectura:{icon:`📖`,label:`Lectura`,tone:`success`},matematicas:{icon:`📐`,label:`Mate`,tone:`info`}},n={ejercicio:`ejercicio resuelto`,reto:`reto de lectura completado`,quiz:`pregunta de quiz`};return`
    <article class="card wide" style="margin-top:16px">
      <div class="card-heading">
        <div>
          <span class="card-label">Práctica libre</span>
          <h2>Herramientas y actividad de tus alumnas</h2>
        </div>
        <span class="pill ${e.length?`info`:``}">${e.length?`${e.length} ${e.length===1?`registro`:`registros`}`:`Sin actividad aún`}</span>
      </div>
      <p class="dash-hint">Abre las herramientas en modo de prueba para verlas tal como les aparecen a las alumnas. Lo que practican queda registrado aquí.</p>
      <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">
        <a class="btn ghost" href="./herramientas-lectura.html" target="_blank" rel="noopener">👁 Ver herramienta de lectura</a>
        <a class="btn ghost" href="./herramientas-matematicas.html" target="_blank" rel="noopener">👁 Ver banco de matemáticas</a>
      </div>
      ${e.length?`
        <div class="data-list" style="margin-top:14px">
          ${e.map(e=>{let r=t[e.tool]||{icon:`🛠`,label:e.tool,tone:``},i=[e.detail?.unidad,e.detail?.tema,e.detail?.reto,e.detail?.pregunta].filter(e=>e&&String(e).trim()).map(e=>String(e).trim()).slice(0,2).join(` · `),a=e.createdAt?new Date(e.createdAt).toLocaleString(`es-MX`,{day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`}):``;return`
              <li>
                <span class="pill ${r.tone}">${r.icon} ${r.label}</span>
                <strong>${H(e.studentName||`Alumna`)}</strong>
                <small>${H(e.studentCode||``)} · ${H(n[e.activity]||e.activity)}${i?` · ${H(i)}`:``}</small>
                <span class="pill ${e.isCorrect===!0?`success`:e.isCorrect===!1?`danger`:``}">${e.isCorrect===!0?`✓`:e.isCorrect===!1?`✗`:`·`}</span>
                <small>${H(a)}</small>
              </li>
            `}).join(``)}
        </div>
      `:`<p class="empty-state" style="margin-top:12px">Todavía no hay práctica registrada. Cuando una alumna use las herramientas, verás aquí qué hizo y cómo le fue.</p>`}
    </article>
  `}function Xt(e){let t=e.overview?.scores||{},n=Array.isArray(t.students)?t.students:[],r=Number(t.group)||0;return`
    ${Jt()}

    <div class="section-title">
      <div>
        <span class="card-label">Panel de control</span>
        <h2>¿Cómo va el grupo?</h2>
      </div>
      <span class="pill info">${H(e.kind===`admin`?`Vista global`:`Tu grupo`)}</span>
    </div>

    ${Wt(e.overview)}
    ${Gt(e.overview)}
    ${Yt()}

    <div class="dash-grid dash-grid-even">
      <article class="card">
        <div class="card-heading card-heading-center">
          <div>
            <span class="card-label">Score del grupo</span>
            <h2 class="score-value">${r} <span class="score-den">/ 100</span></h2>
          </div>
          ${Br(r,{mini:!0})}
        </div>
        <p class="dash-hint">Promedio del grupo: 50 % avance de unidades + 50 % precisión en ejercicios.</p>
        ${n.length?`
          <div class="score-list">
            ${n.map(e=>{let t=Number(e.score)||0;return`
                <button type="button" class="score-row" data-student-detail="${H(e.id)}" title="Ver ficha de ${H(e.name)}">
                  <span class="score-row-main">
                    <strong>${H(e.name)}</strong>
                    <small>${H(e.code)} · ⚡ ${e.xp} XP · 📚 ${e.units_done}/${e.units_total} unidades · ${e.accuracy==null?`sin precisión`:`🎯 ${Math.round(e.accuracy)}%`} · faltas: ${e.absences}</small>
                  </span>
                  ${Br(t,{mini:!0,hidden:!0})}
                </button>
              `}).join(``)}
          </div>
        `:`<p class="empty-state">Aún no hay alumnos en el grupo.</p>`}
      </article>

      <article class="card">
        <div class="card-heading">
          <div><span class="card-label">En vivo</span><h2>Actividad reciente</h2></div>
        </div>
        ${Ut(e.overview?.recent)}
      </article>
    </div>
  `}function Zt(e){return e>=80?`high`:e>=50?`mid`:`low`}function Qt(e,t){let n=[];for(let r of e.board||[]){let e=0,i=0,a=0,o=0;for(let n of r.units||[]){i+=1;let r=(n.students||[]).find(e=>e.code===t||e.id===t);r&&(r.status===`completed`||r.status===`mastered`)&&(e+=1),r&&r.accuracy!=null&&(a+=Number(r.accuracy),o+=1)}i>0&&n.push({subject:r.name,color:r.color,done:e,total:i,accuracy:o?Math.round(a/o):null})}return n}function $t(e,t){for(let n of e.board||[])for(let e of n.units||[]){let r=(e.students||[]).find(e=>e.code===t||e.id===t);if(!r||r.status===`not_started`)return`${n.name} · ${e.title}`}return null}var en=[`Dom`,`Lun`,`Mar`,`Mié`,`Jue`,`Vie`,`Sáb`];function tn(e){if(e.schedule)return String(e.schedule);let t=(Array.isArray(e.schedule_days)?e.schedule_days:[]).map(e=>en[e]).filter(Boolean),n=e.schedule_start?`${String(e.schedule_start).slice(0,5)}–${String(e.schedule_end||e.schedule_start).slice(0,5)}`:``;return[t.join(`, `),n].filter(Boolean).join(` `)||`Sin horario`}function nn(e){let t=e.kind===`admin`,n=e.groups||[],r=(e.profiles||[]).filter(e=>e.role===`teacher`);return`
    ${Jt()}

    <div class="section-title">
      <div>
        <span class="card-label">Configuración</span>
        <h2>Grupos y horarios</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill info">${n.length} ${n.length===1?`grupo`:`grupos`}</span>
      </div>
    </div>

    ${t?`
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
              ${r.map(e=>`
                <option value="${H(e.id)}">${H(e.full_name)}</option>
              `).join(``)}
            </select>
          </label>
          <label class="field">
            <span>Año escolar</span>
            <input value="${H(e.activeYear?.name||e.year?.name||`Activo`)}" disabled>
          </label>
          <div class="row form-grid-actions">
            <button class="btn primary" type="submit">Crear grupo</button>
          </div>
        </form>
      </article>
    `:``}

    ${n.length?n.map(t=>{let n=(t.students||[]).length,r=String(t.name||`G`).trim().slice(0,1).toUpperCase();return`
        <article class="card group-card" data-group-id="${H(t.id)}">
          <div class="group-head">
            <div class="group-identity">
              <span class="group-avatar" aria-hidden="true">${H(r)}</span>
              <div class="group-title">
                <span class="card-label">Grupo</span>
                <h2>${H(t.name)}</h2>
                <small>${H([t.level,t.teacher_name].filter(Boolean).join(` · `)||`Sin nivel asignado`)}</small>
              </div>
            </div>
            <div class="group-head-pills">
              <span class="pill ${t.active===!1?``:`success`}">${t.active===!1?`Inactivo`:`Activo`}</span>
            </div>
          </div>

          <div class="group-facts">
            <span class="group-fact"><strong>${n}</strong> ${n===1?`alumno`:`alumnos`}</span>
            <span class="group-fact">🕘 ${H(tn(t))}</span>
          </div>

          <div class="group-config-grid">
            <form class="form group-data-form" data-group-data-form="${H(t.id)}">
              <span class="card-label">Datos del grupo</span>
              <label class="field">
                <span>Nombre</span>
                <input name="name" autocomplete="off" value="${H(t.name)}" required>
              </label>
              <label class="field">
                <span>Nivel (opcional)</span>
                <input name="level" autocomplete="off" value="${H(t.level||``)}" placeholder="Ej. 1º de bachillerato">
              </label>
              <button class="btn primary" type="submit">Guardar datos</button>
            </form>

            <form class="form group-schedule-form" data-group-schedule-form="${H(t.id)}">
              <span class="card-label">Horario</span>
              <div class="weekday-picker" role="group" aria-label="Días de la semana">
                ${en.map((e,n)=>`
                    <label class="weekday-chip">
                      <input type="checkbox" name="days" value="${n}" ${Array.isArray(t.schedule_days)&&t.schedule_days.includes(n)?`checked`:``}>
                      <span>${e}</span>
                    </label>
                  `).join(``)}
              </div>
              <div class="row">
                <label class="field">
                  <span>Desde</span>
                  <input name="start" type="time" value="${H(String(t.schedule_start||``).slice(0,5))}">
                </label>
                <label class="field">
                  <span>Hasta</span>
                  <input name="end" type="time" value="${H(String(t.schedule_end||``).slice(0,5))}">
                </label>
              </div>
              <button class="btn primary" type="submit">Guardar horario</button>
            </form>

            <div class="group-members-box">
              <div class="exam-policy-head">
                <span class="exam-policy-icon" aria-hidden="true">👥</span>
                <div><strong>Alumnos del grupo</strong><small>Asigna nuevos miembros o quita a los actuales</small></div>
              </div>
              ${n?`
                <ul class="group-members-list">
                  ${(t.students||[]).map(e=>`
                    <li>
                      <span class="group-member-name">
                        <strong>${H(e.full_name||`Alumno`)}</strong>
                        <small>${H(e.student_code||`—`)}</small>
                      </span>
                      <button class="btn ghost btn-mini" type="button" data-group-remove-student="${H(e.id)}" data-group-remove-name="${H(e.full_name||`Alumno`)}" data-group-remove-group="${H(t.name)}">
                        Quitar
                      </button>
                    </li>
                  `).join(``)}
                </ul>
              `:`<p class="muted" style="margin:10px 0"><small>Este grupo no tiene alumnos todavía.</small></p>`}
              <form class="row" data-group-add-student-form="${H(t.id)}" style="margin-top:10px;gap:8px;flex-wrap:wrap">
                <select name="student_id" required style="min-width:220px;flex:1">
                  <option value="">Agregar alumno…</option>
                  ${e.students.filter(e=>e.group_id!==t.id).map(e=>`
                      <option value="${H(e.id)}">${H(e.full_name||`Alumno`)} (${H(e.student_code||`—`)})${e.group_name?` · hoy en ${H(e.group_name)}`:``}</option>
                    `).join(``)}
                </select>
                <button class="btn primary" type="submit">Asignar</button>
              </form>
            </div>
          </div>
        </article>
      `}).join(``):`
      <article class="card wide"><p class="empty-state">Todavía no hay grupos. Crea el primero para iniciar el piloto.</p></article>
    `}
  `}function rn(e){let t=e.students||[],n=new Map((e.overview?.scores?.students||[]).map(e=>[e.code,e])),r=[...new Set(t.map(e=>e.group_name||`Sin grupo`).filter(Boolean))],i=B.studentsGroupFilter||`all`,a=i===`all`?t:t.filter(e=>(e.group_name||`Sin grupo`)===i),o=r.length,s=t.map(e=>Number(n.get(e.student_code)?.score)).filter(e=>Number.isFinite(e)),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):null;return t.length?`
    <div class="section-title">
      <div>
        <span class="card-label">Alumnos</span>
        <h2>${t.length} ${t.length===1?`alumno inscrito`:`alumnos inscritos`}</h2>
      </div>
      <div class="section-title-actions">
        <span class="pill info">${o} ${o===1?`grupo`:`grupos`}</span>
        <span class="pill ${c==null?``:`success`}">
          ${c==null?`Sin promedio`:`Promedio: ${c}`}
        </span>
      </div>
    </div>

    <div class="exam-status-pills" role="group" aria-label="Filtrar alumnos por grupo" style="margin-top:0">
      <button type="button" class="exam-status-pill ${i===`all`?`active`:``}" data-students-filter="all">
        Todos <span class="exam-status-count">${t.length}</span>
      </button>
      ${r.map(e=>`
        <button type="button" class="exam-status-pill ${i===e?`active`:``}" data-students-filter="${H(e)}">
          ${H(e)} <span class="exam-status-count">${t.filter(t=>(t.group_name||`Sin grupo`)===e).length}</span>
        </button>
      `).join(``)}
    </div>

    ${a.length?`
    <div class="student-cards" style="margin-top:14px">
      ${a.map(e=>{let t=n.get(e.student_code)||{},r=t.score??0,i=t.absences??0;return`
          <article class="student-card" data-student-id="${H(e.id)}">
            <div class="student-card-body">
              <div class="student-card-head">
                <div class="avatar-big">${H((e.full_name||`A`).slice(0,1).toUpperCase())}</div>
                ${Br(r,{mini:!0})}
              </div>
              <div class="student-card-copy">
                <strong>${H(e.full_name)}</strong>
                <small><span class="student-code">${H(e.student_code)}</span> · ${H(e.group_name||`Sin grupo`)}</small>
              </div>
              <div class="student-mini-stats">
                <span class="pill violet">⚡ ${t.xp??0} XP</span>
                <span class="pill success">📚 ${t.units_done??0}/${t.units_total??`—`}</span>
                ${t.accuracy==null?``:`<span class="pill info">🎯 ${Math.round(t.accuracy)}%</span>`}
                <span class="pill ${i>0?`danger`:``}">Faltas: ${i}</span>
              </div>
            </div>
            <button class="btn ghost student-card-action" data-ficha-toggle="${H(e.id)}">Ver ficha completa</button>
          </article>
        `}).join(``)}
    </div>
    `:`<p class="empty-state" style="margin-top:12px">No hay alumnos en este grupo.</p>`}

    ${on(e)}
  `:`
      <div class="section-title"><div><span class="card-label">Alumnos</span><h2>Grupo</h2></div></div>
      <article class="card wide"><p class="empty-state">Todavía no hay alumnos. Da de alta al primero aquí abajo.</p></article>
      ${on(e)}
    `}function an(e){let t=Array.isArray(e.examSessions)?e.examSessions:[],n=Array.isArray(e.groups)?e.groups:[],r=!!(e.settings||[]).find(e=>e.key===`final_exam_spanish_enabled`)?.value,i=Math.max(0,Number((e.settings||[]).find(e=>e.key===`final_exam_spanish_max_attempts`)?.value??e.globalMaxAttempts)||0);t.filter(e=>e.status===`completed`),t.filter(e=>e.status===`in_progress`);let a=e=>{let t=[i,Math.max(0,Number(e)||0)].filter(e=>e>0);return t.length?Math.min(...t):0},o=e=>Number(e)>0?Number(e):`∞`,s=e=>{let t=Math.max(0,Math.round(Number(e||0)/1e3));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`},c=[{subjectId:`espanol`,subjectName:`Español`,exams:[{id:`final`,label:`Examen final`,title:`Español`,color:`var(--subject-espanol)`,icon:`E`,enabled:r,enabledLabel:r?`Disponible`:`Desactivado`,description:`Preguntas de opción múltiple sobre todo lo visto en el curso.`,stats:[{value:`13`,label:`secciones`},{value:`136`,label:`preguntas`},{value:`—`,label:`minutos`}],preview:!0,guide:!0},{id:`lectura`,label:`Examen`,title:`Lectura y comprensión`,color:`#7c6cff`,icon:`L`,enabled:!0,enabledLabel:`Disponible`,description:`5 lecturas completas y 30 preguntas de comprensión.`,stats:[{value:`5`,label:`secciones`},{value:`30`,label:`preguntas`},{value:`60`,label:`minutos`}],link:`./lectura-examen.html`,cta:`Contestar examen`}]},{subjectId:`habilidad-verbal`,subjectName:`Habilidad Verbal`,exams:[{id:`habilidad`,label:`Examen final`,title:`Habilidad Verbal`,color:`#0d9488`,icon:`H`,enabled:!0,enabledLabel:`Disponible`,description:`Comprensión de lectura y reactivos tipo ECOEMS: analogías, sinónimos y antónimos.`,stats:[{value:`4`,label:`secciones`},{value:`30`,label:`preguntas`},{value:`40`,label:`minutos`}],link:`./habilidad-examen.html`,cta:`Contestar examen`,config:!1,rules:!1}]}],l=Array.isArray(B.examAnalytics)?B.examAnalytics:[],u=e=>l.filter(t=>t.kind===e),d=e=>`
    <div class="exam-config-grid">
      <div class="exam-global-box">
        <div class="exam-policy-head">
          <span class="exam-policy-icon" aria-hidden="true">🌐</span>
          <div><strong>Límite global</strong><small>Se aplica a todos los grupos</small></div>
        </div>
        <div class="exam-policy-control">
          <label class="field">
            <span>Intentos permitidos</span>
            <input type="number" min="0" max="999" step="1" data-global-attempts-value value="${i}" inputmode="numeric">
          </label>
          <button class="btn primary" type="button" data-save-global-attempts>Guardar límite</button>
        </div>
        <p class="group-exam-note">Ahora: <strong>${o(i)}</strong> ${i===1?`intento global`:`intentos globales`}.</p>
      </div>
      <div class="exam-groups-box">
        <div class="exam-policy-head">
          <span class="exam-policy-icon" aria-hidden="true">👥</span>
          <div><strong>Por grupo</strong><small>Abre o cierra el examen y fija intentos; nunca supera el tope global</small></div>
        </div>
        ${n.length?`
          <div class="exam-group-list">
            ${n.map(e=>{let t=(e.students||[]).length,n=a(e.max_attempts);return`
                <div class="exam-group-row">
                  <div class="exam-group-info">
                    <strong>${H(e.name)}</strong>
                    <small>${t} ${t===1?`alumno`:`alumnos`} · Efectivo: <strong>${o(n)}</strong></small>
                  </div>
                  <div class="exam-group-actions">
                    <span class="pill ${e.exam_enabled?`success`:``}">${e.exam_enabled?`Habilitado`:`Bloqueado`}</span>
                    <button class="btn ${e.exam_enabled?`ghost`:`primary`}" type="button" data-toggle-group-exam="${H(e.id)}" data-enabled="${e.exam_enabled?`1`:`0`}">
                      ${e.exam_enabled?`Cerrar examen`:`Abrir examen`}
                    </button>
                    <label class="field">
                      <span>Intentos</span>
                      <input type="number" min="0" max="999" step="1" data-group-attempts-value="${H(e.id)}" value="${Math.max(0,Number(e.max_attempts)||0)}" inputmode="numeric">
                    </label>
                    <button class="btn ghost" type="button" data-save-group-attempts="${H(e.id)}">Guardar</button>
                  </div>
                </div>
              `}).join(``)}
          </div>
        `:`<p class="empty-state">Todavía no hay grupos que configurar.</p>`}
      </div>
    </div>
  `,f=e=>{let t=u(e.id),r=Number(B.examPassingScore)||70,i=B.examScope===`group`?`group`:`all`,a=i===`group`?B.examScopeGroup||n[0]?.id:null,o=i===`group`?n.find(e=>e.id===a):null,c=i===`group`&&o?t.filter(e=>e.groupId===o.id):t,l=e=>e?.sessionId?e.status===`in_progress`?`in_progress`:e.score==null?`cancelled`:Number(e.score)>=r?`passed`:`failed`:`not_started`,d={failed:0,in_progress:1,cancelled:2,passed:3,not_started:4},f=e=>c.filter(t=>l(t)===e).length,p=c.filter(e=>[`passed`,`failed`].includes(l(e))&&e.score!=null),m=p.length?(p.reduce((e,t)=>e+Number(t.score),0)/p.length).toFixed(1):`—`,h=p.length?Math.round(f(`passed`)/p.length*100):null,g={passed:{label:`Aprobado`,tone:`success`,icon:`✓`},failed:{label:`Reprobado`,tone:`danger`,icon:`✗`},in_progress:{label:`En curso`,tone:`pill-blue`,icon:`⏳`},cancelled:{label:`Cancelado`,tone:`pill-amber`,icon:`⚠️`},not_started:{label:`Sin presentar`,tone:``,icon:`—`}},_=e=>(e.topics||[]).map(e=>{let t=Number(e.total)||0,n=Number(e.correct)||0,i=t?Math.round(n/t*100):0,a=i<r?`critical`:i<85?`reinforce`:`strong`;return{...e,correct:n,total:t,accuracy:i,priority:a}}),v=[...c].sort((e,t)=>{let n=d[l(e)]??4,r=d[l(t)]??4;return n===r?(e.score??101)-(t.score??101):n-r}).map(e=>{let t=l(e),n=[`passed`,`failed`].includes(t)?_(e):[];return{row:e,outcome:t,topics:n,toReinforce:n.filter(e=>e.priority!==`strong`)}}),y=B.examTopicCohort===`failed`||B.examTopicCohort===`passed`?B.examTopicCohort:`all`,b=v.filter(e=>y===`failed`?e.outcome===`failed`:y===`passed`?e.outcome===`passed`:e.outcome===`passed`||e.outcome===`failed`),x=new Map;for(let e of b)for(let t of e.topics){let e=x.get(t.sectionKey)||{sectionKey:t.sectionKey,sectionTitle:t.sectionTitle,correct:0,total:0,students:0,need:0};e.correct+=t.correct,e.total+=t.total,e.students+=1,t.priority!==`strong`&&(e.need+=1),x.set(t.sectionKey,e)}let S=[...x.values()].map(e=>({...e,accuracy:e.total?Math.round(e.correct/e.total*100):0})).sort((e,t)=>e.accuracy-t.accuracy||t.need-e.need),C=B.examStatusFilter||`all`,w=C===`all`?v:v.filter(e=>e.outcome===C),T=[{key:`all`,label:`Todos`,count:c.length},{key:`passed`,label:`Aprobados`,count:f(`passed`)},{key:`failed`,label:`Reprobados`,count:f(`failed`)},{key:`in_progress`,label:`En curso`,count:f(`in_progress`)},{key:`cancelled`,label:`Cancelados`,count:f(`cancelled`)},{key:`not_started`,label:`Sin presentar`,count:f(`not_started`)}],E=y===`failed`?`No hay alumnos reprobados con desglose en esta vista.`:y===`passed`?`Todavía no hay alumnos aprobados con desglose en esta vista.`:`Aún no hay exámenes calificados con desglose por tema.`;return`
      <div class="exam-scope-bar">
        <div class="exam-scope-group">
          <span class="muted">Alcance del reporte:</span>
          <div class="exam-seg" role="group" aria-label="Alcance del reporte">
            <button type="button" class="${i===`all`?`active`:``}" data-exam-scope="all">Todos los grupos</button>
            <button type="button" class="${i===`group`?`active`:``}" data-exam-scope="group">Solo un grupo</button>
          </div>
          ${i===`group`?`
            <select class="exam-scope-select" data-exam-group-scope aria-label="Grupo del reporte">
              ${n.map(e=>`<option value="${H(e.id)}" ${e.id===a?`selected`:``}>${H(e.name)}</option>`).join(``)}
            </select>
          `:``}
        </div>
        <div class="exam-scope-group">
          <span class="muted">Mínimo aprobatorio:</span>
          <div class="exam-seg exam-seg-mono" role="group" aria-label="Mínimo aprobatorio">
            ${[60,70,80].map(e=>`
              <button type="button" class="${r===e?`active`:``}" data-exam-passing="${e}">${e}%</button>
            `).join(``)}
          </div>
        </div>
      </div>

      <div class="dash-stats exam-kpis" style="margin-top:12px">
        <article class="stat-card stat-green">
          <div class="stat-top"><span class="stat-label">Aprobados</span><span class="stat-icon" aria-hidden="true">✓</span></div>
          <div class="stat-num">${f(`passed`)}</div>
          <p class="stat-note">${h==null?`Sin evaluados`:`${h}% de evaluados`}</p>
        </article>
        <article class="stat-card stat-red">
          <div class="stat-top"><span class="stat-label">Reprobados</span><span class="stat-icon" aria-hidden="true">✗</span></div>
          <div class="stat-num">${f(`failed`)}</div>
          <p class="stat-note">Menor a ${r}%</p>
        </article>
        <article class="stat-card stat-blue">
          <div class="stat-top"><span class="stat-label">En curso ahora</span><span class="stat-icon" aria-hidden="true">⏳</span></div>
          <div class="stat-num">${f(`in_progress`)}</div>
          <p class="stat-note">Contestando</p>
        </article>
        <article class="stat-card stat-amber">
          <div class="stat-top"><span class="stat-label">Cancelados</span><span class="stat-icon" aria-hidden="true">⚠️</span></div>
          <div class="stat-num">${f(`cancelled`)}</div>
          <p class="stat-note">Por salida / límite</p>
        </article>
        <article class="stat-card stat-gray">
          <div class="stat-top"><span class="stat-label">Sin presentar</span><span class="stat-icon" aria-hidden="true">—</span></div>
          <div class="stat-num">${f(`not_started`)}</div>
          <p class="stat-note">De ${c.length} alumnos</p>
        </article>
        <article class="stat-card stat-violet">
          <div class="stat-top"><span class="stat-label">Promedio</span><span class="stat-icon" aria-hidden="true">📈</span></div>
          <div class="stat-num">${m===`—`?`—`:`${m}%`}</div>
          <p class="stat-note">${p.length} calificados</p>
        </article>
      </div>

      <div class="card wide" style="margin-top:14px">
        <div class="card-heading">
          <div class="exam-section-title">
            <span class="exam-section-icon" aria-hidden="true">📈</span>
            <div><span class="card-label">Diagnóstico temático</span><h2>Temas por reforzar</h2></div>
          </div>
          <div class="exam-seg" role="group" aria-label="Cohorte del diagnóstico">
            ${[[`all`,`Todos`],[`failed`,`Reprobados`],[`passed`,`Aprobados`]].map(([e,t])=>`
              <button type="button" class="${y===e?`active`:``}" data-exam-cohort="${e}">${t}</button>
            `).join(``)}
          </div>
        </div>
        <p class="muted" style="font-size:12px;margin-top:6px">Ordenados del dominio más bajo al más alto para detectar qué repasar con reprobados y con aprobados.</p>
        ${S.length?`
          <div class="exam-topic-grid">
            ${S.map(e=>{let t=e.accuracy<r?`danger`:e.accuracy<85?`warning`:`success`;return`
                <div class="exam-topic-card">
                  <div class="exam-topic-head">
                    <strong>${H(e.sectionTitle)}</strong>
                    <span class="pill ${t}">${e.accuracy<r?`Reforzar urgente`:e.accuracy<85?`Por mejorar`:`Dominado`}</span>
                  </div>
                  <div class="exam-topic-bar" aria-hidden="true"><div class="${t}" style="width:${e.accuracy}%"></div></div>
                  <div class="exam-topic-meta">
                    <span><strong>${e.accuracy}%</strong> · ${e.correct}/${e.total} aciertos</span>
                    <span>${e.need} de ${e.students} ${e.students===1?`alumno`:`alumnos`} por reforzar</span>
                  </div>
                </div>
              `}).join(``)}
          </div>
        `:`<p class="empty-state">${E}</p>`}
      </div>

      <div class="card wide" style="margin-top:14px">
        <div class="card-heading">
          <div><span class="card-label">Detalle por alumno</span><h2>Estado y temas a reforzar</h2></div>
        </div>
        <p class="muted" style="font-size:12px;margin-top:6px">Abre cualquier examen calificado para ver qué temas falló y cómo mejorar su calificación.</p>
        <div class="exam-status-pills">
          ${T.map(e=>`
            <button type="button" class="exam-status-pill ${C===e.key?`active`:``}" data-exam-status="${e.key}">
              ${e.label}<span class="exam-status-count">${e.count}</span>
            </button>
          `).join(``)}
        </div>
        ${w.length?`
          <div class="exam-student-list">
            ${w.map(e=>{let{row:t,outcome:n,topics:a,toReinforce:o}=e,c=g[n],l=B.examExpandedStudent===t.studentId,u=[...t.sectionTimes||[]].filter(e=>Number(e.durationMs)>0).sort((e,t)=>Number(t.durationMs)-Number(e.durationMs)).slice(0,2),d=t.score==null?``:`${Number(t.score).toFixed(1)}%`,f=t.sessionId?[`passed`,`failed`].includes(n)?`${t.correctAnswers}/${t.totalQuestions} aciertos · ⏱ ${s(t.durationMs)}`:n===`in_progress`?`${t.answeredQuestions??0}/${t.totalQuestions??`—`} respondidas`:`⏱ ${s(t.durationMs)}`:`Aún no inicia un intento`,p=n===`failed`&&t.score!=null?Math.max(.1,Math.round((r-Number(t.score))*10)/10):null,m=n===`failed`&&p!==null?`Le faltan <strong>${p} puntos</strong> para aprobar (mínimo ${r}%). Conviene repasar primero los temas marcados en rojo.`:o.length?`Examen aprobado. Para subir su calificación, puede reforzar <strong>${o.length} ${o.length===1?`tema`:`temas`}</strong> donde perdió aciertos.`:`Dominio sobresaliente en todos los temas evaluados.`;return`
                <div class="exam-student-row">
                  <div class="exam-student-head">
                    <span class="exam-student-status ${c.tone}" aria-hidden="true">${c.icon}</span>
                    <span class="exam-student-main">
                      <span class="exam-student-name">
                        <strong>${H(t.studentName||`Alumno`)}</strong>
                        ${i===`all`?`<span class="exam-student-badge">${H(t.groupName||`Sin grupo`)}</span>`:``}
                      </span>
                      <small><span class="exam-student-code">${H(t.studentCode||`—`)}</span> · ${f}</small>
                    </span>
                    <span class="exam-student-side">
                      <span class="pill ${c.tone}">${c.label}${d?` · ${d}`:``}</span>
                      ${a.length?`
                        <button type="button" class="exam-expand-btn ${l?`open`:``}" data-exam-student-toggle="${H(t.studentId)}" aria-expanded="${l?`true`:`false`}">
                          ${l?`Ocultar temas`:`Ver temas`}<span class="chev" aria-hidden="true">▾</span>
                        </button>
                      `:``}
                    </span>
                  </div>
                  ${o.length?`
                    <div class="exam-student-chips">
                      <span class="chips-label">Reforzar:</span>
                      ${o.slice(0,2).map(e=>`
                        <span class="exam-topic-chip ${e.priority===`critical`?`danger`:`warning`}">${H(e.sectionTitle)} (${e.accuracy}%)</span>
                      `).join(``)}
                      ${o.length>2?`<span class="chips-more">+${o.length-2} más</span>`:``}
                    </div>
                  `:``}
                  ${l&&a.length?`
                    <div class="exam-student-expand">
                      <div class="exam-advice"><span aria-hidden="true">📖</span><p>${m}</p></div>
                      <div class="exam-topic-mini-grid">
                        ${a.map(e=>{let t=e.priority===`critical`?`danger`:e.priority===`reinforce`?`warning`:`success`,n=e.total-e.correct;return`
                            <div class="exam-topic-mini">
                              <div class="exam-topic-mini-head">
                                <strong>${H(e.sectionTitle)}</strong>
                                <span class="pill ${t}">${e.accuracy}%</span>
                              </div>
                              <div class="exam-mini-bar" aria-hidden="true"><div class="${t}" style="width:${e.accuracy}%"></div></div>
                              <div class="exam-topic-mini-meta">
                                <span>${e.correct}/${e.total} aciertos</span>
                                <span>${n>0?`${n} ${n===1?`error`:`errores`}`:`Sin errores`}</span>
                              </div>
                            </div>
                          `}).join(``)}
                      </div>
                      ${u.length?`
                        <div class="exam-student-chips" style="padding-left:0">
                          <span class="chips-label">⏱ Dónde se tardó más:</span>
                          ${u.map(e=>`
                            <span class="exam-topic-chip info">${H(e.sectionTitle)} (${s(e.durationMs)})</span>
                          `).join(``)}
                        </div>
                      `:``}
                    </div>
                  `:``}
                </div>
              `}).join(``)}
          </div>
        `:`<p class="empty-state">No hay alumnos en esta categoría para el filtro seleccionado.</p>`}
      </div>
    `},p=e=>{let r=u(e.id);return`
      <div class="exam-per-student-list">
        ${n.flatMap(e=>(e.students||[]).map(t=>({student:t,groupName:e.name,groupAttempts:Math.max(0,Number(e.max_attempts)||0)}))).map(({student:e,groupName:n,groupAttempts:i})=>{r.find(t=>t.studentId===e.id);let s=t.filter(t=>t.student_id===e.id&&t.status===`completed`).length,c=a(i),l=c===0||s<c;return`
            <div class="exam-per-student-row">
              <div class="exam-per-student-main">
                <strong>${H(e.full_name||`Alumno`)}</strong>
                <small>${H(e.student_code||`—`)} · ${H(n)}</small>
              </div>
              <span class="pill ${l?`success`:``}">${l?`Puede contestar`:`Intentos agotados`}</span>
              <div class="exam-per-student-fields">
                <label class="field"><span>Intentos usados</span><input type="number" disabled value="${s}"></label>
                <label class="field"><span>Límite (grupo)</span><input type="number" disabled value="${o(c)}"></label>
              </div>
            </div>
          `}).join(``)}
      </div>
    `},m=c.map((e,t)=>{let n=B.examSubjectOpen===e.subjectId;return`
      <article class="card wide exam-subject">
        <button class="exam-subject-head" type="button" data-exam-subject-toggle="${H(e.subjectId)}" aria-expanded="${n?`true`:`false`}">
          <span class="exam-subject-avatar" style="background:${H(e.exams[0]?.color||`var(--brand)`)}">${H(String(e.subjectName).trim().slice(0,1).toUpperCase())}</span>
          <span class="exam-subject-copy">
            <span class="card-label">Materia ${t+1}</span>
            <h3>${H(e.subjectName)}</h3>
            <small>${e.exams.length} ${e.exams.length===1?`examen`:`exámenes`} · ${e.exams.filter(e=>e.enabled).length} activo(s)</small>
          </span>
          <span class="exam-subject-chev ${n?`open`:``}" aria-hidden="true">▾</span>
        </button>
        ${n?`
        <div class="exam-subject-body">
          ${e.exams.map(t=>{let n=B.examOpen===`${e.subjectId}:${t.id}`,r=u(t.id).filter(e=>e.status===`completed`).length,i=B.examRulesOpen===`${e.subjectId}:${t.id}`;return`
              <div class="exam-unit-card">
                <button class="exam-unit-head" type="button" data-exam-toggle="${H(e.subjectId)}:${H(t.id)}" aria-expanded="${n?`true`:`false`}">
                  <span class="exam-ref-icon" style="background:${H(t.color)}">${H(t.icon)}</span>
                  <span class="exam-unit-copy">
                    <span class="card-label">${H(t.label)}</span>
                    <h3>${H(t.title)}</h3>
                    <small>${H(t.stats.map(e=>`${e.value} ${e.label}`).join(` · `))}</small>
                  </span>
                  <span class="exam-unit-side">
                    <span class="pill ${t.enabled?`success`:``}">${H(t.enabledLabel)}</span>
                    ${r?`<span class="pill info">${r} ${r===1?`resultado`:`resultados`}</span>`:``}
                  </span>
                  <span class="exam-subject-chev ${n?`open`:``}" aria-hidden="true">▾</span>
                </button>
                ${n?`
                <div class="exam-unit-body">
                  <div class="exam-unit-actions">
                    ${t.preview?`<button class="btn ghost" type="button" data-preview-final-exam>Vista previa del banco</button>`:``}
                    ${t.link?`<a class="btn ghost" href="${H(t.link)}" target="_blank" rel="noopener">Abrir examen →</a>`:``}
                    ${t.guide?`<a class="btn ghost" href="${y}" target="_blank" rel="noopener">Guía de estudio</a>`:``}
                  </div>

                  ${t.config===!1?``:`
                  <div class="exam-unit-section">
                    <div class="exam-unit-section-head">
                      <span class="card-label">Configuración</span>
                      <h4>Intentos de este examen</h4>
                    </div>
                    ${d(t)}
                  </div>
                  `}

                  ${t.rules===!1?``:`
                  <div class="exam-unit-section">
                    <button class="exam-unit-section-head toggle" type="button" data-exam-rules-toggle="${H(e.subjectId)}:${H(t.id)}" aria-expanded="${i?`true`:`false`}">
                      <span>
                        <span class="card-label">Reglas por alumno</span>
                        <h4>${i?`Excepciones individuales`:`Aplicar excepciones individuales`}</h4>
                      </span>
                      <span class="exam-rules-switch ${i?`on`:``}" aria-hidden="true"><span></span></span>
                    </button>
                    ${i?`<div style="margin-top:12px">${p(t)}</div>`:`<p class="muted" style="margin-top:8px"><small>Desactivado: todos los alumnos heredan las reglas del grupo. Actívalo para ajustar alumnos en lo individual.</small></p>`}
                  </div>
                  `}

                  <div class="exam-unit-section">
                    <div class="exam-unit-section-head">
                      <span class="card-label">Resultados</span>
                      <h4>Calificaciones y reforzamiento de este examen</h4>
                    </div>
                    ${f(t)}
                  </div>
                </div>
                `:``}
              </div>
            `}).join(``)}
        </div>
        `:``}
      </article>
    `}).join(``);return`
    ${Jt()}

    <div class="section-title">
      <div>
        <span class="card-label">Evaluación por materias</span>
        <h2>Exámenes finales</h2>
        <p class="muted" style="margin-top:4px">Despliega una materia para ver sus exámenes, configurar intentos y revisar calificaciones, reforzamiento y tiempos por alumno.</p>
      </div>
      <span class="pill violet">🛡 Modo examen supervisado</span>
    </div>

    ${m}
  `}function on(e){let t=e.groups||[],n=e.kind===`admin`;return`
    <article class="card wide create-student-card">
      <div class="card-heading">
        <div><span class="card-label">Alta</span><h2>Nuevo alumno</h2></div>
        <span class="pill">Cuenta directa</span>
      </div>
      <p class="dash-hint">Crea el acceso del alumno con una contraseña temporal. Podrá cambiarla al entrar.</p>
      <form class="form form-grid" ${n?`id="admin-create-student-form"`:``} ${n?``:`data-create-student-group="${H(t[0]?.id||``)}"`}>
        ${n?`
          <label class="field">
            <span>Grupo</span>
            <select name="group_id" data-admin-groups required>
              <option value="">Selecciona un grupo…</option>
              ${t.map(e=>`
                <option value="${H(e.id)}">${H(e.name)}${e.teacher_name?` · ${H(e.teacher_name)}`:``}</option>
              `).join(``)}
            </select>
          </label>
        `:t.length>1?`
          <label class="field">
            <span>Grupo</span>
            <select name="group_id" data-create-student-group-select required>
              ${t.map(e=>`
                <option value="${H(e.id)}">${H(e.name)}</option>
              `).join(``)}
            </select>
          </label>
        `:t.length===1?`
          <p class="dash-hint" style="margin:0"><strong>Grupo:</strong> ${H(t[0].name)} — el alumno quedará inscrito ahí.</p>
        `:`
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
        ${ki()}
        <div class="row form-grid-actions">
          <button class="btn primary" type="submit">Dar de alta</button>
        </div>
        <div class="create-student-result" data-create-result="${n?`admin`:`teacher`}"></div>
      </form>

      <details class="admin-details" ${B.studentInvitation?`open`:``}>
        <summary>Invitar alumno (elige su propia contraseña)</summary>
        <p class="hint">Crea la cuenta y genera un enlace de un solo uso para que el alumno establezca su contraseña. Entrégalo por un canal seguro: vence en 72 h y no se puede reutilizar.</p>
        <form class="form form-grid" data-invite-student-form data-invite-group-default="${H(t[0]?.id||``)}">
          ${n?`
            <label class="field">
              <span>Grupo</span>
              <select name="group_id" data-invite-groups required>
                <option value="">Selecciona un grupo…</option>
                ${t.map(e=>`
                  <option value="${H(e.id)}">${H(e.name)}${e.teacher_name?` · ${H(e.teacher_name)}`:``}</option>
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

      ${sn(B.studentInvitation)}
    </article>
  `}function sn(e){return e?`
    <div class="answer-box correct" data-student-invitation>
      <strong>Invitación para ${H(e.fullName)}</strong>
      <p>Comparte este enlace con el alumno o su tutor. Vence en 72 h y solo funciona una vez.</p>
      <label class="field">
        <span>Enlace de invitación</span>
        <input readonly value="${H(e.redeemUrl)}" data-invitation-url>
      </label>
      <div class="row">
        <button class="btn ghost" type="button" data-copy-invitation>Copiar enlace</button>
        <button class="btn ghost" type="button" data-dismiss-invitation>Ocultar</button>
      </div>
      <p><small>Usuario: ${H(e.username)} · Matrícula: ${H(e.studentCode)} · Vence: ${H(e.expiresAtLabel)}</small></p>
    </div>
  `:``}function cn(e,t){let n=(e.publishedUnits||[]).find(e=>e.id===t);return n?.versions?.length?n.versions[0].id:``}function ln(e){let t=e.board||[],n=e.groups||[],r=n.some(e=>e.id===B.subjectsGroupId)?B.subjectsGroupId:n[0]?.id||null,i=e.students||[],a=new Map;for(let t of e.assignments||[])t.group_id===r&&(a.has(t.unit_id)||a.set(t.unit_id,t));let o=e.terms||[],s=t.reduce((e,t)=>e+(t.units||[]).length,0),c=t.reduce((e,t)=>e+(t.assessments||[]).length,0),l=n.find(e=>e.id===r);return t.length?`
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
              ${n.map(e=>`<option value="${H(e.id)}" ${e.id===r?`selected`:``}>${H(e.name)}</option>`).join(``)}
            </select>
          </label>
        `:l?`<span class="pill">${H(l.name)}</span>`:``}
        <span class="pill info">${t.length} materias</span>
        <span class="pill">${s} unidades</span>
        <span class="pill">${c} evaluaciones</span>
      </div>
    </div>

    <div class="subject-board">
      ${t.map(t=>{let n=t.units||[],s=t.assessments||[],c=B.collapsedSubjects.has(t.id),l=t.color||`#5b8cff`,u=String(t.name||`M`).trim().slice(0,1).toUpperCase();return`
          <article class="board-subject ${c?`collapsed`:``}" style="--subject-color: ${H(l)}; border-left: 5px solid ${H(l)}">
            <button class="board-head subject-toggle" type="button" data-subject-toggle="${H(t.id)}" aria-expanded="${c?`false`:`true`}" title="${c?`Mostrar`:`Ocultar`} ${H(t.name)}">
              <span class="chev" aria-hidden="true">▾</span>
              <span class="subject-avatar" style="--subject-color: ${H(l)}" aria-hidden="true">${H(u)}</span>
              <span class="subject-identity">
                <span class="subject-name">${H(t.name)}</span>
                <span class="subject-meta">${n.length} ${n.length===1?`unidad`:`unidades`} · ${s.length} ${s.length===1?`evaluación`:`evaluaciones`}</span>
              </span>
              <span class="subject-head-pills">
                <span class="pill">${n.length} unidades</span>
                <span class="pill info">${s.length} evaluaciones</span>
              </span>
            </button>

            <div class="board-body" data-subject-body="${H(t.id)}">
              <section class="subject-block">
                <div class="subject-block-head">
                  <span class="card-label">Unidades (orden del curso)</span>
                  <span class="pill">${n.length}</span>
                </div>
                <div class="unit-list">
                  ${n.map(t=>{let n=a.get(t.id),o=t.students||[],s=i.filter(e=>e.group_id===r),c=(n?.overrides||[]).filter(e=>e.status===`closed`).length,l=Math.max(0,s.length-c),u=cn(e,t.id);return`
                      <div class="board-unit">
                        <span class="unit-number">U${String(t.num).padStart(2,`0`)}</span>
                        <div class="unit-main">
                          <strong>${H(t.title)}</strong>
                          <small>${t.estimated?`⏱ ${t.estimated} min`:`Sin duración estimada`}</small>
                        </div>
                        <div class="unit-actions">
                          <button class="btn-mini" data-preview-unit="${H(t.id)}:${H(u)}" title="Ver el contenido como lo ve el alumno">👁 Ver contenido</button>
                          ${n&&n.status===`active`?`<span class="pill success">Activa</span>
                               <span class="pill">${l}/${s.length} alumnos</span>
                               <button class="btn-mini" data-manage-assignment="${H(n.id)}" data-unit-group="${H(r)}">Alumnos</button>
                               <button class="btn-mini danger" data-close-assignment="${H(n.id)}">Cerrar</button>`:n&&n.status===`closed`?`<span class="pill pill-red">Cerrada</span>
                                 <button class="btn-mini" data-reopen-assignment="${H(n.id)}">Reabrir</button>`:r?`<button class="btn-mini primary" data-activate-unit="${H(t.id)}:${H(u)}" data-unit-group="${H(r)}">Activar</button>`:`<span class="pill">Sin activar</span>`}
                        </div>
                        <div class="unit-students">
                          ${o.length?o.map(e=>`
                            <span class="student-chip ${e.status===`completed`||e.status===`mastered`?`done`:e.status===`in_progress`?`progress`:`todo`}">
                              ${H(e.name||e.code)} ${e.status===`completed`||e.status===`mastered`?`✓`:e.status===`in_progress`?`…`:`·`}${e.accuracy==null?``:` ${Math.round(e.accuracy)}%`}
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
                      <div class="assessment-box" data-assessment-box="${H(e.id)}">
                        <div class="assessment-head">
                          <div>
                            <strong>${H(e.title)}</strong>
                            <div class="assessment-meta">${H(je[e.type]||e.type)} · sobre ${e.max} · ${H(e.date?Y(String(e.date).slice(0,10)):`sin fecha`)}</div>
                          </div>
                          <button class="btn-mini" data-toggle-grades="${H(e.id)}">Calificar</button>
                        </div>
                        <div class="grades-editor hidden" data-grades-editor="${H(e.id)}">
                          <div class="grades-editor-head"><span>Alumno</span><span>Nota</span><span></span></div>
                          ${i.map(t=>{let n=(e.grades||[]).find(e=>e.student===t.student_code);return`
                              <div class="grade-row">
                                <span>${H(t.full_name)}</span>
                                <input type="number" step="0.1" min="0" max="${H(e.max)}" value="${n?H(n.score??``):``}" data-grade-student="${H(t.id)}" placeholder="—">
                                <button class="btn-mini primary" data-save-grade="${H(e.id)}" data-student="${H(t.id)}">Guardar</button>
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
                    <form class="form form-grid" data-create-assessment="${H(t.id)}" data-group="${H(r)}">
                      <label class="field field-wide"><span>Nombre</span><input name="name" required placeholder="Examen parcial 1"></label>
                      <label class="field">
                        <span>Tipo</span>
                        <select name="type">
                          ${Object.entries(je).map(([e,t])=>`<option value="${e}">${H(t)}</option>`).join(``)}
                        </select>
                      </label>
                      <label class="field"><span>Puntaje máximo</span><input name="max_score" type="number" step="0.1" value="10" required></label>
                      <label class="field"><span>Fecha</span><input name="assessment_date" type="date"></label>
                      <label class="field"><span>Trimestre</span>
                        <select name="term_id">${o.map(e=>`<option value="${H(e.id)}">${H(e.name)}</option>`).join(``)}</select>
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
    `}function un(e){let t=e.groups||[],n=e.students||[];return t.length?`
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
                <span class="attendance-group-avatar" aria-hidden="true">${H(String(e.name||`G`).trim().slice(0,1).toUpperCase())}</span>
                <div class="attendance-group-copy">
                  <span class="card-label">Grupo</span>
                  <h2>${H(e.name)}</h2>
                  <small data-attendance-group-meta="${H(e.id)}">${t.length} ${t.length===1?`alumno`:`alumnos`} · Cargando historial…</small>
                </div>
              </div>
              <div class="attendance-group-actions">
                <button class="btn primary att-open-btn" type="button" data-attendance-open="${H(e.id)}">Tomar asistencia</button>
                <button class="btn ghost att-history-btn" type="button" data-history-open="${H(e.id)}">Ver historial</button>
              </div>
            </div>
            <div class="attendance-group-summary" data-attendance-group-summary="${H(e.id)}">
              <span class="pill">${t.length} ${t.length===1?`alumno`:`alumnos`}</span>
            </div>
            <div class="attendance-area hidden" data-attendance-area="${H(e.id)}"></div>
            <div class="attendance-history hidden" data-history-box="${H(e.id)}"></div>
          </article>
        `}).join(``)}
    </div>
  `:`
      <div class="section-title"><div><span class="card-label">Asistencia</span><h2>Grupos</h2></div></div>
      <article class="card wide"><p class="empty-state">No tienes grupos asignados.</p></article>
    `}async function dn(){let e=B.dashboard;if(!e||B.staffTab!==`asistencia`)return;let n=e.groups||[],r=e.students||[],i=n.map(e=>e.id);if(!i.length)return;let a=()=>({present:0,late:0,excused:0,absent:0,total:0});try{let{data:e,error:o}=await t.from(`attendance_sessions`).select(`id,group_id,session_date`).in(`group_id`,i).order(`session_date`,{ascending:!1}).limit(2e3);if(o)throw o;let s=new Map,c=new Map,l=new Map;for(let t of e||[]){s.set(t.id,t.group_id),c.set(t.group_id,(c.get(t.group_id)||0)+1);let e=l.get(t.group_id);(!e||String(t.session_date)>String(e))&&l.set(t.group_id,t.session_date)}let u=new Map(i.map(e=>[e,a()])),d=[...s.keys()];if(d.length){let{data:e,error:n}=await t.from(`attendance`).select(`session_id,status`).in(`session_id`,d);if(n)throw n;for(let t of e||[]){let e=s.get(t.session_id),n=u.get(e);n&&n[t.status]!=null&&(n[t.status]+=1,n.total+=1)}}if(B.staffTab!==`asistencia`)return;let f=(e,t)=>new Map([...V.querySelectorAll(e)].map(e=>[e.dataset[t],e])),p=f(`[data-attendance-group-meta]`,`attendanceGroupMeta`),m=f(`[data-attendance-group-summary]`,`attendanceGroupSummary`),h=e=>e.total?Math.round((e.present+e.late)*100/e.total):null,g=a(),_=0;for(let e of n){let t=u.get(e.id)||a(),n=r.filter(t=>t.group_id===e.id),i=c.get(e.id)||0,o=l.get(e.id),s=h(t);_+=i,g.present+=t.present,g.late+=t.late,g.excused+=t.excused,g.absent+=t.absent,g.total+=t.total;let d=p.get(e.id);d&&(d.textContent=`${n.length} ${n.length===1?`alumno`:`alumnos`} · ${i} ${i===1?`sesión`:`sesiones`}${o?` · Última: ${Y(String(o).slice(0,10))}`:` · Sin registros`}`);let f=m.get(e.id);f&&(f.innerHTML=s===null?`<span class="pill">Sin registros todavía</span>`:`
            <span class="pill ${s>=80?`success`:s>=60?`warning`:`danger`}">📊 ${s}% asistencia</span>
            <span class="pill pill-green">✅ ${t.present} presentes</span>
            <span class="pill pill-amber">⏰ ${t.late} tarde</span>
            <span class="pill pill-blue">✳️ ${t.excused} justificadas</span>
            <span class="pill pill-red">❌ ${t.absent} faltas</span>
          `)}let v=(e,t)=>{let n=V.querySelector(e);n&&(n.textContent=t)},y=h(g);v(`[data-attendance-global-rate]`,y===null?`—`:`${y}%`),v(`[data-attendance-global-absent]`,String(g.absent)),v(`[data-attendance-global-excused]`,String(g.excused)),v(`[data-attendance-global-sessions]`,String(_))}catch{}}var fn={semanal:`Semanal`,quincenal:`Quincenal`,mensual:`Mensual`,contado:`Contado`,beca:`Beca`,otro:`Otro`},pn={efectivo:`Efectivo`,transferencia:`Transferencia`,tarjeta:`Tarjeta`,otro:`Otro`};function mn(e,t){return(t||[]).filter(t=>t.student_id===e&&t.status!==`voided`)}function hn(e,t){return mn(e,t).reduce((e,t)=>e+Number(t.amount||0),0)}function gn(e,t){return mn(e,t).slice().sort((e,t)=>String(t.paid_at).localeCompare(String(e.paid_at)))[0]||null}function Z(e){return Number(e||0).toLocaleString(`es-MX`,{style:`currency`,currency:`MXN`})}function _n(e){return e.toISOString().slice(0,10)}function vn(e,t){if(![`semanal`,`quincenal`,`mensual`].includes(e))return null;let n=new Date(`${t||_n(new Date)}T00:00:00Z`);if(Number.isNaN(n.getTime()))return null;let r=n.getUTCFullYear(),i=n.getUTCMonth();if(e===`mensual`)return{start:_n(new Date(Date.UTC(r,i,1))),end:_n(new Date(Date.UTC(r,i+1,0)))};if(e===`quincenal`)return n.getUTCDate()<=15?{start:_n(new Date(Date.UTC(r,i,1))),end:_n(new Date(Date.UTC(r,i,15)))}:{start:_n(new Date(Date.UTC(r,i,16))),end:_n(new Date(Date.UTC(r,i+1,0)))};let a=(n.getUTCDay()+6)%7,o=new Date(Date.UTC(r,i,n.getUTCDate()-a)),s=new Date(Date.UTC(o.getUTCFullYear(),o.getUTCMonth(),o.getUTCDate()+6));return{start:_n(o),end:_n(s)}}function yn(e){return e===`voided`?`Anulado`:e===`partial`?`Parcial`:`Pagado`}function bn(e){return{"al corriente":`Al corriente`,parcial:`Pago parcial`,pendiente:`Pendiente`,vencido:`Vencido`,beca:`Beca`,manual:`Plan manual`,"sin cuota":`Sin cuota`}[e]||`Pendiente`}function xn(e){let t=e.students||[],n=e.billingByStudent||new Map,r=e.billingStatusByStudent||new Map,i=e.payments||[],a=Math.max(1,Math.ceil(i.length/Ee)),o=Math.min(Math.max(1,B.paymentsPage),a),s=i.slice((o-1)*Ee,o*Ee),c=new Date,l=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,`0`)}`,u=i.filter(e=>e.status!==`voided`),d=i.length-u.length,f=u.filter(e=>String(e.paid_at||``).slice(0,7)===l),p=f.reduce((e,t)=>e+Number(t.amount||0),0),m=u.reduce((e,t)=>e+Number(t.amount||0),0),h=t.filter(e=>n.has(e.id)).length;return`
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
          <h2>${Z(p)}</h2>
          <p class="muted">${f.length} ${f.length===1?`pago`:`pagos`} registrados</p>
        </div>
      </article>
      <article class="card pay-stat pay-stat-green">
        <span class="pay-stat-icon" aria-hidden="true">💰</span>
        <div>
          <span class="card-label">Ingresos totales</span>
          <h2>${Z(m)}</h2>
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
          ${t.map(e=>{let t=n.get(e.id)||{},a=r.get(e.id)||{},o=t.plan||a.plan||`mensual`,s=hn(e.id,i),c=gn(e.id,i),l=(e.full_name||`A`).trim().slice(0,1).toUpperCase(),u=a.period_start?{start:a.period_start,end:a.period_end}:vn(o),d=a.balance==null?null:Number(a.balance),f=d==null?`is-none`:d>0?`is-debt`:d<0?`is-credit`:`is-even`,p=d==null?`Sin datos`:d>0?`Por pagar`:d<0?`A favor`:`Al corriente`,m=a.paid==null?null:Number(a.paid),h=c?String(c.paid_at).slice(0,10):a.last_paid_at?String(a.last_paid_at).slice(0,10):null,g=t.fee||a.fee;return`
              <article class="pay-card">
                <div class="pay-card-head">
                  <span class="pay-avatar" aria-hidden="true">${H(l)}</span>
                  <div class="pay-who">
                    <strong>${H(e.full_name)}</strong>
                    <small>${H(e.student_code||``)}${e.group_name?` · ${H(e.group_name)}`:``}</small>
                  </div>
                  <span class="pill ${n.has(e.id)?``:`pill-amber`}">${n.has(e.id)?H(fn[o]||o):`Sin plan`}</span>
                </div>
                <p class="pay-card-period">📆 Periodo: ${u&&u.start?`${H(Y(u.start))} – ${H(Y(u.end))}`:`Sin periodo definido`}</p>
                <div class="pay-balance ${f}">
                  <div>
                    <span class="card-label">Saldo</span>
                    <strong>${d==null?`—`:Z(Math.abs(d))}</strong>
                  </div>
                  <span class="pay-balance-tag">${p}</span>
                </div>
                <div class="pay-card-body">
                  <div class="pay-metric">
                    <span class="card-label">Cuota</span>
                    <strong>${g?Z(g):`—`}</strong>
                  </div>
                  <div class="pay-metric">
                    <span class="card-label">${m==null?`Pagado acumulado`:`Pagado en el periodo`}</span>
                    <strong class="${(m??s)>0?`pay-good`:``}">${Z(m??s)}</strong>
                  </div>
                  <div class="pay-metric">
                    <span class="card-label">Estado</span>
                    <strong class="${a.status===`al corriente`||a.status===`beca`?`pay-good`:`pay-last`}">${H(bn(a.status))}</strong>
                  </div>
                  <div class="pay-metric">
                    <span class="card-label">Último pago</span>
                    <strong class="pay-last">${h?H(Y(h)):`—`}</strong>
                  </div>
                </div>
                <p class="pay-card-history">Total histórico registrado: ${Z(s)}</p>
                <div class="pay-card-actions">
                  <button class="btn primary" data-open-pay-dialog="${H(e.id)}" data-pay-mode="payment">💵 Registrar pago</button>
                  <button class="btn ghost" data-open-pay-dialog="${H(e.id)}" data-pay-mode="plan">⚙️ Plan</button>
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
        ${cr({total:i.length,page:o,target:`payments`})}
        <ul class="data-list pay-list">
          ${s.map(e=>`
              <li>
                <div>
                  <strong>${H(t.find(t=>t.id===e.student_id)?.full_name||`Alumno`)}${e.receipt_no?` · ${H(e.receipt_no)}`:``}</strong>
                  <small>${H(Y(String(e.paid_at).slice(0,10)))} · ${H(pn[e.method]||e.method)}${e.period_start?` · ${H(Y(e.period_start))}–${H(Y(e.period_end))}`:e.period?` · ${H(e.period)}`:``}${e.status===`voided`&&e.void_reason?` · Motivo: ${H(e.void_reason)}`:``}</small>
                </div>
                <div class="pay-history-actions">
                  <span class="pill ${e.status===`voided`?`pill-amber`:`success`}">${Z(e.amount)} · ${H(yn(e.status))}</span>
                  <button class="btn ghost" data-receipt-payment="${H(e.id)}" aria-label="Descargar recibo ${H(e.receipt_no||e.id)}">Recibo</button>
                  ${e.status===`voided`?``:`<button class="btn ghost" data-void-payment="${H(e.id)}">Anular</button>`}
                </div>
              </li>
            `).join(``)}
        </ul>
      `:`<p class="empty-state">Aún no hay pagos registrados. Usa "Registrar pago" en cada alumno.</p>`}
    </article>
  `}function Sn(){let e=B.payDialog;if(!e)return``;let t=B.dashboard,n=(t?.students||[]).find(t=>t.id===e.studentId),r=(t?.billingByStudent||new Map).get(e.studentId)||{},i=new Date().toISOString().slice(0,10),a=(n?.full_name||`A`).trim().slice(0,1).toUpperCase(),o=e.mode===`plan`;return`
    <div class="unit-assign-overlay" data-pay-overlay>
      <section class="unit-assign-dialog pay-dialog" role="dialog" aria-modal="true" aria-labelledby="pay-title">
        <button type="button" class="ficha-close" data-pay-close aria-label="Cerrar">✕</button>

        <header class="pay-dialog-head">
          <span class="pay-avatar pay-avatar-lg" aria-hidden="true">${H(a)}</span>
          <div class="pay-who">
            <span class="card-label">${o?`Plan de pago`:`Registrar pago`}</span>
            <h2 id="pay-title">${H(n?.full_name||`Alumno`)}</h2>
            <p class="muted">${H(n?.student_code||``)}${n?.group_name?` · ${H(n.group_name)}`:``}${!o&&r.plan?` · Plan ${H(fn[r.plan]||r.plan)}`:``}</p>
          </div>
        </header>

        <form class="form pay-form" data-pay-form>
          ${o?`
            <div class="pay-plan-grid">
              ${Object.entries(fn).map(([e,t])=>`
                <button type="button" class="pay-plan-option ${(r.plan||`mensual`)===e?`selected`:``}" data-pay-plan="${e}">
                  ${H(t)}
                </button>
              `).join(``)}
              <input type="hidden" name="plan" value="${H(r.plan||`mensual`)}">
            </div>
            <label class="field">
              <span>Cuota por periodo (pesos)</span>
              <input name="fee" type="number" min="0" step="0.01" value="${r.fee??``}" placeholder="ej. 250">
            </label>
            <label class="field">
              <span>Notas (opcional)</span>
              <textarea name="notes" placeholder="ej. beca del 20%, incluye material…">${H(r.notes||``)}</textarea>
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
                ${Object.entries(pn).map(([e,t],n)=>`
                  <button type="button" class="pay-method-option ${n===0?`selected`:``}" data-pay-method="${e}">
                    ${H(t)}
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
  `}function Cn(e,t){B.payDialog={studentId:e,mode:t,escHandler:null},wn()}function wn(){document.querySelectorAll(`[data-pay-overlay]`).forEach(e=>e.remove()),B.payDialog?.escHandler&&(B.payDialog.escHandler(),B.payDialog.escHandler=null);let e=Sn();if(!e){document.body.classList.remove(`unit-assign-open`);return}document.body.insertAdjacentHTML(`beforeend`,e),document.body.classList.add(`unit-assign-open`);let t=document.querySelector(`[data-pay-overlay]`),n=()=>Tn();t.querySelectorAll(`[data-pay-close]`).forEach(e=>{e.addEventListener(`click`,n)}),t.addEventListener(`click`,e=>{e.target===t&&n()}),B.payDialog.escHandler=Ge(t,n);let r=t.querySelector(`[data-pay-form]`);r&&r.addEventListener(`submit`,e=>On(e,r)),t.querySelectorAll(`[data-pay-method]`).forEach(e=>{e.addEventListener(`click`,()=>{t.querySelectorAll(`[data-pay-method]`).forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`);let n=r?.querySelector(`input[name="method"]`);n&&(n.value=e.dataset.payMethod)})}),t.querySelectorAll(`[data-pay-plan]`).forEach(e=>{e.addEventListener(`click`,()=>{t.querySelectorAll(`[data-pay-plan]`).forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`);let n=r?.querySelector(`input[name="plan"]`);n&&(n.value=e.dataset.payPlan)})}),requestAnimationFrame(()=>{t.querySelector(`[data-pay-close]`)?.focus()})}function Tn(){B.payDialog?.escHandler&&B.payDialog.escHandler(),B.payDialog=null,document.querySelectorAll(`[data-pay-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`unit-assign-open`)}async function En(e){let n=e.dataset.voidPayment;if(!n||e.disabled)return;let r=window.prompt(`Motivo de la anulación (mínimo 3 caracteres):`,``);if(r===null)return;let i=r.trim();if(i.length<3){U(`Escribe un motivo de al menos 3 caracteres para anular el pago.`);return}e.disabled=!0,e.textContent=`Anulando…`;let{error:a}=await t.rpc(`app_void_payment`,{p_payment_id:n,p_reason:i});a?(U(a.message||`No se pudo anular el pago.`),e.disabled=!1,e.textContent=`Anular`):(W(`Pago anulado. El historial conserva el registro y el motivo.`),await q(B.profile))}function Dn(e){let t=(B.dashboard?.payments||[]).find(t=>t.id===e);if(!t){U(`No se encontró el pago para generar el recibo.`);return}let n=(B.dashboard?.students||[]).find(e=>e.id===t.student_id),r=(B.dashboard?.billingByStudent||new Map).get(t.student_id)||{};v({id:t.id,receipt_no:t.receipt_no,paid_at:Y(String(t.paid_at||``).slice(0,10)),amount:Z(t.amount),method:pn[t.method]||t.method||`—`,period_start:t.period_start?Y(t.period_start):``,period_end:t.period_end?Y(t.period_end):``,period:t.period,status:t.status,student_name:n?.full_name||`Alumno`,student_code:n?.student_code||``,group_name:n?.group_name||``,plan:fn[r.plan]||r.plan||``,void_reason:t.void_reason||``}),W(t.status===`voided`?`Recibo descargado. El documento marca el pago como anulado.`:`Recibo descargado.`)}async function On(e,n){e.preventDefault();let r=B.payDialog;if(!r)return;let i=new FormData(n),a=n.querySelector(`button[type="submit"]`),o=n.querySelector(`[data-pay-error]`);a&&(a.disabled=!0);try{if(r.mode===`plan`){let e=String(i.get(`fee`)||``).trim(),{error:n}=await t.from(`student_billing`).upsert({student_id:r.studentId,plan:String(i.get(`plan`)||`mensual`),fee:e?Number(e):null,notes:String(i.get(`notes`)||``).trim()||null,updated_by:B.profile?.id??null,updated_at:new Date().toISOString()},{onConflict:`student_id`});if(n)throw n;Tn(),W(`Plan de pago guardado.`)}else{let e=Number(i.get(`amount`));if(!e||e<=0)throw Error(`Escribe un monto válido.`);let n=String(i.get(`paid_at`)||_n(new Date)),a=vn(((B.dashboard?.billingByStudent||new Map).get(r.studentId)||{}).plan||`mensual`,n),{error:o}=await t.from(`payments`).insert({student_id:r.studentId,amount:e,paid_at:n,method:String(i.get(`method`)||`efectivo`),period:String(i.get(`period`)||``).trim()||null,notes:String(i.get(`notes`)||``).trim()||null,period_start:a?.start||null,period_end:a?.end||null,idempotency_key:crypto.randomUUID(),recorded_by:B.profile?.id??null});if(o)throw o.code===`23505`||/duplicad|idéntico/i.test(o.message||``)?Error(`Ya existe un pago idéntico para ese periodo. Revisa el historial antes de registrarlo otra vez.`):o;Tn(),W(`Pago registrado con folio.`)}await q(B.profile)}catch(e){a&&(a.disabled=!1),o&&(o.hidden=!1,o.textContent=e?.message||`No se pudo guardar.`)}}function kn(e){let t=e.tasks||[],n=e.groups||[],r=e.board||[],i=e.publishedUnits||e.units||[],a={pending:`Pendiente`,submitted:`Entregada`,late:`Tarde`},o=e=>{if(!e.due_at)return`Sin fecha`;let t=new Date(e.due_at),n=t.getTime()<Date.now()&&(e.submissions||[]).some(e=>e.status===`pending`),r=t.toLocaleDateString(`es-MX`,{day:`2-digit`,month:`short`});return n?`Venció ${r}`:`Entrega ${r}`},s={submissions:0,delivered:0,pending:0};for(let e of t){let t=e.submissions||[];s.submissions+=t.length,s.delivered+=t.filter(e=>e.status===`submitted`||e.status===`late`).length}s.pending=Math.max(0,s.submissions-s.delivered);let c=s.submissions?Math.round(s.delivered*100/s.submissions):null;return`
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
              ${n.map(e=>`<option value="${H(e.id)}">${H(e.name)}</option>`).join(``)}
            </select>
          </label>
          <label class="field"><span>Materia</span>
            <select name="subject_id" required>
              ${r.map(e=>`<option value="${H(e.id)}">${H(e.name)}</option>`).join(``)}
            </select>
          </label>
          <label class="field"><span>Tipo</span>
            <select name="task_type">
              ${Object.entries(je).map(([e,t])=>`<option value="${e}" ${e===`project`?`selected`:``}>${H(t)}</option>`).join(``)}
            </select>
          </label>
          <label class="field"><span>Unidad (opcional)</span>
            <select name="unit_id">
              <option value="">Sin unidad</option>
              ${i.map(e=>`<option value="${H(e.id)}">${H(e.subject_name||e.subject_id||``)} · ${H(e.title)}</option>`).join(``)}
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
          <article class="task-card" data-task-card="${H(e.id)}">
            <div class="task-card-head">
              <div class="task-title-block">
                <span class="task-subject" style="color:${H(e.subject_color||`var(--brand)`)}">${H(e.subject_name||`Materia`)}</span>
                <h3>${H(e.title)}</h3>
                <div class="task-meta">
                  <span class="pill pill-blue">${H(e.group_name||`Grupo`)}</span>
                  <span class="pill ${e.due_at&&new Date(e.due_at)<new Date?`pill-red`:`pill-green`}">${H(o(e))}</span>
                  <span class="pill">${H(e.max_score)} pts</span>
                  ${e.unit_title?`<span class="pill">${H(e.unit_title)}</span>`:``}
                </div>
              </div>
              <div class="task-progress">
                <div class="task-progress-copy">
                  <strong data-task-count="${H(e.id)}">${n}/${r}</strong>
                  <small>${n===1?`entregada`:`entregadas`} · ${s} ${s===1?`pendiente`:`pendientes`}</small>
                </div>
                <div class="task-progress-bar" role="img" aria-label="${i}% de entregas">
                  <span style="width:${i}%"></span>
                </div>
              </div>
            </div>

            ${e.instructions?`<p class="muted task-instructions">${H(e.instructions)}</p>`:``}

            <div class="task-students">
              ${t.length?t.map(t=>{let n=t.status||`pending`;return`
                  <div class="task-student" data-task-row data-task-id="${H(e.id)}" data-student-id="${H(t.student_id)}" data-status="${H(n)}">
                    <div class="attendance-who">
                      <span class="avatar small">${H((t.name||`?`).slice(0,1).toUpperCase())}</span>
                      <div>
                        <strong>${H(t.name)}</strong>
                        <small>${H(t.code)}</small>
                      </div>
                    </div>
                    <div class="status-seg" role="group" aria-label="Entrega de ${H(t.name)}">
                      ${Object.entries(a).map(([e,t])=>`
                        <button class="status-btn ${n===e?`active`:``}" type="button" data-task-status="${e}">${H(t)}</button>
                      `).join(``)}
                    </div>
                    <input class="task-score" type="number" min="0" max="${H(e.max_score)}" step="0.1" value="${t.score??``}" placeholder="Pts" data-task-score aria-label="Puntaje de ${H(t.name)}">
                    <button class="btn-mini primary" type="button" data-save-task-submission>Guardar</button>
                  </div>
                `}).join(``):`<p class="empty-state">Este grupo no tiene alumnos activos.</p>`}
            </div>
          </article>
        `}).join(``):`<article class="card wide"><p class="empty-state">Aún no hay tareas. Crea la primera arriba.</p></article>`}
    </div>
  `}function An(e){let t=e.activity||[],n=[[`todo`,`Todo`],[`ejercicio`,`Ejercicios`],[`unidad`,`Unidades`],[`tarea`,`Tareas`],[`calificacion`,`Calificaciones`],[`observacion`,`Observaciones`]],r=Object.fromEntries(n.slice(1)),i={ejercicio:0,unidad:0,tarea:0,calificacion:0,observacion:0};for(let e of t)i[e.kind]!=null&&(i[e.kind]+=1);return`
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
            ${H(n)}
            <span class="filter-count">${e===`todo`?t.length:i[e]??0}</span>
          </button>
        `).join(``)}
      </div>

      <div class="activity-feed" data-activity-feed>
        ${t.length?t.map(e=>`
          <div class="activity-item kind-${H(e.kind)}" data-activity-kind="${H(e.kind)}">
            <span class="activity-emoji" aria-hidden="true">${H(e.emoji||`•`)}</span>
            <div class="activity-body">
              <div class="activity-title-row">
                <strong>${H(e.title||`Actividad`)}</strong>
                <span class="activity-kind">${H(r[e.kind]||e.kind||`Evento`)}</span>
              </div>
              <span>${H(e.detail||``)}</span>
              <small>${H(e.name||``)}${e.student?` · ${H(e.student)}`:``} · ${H(X(e.ts))}</small>
            </div>
          </div>
        `).join(``):`<p class="empty-state">Todavía no hay actividad registrada. En cuanto haya ejercicios, entregas o calificaciones aparecerán aquí.</p>`}
      </div>
    </article>
  `}function jn(e){let t=B.profile,n=Bn(t,`vocational`),r=!!n?.completed_at,i=+!!n?.personality_result;return`
    ${Jt()}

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
          <small>${H(n.completed_at||``)}</small>
        </div>

        <div class="vocational-result-body">
          <div class="personality-summary">
            <div class="personality-circle ${i>=1?`done`:``}" title="Personalidad completada"></div>
            <span class="pill ${i>=1?`success`:``}">${i>=1?`Completado`:`Pendiente`}</span>
          </div>

          <div class="vocational-results">
            ${i?`<p>${H(n.personality_result||`Sin resultado`)}</p>`:`<p class="empty-state">Aún no hay un resultado de personalidad registrado. Completa el taller para verlo aquí.</p>`}
          </div>
        </div>
      </article>
    `:`
      <article class="card wide">
        <p class="empty-state">Realiza el test vocacional para ver tus resultados aquí. También puedes abrir el taller completo desde el botón de arriba.</p>
      </article>
    `}
  `}function Mn(e){let t=e.students||[],n=t.reduce((e,t)=>e+(t.guardians||[]).length,0),r=t.filter(e=>!(e.guardians||[]).length).length,i=t.length?Math.round((t.length-r)*100/t.length):null;return`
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
                    <span class="avatar small">${H((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                    <div class="tutor-who-body">
                      <strong>${H(e.full_name)}</strong>
                      <small><code>${H(e.student_code)}</code> · ${t.length} ${t.length===1?`tutor vinculado`:`tutores vinculados`}</small>
                      <div class="tutor-guardians">
                        ${t.length?t.map(e=>`<span class="tutor-chip">${H(e.full_name||`Tutor`)}${e.relationship?` · ${H(e.relationship)}`:``}</span>`).join(``):`<span class="tutor-chip is-empty">Sin tutor vinculado</span>`}
                      </div>
                    </div>
                  </div>
                  <div class="tutor-actions">
                    <button class="btn ghost" type="button" data-invite-toggle="${H(e.id)}">Invitar tutor</button>
                    <button class="btn ghost" type="button" data-advise-student="${H(e.id)}">Avisar tutor</button>
                    <button class="btn ghost" type="button" data-reissue-invite="${H(e.id)}" data-student-name="${H(e.full_name)}">Enlace de acceso</button>
                  </div>
                </div>

                <form class="form invite-form hidden" data-invite-form="${H(e.id)}" data-student-code="${H(e.student_code)}">
                  <div class="tutor-form-grid">
                    <label class="field"><span>Nombre del tutor</span><input name="full_name" required placeholder="Nombre completo"></label>
                    <label class="field"><span>Teléfono (WhatsApp)</span><input name="phone" type="tel" placeholder="52 1 55 1234 5678"></label>
                    <label class="field"><span>Parentesco (opcional)</span><input name="relationship" placeholder="madre, padre…"></label>
                    <label class="field"><span>Correo (opcional)</span><input name="email" type="email" placeholder="Se genera uno interno si se deja vacío"></label>
                  </div>
                  <div class="tutor-form-actions">
                    <button class="btn primary" type="submit">Crear invitación</button>
                    <button class="btn ghost" type="button" data-invite-cancel="${H(e.id)}">Cancelar</button>
                  </div>
                </form>
                <div class="invite-result hidden" data-invite-result="${H(e.id)}"></div>
                <div class="advise-form hidden" data-advise-form="${H(e.id)}"></div>
              </div>
            `}).join(``)}
        </div>
      `:`<p class="empty-state">No hay alumnos. Da de alta primero.</p>`}
    </article>
  `}var Nn={español:`var(--subject-espanol)`,espanol:`var(--subject-espanol)`,"lengua y comunicación":`var(--subject-espanol)`,"habilidad verbal":`var(--subject-verbal)`,"habilidad verbal y escrita":`var(--subject-verbal)`,matemáticas:`var(--subject-matematicas)`,matematicas:`var(--subject-matematicas)`,"habilidad matemática":`var(--subject-habmat)`,"habilidad matematica":`var(--subject-habmat)`};function Pn(e){return Nn[String(e||``).trim().toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``)]||`var(--brand)`}var Fn={espanol:`Español`,"habilidad-verbal":`Habilidad Verbal`,matematicas:`Matemáticas`,"habilidad-matematica":`Habilidad Matemática`};function In(e){let t=String(e||``).trim().toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``);return[`español`,`espanol`,`lengua y comunicación`].includes(t)?`espanol`:t.includes(`habilidad verbal`)?`habilidad-verbal`:[`matemáticas`,`matematicas`].includes(t)?`matematicas`:t.includes(`habilidad matemática`)||t.includes(`habilidad matematica`)?`habilidad-matematica`:t.replace(/\s+/g,`-`)}function Ln(e){let t=new Map([[`all`,e.length]]);for(let n of e){let e=In(n.unit?.subject_name);t.set(e,(t.get(e)||0)+1)}return[`all`,...Array.from(t.keys()).filter(e=>e!==`all`)].map(e=>{let n=B.subjectFilter===e,r=e===`all`?`Todas`:Fn[e]||e;return`
      <button
        type="button"
        role="tab"
        aria-selected="${n}"
        class="subject-filter-btn ${n?`active`:``}"
        data-subject-filter="${H(e)}"
      >${H(r)} · ${t.get(e)||0}</button>
    `}).join(``)}function Rn(e){let t=e.profile||{},n=(e.units||[]).filter(e=>![`completed`,`mastered`].includes(e.progress?.status)).length,r=!!e.exam?.inProgress,i=!!e.exam?.enabled&&!r&&!e.exam?.best,a=!!e.exam?.enabled&&!r&&e.exam?.best,o=!!e.readingExam?.enabled&&!e.readingExam?.inProgressSessionId&&Number(e.readingExam?.attemptsUsed??0)===0,s=!!e.readingExam?.enabled&&!e.readingExam?.inProgressSessionId&&!o,c=!!e.hvExam?.inProgressSessionId,l=!!e.hvExam?.enabled&&!c&&e.hvExam?.lastScore==null,u=!!e.hvExam?.enabled&&!c&&e.hvExam?.lastScore!=null,d=!t.personality?.completed_at,f=!t.vocational?.completed_at,p=[];n>0?p.push({done:!1,icon:`📚`,text:`Termina ${n} ${n===1?`unidad activa pendiente`:`unidades activas pendientes`} de tu ruta`,href:`#/mis-unidades`}):p.push({done:!0,icon:`📚`,text:`Todas tus unidades activas están terminadas`}),r?p.push({done:!1,icon:`🎓`,text:`Continúa tu examen final de Español en curso`,href:`#/examenes`}):i?p.push({done:!1,icon:`🎓`,text:`Contesta el examen final de Español`,href:`#/examenes`}):a&&p.push({done:!0,icon:`🎓`,text:`Examen final de Español presentado (${Number(e.exam.best.score).toFixed(2)}%)`}),o?p.push({done:!1,icon:`📖`,text:`Contesta el examen de Lectura y comprensión`,href:`./lectura-examen.html`}):s&&p.push({done:!0,icon:`📖`,text:`Lectura y comprensión: ya lo intentaste`}),c?p.push({done:!1,icon:`🧠`,text:`Continúa tu examen de Habilidad Verbal en curso`,href:`./habilidad-examen.html`}):l?p.push({done:!1,icon:`🧠`,text:`Contesta el examen de Habilidad Verbal (30 reactivos)`,href:`./habilidad-examen.html`}):u&&p.push({done:!0,icon:`🧠`,text:`Habilidad Verbal entregada (${Number(e.hvExam.lastScore).toFixed(2)}%)`}),d?p.push({done:!1,icon:`🧭`,text:`Responde el test de personalidad`,href:`#tests`}):p.push({done:!0,icon:`🧭`,text:`Test de personalidad completado`}),f?p.push({done:!1,icon:`🎯`,text:`Descubre tu perfil con el test vocacional`,href:`#vocacional`}):p.push({done:!0,icon:`🎯`,text:`Test vocacional completado`});let m=p.filter(e=>!e.done).length;return`
    <article class="card wide student-pending" style="margin-top:22px">
      <div class="card-heading">
        <div><span class="card-label">Tu pendiente</span><h2>Lo que sigue para ti</h2></div>
        <span class="pill ${m?`pill-amber`:`success`}">${m?`${m} ${m===1?`pendiente`:`pendientes`}`:`Todo al día`}</span>
      </div>
      <ul class="pending-list">
        ${p.map(e=>e.done?`<li class="done"><span class="pending-icon" aria-hidden="true">${e.icon}</span><span>${H(e.text)}</span><span class="pending-check" aria-label="Hecho">✓</span></li>`:`<li><a href="${H(e.href)}"><span class="pending-icon" aria-hidden="true">${e.icon}</span><span>${H(e.text)}</span><span class="pending-arrow" aria-hidden="true">→</span></a></li>`).join(``)}
      </ul>
    </article>
  `}function zn(e){if(!e.student)return`
      <article class="card wide">
        <span class="card-label">Mi espacio</span>
        <h2>Sin expediente de alumno</h2>
        <p>Tu cuenta existe, pero aún no está vinculada a un grupo.</p>
      </article>
    `;let t=B.profile?.full_name||`Alumno`,n=t.split(` `)[0],r=t.trim().slice(0,1).toUpperCase(),i=e.profile||{},o=Number(!!i.personality?.completed_at)+Number(!!i.aptitude?.completed_at),s=e.stats||{},c=Number(s.xp_total)||0,l=Number(s.current_streak)||0,u=Number(s.units_completed)||0,d=e.group?[e.group.name,e.group.level,e.group.schedule].filter(Boolean).join(` · `)||`Grupo sin horario`:`Tu grupo aún no está asignado.`,f=(e,t,n)=>`
    <div class="student-hero-stat">
      <div class="student-hero-stat-label">${e} <span>${H(t)}</span></div>
      <div class="student-hero-stat-value">${H(n)}</div>
    </div>
  `;return`
    <section class="student-hero">
      <div class="student-hero-row">
        <div class="student-hero-copy">
          <span class="kicker">✨ Hola, ${H(n)}</span>
          <h1>Tu camino al bachillerato</h1>
          <p class="muted">${H(d)}</p>
        </div>
        <div class="student-hero-side">
          <div class="student-identity">
            <span class="student-avatar" aria-hidden="true">${H(r)}</span>
            <div class="student-identity-copy">
              <strong>${H(t)}</strong>
              <small>${H(e.student.student_code||`—`)}</small>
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
        ${f(`⚡`,`Experiencia`,`${c.toLocaleString(`es-MX`)} XP`)}
        ${f(`🔥`,`Racha`,`${l} ${l===1?`día`:`días`}`)}
        ${f(`✅`,`Terminadas`,`${u} de ${e.units.length}`)}
        ${f(`📚`,`Activas`,`${At(e.activeAssignments,`unidad activa`,`unidades activas`)}`)}
        ${f(`🧭`,`Orientación`,`${o} de 2 tests`)}
      </div>
    </section>

    ${Rn(e)}

    <section id="mis-unidades" class="scroll-mt">
      <div class="section-title">
        <div>
          <span class="card-label">Tu ruta de aprendizaje</span>
          <h2>Unidades completas, paso a paso</h2>
          <p class="muted" style="margin:4px 0 0">Teoría, ilustraciones, ejemplos, esquemas y práctica dentro de esta misma plataforma.</p>
        </div>
        ${e.units.length?`<span class="pill info">${At(e.units.length,`unidad asignada`,`unidades asignadas`)}</span>`:``}
      </div>

      ${e.units.length?`
        <div class="subject-filter" role="tablist" aria-label="Filtrar unidades por materia">
          ${Ln(e.units)}
        </div>
        <div class="student-unit-grid">
          ${e.units.filter(e=>B.subjectFilter===`all`||In(e.unit?.subject_name)===B.subjectFilter).map(e=>{let t=e.progress?.status||`not_started`,n=Se[t]||`Sin empezar`,r=e.progress?.best_accuracy==null?null:Math.round(e.progress.best_accuracy),i=e.progress?.attempts_count||0,a=e.unit?.estimated_minutes,o=Pn(e.unit?.subject_name),s=t===`completed`||t===`mastered`;return`
                <article class="student-unit-card" style="--accent:${o}">
                  <div class="student-unit-top">
                    <span class="student-unit-subject">${H(e.unit?.subject_name||`Materia`)}</span>
                    <span class="pill ${s?`success`:t===`in_progress`?`pill-blue`:``}">${H(n)}</span>
                  </div>
                  <h3>${H(e.unit?.title||`Unidad`)}</h3>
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
                  <button class="btn ${s?`ghost`:`primary`}" data-open-unit="${H(e.id)}">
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
        ${E(e.exam)}
        ${D()}
        ${A(e.hvExam)}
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

    ${a()}
    ${Vn(e)}
  `}function Bn(e,t){let n=t===`personality`?e?.personality:e?.aptitude;return n&&typeof n==`object`?n:null}function Vn(e){let t=e.profile||{},n=Bn(t,`personality`),r=Bn(t,`vocational`),i=!!n?.completed_at,a=!!r?.completed_at,o=Array.isArray(t.interests)?t.interests:[],s=Array.isArray(t.aptitudes)?t.aptitudes:[],c=(Array.isArray(t.career_suggestions)?t.career_suggestions:[]).slice(0,3).map(e=>typeof e==`string`?e:e?.name).filter(Boolean);return`
    <article class="card wide student-tests" id="tests" style="scroll-margin-top:90px">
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
                ${c.map(e=>`<span class="ficha-tag">🎓 ${H(e)}</span>`).join(``)}
              </div>
            </div>
          `:``}
          ${o.length?`
            <div class="test-summary-block">
              <span class="card-label">Tus intereses</span>
              <div class="ficha-tags">
                ${o.slice(0,8).map(e=>`<span class="ficha-tag">${H(e)}</span>`).join(``)}
              </div>
            </div>
          `:``}
          ${s.length?`
            <div class="test-summary-block">
              <span class="card-label">Tus aptitudes</span>
              <div class="ficha-tags">
                ${s.slice(0,8).map(e=>`<span class="ficha-tag">${H(e)}</span>`).join(``)}
              </div>
            </div>
          `:``}
        </div>
      `:``}
    </article>
  `}function Hn(e){let t={},n={};for(let r of Ne){let i=e[r.id];if(i==null)continue;let a=r.reverse?5-i:i+1;t[r.dim]=(t[r.dim]||0)+a,n[r.dim]=(n[r.dim]||0)+1}let r={};for(let e of Object.keys(Me)){let i=n[e]||0,a=t[e]||0;r[e]=i?Math.max(0,Math.min(100,Math.round((a-i)/Math.max(1,i*4)*100))):0}return r}function Un(e){let t=new Set,n={};for(let r of z){let i=Array.isArray(e[r.id])?e[r.id]:[];n[r.id]=i;for(let e of i){let n=r.options.find(t=>t.label===e);for(let e of n?.tags||[])t.add(e)}}let r=[...new Set([...e.series||[],...e.subjects||[],...e.activities||[]])],i=[...new Set(e.aptitudes||[])],a=[...new Set(e.workdays||[])],o=[...new Set(e.environment||[])],s=[...new Set(e.values||[])],c=[...new Set(e.future||[])],l={};for(let e of Fe)for(let t of e.tags)l[t]=(l[t]||0)+1;let u=Fe.map(e=>{let n=e.tags.filter(e=>t.has(e)),r=n.reduce((e,t)=>e+1/l[t],0);return{name:e.name,matches:n,weight:r}}).filter(e=>e.matches.length>0).sort((e,t)=>t.weight-e.weight||e.name.localeCompare(t.name)).slice(0,8),d=u[0]?.weight||1,f=u.map(e=>({name:e.name,score:Math.round(e.weight/d*100),matches:e.matches}));return{version:1,completed_at:new Date().toISOString(),interests:r,aptitudes:i,workdays:a,environment:o,values:s,future:c,tags:[...t],career_suggestions:f,career_choice:e.career_choice||null}}function Wn(e){return Object.entries(e).sort((e,t)=>t[1]-e[1]).slice(0,2).map(([e])=>e)}function Gn(e){return e.kind===`personality`?Ne.length:z.length+1}function Kn(e){return e.kind===`personality`?Ne[e.step]||null:z[e.step]||null}function qn(e){if(e.kind===`personality`){let t=Ne[e.step];if(!t)return``;let n=e.answers[t.id];return`
      <div class="test-scale">
        ${Pe.map((e,t)=>`
          <button type="button" class="test-option ${n===t?`selected`:``}" data-test-option="${t}">
            <span aria-hidden="true">${e.emoji}</span>
            <strong>${H(e.label)}</strong>
          </button>
        `).join(``)}
      </div>
    `}if(e.step>=z.length){let t=Un(e.answers).career_suggestions.map(e=>e.name),n=e.answers.career_choice||``;return`
      <div class="test-career-grid">
        ${t.map(e=>`
          <button type="button" class="test-option ${n===e?`selected`:``}" data-test-option="${H(e)}">
            <span aria-hidden="true">🎓</span>
            <strong>${H(e)}</strong>
          </button>
        `).join(``)}
        <button type="button" class="test-option ${n===`Aún no lo sé`?`selected`:``}" data-test-option="Aún no lo sé">
          <span aria-hidden="true">🤔</span>
          <strong>Aún no lo sé</strong>
        </button>
      </div>
      ${t.length?`<p class="hint">Estas carreras salen de tus intereses y aptitudes. Puedes elegir una o decir que aún no lo sabes.</p>`:``}
    `}let t=z[e.step],n=e.answers[t.id]||[],r=t.id===`values`?3:null;return`
    <div class="test-choice-grid">
      ${t.options.map(e=>`
        <button type="button" class="test-option ${n.includes(e.label)?`selected`:``}" data-test-option="${H(e.label)}">
          <span class="test-check" aria-hidden="true">${n.includes(e.label)?`✓`:`+`}</span>
          <strong>${H(e.label)}</strong>
        </button>
      `).join(``)}
    </div>
    <div class="test-choice-foot">
      <span class="pill">${n.length} seleccionados${r?` · máximo ${r}`:``}</span>
      <button type="button" class="btn-mini" data-test-clear ${n.length?``:`hidden`}>Limpiar selección</button>
    </div>
  `}function Jn(e){let t=e.result||{},n=e.kind===`personality`?t.personality:t.aptitude,r=B.dashboard?.profile||{};if(e.kind===`personality`){let e=n?.scores||{},t=Wn(e).map(e=>Me[e]?.label).filter(Boolean);return`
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
          ${Object.entries(Me).map(([t,n])=>{let r=e[t]??0;return`
              <div class="test-score">
                <div class="test-score-head">
                  <span>${n.emoji} ${H(n.label)}</span>
                  <strong>${r}%</strong>
                </div>
                <div class="ficha-bar" aria-hidden="true">
                  <div class="ficha-bar-fill" style="--bar-color:${r>=70?`var(--good)`:r>=40?`var(--brand)`:`var(--amber)`};--bar-scale:${(r/100).toFixed(3)}"></div>
                </div>
                <small>${H(n.copy)}</small>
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
          <p class="muted">${s?`Elegiste ${H(s)} como una carrera que te llama la atención.`:`Estas son las carreras que mejor combinan con tus respuestas.`}</p>
        </div>
      </div>

      ${i.length?`
        <div class="test-career-results">
          <span class="card-label">Carreras sugeridas</span>
          ${i.map(e=>`
            <div class="test-career-row">
              <div>
                <strong>${H(e.name)}</strong>
                <small>${(e.matches||[]).map(e=>H(e)).join(` · `)||`Coincide con tu perfil`}</small>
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
            <div class="ficha-tags">${a.map(e=>`<span class="ficha-tag">${H(e)}</span>`).join(``)}</div>
          </div>
        `:``}
        ${o.length?`
          <div class="test-summary-block">
            <span class="card-label">Aptitudes que reconociste</span>
            <div class="ficha-tags">${o.map(e=>`<span class="ficha-tag">${H(e)}</span>`).join(``)}</div>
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
  `}function Yn(e){let t=Gn(e),n=Math.min(e.step,t-1);if(e.kind===`personality`){let t=Ne[n];return t?e.answers[t.id]!=null:!1}return n>=z.length?!!e.answers.career_choice:(e.answers[z[n].id]||[]).length>0}function Xn(){let e=B.activeTest;if(!e)return``;if(e.saved)return`
      <div class="test-overlay" data-test-overlay>
        <section class="test-dialog" role="dialog" aria-modal="true" aria-labelledby="test-title">
          <button type="button" class="ficha-close" data-test-close aria-label="Cerrar test">✕</button>
          <div class="test-body">${Jn(e)}</div>
        </section>
      </div>
    `;let t=Gn(e),n=Math.min(e.step,t-1),r=Math.round((n+1)/t*100),i=Kn(e),a=e.kind===`vocational`&&n>=z.length,o=e.kind===`personality`?`Test de personalidad`:`Test de orientación vocacional`,s=e.kind===`personality`?`Pregunta ${n+1}`:a?`Tu carrera ideal`:z[n].title,c=e.kind===`personality`?i.text:a?`¿Cuál de estas carreras te llama más la atención?`:z[n].prompt,l=e.kind===`personality`?`Elige la opción que mejor te describa. No hay respuestas buenas o malas.`:a?`Puedes elegir una carrera o decir que aún no lo sabes.`:z[n].help,u=Yn(e);return`
    <div class="test-overlay" data-test-overlay>
      <section class="test-dialog" role="dialog" aria-modal="true" aria-labelledby="test-title">
        <button type="button" class="ficha-close" data-test-close aria-label="Cerrar test">✕</button>

        <header class="test-header">
          <div>
            <span class="card-label">${H(o)}</span>
            <h2 id="test-title">${H(s)}</h2>
          </div>
          <span class="pill">${n+1} / ${t}</span>
        </header>

        <div class="test-progress" aria-hidden="true">
          <div class="test-progress-fill" style="width:${r}%"></div>
        </div>

        <div class="test-body">
          <h3 class="test-prompt">${H(c)}</h3>
          <p class="test-help">${H(l)}</p>
          ${qn(e)}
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
  `}function Zn(){let e=document.querySelector(`[data-test-overlay]`);if(!e)return;let t=B.activeTest;if(!t)return;let n=()=>er({refresh:!0});if(e.querySelectorAll(`[data-test-close]`).forEach(e=>{e.addEventListener(`click`,n)}),e.addEventListener(`click`,t=>{t.target===e&&n()}),B.activeTest.escHandler=Ge(e,n),t.saved){e.querySelectorAll(`[data-test-retry]`).forEach(e=>{e.addEventListener(`click`,()=>{let e=t.kind;er({silent:!0}),$n(e)})});return}let r=()=>{let t=e.querySelector(`.test-dialog`);t&&(t.scrollTop=0)},i=()=>{let n=e.querySelector(`[data-test-next]`);if(!n)return;let r=Yn(t);n.setAttribute(`aria-disabled`,r?`false`:`true`),r?n.removeAttribute(`data-pending`):n.setAttribute(`data-pending`,`1`)},a=()=>{let n=e.querySelector(`.test-choice-foot`);if(!n)return;let r=z[t.step];if(!r)return;let a=Array.isArray(t.answers[r.id])?t.answers[r.id]:[],o=r.id===`values`?3:null,s=n.querySelector(`.pill`);s&&(s.textContent=`${a.length} seleccionados${o?` · máximo ${o}`:``}`);let c=n.querySelector(`[data-test-clear]`);c&&(c.hidden=a.length===0),i()};e.querySelectorAll(`[data-test-option]`).forEach(n=>{n.addEventListener(`click`,()=>{let i=n.dataset.testOption,o=Gn(t);if(t.kind===`personality`){let e=Ne[t.step];t.answers[e.id]=Number(i),t.step<o-1?(t.step+=1,Qn(),r()):tr(null);return}if(t.step>=z.length){t.answers.career_choice=i,n.classList.add(`selected`);let r=e.querySelector(`[data-test-error]`);r&&(r.hidden=!1,r.textContent=`Guardando tus resultados…`),tr(null);return}let s=z[t.step],c=Array.isArray(t.answers[s.id])?[...t.answers[s.id]]:[],l=c.indexOf(i),u=s.id===`values`?3:null;l>=0?c.splice(l,1):(!u||c.length<u)&&c.push(i),t.answers[s.id]=c;let d=c.includes(i);n.classList.toggle(`selected`,d);let f=n.querySelector(`.test-check`);f&&(f.textContent=d?`✓`:`+`),a()})});let o=e.querySelector(`[data-test-clear]`);o&&o.addEventListener(`click`,()=>{let n=z[t.step];n&&(t.answers[n.id]=[],e.querySelectorAll(`[data-test-option].selected`).forEach(e=>{e.classList.remove(`selected`);let t=e.querySelector(`.test-check`);t&&(t.textContent=`+`)}),a())}),e.querySelector(`[data-test-back]`)?.addEventListener(`click`,()=>{t.step>0&&(--t.step,Qn(),r())}),e.querySelector(`[data-test-next]`)?.addEventListener(`click`,async n=>{if(!Yn(t)){let n=e.querySelector(`[data-test-error]`);n&&(n.hidden=!1,n.textContent=t.kind===`personality`?`Elige una opción antes de continuar.`:`Selecciona al menos una opción antes de continuar.`);return}let r=Gn(t);t.step<r-1?(t.step+=1,Qn()):await tr(n.currentTarget)})}function Qn(){document.querySelectorAll(`[data-test-overlay]`).forEach(e=>e.remove()),B.activeTest?.escHandler&&(B.activeTest.escHandler(),B.activeTest.escHandler=null);let e=Xn();e?(document.body.insertAdjacentHTML(`beforeend`,e),document.body.classList.add(`test-open`),Zn(),requestAnimationFrame(()=>{document.querySelector(`[data-test-close]`)?.focus()})):document.body.classList.remove(`test-open`)}function $n(e){B.activeTest={kind:e,step:0,answers:{},saved:!1,result:null,escHandler:null},Qn()}function er({silent:e=!1,refresh:t=!1}={}){B.activeTest?.escHandler&&B.activeTest.escHandler(),B.activeTest=null,document.querySelectorAll(`[data-test-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`test-open`),t&&!e&&$()}async function tr(e){let n=B.activeTest;if(!n||n.saving||e?.disabled)return;n.saving=!0;let r=document.querySelector(`[data-test-error]`);r&&e&&(r.hidden=!0,r.textContent=``);let i;if(n.kind===`personality`){let e=Hn(n.answers);i={version:1,completed_at:new Date().toISOString(),scores:e,top:Wn(e),answers:n.answers}}else i=Un(n.answers);e&&(e.disabled=!0,e.textContent=`Guardando…`);let{data:a,error:o}=await t.rpc(`app_save_student_test`,{p_kind:n.kind,p_payload:i});o?(n.saving=!1,e&&(e.disabled=!1,e.textContent=`Guardar resultados`),r&&(r.hidden=!1,r.textContent=o.message||`No se pudieron guardar los resultados.`)):(n.saved=!0,n.result=a||{},n.savedAt=new Date().toISOString(),B.dashboard&&(B.dashboard.profile=B.dashboard.profile||{},n.kind===`personality`?B.dashboard.profile.personality=i:(B.dashboard.profile.aptitude=i,B.dashboard.profile.interests=i.interests,B.dashboard.profile.aptitudes=i.aptitudes,B.dashboard.profile.strengths=i.aptitudes,B.dashboard.profile.career_suggestions=i.career_suggestions,i.career_choice&&(B.dashboard.profile.career_choice=i.career_choice))),Qn())}function nr(e){let t=e.privacy||{},n=t.version||we,r=t.url||`/privacidad.html`,i=e.children||[],o=e.pending||[],s=i.length>0,c=i.length+o.length,l=c?o.length?`Pendiente`:`Aceptado`:`Sin vínculos`,u=c&&!o.length?`success`:``;return`
    <article class="card wide privacy-gate">
      <div class="card-heading">
        <div>
          <span class="card-label">Privacidad</span>
          <h2>Aviso de privacidad ${H(n)}</h2>
        </div>
        <span class="pill ${u}">${l}</span>
      </div>
      ${c?`
        <p>Para consultar la información de tus hijos, lee el aviso y confirma que lo entiendes. Sin ese consentimiento, la plataforma no muestra datos del alumno.</p>
      `:`
        <p>Cuando la institución vincule a tus hijos, aparecerán aquí. Antes de mostrar sus datos deberás leer y aceptar el aviso de privacidad.</p>
      `}
      <div class="row">
        <a class="btn ghost" href="${H(r)}" target="_blank" rel="noopener">Leer el aviso completo</a>
      </div>
      ${o.length?`
        <label class="checkbox-field">
          <input type="checkbox" data-consent-ack>
          <span>He leído y entiendo el <a href="${H(r)}" target="_blank" rel="noopener">aviso de privacidad</a> ${H(n)}.</span>
        </label>
        <ul class="data-list">
          ${o.map(e=>`
            <li>
              <div>
                <strong>${H(e.label)}</strong>
                <small>Sin consentimiento vigente. No se muestran sus datos.</small>
              </div>
              <button class="btn primary" data-consent-student="${H(e.id)}" disabled>Aceptar y ver datos</button>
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
            <h2>${At(i.length,`alumno vinculado`,`alumnos vinculados`)}</h2>
          </div>
          <span class="pill">Solo lectura</span>
        </div>
        <ul class="data-list">
          ${i.map(e=>{let t=e.consent_accepted_at?Y(String(e.consent_accepted_at).slice(0,10)):``;return`
              <li>
                <div>
                  <strong>${H(e.full_name)}</strong>
                  <small>${H(e.student_code)} · ${H(e.group_name)}${t?` · Consentimiento del ${H(t)}`:``}</small>
                </div>
                <button class="btn ghost" data-revoke-consent="${H(e.id)}" data-revoke-name="${H(e.full_name)}">Revocar consentimiento</button>
              </li>
            `}).join(``)}
        </ul>
        <p class="muted"><small>Si revocas el consentimiento, dejaremos de mostrar la información del alumno hasta que vuelvas a aceptar el aviso.</small></p>
      </article>
    `:``}

    ${s?rr(e):``}

    ${s?a():``}

    ${s?ar(e):``}
  `}function rr(e){let t=e.children||[],n=e.academics||new Map;return`
    <article class="card wide">
      <div class="card-heading">
        <div>
          <span class="card-label">Seguimiento</span>
          <h2>Avance, calificaciones y tareas</h2>
        </div>
        <span class="pill">Solo lectura</span>
      </div>
      <p class="muted"><small>Ves lo que el personal registra para tus hijos. No puedes editar nada desde aquí.</small></p>
      ${t.map(e=>ir(e,n.get(e.id)||{})).join(``)}
    </article>
  `}function ir(e,t){let n=t.stats||{},r=t.progress||[],i=t.grades||[],a=t.attendance||[],o=t.observations||[],s=t.tasks||[],c=t.guidance||{},l=a.reduce((e,t)=>(e[t.status]=(e[t.status]||0)+1,e),{}),u=a.length,d=u?Math.round(((l.present||0)+(l.late||0))*100/u):null,f=r.filter(e=>e.status===`completed`||e.status===`mastered`).length,p=r.filter(e=>e.status===`in_progress`).length,m=s.filter(e=>!e.submission||e.submission.status===`pending`),h=Array.isArray(c.interests)?c.interests:[],g=Array.isArray(c.aptitudes)?c.aptitudes:[],_=Array.isArray(c.strengths)?c.strengths:[],v=Array.isArray(c.career_suggestions)?c.career_suggestions.map(e=>typeof e==`string`?e:e?.name).filter(Boolean):[],y=h.length||g.length||_.length||v.length||c.career_choice,b=e=>e.submission?{pending:`Pendiente`,submitted:`Entregada`,late:`Entregada tarde`}[e.submission.status]||`Pendiente`:`Sin registrar`,x=e=>({present:`Asistencia`,late:`Retardo`,excused:`Justificado`,absent:`Falta`})[e]||e;return`
    <section class="guardian-child">
      <div class="guardian-child-head">
        <div>
          <h3>${H(e.full_name)}</h3>
          <small>${H(e.student_code)} · ${H(e.group_name)}</small>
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
                    <strong>${H(e.unit_title)}</strong>
                    <small>${H(e.subject_name||`Materia`)} · ${H(Se[e.status]||e.status)}${e.best_accuracy==null?``:` · ${Math.round(e.best_accuracy)}%`}</small>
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
                    <strong>${H(e.assessment_name)}</strong>
                    <small>${H(e.subject_name||`Materia`)}${e.assessment_date?` · ${H(Y(e.assessment_date))}`:``}</small>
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
              ${Object.entries(l).map(([e,t])=>`<span class="hero-chip">${H(x(e))}: ${t}</span>`).join(``)}
            </div>
            <ul class="data-list compact">
              ${a.slice(0,6).map(e=>`
                <li>
                  <div>
                    <strong>${e.session_date?H(Y(e.session_date)):`Sesión`}</strong>
                    <small>${H(e.topic||`Sin tema registrado`)}${e.minutes_late?` · ${e.minutes_late} min tarde`:``}</small>
                  </div>
                  <span class="pill ${e.status===`absent`?`pill-amber`:``}">${H(x(e.status))}</span>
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
                    <strong>${H(e.title)}</strong>
                    <small>${H(e.subject_name||`Materia`)}${e.due_at?` · entrega ${H(Y(String(e.due_at).slice(0,10)))}`:``}</small>
                  </div>
                  <span class="pill ${e.submission?.status===`submitted`?`success`:e.submission?.status===`late`?`pill-amber`:``}">${H(b(e))}${e.submission?.score==null?``:` · ${e.submission.score}/${e.max_score??`—`}`}</span>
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
                    <strong>${H(e.category||`Observación`)}</strong>
                    <small>${H(Y(String(e.created_at).slice(0,10)))}</small>
                    <p>${H(e.body)}</p>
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
            ${c.career_choice?`<p><strong>Carrera de interés:</strong> ${H(c.career_choice)}</p>`:``}
            ${h.length?`<p><strong>Intereses:</strong> ${h.map(e=>H(e)).join(` · `)}</p>`:``}
            ${g.length?`<p><strong>Aptitudes:</strong> ${g.map(e=>H(e)).join(` · `)}</p>`:``}
            ${_.length?`<p><strong>Fortalezas:</strong> ${_.map(e=>H(e)).join(` · `)}</p>`:``}
            ${v.length?`<p><strong>Carreras sugeridas:</strong> ${v.slice(0,6).map(e=>H(e)).join(` · `)}</p>`:``}
          `:`<p class="empty-state">El alumno todavía no ha completado los test de orientación.</p>`}
        </div>
      </div>
    </section>
  `}function ar(e){let t=e.billingByStudent||new Map,n=e.billingStatusByStudent||new Map;return`
    <article class="card wide">
      <div class="card-heading">
        <div>
          <span class="card-label">Cuentas</span>
          <h2>Plan y pagos de tus hijos</h2>
        </div>
        <span class="pill">Solo lectura</span>
      </div>
      ${e.children.map(r=>{let i=t.get(r.id)||{},a=n.get(r.id)||{},o=i.plan||a.plan||`mensual`,s=hn(r.id,e.payments),c=gn(r.id,e.payments),l=mn(r.id,e.payments).slice().sort((e,t)=>String(t.paid_at).localeCompare(String(e.paid_at))).slice(0,3),u=a.period_start?{start:a.period_start,end:a.period_end}:vn(o),d=a.balance==null?null:Number(a.balance),f=d==null?`is-none`:d>0?`is-debt`:d<0?`is-credit`:`is-even`,p=d==null?`Sin datos`:d>0?`Por pagar`:d<0?`A favor`:`Al corriente`;return`
          <div class="guardian-pay">
            <div class="guardian-pay-head">
              <div>
                <strong>${H(r.full_name)}</strong>
                <small>${H(r.student_code)}</small>
              </div>
              <div class="pay-cells">
                <span class="pill">${H(fn[o]||o)}${i.fee?` · ${Z(i.fee)}`:``}</span>
                ${a.status?`<span class="pill ${a.status===`al corriente`||a.status===`beca`?`success`:`pill-amber`}">${H(bn(a.status))}</span>`:``}
                <span class="pill ${s>0?`success`:``}">Pagado: ${Z(s)}</span>
                ${c?`<span class="pill">Último pago: ${H(Y(String(c.paid_at).slice(0,10)))}</span>`:`<span class="pill">Sin pagos registrados</span>`}
              </div>
            </div>
            <p class="muted pay-card-period"><small>📆 Periodo: ${u&&u.start?`${H(Y(u.start))} – ${H(Y(u.end))}`:`Sin periodo definido`}</small></p>
            <div class="pay-balance pay-balance-compact ${f}">
              <div>
                <span class="card-label">Saldo del periodo</span>
                <strong>${d==null?`—`:Z(Math.abs(d))}</strong>
              </div>
              <span class="pay-balance-tag">${p}</span>
            </div>
            <p class="muted"><small>Total histórico registrado: ${Z(s)} · Los pagos anulados no se contabilizan.</small></p>
            ${l.length?`
              <ul class="data-list">
                ${l.map(e=>`
                  <li>
                    <div>
                      <strong>${Z(e.amount)}${e.receipt_no?` · ${H(e.receipt_no)}`:``}</strong>
                      <small>${H(Y(String(e.paid_at).slice(0,10)))} · ${H(pn[e.method]||e.method)}${e.period_start?` · ${H(Y(e.period_start))}–${H(Y(e.period_end))}`:``}${e.status===`voided`?` · Anulado`:``}</small>
                    </div>
                    <div class="pay-history-actions">
                      <span class="pill ${e.status===`voided`?`pill-amber`:`success`}">${H(yn(e.status))}</span>
                      <button class="btn ghost" data-receipt-payment="${H(e.id)}" aria-label="Descargar recibo ${H(e.receipt_no||e.id)}">Recibo</button>
                    </div>
                  </li>
                `).join(``)}
              </ul>
            `:``}
            ${i.notes?`<p class="muted"><small>📝 ${H(i.notes)}</small></p>`:``}
            <p class="muted"><small>¿Algo no cuadra? Escribe a la institución para revisar tu estado de cuenta.</small></p>
          </div>
        `}).join(``)}
    </article>
  `}function or(e){return B.dashboardError?`
      <article class="card wide">
        <span class="card-label">Panel</span>
        <h2>No se pudo cargar</h2>
        <p>${H(B.dashboardError)}</p>
      </article>
    `:B.dashboard?B.dashboard.kind===`admin`?jt(B.dashboard):B.dashboard.kind===`teacher`?Kt(B.dashboard):B.dashboard.kind===`guardian`?nr(B.dashboard):zn(B.dashboard):`
      <article class="card wide">
        <span class="card-label">Panel</span>
        <h2>Cargando datos…</h2>
        <p>Estamos consultando tu grupo y tu avance.</p>
      </article>
    `}function sr(e){if(e.role===`admin`||e.role===`teacher`)return Kt(B.dashboard);if(e.role===`student`)return`
      <div class="shell">
        ${G()}
        <main id="main-content" tabindex="-1" class="dashboard">
          ${Ke()}
          <div class="dashboard-data dashboard-data-solo">
            ${or(e)}
          </div>
          <div class="row end">
            <button class="btn ghost" id="logout-btn">Cerrar sesión</button>
          </div>
        </main>
        ${qe()}
      </div>
    `;let t=be[e.role]||`Usuario`,n=e.full_name||e.username||e.email||`Sin nombre`,r=e.username?`@${e.username}`:e.email||`Sin identificador`;return`
    <div class="shell">
      ${G()}
      <main id="main-content" tabindex="-1" class="dashboard">
        <section class="welcome">
          <div>
            <span class="kicker">Sesión activa</span>
            <h1>Hola, ${H(n.split(` `)[0])}</h1>
            <p class="muted">${H(xe[e.role]||`Tu cuenta está conectada.`)}</p>
          </div>
          <div class="identity">
            <span class="avatar">${H(n.slice(0,1).toUpperCase())}</span>
            <div>
              <strong>${H(n)}</strong>
              <small>${H(t)} · ${H(r)}</small>
            </div>
          </div>
        </section>

        ${Ke()}

        <div class="grid">
          <article class="card">
            <span class="card-label">Conexión</span>
            <h2>Supabase conectado</h2>
            <p>La sesión y el perfil se cargaron desde la base. Entorno: <strong>${H(i)}</strong>.</p>
            <span class="pill success">Operativo</span>
          </article>

          <article class="card">
            <span class="card-label">Rol</span>
            <h2>${H(t)}</h2>
            <p>${H(xe[e.role]||``)}</p>
            <span class="pill">${H(e.role)}</span>
          </article>
        </div>

        <div class="dashboard-data">
          ${or(e)}
        </div>

        <div class="row end">
          <button class="btn ghost" id="logout-btn">Cerrar sesión</button>
        </div>
      </main>
      ${qe()}
    </div>
  `}function cr({total:e,page:t,target:n,pageSize:r=Ee}){let i=Math.max(1,Math.ceil(e/r)),a=Math.min(Math.max(1,t),i),o=e?(a-1)*r+1:0,s=Math.min(a*r,e);return`
    <div class="pagination" aria-label="Paginación">
      <span>Mostrando ${s-o+1} de ${e} · filas ${o}–${s}</span>
      <div class="row">
        <button class="btn-mini" data-pagination="${H(n)}" data-page="${a-1}" ${a<=1?`disabled`:``} aria-label="Página anterior">← Anterior</button>
        <span aria-live="polite">Página ${a} de ${i}</span>
        <button class="btn-mini" data-pagination="${H(n)}" data-page="${a+1}" ${a>=i?`disabled`:``} aria-label="Página siguiente">Siguiente →</button>
      </div>
    </div>
  `}function Q(e){return H(e).replaceAll(`
`,`<br>`)}function lr(e){return Se[e?.status]||`Sin empezar`}function ur(e,t){return t?e===t.correct_index?`correct`:e===t.selected_index&&!t.is_correct?`incorrect`:``:``}function dr(e,t,n){let r=Array.isArray(e.options)?e.options:[],i=n.exerciseKey?`data-answer-kind="exercise" data-answer-key="${H(n.exerciseKey)}"`:`data-answer-kind="quiz" data-answer-part="${H(n.part)}" data-answer-key="${H(n.questionKey)}"`,a=n.exerciseKey?`exercise:${n.exerciseKey}`:`quiz:${n.part}:${n.questionKey}`,o=n.disabled||!!B.unitView?.preview;return`
    <article class="card wide question-card">
      <span class="card-label">${H(n.title||`Pregunta`)}</span>
      <h2>${H(e.prompt||`Pregunta`)}</h2>
      <div class="options">
        ${r.map((e,n)=>`
          <button class="option-btn ${ur(n,t)}"
            ${i}
            data-answer-index="${n}"
            ${o?`disabled`:``}>
            ${H(e)}
          </button>
        `).join(``)}
      </div>
      ${t?`
        <div class="answer-box ${t.is_correct?`correct`:`incorrect`}">
          <strong>${t.is_correct?`Correcto`:`Todavía no`}</strong>
          ${t.explanation?`<p>${H(t.explanation)}</p>`:``}
          <div class="answer-foot">
            <small>Intento ${t.attempt_no||1}</small>
            <button class="btn-mini" data-retry-question="${H(a)}">↺ Reintentar</button>
          </div>
        </div>
      `:``}
    </article>
  `}function fr(e,t){let n=String(e.key||``);return e.type===`exercise`?dr(e,t[`exercise:${n}`],{title:`Ejercicio`,exerciseKey:n}):`
    <article class="card wide unit-section">
      <span class="card-label">${e.type===`example`?`Ejemplo`:`Lección`}</span>
      <h2>${H(e.title||`Sección`)}</h2>
      <p class="unit-body">${Q(e.body||``)}</p>
    </article>
  `}function pr(e,t){let n=String(e.key||``),r=!!t,i=!!B.unitView?.preview;return`
    <article class="card wide question-card">
      <span class="card-label">Ejercicio ${H(n.replace(`ej-`,``))}</span>
      <h2>${H(e.prompt||`Ejercicio`)}</h2>
      ${e.figure?`<div class="figure">${H(e.figure)}</div>`:``}
      <button class="btn ghost reveal-btn" data-reveal="${H(n)}">Ver respuesta</button>
      <div class="flashcard-answer hidden" data-flashcard-answer="${H(n)}">
        <p class="unit-body"><strong>Respuesta:</strong> ${H(e.answer||``)}</p>
        ${(e.steps||[]).length?`
          <ol class="steps">
            ${e.steps.map(e=>`<li>${H(e)}</li>`).join(``)}
          </ol>
        `:``}
        ${(e.acceptedAnswers||[]).length?`
          <p class="muted"><small>También vale: ${e.acceptedAnswers.map(H).join(` · `)}</small></p>
        `:``}
        ${i?``:`
          <div class="row">
            <button class="btn primary" data-answer-kind="flashcard"
              data-answer-key="${H(n)}" data-answer-text="${H(e.answer)}"
              ${r?`disabled`:``}>Lo acerté</button>
            <button class="btn ghost" data-answer-kind="flashcard"
              data-answer-key="${H(n)}" data-answer-text="x"
              ${r?`disabled`:``}>Todavía no</button>
          </div>
        `}
      </div>
      ${t?`
        <div class="answer-box ${t.is_correct?`correct`:`incorrect`}">
          <strong>${t.is_correct?`Correcto`:`Todavía no`}</strong>
          ${t.explanation?`<p>${H(t.explanation)}</p>`:``}
          <small>Intento ${t.attempt_no||1}</small>
        </div>
      `:``}
    </article>
  `}function mr(e,t,n){return`
    <div class="unit-ref-head">
      <span class="unit-ref-icon" aria-hidden="true">${e}</span>
      <div>
        <span class="card-label">${H(t)}</span>
        <h2>${H(n)}</h2>
      </div>
    </div>
  `}function hr(e){let t=Array.isArray(e.theory)?e.theory:[],n=Array.isArray(e.guides)?e.guides:[],r=Array.isArray(e.examples)?e.examples:[],i=Array.isArray(e.commonMistakes)?e.commonMistakes:[],a=Array.isArray(e.exercises)?e.exercises:[],o=e.chapter&&typeof e.chapter==`object`?e.chapter:null,s=e.unit?.hook||``,c=e.unit?.truco||``,l=[],u=o?.intro,d=o?.llave;(s||u||d)&&l.push({id:`unit-empezar`,icon:`💡`,label:`Para empezar`,title:u?.t||`Antes de empezar`,html:`
        ${s?`
          <div class="unit-intro-panel">
            <p class="unit-intro-text">${Q(s)}</p>
            ${u?.items?.length?`
              <div class="unit-intro-items">
                ${u.items.map(e=>`<span class="pill info">${H(String(e))}</span>`).join(``)}
              </div>
            `:``}
          </div>
        `:``}
        ${!s&&u?.p1?`<p class="unit-body">${Q(u.p1)}</p>`:``}
        ${!s&&u?.p2?`<p class="unit-body">${Q(u.p2)}</p>`:``}
        ${!s&&u?.items?.length?`
          <ul class="steps">
            ${u.items.map(e=>`<li>${H(String(e))}</li>`).join(``)}
          </ul>
        `:``}
        ${d?`
          <div class="unit-key-question">
            <span class="unit-key-prompt">${H(d.p||`Pregunta clave`)}</span>
            <p class="unit-key-q">“${H(d.q||``)}”</p>
            ${d.nota?`<p class="unit-key-note">${H(d.nota)}</p>`:``}
          </div>
        `:``}
      `});let f=o?.bloques||[];(t.length||f.length)&&l.push({id:`unit-teoria`,icon:`📘`,label:`Aprende paso a paso`,title:`Teoría esencial`,html:`
        ${t.length?`
          <div class="unit-theory-grid">
            ${t.map((e,t)=>{let n=typeof e==`string`?{title:`Idea ${t+1}`,body:e}:{title:e.title||`Idea ${t+1}`,body:e.body||e.text||``};return`
                <article class="unit-paso-card">
                  <span class="unit-paso-label mono">PASO ${String(t+1).padStart(2,`0`)}</span>
                  <h3>${H(n.title)}</h3>
                  <p>${Q(n.body)}</p>
                </article>
              `}).join(``)}
          </div>
        `:``}
        ${f.map(e=>`
          <div class="unit-block-sub">
            <h3 class="unit-sub-title">${H(e.nombre||`Bloque`)}</h3>
            ${e.intro?`<p class="unit-body">${Q(e.intro)}</p>`:``}
            <div class="unit-block-cards">
              ${(e.cards||[]).map(e=>`
                <article class="unit-block-card">
                  <div class="unit-block-card-head">
                    ${e.emoji?`<span class="unit-card-emoji" aria-hidden="true">${H(e.emoji)}</span>`:``}
                    <div>
                      <h4>${H(e.titulo||e.title||``)}</h4>
                      ${e.color?`<span class="muted"><small>${H(e.color)}</small></span>`:``}
                    </div>
                  </div>
                  ${e.hace||e.description?`<p>${Q(e.hace||e.description)}</p>`:``}
                  ${e.pista||e.hint?`<p class="unit-card-hint">${H(e.pista||e.hint)}</p>`:``}
                  ${e.muestra?`
                    <p class="unit-card-muestra">${H(e.muestra)}</p>
                  `:``}
                  ${(e.ejemplos||[]).length?`
                    <ul class="unit-card-ejemplos">
                      ${e.ejemplos.map(e=>`<li>✓ ${H(String(e))}</li>`).join(``)}
                    </ul>
                  `:``}
                </article>
              `).join(``)}
            </div>
          </div>
        `).join(``)}
      `});let p=o?.mapa||[];p.length&&l.push({id:`unit-mapa`,icon:`🕸️`,label:`Esquema visual`,title:`Mapa mental para recordar`,html:`
        <div class="unit-map-grid">
          ${p.map(e=>`
            <article class="unit-map-card">
              <div class="unit-map-title">${H(e.t||`Mapa`)}</div>
              <div class="unit-map-nodes">
                ${(e.r||[]).map(e=>{let t=Array.isArray(e)?e[0]:String(e),n=Array.isArray(e)?e[1]:``;return`
                    <div class="unit-map-node">
                      <span class="unit-map-q">${H(String(t))}</span>
                      <span class="unit-map-arrow" aria-hidden="true">→</span>
                      <span class="unit-map-a">${H(String(n))}</span>
                    </div>
                  `}).join(``)}
              </div>
            </article>
          `).join(``)}
        </div>
      `}),r.length&&l.push({id:`unit-ejemplos`,icon:`🎯`,label:`Observa el procedimiento`,title:`Ejemplos resueltos`,html:`
        <div class="unit-example-list">
          ${r.map((e,t)=>`
            <article class="unit-example-card">
              <div class="unit-example-head">
                <span class="mono muted">EJEMPLO ${t+1}</span>
                <strong>${H(e.prompt||`Ejemplo`)}</strong>
              </div>
              <div class="unit-example-body">
                <ol class="unit-example-steps">
                  ${(e.steps||[]).map(e=>`<li>${H(String(e))}</li>`).join(``)}
                </ol>
                ${e.result?`
                  <div class="unit-example-result">✓ ${H(e.result)}</div>
                `:``}
              </div>
            </article>
          `).join(``)}
        </div>
      `});let m=o?.trucos,h=[];return m?.columnas?.length&&h.push({title:m.columnas,rows:m.filas}),m?.modos_columnas?.length&&h.push({title:m.modos_columnas,rows:m.modos_filas}),(c||m&&(h.length||m.formula?.length||m.ojo?.length))&&l.push({id:`unit-trucos`,icon:`🧠`,label:`Compara y diferencia`,title:m?.ojo_t||`Trucos para el examen`,html:`
        ${c?`<div class="unit-intro-panel"><p class="unit-intro-text">${Q(c)}</p></div>`:``}
        ${h.map(e=>`
          <div class="unit-tips-table-wrap">
            <table class="unit-tips-table">
              <thead><tr>${(e.title||[]).map(e=>`<th>${H(String(e))}</th>`).join(``)}</tr></thead>
              <tbody>
                ${(e.rows||[]).map(e=>`
                  <tr>${(e||[]).map((e,t)=>`<td class="${t===0?`strong-cell`:``}">${H(String(e))}</td>`).join(``)}</tr>
                `).join(``)}
              </tbody>
            </table>
          </div>
        `).join(``)}
        ${(m?.formula||[]).length?`
          <div class="unit-card-pills" style="margin-top:12px">
            ${m.formula.map(e=>`<span class="pill info">${H(String(e))}</span>`).join(``)}
          </div>
        `:``}
        ${(m?.ojo||[]).length?`
          <div class="unit-ojos-grid">
            ${m.ojo.map(e=>`
              <article class="unit-ojo-card">
                <strong>${H(e.f||``)}</strong>
                <p>${H(e.ej||``)}</p>
              </article>
            `).join(``)}
          </div>
        `:``}
      `}),(n.length||a.length)&&l.push({id:`unit-practica`,icon:`✍️`,label:`Aplica lo aprendido`,title:`Práctica guiada`,html:`
        ${n.length?`
          <ul class="unit-guides-grid">
            ${n.map(e=>`
              <li><span aria-hidden="true">📋</span> ${H(typeof e==`string`?e:e.body||e.text||``)}</li>
            `).join(``)}
          </ul>
        `:``}
        ${a.map(e=>pr(e,B.unitResults[`exercise:${e.key}`])).join(``)}
      `}),i.length&&l.push({id:`unit-errores`,icon:`⚠️`,label:`Antes de terminar`,title:`Errores comunes que debes evitar`,html:`
        <div class="unit-mistake-grid">
          ${i.map(e=>`
            <article class="unit-mistake-card">
              <h3>${H(e.title||`Cuidado`)}</h3>
              <p>${Q(e.detail||``)}</p>
            </article>
          `).join(``)}
        </div>
      `}),l}function gr(e,t){let n=Array.isArray(e.quiz)?e.quiz:[],r=e.reto&&typeof e.reto==`object`?e.reto:null;return[`capitulo`,`tipo`,`reto`].map(e=>{let i=Ce[e]||`Quiz`,a=e===`reto`?r?[r]:[]:n.filter(t=>(t.part||`tipo`)===e);return a.length?`
      <div class="unit-quiz-part">
        <h3 class="unit-sub-title">${H(i)}</h3>
        <div class="unit-content-grid">
          ${a.map(n=>{let r=String(n.key||``);return dr(n,t[`quiz:${e}:${r}`],{title:i,part:e,questionKey:r})}).join(``)}
        </div>
      </div>
    `:``}).join(``)}function _r(e){if(!e)return``;if(e.loading)return`
      <div class="shell">
        ${G()}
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
    `;let t=e.assignment||{},n=e.unit||{},r=e.version?.content||{},i=!!e.preview,a=Array.isArray(r.sections)&&r.sections.length>0,o=e.progress,s=o?.status===`completed`||o?.status===`mastered`,c=Array.isArray(r.unit?.objective)?r.unit.objective[0]:r.unit?.objective||``,l=n?.estimated_minutes||r.unit?.estimatedMinutes,u=n?.subject_name||r.unit?.subjectKey||`Materia`,d=Pn(u),f=lr(o),p=String(n?.title||u||`U`).trim().slice(0,1).toUpperCase(),m=!e.requirements||e.requirements.can_complete,h=e.quizPolicy?.max_attempts,g=h===0?`sin límite de intentos`:Number.isInteger(h)&&h>0?`${h} intentos por pregunta`:``,_=Array.isArray(r.theory)?r.theory:[],v=Array.isArray(r.guides)?r.guides:[],y=Array.isArray(r.examples)?r.examples:[],b=Array.isArray(r.commonMistakes)?r.commonMistakes:[],x=Array.isArray(r.exercises)?r.exercises:[],S=Array.isArray(r.quiz)?r.quiz:[],C=Array.isArray(r.chapter?.bloques)?r.chapter.bloques.length:0,w=a?r.sections.length:+!!r.unit?.hook+_.length+ +!!r.unit?.truco+v.length+y.length+b.length+C,T=S.length+ +!!r.reto,E=a?r.sections.filter(e=>e.type===`exercise`).length:x.length,D=a||w>0||E>0,O=a?[{id:`unit-contenido`,icon:`📘`,label:`Contenido`,title:`Aprende paso a paso`,html:`<div class="unit-content-grid">${r.sections.map(e=>fr(e,B.unitResults)).join(``)}</div>`}]:hr(r),k=O.length?O[0].id:T>0?`unit-evaluacion`:``,A=[];t.instructions&&A.push([`unit-indicaciones`,`Indicaciones`]);for(let e of O)A.push([e.id,e.label]);return T>0&&A.push([`unit-evaluacion`,`Evaluación`]),e.requirements&&A.push([`unit-requisitos`,`Requisitos`]),`
    <div class="shell">
      ${G()}
      <main id="main-content" tabindex="-1" class="dashboard unit-page">
        <div class="unit-topbar">
          <button class="btn ghost" id="back-btn" type="button">${i?`← Volver a materias`:`← Volver a mis unidades`}</button>
          <span class="unit-topbar-note">${H(u)}${l?` · ${H(String(l))} min`:``}</span>
        </div>

        <header class="unit-hero" style="--unit-accent:${d}">
          <div class="unit-hero-grid">
            <div class="unit-hero-copy">
              <div class="unit-hero-badges">
                ${i?`<span class="pill violet">👁 Vista previa · solo lectura</span>`:`<span class="pill ${s?`success`:o?.status===`in_progress`?`pill-blue`:``}">${H(f)}</span>`}
                ${l?`<span class="pill">⏱ ${H(String(l))} min</span>`:``}
                ${e.version?.version?`<span class="pill">Versión ${H(String(e.version.version))}</span>`:``}
              </div>
              <span class="kicker">${H(u)} · ${i?`Vista previa del profesor`:`Unidad activa`}</span>
              <h1>${H(n?.title||`Unidad`)}</h1>
              <p class="unit-hero-objective">${H(c||`Contenido de la unidad.`)}</p>
              <div class="unit-hero-chips">
                ${w?`<span class="hero-chip">📚 ${w} ${w===1?`bloque`:`bloques`}</span>`:``}
                ${E?`<span class="hero-chip">✍️ ${E} ${E===1?`ejercicio`:`ejercicios`}</span>`:``}
                ${T?`<span class="hero-chip">🎯 ${T} ${T===1?`pregunta`:`preguntas`}</span>`:``}
              </div>
            </div>
            <div class="unit-hero-aside">
              <span class="unit-hero-avatar" aria-hidden="true">${H(p)}</span>
              <div class="unit-hero-progress">
                <span class="card-label">${i?`Modo de vista previa`:`Tu avance`}</span>
                <strong>${i?`Así lo ve el alumno`:H(f)}</strong>
                <small>${i?`El contenido, los ejemplos y las preguntas se muestran tal cual los recibe el alumno. Nada de lo que hagas aquí se guarda.`:s?`Unidad completada. Puedes repasar cuando quieras.`:`Avanza a tu ritmo y completa los requisitos al final.`}</small>
              </div>
            </div>
          </div>
          ${D||T>0?`
            <div class="unit-hero-actions">
              <button class="btn primary" type="button" data-unit-scroll="${k}">
                ${D?`Comenzar la lección`:`Ir a la evaluación`}
              </button>
            </div>
          `:``}
        </header>

        ${Ke()}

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
                <p class="unit-body">${Q(t.instructions)}</p>
              </section>
            `:``}

            ${D?`
              ${O.map(e=>`
                <section class="unit-block unit-ref-section" id="${H(e.id)}">
                  ${mr(e.icon,e.label,e.title)}
                  ${e.html}
                </section>
              `).join(``)}
            `:``}

            ${T>0?`
              <section class="unit-block" id="unit-evaluacion">
                <div class="unit-block-head">
                  <div>
                    <span class="card-label">Evaluación</span>
                    <h2>Comprueba tu comprensión</h2>
                  </div>
                  <span class="pill pill-blue">${T} ${T===1?`pregunta`:`preguntas`}</span>
                </div>
                <div class="unit-content-grid">${gr(r,B.unitResults)}</div>
                ${g?`<p class="hint">Política de intentos: ${H(g)}.</p>`:``}
              </section>
            `:``}

            ${!D&&T===0?`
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
                  <span class="pill ${m?`success`:`warning`}">${m?`Cumplidos`:`Pendientes`}</span>
                </div>
                <p>${H(e.requirements.message)}</p>
                <small class="muted">Mínimo ${H(String(e.requirements.rules?.min_exercises_pct??60))} % de ejercicios y ${H(String(e.requirements.rules?.min_quiz_accuracy??70))} % de precisión en el quiz.</small>
              </section>
            `:``}
          </div>

          <aside class="unit-index" aria-label="Índice de la unidad">
            <span class="card-label">Índice de la unidad</span>
            <nav class="unit-index-nav">
              ${A.map(([e,t],n)=>`
                <button type="button" data-unit-scroll="${e}">
                  <span class="unit-index-num">${n+1}</span>
                  ${H(t)}
                </button>
              `).join(``)}
            </nav>
            <div class="unit-index-status">
              <div class="unit-index-row"><span>Estado</span><strong>${i?`Vista previa`:H(f)}</strong></div>
              ${E?`<div class="unit-index-row"><span>Práctica</span><strong>${E}</strong></div>`:``}
              ${T?`<div class="unit-index-row"><span>Preguntas</span><strong>${T}</strong></div>`:``}
              ${l?`<div class="unit-index-row"><span>Duración</span><strong>${H(String(l))} min</strong></div>`:``}
            </div>
            <button class="btn ghost" type="button" data-unit-back>Volver al panel</button>
          </aside>
        </div>

        <div class="unit-actions">
          <button class="btn ghost" type="button" data-unit-back>Volver al panel</button>
          ${i?`<span class="pill violet">👁 Vista previa del profesor · las respuestas no se guardan</span>`:`<button class="btn primary" id="complete-unit-btn" type="button" ${s||!m?`disabled`:``}>
                ${s?`Unidad completada`:m?`Marcar como completada`:`Faltan requisitos`}
              </button>`}
        </div>
      </main>
    </div>
  `}function vr(){V.innerHTML=_r(B.unitView);let e=V.querySelector(`#back-btn`);e&&e.addEventListener(`click`,yr),V.querySelectorAll(`[data-unit-back]`).forEach(e=>{e.addEventListener(`click`,yr)}),V.querySelectorAll(`[data-unit-scroll]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=V.querySelector(`#${e.dataset.unitScroll}`);t&&t.scrollIntoView({behavior:`smooth`,block:`start`})})});let t=V.querySelector(`#complete-unit-btn`);t&&t.addEventListener(`click`,wr),V.querySelectorAll(`[data-answer-key]`).forEach(e=>{e.addEventListener(`click`,Cr)}),V.querySelectorAll(`[data-retry-question]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.retryQuestion;t&&(delete B.unitResults[t],vr())})}),V.querySelectorAll(`[data-reveal]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.reveal,n=V.querySelector(`[data-flashcard-answer="${t}"]`);n&&(n.classList.toggle(`hidden`),e.textContent=n.classList.contains(`hidden`)?`Ver respuesta`:`Ocultar respuesta`)})}),Xe()}function yr(){B.view=`dashboard`,B.unitView=null,B.unitResults={},B.error=``,B.notice=``,$(),q(B.profile)}async function br(e){let n=(B.dashboard?.units||[]).find(t=>t.id===e);if(n){B.view=`unit`,B.unitResults={},B.error=``,B.notice=``,B.unitView={assignment:n,unit:n.unit,version:null,progress:n.progress,requirements:null,quizPolicy:null,loading:!0},vr();try{let[e,r,i,a]=await Promise.all([t.from(`unit_versions`).select(`content,version`).eq(`id`,n.unit_version_id).maybeSingle(),t.rpc(`app_start_unit`,{p_assignment_id:n.id}),t.rpc(`app_unit_requirements`,{p_assignment_id:n.id}),t.rpc(`app_quiz_policy`)]);if(J(e.error),J(r.error),J(i.error),J(a.error),B.view!==`unit`||B.unitView?.assignment.id!==n.id)return;B.unitView={assignment:n,unit:n.unit,version:e.data,progress:r.data||n.progress,requirements:i.data,quizPolicy:a.data,loading:!1}}catch(e){if(B.view!==`unit`||B.unitView?.assignment.id!==n.id)return;console.error(`open_unit_error`,e?.message||e),U(`No se pudo abrir la unidad. ${e?.message||``}`.trim()),B.unitView={...B.unitView,loading:!1}}vr()}}async function xr(e,n){if(e&&n){B.view=`unit`,B.unitResults={},B.error=``,B.notice=``,B.unitView={preview:!0,assignment:{id:`preview:${e}`,instructions:``},unit:{id:e,title:`Unidad`},version:null,progress:null,requirements:null,quizPolicy:null,loading:!0},vr();try{let[r,i]=await Promise.all([t.from(`unit_versions`).select(`content,version`).eq(`id`,n).maybeSingle(),t.from(`units`).select(`id,title,subject_id,estimated_minutes`).eq(`id`,e).maybeSingle()]);if(J(r.error),J(i.error),B.view!==`unit`||!B.unitView?.preview)return;let a=i.data||{id:e,title:`Unidad`},o=(B.dashboard?.subjects||[]).find(e=>e.id===a.subject_id);B.unitView={preview:!0,assignment:B.unitView.assignment,unit:{...a,subject_name:o?.name||`Materia`},version:r.data,progress:null,requirements:null,quizPolicy:null,loading:!1}}catch(e){if(B.view!==`unit`||!B.unitView?.preview)return;console.error(`unit_preview_error`,e?.message||e),U(`No se pudo abrir la vista previa. ${e?.message||``}`.trim()),B.unitView={...B.unitView,loading:!1}}vr()}}async function Sr(){let e=B.unitView;if(!e||e.loading)return;let{data:n,error:r}=await t.rpc(`app_unit_requirements`,{p_assignment_id:e.assignment.id});r||B.view===`unit`&&B.unitView?.assignment.id===e.assignment.id&&(B.unitView={...B.unitView,requirements:n},vr())}async function Cr(e){let n=e.currentTarget,r=B.unitView;if(!r||r.loading||n.disabled||r.preview)return;let i=n.dataset.answerKind,a=n.dataset.answerKey,o=n.dataset.answerPart||`reto`,s=i===`exercise`||i===`flashcard`?`exercise:${a}`:`quiz:${o}:${a}`;if(!a)return;if(i===`flashcard`){B.error=``,B.notice=``,n.disabled=!0;try{let{data:e,error:i}=await t.rpc(`app_record_exercise_attempt`,{p_assignment_id:r.assignment.id,p_exercise_key:a,p_answer:{text:n.dataset.answerText||`x`},p_duration_ms:null});if(i)throw i;if(B.view!==`unit`||B.unitView?.assignment.id!==r.assignment.id)return;B.unitResults[s]=e,e.progress&&(B.unitView.progress=e.progress)}catch{if(B.view!==`unit`||B.unitView?.assignment.id!==r.assignment.id)return;U(`No se pudo guardar tu respuesta. Revisa la conexión e intenta de nuevo.`)}vr();return}let c=Number(n.dataset.answerIndex);if(!Number.isNaN(c)){B.error=``,B.notice=``,n.disabled=!0;try{let{data:e,error:n}=i===`exercise`?await t.rpc(`app_record_exercise_attempt`,{p_assignment_id:r.assignment.id,p_exercise_key:a,p_answer:{index:c},p_duration_ms:null}):await t.rpc(`app_submit_quiz_answer`,{p_assignment_id:r.assignment.id,p_part:o,p_question_key:a,p_selected_index:c});if(n)throw n;if(B.view!==`unit`||B.unitView?.assignment.id!==r.assignment.id)return;B.unitResults[s]={...e,selected_index:c},e.progress&&(B.unitView.progress=e.progress)}catch{if(B.view!==`unit`||B.unitView?.assignment.id!==r.assignment.id)return;U(`No se pudo guardar tu respuesta. Revisa la conexión e intenta de nuevo.`)}vr(),Sr()}}async function wr(){let e=B.unitView;if(!e||e.loading||e.preview)return;let n=V.querySelector(`#complete-unit-btn`);n&&(n.disabled=!0,n.textContent=`Guardando…`),B.error=``,B.notice=``;let{data:r,error:i}=await t.rpc(`app_complete_unit`,{p_assignment_id:e.assignment.id});i?(U(i.message||`No se pudo completar la unidad. Revisa la conexión e intenta de nuevo.`),vr()):B.view===`unit`&&B.unitView?.assignment.id===e.assignment.id&&(B.unitView.progress=r,W(`Unidad marcada como completada.`),vr())}function Tr(e,t){let n=(B.dashboard?.groups||[]).find(t=>t.id===e),r=new Set((t?.overrides||[]).filter(e=>e.status===`closed`).map(e=>e.student_id));return(n?.students||[]).map(e=>({id:e.id,full_name:e.full_name||`Alumno sin nombre`,student_code:e.student_code||``,selected:!r.has(e.id)}))}function Er({mode:e,unitId:t,versionId:n,groupId:r,assignmentId:i=null}){let a=B.dashboard,o=i?(a?.assignments||[]).find(e=>e.id===i):null,s=r||o?.group_id,c=t||o?.unit_id,l=n||o?.unit_version_id,u=(a?.groups||[]).find(e=>e.id===s);if(!u||!c){U(`No se pudo identificar la unidad o el grupo.`);return}let d=(a?.publishedUnits||[]).find(e=>e.id===c),f=Tr(s,o);B.unitAssign={mode:e,unitId:c,versionId:l||cn(a,c),groupId:s,assignmentId:i,unitTitle:d?.title||`Unidad`,groupName:u.name,students:f,closesAt:o?.closes_at?String(o.closes_at).slice(0,10):``,saving:!1,escHandler:null},kr()}function Dr(){let e=B.unitAssign;if(!e)return``;let t=e.students.filter(e=>e.selected).length,n=t===e.students.length,r=t===0;return`
    <div class="unit-assign-overlay" data-unit-assign-overlay>
      <section class="unit-assign-dialog" role="dialog" aria-modal="true" aria-labelledby="unit-assign-title">
        <button type="button" class="ficha-close" data-unit-assign-close aria-label="Cerrar">✕</button>

        <header class="unit-assign-head">
          <span class="card-label">${e.mode===`activate`?`Activar unidad`:`Alumnos de la unidad`}</span>
          <h2 id="unit-assign-title">${H(e.unitTitle)}</h2>
          <p class="muted">${H(e.groupName)} · elige a qué alumnos se activa esta unidad.</p>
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
                <input type="checkbox" data-unit-assign-student="${H(e.id)}" ${e.selected?`checked`:``}>
                <span class="unit-assign-avatar" aria-hidden="true">${H((e.full_name||`A`).trim().slice(0,1).toUpperCase())}</span>
                <span class="unit-assign-name">
                  <strong>${H(e.full_name)}</strong>
                  <small>${H(e.student_code||`Sin matrícula`)}</small>
                </span>
                <span class="unit-assign-state">${e.selected?`Incluido`:`Excluido`}</span>
              </label>
            `).join(``)}
          </div>
        `:`<p class="ficha-empty">Este grupo todavía no tiene alumnos.</p>`}

        <label class="field unit-assign-date">
          <span>Fecha de cierre (opcional)</span>
          <input type="date" data-unit-assign-closes value="${H(e.closesAt)}">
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
  `}function Or(){let e=document.querySelector(`[data-unit-assign-overlay]`),t=B.unitAssign;if(!e||!t)return;let n=()=>Ar();e.querySelectorAll(`[data-unit-assign-close]`).forEach(e=>{e.addEventListener(`click`,n)}),e.addEventListener(`click`,t=>{t.target===e&&n()}),t.escHandler=Ge(e,n),e.querySelectorAll(`[data-unit-assign-student]`).forEach(e=>{e.addEventListener(`change`,()=>{let n=t.students.find(t=>t.id===e.dataset.unitAssignStudent);n&&(n.selected=e.checked),kr()})}),e.querySelector(`[data-unit-assign-all]`)?.addEventListener(`click`,()=>{t.students.forEach(e=>{e.selected=!0}),kr()}),e.querySelector(`[data-unit-assign-none]`)?.addEventListener(`click`,()=>{t.students.forEach(e=>{e.selected=!1}),kr()});let r=e.querySelector(`[data-unit-assign-closes]`);r&&r.addEventListener(`change`,()=>{t.closesAt=r.value}),e.querySelector(`[data-unit-assign-save]`)?.addEventListener(`click`,e=>{jr(e.currentTarget)})}function kr(){document.querySelectorAll(`[data-unit-assign-overlay]`).forEach(e=>e.remove()),B.unitAssign?.escHandler&&(B.unitAssign.escHandler(),B.unitAssign.escHandler=null);let e=Dr();e?(document.body.insertAdjacentHTML(`beforeend`,e),document.body.classList.add(`unit-assign-open`),Or(),requestAnimationFrame(()=>{document.querySelector(`[data-unit-assign-close]`)?.focus()})):document.body.classList.remove(`unit-assign-open`)}function Ar(){B.unitAssign?.escHandler&&B.unitAssign.escHandler(),B.unitAssign=null,document.querySelectorAll(`[data-unit-assign-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`unit-assign-open`)}async function jr(e){let n=B.unitAssign;if(!n||n.saving)return;let r=n.students.filter(e=>e.selected);if(!r.length)return;let i=document.querySelector(`[data-unit-assign-error]`),a=()=>{n.saving=!1,e&&(e.disabled=!1,e.textContent=n.mode===`activate`?`Activar para ${r.length} ${r.length===1?`alumno`:`alumnos`}`:`Guardar cambios`)};i&&(i.hidden=!0,i.textContent=``),n.saving=!0,e&&(e.disabled=!0,e.textContent=`Guardando…`);let o=n.closesAt?`${n.closesAt}T23:59:59`:null;try{let e=n.assignmentId;if(n.mode===`activate`){if(!n.versionId)throw Error(`La unidad no tiene una versión publicada.`);let{data:r,error:i}=await t.from(`unit_assignments`).insert({group_id:n.groupId,unit_id:n.unitId,unit_version_id:n.versionId,status:`active`,visible:!0,opens_at:new Date().toISOString(),closes_at:o,created_by:B.profile?.id??null}).select(`id`).single();if(i)throw i;e=r.id}else{let{error:n}=await t.from(`unit_assignments`).update({closes_at:o}).eq(`id`,e);if(n)throw n}let i=n.students.filter(e=>!e.selected);if(i.length){let n=i.map(t=>({assignment_id:e,student_id:t.id,status:`closed`,created_by:B.profile?.id??null})),{error:r}=await t.from(`student_unit_overrides`).upsert(n,{onConflict:`assignment_id,student_id`});if(r)throw r}if(n.mode===`manage`&&r.length){let{error:n}=await t.from(`student_unit_overrides`).update({status:`active`}).eq(`assignment_id`,e).in(`student_id`,r.map(e=>e.id));if(n)throw n}let a=r.length;Ar(),W(n.mode===`activate`?`Unidad activada para ${a} ${a===1?`alumno`:`alumnos`}.`:`Alumnos de la unidad actualizados.`),await q(B.profile)}catch(e){a(),i&&(i.hidden=!1,i.textContent=e?.message||`No se pudo guardar la activación.`)}}function Mr(e){let[t,n]=String(e.dataset.activateUnit||``).split(`:`),r=e.dataset.unitGroup||e.closest(`[data-group-id]`)?.dataset.groupId||B.subjectsGroupId;!t||!n||!r||e.disabled?U(`No se pudo identificar la unidad o el grupo.`):(B.error=``,B.notice=``,Er({mode:`activate`,unitId:t,versionId:n,groupId:r}))}function Nr(e){let t=e.dataset.manageAssignment,n=e.dataset.unitGroup;t&&!e.disabled&&(B.error=``,B.notice=``,Er({mode:`manage`,assignmentId:t,groupId:n}))}async function Pr(e,n){let r=e.dataset.closeAssignment||e.dataset.reopenAssignment;if(!r||e.disabled)return;let i=n===`active`;B.error=``,B.notice=``,e.disabled=!0,e.textContent=i?`Reabriendo…`:`Cerrando…`;try{let{error:e}=await t.from(`unit_assignments`).update({status:n,...i?{closes_at:null,opens_at:new Date().toISOString()}:{}}).eq(`id`,r);if(e)throw e;W(i?`Unidad reabierta. Los alumnos pueden continuar.`:`Unidad cerrada. El progreso de los alumnos se conserva.`),await q(B.profile)}catch(t){U(t?.message||`No se pudo ${i?`reabrir`:`cerrar`} la unidad.`),e.disabled=!1,e.textContent=i?`Reabrir`:`Cerrar`}}function Fr(e){return Array.isArray(e)?e.filter(Boolean).map(Ir).join(`, `):``}function Ir(e){return typeof e==`string`?e:e&&typeof e==`object`&&e.name?e.name:``}function Lr(e){let t=(Array.isArray(e)?e:[]).map(e=>({name:typeof e==`string`?e:e?.name,matches:Array.isArray(e?.matches)?e.matches.map(String):[]})).filter(e=>!!e.name),n={};for(let e of Fe)for(let t of e.tags)n[t]=(n[t]||0)+1;let r=t.map(e=>({...e,weight:e.matches.reduce((e,t)=>e+1/(n[t]||1),0)})).sort((e,t)=>t.weight-e.weight||e.name.localeCompare(t.name)),i=r[0]?.weight||1;return r.map(e=>({name:e.name,matches:e.matches,score:Math.round(e.weight/i*100)}))}function Rr(e){return`<div class="ficha-loading"><span class="spinner" aria-hidden="true"></span><span>${H(e)}</span></div>`}function zr(e,t,n,r,i){return`
    <div class="ficha-stat ${H(r||``)}">
      <span class="ficha-stat-icon" aria-hidden="true">${e}</span>
      <div class="ficha-stat-copy">
        <strong data-ficha-stat="${H(i)}">${H(t)}</strong>
        <small data-ficha-stat-label="${H(i)}">${H(n)}</small>
      </div>
    </div>
  `}function Br(e,{mini:t=!1,hidden:n=!1}={}){let r=Math.max(0,Math.min(100,Math.round(Number(e)||0))),i=2*Math.PI*42,a=i*(1-r/100),o=t?`score-ring`:`ficha-ring`,s=t?`<strong>${r}</strong>`:`<div class="ficha-ring-center"><strong>${r}</strong><small>/100</small></div>`;return`
    <div class="${o} ${Zt(r)}" ${n?`aria-hidden="true"`:`role="img" aria-label="Score general ${r} de 100"`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle class="ring-track" cx="50" cy="50" r="42" />
        <circle class="ring-fill" cx="50" cy="50" r="42" style="--dash:${i.toFixed(2)};--offset:${a.toFixed(2)}" />
      </svg>
      ${s}
    </div>
  `}function Vr(e){return e.length?`
    <div class="ficha-subject-list">
      ${e.map(e=>{let t=e.total?Math.round(e.done/e.total*100):0;return`
          <div class="ficha-subject">
            <div class="ficha-subject-head">
              <strong>${H(e.subject)}</strong>
              <span>${e.done}/${e.total} · ${t}%</span>
            </div>
            <div class="ficha-bar" aria-hidden="true">
              <div class="ficha-bar-fill" style="--bar-color:${H(e.color||`var(--brand)`)};--bar-scale:${(t/100).toFixed(3)}"></div>
            </div>
            <div class="ficha-subject-meta">
              ${e.accuracy==null?`Sin precisión registrada`:`🎯 ${e.accuracy}% precisión`}
              · ${e.done===e.total?`materia completa`:`${e.total-e.done} por completar`}
            </div>
          </div>
        `}).join(``)}
    </div>
  `:`<p class="ficha-empty">Sin avance registrado todavía. Cuando empiece una unidad aparecerá aquí.</p>`}function Hr(e){return e?`
    <article class="ficha-card ficha-focus">
      <span class="card-label">Siguiente paso</span>
      <h3>⏭️ ${H(e)}</h3>
      <p class="card-sub">Recomendación: abrir esta unidad en la siguiente sesión y revisar los ejercicios con menor precisión.</p>
      <span class="ficha-focus-chip">Enfoque sugerido</span>
    </article>
  `:`
      <article class="ficha-card ficha-focus ficha-focus-done">
        <span class="card-label">Siguiente paso</span>
        <h3>🎉 ¡Al día!</h3>
        <p class="card-sub">No le falta ninguna unidad por empezar. Aprovecha para reforzar las materias con menor precisión.</p>
      </article>
    `}function Ur(e){return new Map((e.board||[]).map(e=>[e.id,e.name]))}function Wr(e,t){let n=Array.isArray(t?.units)?t.units:[];if(!n.length)return null;let r=Ur(e),i=new Map((e.board||[]).map(e=>[e.id,e.color||`#5b8cff`])),a=new Map;for(let e of n){let t=e.subject||`unknown`,n=r.get(t)||String(t);a.has(t)||a.set(t,{subject:n,color:i.get(t)||`#5b8cff`,done:0,total:0,accuracySum:0,accuracyCount:0});let o=a.get(t);o.total+=1,(e.status===`completed`||e.status===`mastered`)&&(o.done+=1),e.accuracy!=null&&(o.accuracySum+=Number(e.accuracy),o.accuracyCount+=1)}return[...a.values()].map(e=>({subject:e.subject,color:e.color,done:e.done,total:e.total,accuracy:e.accuracyCount?Math.round(e.accuracySum/e.accuracyCount):null}))}function Gr(e,t){let n=Array.isArray(t?.units)?t.units:[],r=Ur(e);return n.length?`
    <div class="ficha-unit-list">
      ${n.map(e=>{let t=e.status||`not_started`,n=t===`completed`||t===`mastered`?`success`:t===`in_progress`?`pill-blue`:``;return`
          <div class="ficha-unit-row">
            <div class="ficha-unit-main">
              <strong>${H(e.unit||`Unidad`)}</strong>
              <small>${H(r.get(e.subject)||`Materia`)} · ${e.attempts||0} intentos${e.accuracy==null?``:` · 🎯 ${Math.round(e.accuracy)}%`}</small>
            </div>
            <span class="pill ${n}">${H(Se[t]||t)}</span>
            <small class="ficha-unit-when">${e.last?H(X(e.last)):`Sin actividad`}</small>
          </div>
        `}).join(``)}
    </div>
  `:`<p class="ficha-empty">Este alumno no tiene unidades asignadas.</p>`}function Kr(e,t,n){let r=Array.isArray(n?.recent)?n.recent:[],i=(e.overview?.recent||[]).filter(e=>e.student===t.student_code).map(e=>({ts:e.ts,kind:e.kind===`completed`?`unidad`:`ejercicio`,text:e.text,ok:e.ok})),a=[...r,...i].filter(e=>e.ts).sort((e,t)=>new Date(t.ts)-new Date(e.ts)).slice(0,10);return a.length?`
    <div class="ficha-timeline">
      ${a.map(e=>{let t=e.kind===`quiz`?`🧠`:e.kind===`unidad`?`📚`:`✏️`;return`
          <div class="ficha-timeline-item">
            <span class="ficha-timeline-dot ${e.ok?`ok`:`bad`}" aria-hidden="true">${e.ok?`✓`:`✗`}</span>
            <div class="ficha-timeline-copy">
              <strong>${H(e.text)}</strong>
              <small>${H(X(e.ts))}</small>
            </div>
            <span class="ficha-timeline-emoji" aria-hidden="true">${t}</span>
          </div>
        `}).join(``)}
    </div>
  `:`<p class="ficha-empty">Sin actividad registrada todavía.</p>`}function qr(e,t){let n=Array.isArray(t)?t.map(Ir).filter(Boolean):[];return n.length?`
    <div class="ficha-tag-group">
      <span class="card-label">${H(e)}</span>
      <div class="ficha-tags">
        ${n.map(e=>`<span class="ficha-tag">${H(e)}</span>`).join(``)}
      </div>
    </div>
  `:``}function Jr(e){let t=e.personality&&typeof e.personality==`object`?e.personality:null,n=e.aptitude&&typeof e.aptitude==`object`?e.aptitude:null,r=!!t?.completed_at,i=!!n?.completed_at,a=t?.scores||{},o=Array.isArray(n?.career_suggestions)?n.career_suggestions:[],s=Array.isArray(n?.interests)?n.interests:[];return`
    <div class="ficha-test-results">
      <article class="ficha-card">
        <div class="ficha-card-head">
          <div>
            <h3>🧠 Test de personalidad</h3>
            <p class="card-sub">${r?`Respondido ${H(X(t.completed_at))}`:`El alumno todavía no ha respondido este test.`}</p>
          </div>
          <span class="pill ${r?`success`:``}">${r?`Completado`:`Pendiente`}</span>
        </div>
        ${r?`
          <div class="test-score-list">
            ${Object.entries(Me).map(([e,t])=>{let n=Number(a[e]??0);return`
                <div class="test-score">
                  <div class="test-score-head">
                    <span>${t.emoji} ${H(t.label)}</span>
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
            <p class="card-sub">${i?`Respondido ${H(X(n.completed_at))}`:`El alumno todavía no ha respondido este test.`}</p>
          </div>
          <span class="pill ${i?`success`:``}">${i?`Completado`:`Pendiente`}</span>
        </div>
        ${i?`
          ${o.length?`
            <div class="test-career-results">
              ${Lr(o).slice(0,6).map(e=>`
                  <div class="test-career-row">
                    <div>
                      <strong>${H(e.name)}</strong>
                      <small>${e.matches.map(e=>H(e)).join(` · `)||`Coincide con su perfil`}</small>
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
              <div class="ficha-tags">${s.slice(0,12).map(e=>`<span class="ficha-tag">${H(e)}</span>`).join(``)}</div>
            </div>
          `:``}
        `:`<p class="ficha-empty">Cuando lo complete, aquí verás sus intereses y carreras sugeridas.</p>`}
      </article>
    </div>
  `}function Yr(e,t){let n=[[`Carreras sugeridas`,t.career_suggestions],[`Intereses`,t.interests],[`Aptitudes`,t.aptitudes],[`Fortalezas`,t.strengths],[`Áreas a trabajar`,t.weaknesses]].map(([e,t])=>qr(e,t)).filter(Boolean).join(``);return`
    <div class="ficha-profile-summary">
      <div class="ficha-profile-career">
        <span class="card-label">Meta vocacional</span>
        <h3>${H(t.career_choice||`Aún sin definir`)}</h3>
        <p class="card-sub">${t.career_choice?`Carrera objetivo registrada para orientar su ruta.`:`Define la carrera que quiere estudiar para personalizar el acompañamiento.`}</p>
      </div>
      ${n?`<div class="ficha-tag-groups">${n}</div>`:`<p class="ficha-empty">Todavía no hay intereses ni aptitudes registradas.</p>`}
    </div>

    ${Jr(t)}

    <form class="form ficha-profile-form" data-save-profile="${H(e.id)}">
      <div class="ficha-form-grid">
        <label class="field"><span>Carrera que quiere</span><input name="career_choice" value="${H(t.career_choice||``)}" placeholder="ej. Medicina"></label>
        <label class="field"><span>Áreas a trabajar (separadas por coma)</span><input name="weaknesses" value="${H(Fr(t.weaknesses))}" placeholder="organización, ansiedad…"></label>
        <label class="field wide"><span>Notas de orientación vocacional</span><textarea name="vocational_notes" placeholder="Acuerdos, seguimiento y observaciones de orientación…">${H(t.vocational_notes||``)}</textarea></label>
      </div>
      <p class="hint">🔒 Carreras sugeridas, intereses, aptitudes y fortalezas salen de los tests del alumno; no se editan a mano.</p>
      <div class="ficha-form-actions">
        <button class="btn primary" type="submit">Guardar perfil profesional</button>
      </div>
    </form>
  `}function Xr(e){return`
    <div class="ficha-observations-layout">
      <article class="ficha-card">
        <div class="ficha-card-head">
          <div><h3>✍️ Nueva observación</h3><p class="card-sub">Registra acuerdos, avances o situaciones a dar seguimiento.</p></div>
        </div>
        <form class="form" data-add-observation="${H(e.id)}">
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
        <div data-observations-list="${H(e.id)}">${Rr(`Cargando observaciones…`)}</div>
      </article>
    </div>
  `}function Zr(e,t,n=null){let r=e.studentProfiles?.get(t.id)||{},i=Qt(e,t.student_code),a=$t(e,t.student_code),o=(e.overview?.scores?.students||[]).find(e=>e.code===t.student_code)||{},s=n?.stats||{},c=Number(o.score??0),l=Number(s.xp??o.xp??t.stats?.xp_total??0),u=Number(s.streak??t.stats?.current_streak??0),d=Number(s.best??t.stats?.best_streak??0),f=Number(s.units??o.units_done??t.stats?.units_completed??0),p=Number(o.units_total??e.overview?.published_units_total??0),m=s.accuracy??o.accuracy??null,h=Number(o.absences??0),g=s.last||t.stats?.last_activity_date||null,_=(t.full_name||`A`).trim().slice(0,1).toUpperCase(),v=t.status||`active`,y=v===`active`?`Activa`:v===`inactive`?`Inactiva`:v;return`
    <div class="ficha-overlay" data-ficha-overlay>
      <section class="ficha-dialog" role="dialog" aria-modal="true" aria-labelledby="ficha-title" data-ficha-dialog="${H(t.id)}" data-detail-loaded="${n?`1`:`0`}">
        <button type="button" class="ficha-close" data-ficha-close aria-label="Cerrar ficha">✕</button>

        <header class="ficha-hero">
          <div class="ficha-hero-main">
            <div class="ficha-avatar" aria-hidden="true">${H(_)}</div>
            <div class="ficha-identity">
              <span class="ficha-eyebrow">Ficha del alumno</span>
              <h2 id="ficha-title">${H(t.full_name||`Alumno sin nombre`)}</h2>
              <div class="ficha-meta">
                <span class="ficha-chip">🎓 ${H(t.student_code||`—`)}</span>
                <span class="ficha-chip">👥 ${H(t.group_name||`Sin grupo`)}</span>
                <span class="ficha-chip ${v===`active`?`success`:``}">${H(y)}</span>
              </div>
            </div>
          </div>
          <div class="ficha-score">
            ${Br(c)}
            <span>Score general</span>
            <small data-ficha-last>${g?`Última actividad ${H(X(g))}`:`Sin actividad registrada`}</small>
          </div>
        </header>

        <div class="ficha-stat-grid">
          ${zr(`⚡`,l.toLocaleString(`es-MX`),`XP acumulados`,`violet`,`xp`)}
          ${zr(`🔥`,u,d?`Racha actual · récord ${d}`:`Racha actual`,`amber`,`streak`)}
          ${zr(`📚`,p?`${f}/${p}`:f,`Unidades completadas`,`blue`,`units`)}
          ${zr(`🎯`,m==null?`—`:`${Math.round(m)}%`,`Precisión en ejercicios`,`green`,`accuracy`)}
          ${zr(`🗓️`,h,`Faltas registradas`,h?`red`:`green`,`absences`)}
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
                <div data-ficha-subjects>${Vr(i)}</div>
              </article>

              ${Hr(a)}

              <article class="ficha-card ficha-span-2">
                <div class="ficha-card-head">
                  <div><h3>🧩 Unidades asignadas</h3><p class="card-sub">Estatus, intentos y precisión por unidad.</p></div>
                </div>
                <div data-ficha-units>${n?Gr(e,n):Rr(`Cargando unidades…`)}</div>
              </article>

              <article class="ficha-card ficha-span-2">
                <div class="ficha-card-head">
                  <div><h3>🕒 Actividad reciente</h3><p class="card-sub">Últimos ejercicios y quizzes registrados.</p></div>
                </div>
                <div data-ficha-activity>${n?Kr(e,t,n):Rr(`Cargando actividad…`)}</div>
              </article>
            </div>
          </section>

          <section class="ficha-panel hidden" data-ficha-panel="perfil" id="ficha-panel-perfil" role="tabpanel">
            <div data-ficha-profile-panel>${Yr(t,r)}</div>
          </section>

          <section class="ficha-panel hidden" data-ficha-panel="observaciones" id="ficha-panel-observaciones" role="tabpanel">
            ${Xr(t)}
          </section>
        </div>
      </section>
    </div>
  `}function Qr(e,t=`ok`){if(!document.querySelector(`.ficha-dialog`)){t===`error`?U(e):W(e);return}let n=document.querySelector(`[data-ficha-toast]`);n||(n=document.createElement(`div`),n.dataset.fichaToast=``,document.body.appendChild(n)),n.className=`ficha-toast ${t}`,n.textContent=e,clearTimeout(n._hideTimer),n._hideTimer=setTimeout(()=>n.remove(),4200)}function $r(e,t=document){let n=t.querySelector(`[data-save-profile="${e}"]`);n&&n.addEventListener(`submit`,t=>ai(t,e))}function ei(e){let t=document.querySelector(`[data-ficha-overlay]`);if(!t)return;let n=()=>ti();t.querySelectorAll(`[data-ficha-close]`).forEach(e=>{e.addEventListener(`click`,n)}),t.addEventListener(`click`,e=>{e.target===t&&n()}),t.querySelectorAll(`[data-ficha-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.fichaTab;t.querySelectorAll(`[data-ficha-tab]`).forEach(t=>{let n=t===e;t.classList.toggle(`active`,n),t.setAttribute(`aria-selected`,String(n))}),t.querySelectorAll(`[data-ficha-panel]`).forEach(e=>{e.classList.toggle(`hidden`,e.dataset.fichaPanel!==n)})})}),$r(e,t);let r=t.querySelector(`[data-add-observation="${e}"]`);r&&r.addEventListener(`submit`,t=>si(t,e)),B.fichaEscHandler=Ge(t,n),oi(e)}function ti({silent:e=!1}={}){let t=document.querySelector(`[data-ficha-overlay]`);t&&t.remove(),document.querySelectorAll(`[data-ficha-toast]`).forEach(e=>e.remove()),document.body.classList.remove(`ficha-open`),B.fichaEscHandler&&=(B.fichaEscHandler(),null);let n=B.fichaTrigger;B.fichaStudentId=null,B.fichaTrigger=null,!e&&n?.isConnected&&n.focus()}function ni(e,t=null){let n=B.dashboard,r=(n?.students||[]).find(t=>t.id===e);r&&(ti({silent:!0}),B.fichaStudentId=e,B.fichaTrigger=t,document.body.insertAdjacentHTML(`beforeend`,Zr(n,r)),document.body.classList.add(`ficha-open`),ei(e),ii(e),requestAnimationFrame(()=>{document.querySelector(`[data-ficha-close]`)?.focus()}))}function ri(e,t,n){let r=[...document.querySelectorAll(`[data-ficha-dialog]`)].find(e=>e.dataset.fichaDialog===t.id);if(!r)return;let i=n?.stats||{},a=(e.overview?.scores?.students||[]).find(e=>e.code===t.student_code)||{},o=Number(a.units_total??e.overview?.published_units_total??0),s=(e,t)=>{let n=r.querySelector(`[data-ficha-stat="${e}"]`);n&&(n.textContent=t)};s(`xp`,Number(i.xp??a.xp??0).toLocaleString(`es-MX`)),s(`streak`,String(i.streak??0)),i.best!=null&&((e,t)=>{let n=r.querySelector(`[data-ficha-stat-label="${e}"]`);n&&(n.textContent=t)})(`streak`,`Racha actual · récord ${i.best}`),s(`units`,o?`${i.units??0}/${o}`:String(i.units??0)),s(`accuracy`,i.accuracy==null?`—`:`${Math.round(i.accuracy)}%`);let c=r.querySelector(`[data-ficha-last]`);c&&(c.textContent=i.last?`Última actividad ${X(i.last)}`:`Sin actividad registrada`);let l=r.querySelector(`[data-ficha-subjects]`);if(l){let t=Wr(e,n);t&&(l.innerHTML=Vr(t))}let u=r.querySelector(`[data-ficha-units]`);u&&(u.innerHTML=Gr(e,n));let d=r.querySelector(`[data-ficha-activity]`);d&&(d.innerHTML=Kr(e,t,n)),r.dataset.detailLoaded=`1`}async function ii(e){let{data:n,error:r}=await t.rpc(`app_student_detail`,{p_student_id:e}),i=[...document.querySelectorAll(`[data-ficha-dialog]`)].find(t=>t.dataset.fichaDialog===e);if(!i)return;if(r||!n){let e=`No se pudo cargar el detalle: ${r?.message||`error`}`,t=i.querySelector(`[data-ficha-units]`),n=i.querySelector(`[data-ficha-activity]`);t&&(t.innerHTML=`<p class="ficha-empty">${H(e)}</p>`),n&&(n.innerHTML=`<p class="ficha-empty">${H(e)}</p>`);return}let a=(B.dashboard?.students||[]).find(t=>t.id===e);a&&ri(B.dashboard,a,n)}async function ai(e,n){e.preventDefault();let r=e.currentTarget,i=new FormData(r),a=e=>String(e||``).split(`,`).map(e=>e.trim()).filter(Boolean),o=e=>{let t=String(e||``).trim();if(!t)return{};try{let e=JSON.parse(t);return e&&typeof e==`object`?e:{nota:t}}catch{return{nota:t}}},s={student_id:n,career_choice:String(i.get(`career_choice`)||``).trim()||null,weaknesses:a(i.get(`weaknesses`)),vocational_notes:String(i.get(`vocational_notes`)||``).trim()||null,updated_at:new Date().toISOString()};i.has(`career_suggestions`)&&(s.career_suggestions=a(i.get(`career_suggestions`))),i.has(`interests`)&&(s.interests=a(i.get(`interests`))),i.has(`aptitudes`)&&(s.aptitudes=a(i.get(`aptitudes`))),i.has(`strengths`)&&(s.strengths=a(i.get(`strengths`))),i.has(`personality`)&&(s.personality=o(i.get(`personality`))),i.has(`aptitude`)&&(s.aptitude=o(i.get(`aptitude`))),B.error=``,B.notice=``;let c=r.querySelector(`button[type="submit"]`);c&&(c.disabled=!0);let{error:l}=await t.from(`student_profiles`).upsert(s,{onConflict:`student_id`});if(c&&(c.disabled=!1),l){Qr(l?.message||`No se pudo guardar el perfil profesional.`,`error`);return}if(B.dashboard?.studentProfiles){let e=B.dashboard.studentProfiles.get(n)||{};B.dashboard.studentProfiles.set(n,{...e,...s})}let u=document.querySelector(`[data-ficha-profile-panel]`),d=(B.dashboard?.students||[]).find(e=>e.id===n);u&&d&&B.dashboard?.studentProfiles&&(u.innerHTML=Yr(d,B.dashboard.studentProfiles.get(n)||{}),$r(n,u)),Qr(`Perfil profesional guardado.`,`ok`)}async function oi(e){let n=document.querySelector(`[data-observations-list="${e}"]`);if(!n)return;let{data:r,error:i}=await t.from(`observations`).select(`id,category,body,visibility,created_at,author_id`).eq(`student_id`,e).is(`deleted_at`,null).order(`created_at`,{ascending:!1});n.innerHTML=i||!r?.length?i?`<p class="ficha-empty">No se pudieron cargar las observaciones: ${H(i.message||`error`)}</p>`:`<p class="ficha-empty">Sin observaciones todavía. La primera que registres aparecerá aquí.</p>`:`
    <div class="ficha-observation-list">
      ${r.map(e=>`
        <article class="ficha-observation">
          <div class="ficha-observation-head">
            <span class="ficha-chip">${H(e.category||`General`)}</span>
            <span class="ficha-chip ${e.visibility===`family`?`success`:``}">${e.visibility===`family`?`👨‍👩‍👧 Tutor`:`🔒 Interno`}</span>
            <small>${H(X(e.created_at))}</small>
          </div>
          <p>${H(e.body)}</p>
        </article>
      `).join(``)}
    </div>
  `}async function si(e,n){e.preventDefault();let r=e.currentTarget,i=new FormData(r),a=String(i.get(`category`)||``).trim(),o=String(i.get(`body`)||``).trim(),s=String(i.get(`visibility`)||`internal`);if(!o)return;let c=r.querySelector(`button[type="submit"]`);c&&(c.disabled=!0),B.error=``,B.notice=``;let{error:l}=await t.from(`observations`).insert({student_id:n,author_id:B.profile?.id??null,category:a||null,body:o,visibility:s});l?(Qr(l?.message||`No se pudo guardar la observación.`,`error`),c&&(c.disabled=!1)):(r.reset(),c&&(c.disabled=!1),await oi(n),Qr(`Observación guardada.`,`ok`))}async function ci(e){let n=e.dataset.saveGrade,r=e.dataset.student,i=e.closest(`.assessment-box`)?.querySelector(`[data-grade-student="${r}"]`);if(!n||!r||!i||e.disabled)return;let a=i.value.trim(),o=a===``?null:Number(a);if(o!==null&&(Number.isNaN(o)||o<0)){U(`El puntaje debe ser un número válido.`);return}B.error=``,B.notice=``,e.disabled=!0,e.textContent=`…`;let{error:s}=await t.from(`grades`).upsert({assessment_id:n,student_id:r,score:o,status:o===null?`pending`:`recorded`,recorded_by:B.profile?.id??null,recorded_at:new Date().toISOString()},{onConflict:`assessment_id,student_id`});s?(U(s?.message||`No se pudo guardar la calificación.`),e.disabled=!1,e.textContent=`Guardar`):(W(`Calificación guardada.`),e.disabled=!1,e.textContent=`Guardar`)}async function li(e){e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=n.dataset.createAssessment,a=n.dataset.group,o=String(r.get(`name`)||``).trim(),s=String(r.get(`type`)||`other`),c=Number(r.get(`max_score`)||0),l=String(r.get(`assessment_date`)||``).trim()||null,u=String(r.get(`term_id`)||``);if(!o||!c||c<=0||!a){U(`Completa nombre, puntaje máximo y grupo.`);return}if(u||=B.dashboard?.terms?.[0]?.id,!u){U(`No hay un trimestre configurado para esta evaluación.`);return}let d=n.querySelector(`button[type="submit"]`);d&&(d.disabled=!0),B.error=``,B.notice=``;let{error:f}=await t.from(`assessments`).insert({group_id:a,subject_id:i,term_id:u,name:o,type:s,max_score:c,assessment_date:l,created_by:B.profile?.id??null});f?(U(f?.message?.includes(`duplicate`)||f?.code===`23505`?`Ya existe una evaluación con ese nombre en la materia.`:f?.message||`No se pudo crear la evaluación.`),d&&(d.disabled=!1)):(W(`Evaluación creada. Ahora puedes calificar a cada alumno.`),await q(B.profile))}async function ui(e){e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=String(r.get(`group_id`)||``),a=String(r.get(`subject_id`)||``),o=String(r.get(`unit_id`)||``).trim(),s=String(r.get(`title`)||``).trim(),c=String(r.get(`instructions`)||``).trim(),l=String(r.get(`task_type`)||`project`),u=Number(r.get(`max_score`)||0),d=String(r.get(`due_at`)||``).trim();if(!i||!a||!s||!u||u<=0){U(`Completa grupo, materia, título y puntaje máximo.`);return}let f=n.querySelector(`button[type="submit"]`);f&&(f.disabled=!0,f.textContent=`Creando…`),B.error=``,B.notice=``;let{error:p}=await t.from(`tasks`).insert({group_id:i,subject_id:a,unit_id:o||null,title:s,instructions:c||null,task_type:l,due_at:d?new Date(d).toISOString():null,max_score:u,created_by:B.profile?.id??null});p?(U(p?.message||`No se pudo crear la tarea.`),f&&(f.disabled=!1,f.textContent=`Crear tarea`)):(W(`Tarea creada. Ya puedes registrar entregas y calificaciones.`),await di(),await fi().catch(()=>{}),$())}async function di(){let{data:e,error:n}=await t.rpc(`app_staff_tasks`);if(n)throw n;B.dashboard&&(B.dashboard.tasks=(e||{}).tasks||[])}async function fi(){let{data:e,error:n}=await t.rpc(`app_activity_log`,{p_limit:80});if(n)throw n;B.dashboard&&(B.dashboard.activity=(e||{}).entries||[])}async function pi(e){let n=e.closest(`[data-task-row]`);if(!n)return;let r=n.dataset.taskId,i=n.dataset.studentId,a=n.dataset.status||`pending`,o=n.querySelector(`[data-task-score]`),s=String(o?.value||``).trim(),c=s===``?null:Number(s),l=Number(o?.max||0);if(c!==null&&Number.isNaN(c)){U(`El puntaje debe ser un número.`);return}if(c!==null&&l&&c>l){U(`El puntaje no puede superar ${l}.`);return}e.disabled=!0;let u=e.textContent;e.textContent=`…`,B.error=``,B.notice=``;let d=a===`pending`?null:new Date().toISOString(),{error:f}=await t.from(`task_submissions`).upsert({task_id:r,student_id:i,status:a,score:c,submitted_at:d,recorded_by:B.profile?.id??null,updated_at:new Date().toISOString()},{onConflict:`task_id,student_id`});if(f){U(f?.message||`No se pudo guardar la entrega.`),e.disabled=!1,e.textContent=u;return}let p=(B.dashboard?.tasks||[]).find(e=>e.id===r);if(p){let e=(p.submissions||[]).find(e=>e.student_id===i);e&&(e.status=a,e.score=c,e.submitted_at=d,e.updated_at=new Date().toISOString());let t=(p.submissions||[]).filter(e=>e.status===`submitted`||e.status===`late`).length,n=V.querySelector(`[data-task-count="${r}"]`);n&&(n.textContent=`${t}/${(p.submissions||[]).length} entregadas`)}await fi().catch(()=>{}),e.disabled=!1,e.textContent=`✓ Guardado`,window.setTimeout(()=>{e.textContent=u},1600)}function mi(e){let t=B.dashboard;if(!t)return[];let n=(t.groups||[]).find(t=>t.id===e);return Array.isArray(n?.students)&&n.students.length?n.students:(t.students||[]).filter(t=>t.group_id===e)}async function hi(e,n){let r=V.querySelector(`[data-history-box="${e}"]`);if(!r)return;if(!r.classList.contains(`hidden`)){r.classList.add(`hidden`),n.textContent=`Ver historial`;return}r.classList.remove(`hidden`),n.textContent=`Ocultar historial`,r.innerHTML=`<div class="spinner" aria-hidden="true"></div>`;let i=mi(e),{data:a,error:o}=await t.from(`attendance_sessions`).select(`id,session_date`).eq(`group_id`,e).order(`session_date`,{ascending:!1}).limit(12);if(o||!a?.length){r.innerHTML=`<p class="empty-state">Todavía no hay sesiones de asistencia registradas.</p>`;return}let s=a.map(e=>e.id),{data:c,error:l}=await t.from(`attendance`).select(`session_id,student_id,status`).in(`session_id`,s);if(l){r.innerHTML=`<p class="empty-state">No se pudo cargar el historial.</p>`;return}let u={present:`✅`,late:`⏰`,excused:`✳️`,absent:`❌`},d=new Map;for(let e of i)d.set(e.id,{name:e.full_name,code:e.student_code,cells:new Map,absences:0});for(let e of c||[]){let t=d.get(e.student_id);t&&(t.cells.set(e.session_id,e.status),e.status===`absent`&&(t.absences+=1))}r.innerHTML=`
    <table class="attendance-history-table">
      <thead>
        <tr>
          <th>Alumno</th>
          ${a.map(e=>`<th>${H(Y(String(e.session_date).slice(0,10)))}</th>`).join(``)}
          <th>Faltas</th>
        </tr>
      </thead>
      <tbody>
        ${[...d.values()].map(e=>`
          <tr>
            <td><strong>${H(e.name)}</strong><div class="muted"><small>${H(e.code)}</small></div></td>
            ${a.map(t=>`<td>${u[e.cells.get(t.id)]||`·`}</td>`).join(``)}
            <td>${e.absences}</td>
          </tr>
        `).join(``)}
      </tbody>
    </table>
    <p class="muted"><small>✅ presente · ⏰ tarde · ✳️ justificado · ❌ falta · · sin registro</small></p>
  `}function $(){ti({silent:!0}),er({silent:!0}),Ar(),Tn(),V.innerHTML=sr(B.profile),V.querySelector(`#logout-btn`).addEventListener(`click`,Ki);let e=(e={})=>M(V,{onClose:()=>{$(),q(B.profile)},...e});V.querySelectorAll(`[data-open-final-exam]`).forEach(t=>{t.addEventListener(`click`,()=>e())}),V.querySelectorAll(`[data-resume-final-exam]`).forEach(t=>{t.addEventListener(`click`,()=>e({resume:!0}))}),V.querySelectorAll(`[data-preview-final-exam]`).forEach(e=>{e.addEventListener(`click`,()=>{M(V,{preview:!0,onClose:$})})}),V.querySelectorAll(`[data-exam-passing]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.examPassing);Number.isFinite(t)&&(B.examPassingScore=t,$())})}),V.querySelectorAll(`[data-exam-scope]`).forEach(e=>{e.addEventListener(`click`,()=>{B.examScope=e.dataset.examScope===`group`?`group`:`all`,B.examScope===`all`&&(B.examScopeGroup=``),$()})}),V.querySelectorAll(`[data-exam-group-scope]`).forEach(e=>{e.addEventListener(`change`,()=>{B.examScopeGroup=e.value,$()})}),V.querySelectorAll(`[data-exam-cohort]`).forEach(e=>{e.addEventListener(`click`,()=>{B.examTopicCohort=e.dataset.examCohort,$()})}),V.querySelectorAll(`[data-exam-status]`).forEach(e=>{e.addEventListener(`click`,()=>{B.examStatusFilter=e.dataset.examStatus,$()})}),V.querySelectorAll(`[data-exam-student-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.examStudentToggle;B.examExpandedStudent=B.examExpandedStudent===t?``:t,$()})}),V.querySelectorAll(`[data-exam-subject-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{B.examSubjectOpen=B.examSubjectOpen===e.dataset.examSubjectToggle?``:e.dataset.examSubjectToggle,$()})}),V.querySelectorAll(`[data-exam-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.examToggle;B.examOpen=B.examOpen===t?``:t,$()})}),V.querySelectorAll(`[data-exam-rules-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.examRulesToggle;B.examRulesOpen=B.examRulesOpen===t?``:t,$()})}),V.querySelectorAll(`[data-open-unit]`).forEach(e=>{e.addEventListener(`click`,()=>br(e.dataset.openUnit))}),V.querySelectorAll(`[data-preview-unit]`).forEach(e=>{e.addEventListener(`click`,()=>{let[t,n]=String(e.dataset.previewUnit).split(`:`);xr(t,n)})}),V.querySelectorAll(`[data-subject-filter]`).forEach(e=>{e.addEventListener(`click`,()=>{B.subjectFilter=e.dataset.subjectFilter||`all`,$()})}),V.querySelectorAll(`[data-consent-ack]`).forEach(e=>{e.addEventListener(`change`,()=>{V.querySelectorAll(`[data-consent-student]`).forEach(t=>{t.disabled=!e.checked})})}),V.querySelectorAll(`[data-consent-student]`).forEach(e=>{e.addEventListener(`click`,()=>Wi(e.dataset.consentStudent,e))}),V.querySelectorAll(`[data-revoke-consent]`).forEach(e=>{e.addEventListener(`click`,()=>{Gi(e.dataset.revokeConsent,e.dataset.revokeName||``,e)})}),V.querySelectorAll(`[data-invite-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=V.querySelector(`[data-invite-form="${e.dataset.inviteToggle}"]`);t&&t.classList.toggle(`hidden`)})}),V.querySelectorAll(`[data-invite-cancel]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=V.querySelector(`[data-invite-form="${e.dataset.inviteCancel}"]`);t&&t.classList.add(`hidden`)})}),V.querySelectorAll(`[data-invite-form]`).forEach(e=>{e.addEventListener(`submit`,Ui)}),V.querySelectorAll(`[data-staff-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{B.staffTab=e.dataset.staffTab,B.error=``,B.notice=``,xt(_t[B.staffTab]||B.staffTab),$(),B.staffTab===`examen`&&Tt().then(()=>{B.staffTab===`examen`&&$()}),B.staffTab===`dashboard`&&Et().then(()=>{B.staffTab===`dashboard`&&$()})})}),V.querySelectorAll(`[data-pagination]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.page);!Number.isFinite(t)||t<1||(e.dataset.pagination===`payments`&&(B.paymentsPage=t),$(),V.querySelector(`[data-pagination]`)?.scrollIntoView({block:`nearest`}))})}),V.querySelectorAll(`[data-ficha-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>ni(e.dataset.fichaToggle,e))}),V.querySelectorAll(`[data-toggle-grades]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=V.querySelector(`[data-grades-editor="${e.dataset.toggleGrades}"]`);t&&t.classList.toggle(`hidden`)})}),V.querySelectorAll(`[data-save-grade]`).forEach(e=>{e.addEventListener(`click`,()=>ci(e))}),V.querySelectorAll(`[data-create-assessment]`).forEach(e=>{e.addEventListener(`submit`,li)}),V.querySelectorAll(`[data-history-open]`).forEach(e=>{e.addEventListener(`click`,()=>hi(e.dataset.historyOpen,e))});let t=V.querySelector(`#create-teacher-form`);t&&t.addEventListener(`submit`,wi);let n=V.querySelector(`#create-group-form`);n&&n.addEventListener(`submit`,gi),V.querySelectorAll(`[data-group-schedule-form]`).forEach(e=>{e.addEventListener(`submit`,t=>bi(t,e.dataset.groupScheduleForm))}),V.querySelectorAll(`[data-group-data-form]`).forEach(e=>{e.addEventListener(`submit`,t=>yi(t,e.dataset.groupDataForm))}),V.querySelectorAll(`[data-students-filter]`).forEach(e=>{e.addEventListener(`click`,()=>{B.studentsGroupFilter=e.dataset.studentsFilter,$()})}),V.querySelectorAll(`[data-group-add-student-form]`).forEach(e=>{e.addEventListener(`submit`,t=>_i(t,e.dataset.groupAddStudentForm))}),V.querySelectorAll(`[data-group-remove-student]`).forEach(e=>{e.addEventListener(`click`,()=>vi(e))}),V.querySelectorAll(`[data-toggle-group-exam]`).forEach(e=>{e.addEventListener(`click`,()=>xi(e))}),V.querySelectorAll(`[data-save-group-attempts]`).forEach(e=>{e.addEventListener(`click`,()=>Ci(e))}),V.querySelector(`[data-save-global-attempts]`)?.addEventListener(`click`,e=>{Si(e.currentTarget)}),V.querySelectorAll(`[data-invite-student-form]`).forEach(e=>{e.addEventListener(`submit`,t=>{Pi(t,e.querySelector(`[data-invite-groups]`)?.value||e.dataset.inviteGroupDefault||``)})}),V.querySelectorAll(`[data-copy-invitation]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=e.closest(`[data-student-invitation]`)?.querySelector(`[data-invitation-url]`);if(t)try{await navigator.clipboard.writeText(t.value),e.textContent=`Copiado ✓`,setTimeout(()=>{e.textContent=`Copiar enlace`},2e3)}catch{t.select(),e.textContent=`Copia manual`}})}),V.querySelectorAll(`[data-dismiss-invitation]`).forEach(e=>{e.addEventListener(`click`,()=>{B.studentInvitation=null,$()})}),V.querySelectorAll(`[data-reset-student]`).forEach(e=>{e.addEventListener(`click`,()=>Ti(e.dataset.resetStudent,e))}),V.querySelectorAll(`[data-reissue-invite]`).forEach(e=>{e.addEventListener(`click`,()=>Fi(e.dataset.reissueInvite,e))}),V.querySelectorAll(`[data-toggle-user]`).forEach(e=>{e.addEventListener(`click`,()=>Ei(e))}),V.querySelectorAll(`[data-ban-account]`).forEach(e=>{e.addEventListener(`click`,()=>Di(e))}),V.querySelectorAll(`[data-save-setting]`).forEach(e=>{e.addEventListener(`click`,()=>Oi(e.dataset.saveSetting,e))}),V.querySelectorAll(`[data-resolve-request]`).forEach(e=>{e.addEventListener(`click`,()=>Rt(e))}),V.querySelectorAll(`[data-create-student-group]`).forEach(e=>{e.addEventListener(`submit`,t=>ji(t,e.dataset.createStudentGroup))}),V.querySelectorAll(`[data-password-checklist]`).forEach(e=>{let t=e.closest(`form`)?.querySelector(`input[name="password"]`);if(!t)return;let n=()=>{let n=String(t.value||``),r={length:n.length>=12,upper:/[A-Z]/.test(n),lower:/[a-z]/.test(n),number:/\d/.test(n)};e.querySelectorAll(`[data-req]`).forEach(e=>{e.classList.toggle(`ok`,!!r[e.dataset.req])})};t.addEventListener(`input`,n),n()});let r=V.querySelector(`#admin-create-student-form`);r&&r.addEventListener(`submit`,e=>{ji(e,r.querySelector(`[data-admin-groups]`)?.value)}),V.querySelectorAll(`[data-advise-student]`).forEach(e=>{e.addEventListener(`click`,()=>Ii(e.dataset.adviseStudent))}),V.querySelectorAll(`[data-attendance-open]`).forEach(e=>{e.addEventListener(`click`,()=>Ri(e.dataset.attendanceOpen))}),V.querySelectorAll(`[data-attendance-close]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=V.querySelector(`[data-attendance-area="${e.dataset.attendanceClose}"]`);t&&t.classList.add(`hidden`),e.style.display=`none`;let n=V.querySelector(`[data-attendance-open="${e.dataset.attendanceClose}"]`);n&&(n.style.display=``)})}),V.querySelectorAll(`[data-student-detail]`).forEach(e=>{e.addEventListener(`click`,()=>ni(e.dataset.studentDetail,e))}),V.querySelectorAll(`[data-start-test]`).forEach(e=>{e.addEventListener(`click`,()=>$n(e.dataset.startTest))}),V.querySelectorAll(`[data-activate-unit]`).forEach(e=>{e.addEventListener(`click`,()=>Mr(e))}),V.querySelectorAll(`[data-manage-assignment]`).forEach(e=>{e.addEventListener(`click`,()=>Nr(e))}),V.querySelectorAll(`[data-open-pay-dialog]`).forEach(e=>{e.addEventListener(`click`,()=>Cn(e.dataset.openPayDialog,e.dataset.payMode||`payment`))}),V.querySelectorAll(`[data-void-payment]`).forEach(e=>{e.addEventListener(`click`,()=>En(e))}),V.querySelectorAll(`[data-receipt-payment]`).forEach(e=>{e.addEventListener(`click`,()=>Dn(e.dataset.receiptPayment))});let i=V.querySelector(`[data-subjects-group]`);i&&i.addEventListener(`change`,()=>{B.subjectsGroupId=i.value,$()}),V.querySelectorAll(`[data-close-assignment]`).forEach(e=>{e.addEventListener(`click`,()=>Pr(e,`closed`))}),V.querySelectorAll(`[data-reopen-assignment]`).forEach(e=>{e.addEventListener(`click`,()=>Pr(e,`active`))});let a=V.querySelector(`#sidebar-toggle`);a&&a.addEventListener(`click`,()=>{B.sidebarCollapsed=!B.sidebarCollapsed,localStorage.setItem(`ecoems_sidebar`,B.sidebarCollapsed?`collapsed`:`open`);let e=V.querySelector(`.staff-app`);e&&e.classList.toggle(`collapsed`,B.sidebarCollapsed);let t=!B.sidebarCollapsed;a.setAttribute(`aria-expanded`,String(t)),a.title=t?`Ocultar menú`:`Mostrar menú`;let n=a.querySelector(`.nav-emoji`),r=a.querySelector(`.nav-text`);n&&(n.textContent=t?`«`:`»`),r&&(r.textContent=t?`Ocultar menú`:`Mostrar menú`)}),V.querySelectorAll(`[data-subject-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.subjectToggle;Ve(t);let n=e.closest(`.board-subject`);if(!n)return;let r=B.collapsedSubjects.has(t);n.classList.toggle(`collapsed`,r),e.setAttribute(`aria-expanded`,String(!r))})}),V.querySelectorAll(`[data-activity-filter]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.activityFilter;V.querySelectorAll(`[data-activity-filter]`).forEach(t=>{t.classList.toggle(`active`,t===e)}),V.querySelectorAll(`[data-activity-kind]`).forEach(e=>{e.classList.toggle(`hidden`,t!==`todo`&&e.dataset.activityKind!==t)})})});let o=V.querySelector(`#create-task-form`);o&&o.addEventListener(`submit`,ui),V.querySelectorAll(`[data-task-status]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.closest(`[data-task-row]`);t&&(t.dataset.status=e.dataset.taskStatus,t.querySelectorAll(`[data-task-status]`).forEach(t=>{t.classList.toggle(`active`,t===e)}))})}),V.querySelectorAll(`[data-save-task-submission]`).forEach(e=>{e.addEventListener(`click`,()=>pi(e))}),Xe(),B.staffTab===`asistencia`&&dn()}async function gi(e){e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=String(r.get(`name`)||``).trim(),a=String(r.get(`level`)||``).trim(),o=String(r.get(`teacher_id`)||``).trim(),s=B.dashboard?.activeYear?.id||B.dashboard?.year?.id;if(!i||!o||!s){U(`Completa el nombre, el profesor y asegúrate de tener un año escolar activo.`);return}let c=n.querySelector(`button[type="submit"]`);c&&(c.disabled=!0,c.textContent=`Creando…`),B.error=``,B.notice=``;try{let{error:e}=await t.from(`groups`).insert({academic_year_id:s,name:i,level:a||null,teacher_id:o,active:!0});if(e)throw e;W(`Grupo ${i} creado. Ahora puedes configurar su horario.`),n.reset(),await q(B.profile)}catch(e){U(e?.message||`No se pudo crear el grupo.`),c&&(c.disabled=!1,c.textContent=`Crear grupo`)}}async function _i(e,n){e.preventDefault();let r=e.currentTarget,i=String(r.querySelector(`select[name="student_id"]`)?.value||``).trim();if(!i){U(`Selecciona un alumno para asignar al grupo.`);return}let a=r.querySelector(`button[type="submit"]`);a&&(a.disabled=!0,a.textContent=`Asignando…`),B.error=``,B.notice=``;try{let{error:e}=await t.rpc(`app_group_assign_student`,{p_group_id:n,p_student_id:i});if(e)throw e;W(`Alumno asignado al grupo.`),await q(B.profile)}catch(e){U(e?.message||`No se pudo asignar al alumno.`),a&&(a.disabled=!1,a.textContent=`Asignar`)}}async function vi(e){let n=e.dataset.groupRemoveStudent,r=e.dataset.groupRemoveName||`el alumno`,i=e.dataset.groupRemoveGroup||`este grupo`;if(n&&!e.disabled&&window.confirm(`¿Quitar a ${r} de ${i}? Quedará sin grupo y podrás asignarlo a otro desde aquí.`)){B.error=``,B.notice=``,e.disabled=!0,e.textContent=`Quitando…`;try{let{error:e}=await t.rpc(`app_group_unassign_student`,{p_student_id:n});if(e)throw e;W(`${r} quedó sin grupo.`),await q(B.profile)}catch(t){U(t?.message||`No se pudo quitar al alumno del grupo.`),e.disabled=!1,e.textContent=`Quitar`}}}async function yi(e,n){e.preventDefault();let r=e.currentTarget,i=String(r.querySelector(`input[name="name"]`)?.value||``).trim(),a=String(r.querySelector(`input[name="level"]`)?.value||``).trim();if(!i){U(`El nombre del grupo no puede quedar vacío.`);return}let o=r.querySelector(`button[type="submit"]`);o&&(o.disabled=!0,o.textContent=`Guardando…`),B.error=``,B.notice=``;try{let{error:e}=await t.rpc(`app_update_group`,{p_group_id:n,p_name:i,p_level:a||null});if(e)throw e;W(`Grupo ${i} actualizado.`),await q(B.profile)}catch(e){U(e?.message||`No se pudo actualizar el grupo.`),o&&(o.disabled=!1,o.textContent=`Guardar datos`)}}async function bi(e,n){e.preventDefault();let r=e.currentTarget,i=[...r.querySelectorAll(`input[name="days"]:checked`)].map(e=>Number(e.value)).sort((e,t)=>e-t),a=r.querySelector(`input[name="start"]`)?.value||null,o=r.querySelector(`input[name="end"]`)?.value||null,s=r.querySelector(`button[type="submit"]`);s&&(s.disabled=!0,s.textContent=`Guardando…`),B.error=``,B.notice=``;try{let{error:e}=await t.rpc(`app_set_group_schedule`,{p_group_id:n,p_schedule_days:i,p_schedule_start:a,p_schedule_end:o});if(e)throw e;W(`Horario del grupo guardado.`),await q(B.profile)}catch(e){U(e?.message||`No se pudo guardar el horario.`),s&&(s.disabled=!1,s.textContent=`Guardar horario`)}}async function xi(e){let n=e.dataset.toggleGroupExam,r=e.dataset.enabled!==`1`;if(n&&!e.disabled){B.error=``,B.notice=``,e.disabled=!0,e.textContent=`Guardando…`;try{let{error:e}=await t.rpc(`app_upsert_group_exam_config`,{p_group_id:n,p_exam_enabled:r});if(e)throw e;W(r?`Examen activado para este grupo.`:`Examen desactivado para este grupo.`),await q(B.profile)}catch(t){U(t?.message||`No se pudo actualizar el examen del grupo.`),e.disabled=!1,e.textContent=r?`Activar para este grupo`:`Desactivar para este grupo`}}}async function Si(e){let n=V.querySelector(`[data-global-attempts-value]`);if(!n||e.disabled)return;let r=Number(n.value);if(!Number.isInteger(r)||r<0||r>999)U(`Los intentos deben ser un número entero entre 0 (ilimitado) y 999.`);else{B.error=``,B.notice=``,e.disabled=!0,e.textContent=`Guardando…`;try{let{error:e}=await t.rpc(`app_set_final_exam_max_attempts`,{p_max_attempts:r});if(e)throw e;W(r?`Límite global guardado: ${r} intentos.`:`Límite global guardado: ilimitado.`),await q(B.profile)}catch(t){U(t?.message||`No se pudo guardar el límite global de intentos.`),e.disabled=!1,e.textContent=`Guardar límite global`}}}async function Ci(e){let n=e.dataset.saveGroupAttempts,r=V.querySelector(`[data-group-attempts-value="${n}"]`);if(!n||!r||e.disabled)return;let i=Number(r.value);if(!Number.isInteger(i)||i<0||i>999)U(`Los intentos deben ser un número entero entre 0 (ilimitado) y 999.`);else{B.error=``,B.notice=``,e.disabled=!0,e.textContent=`Guardando…`;try{let{error:e}=await t.rpc(`app_set_group_exam_attempts`,{p_group_id:n,p_max_attempts:i});if(e)throw e;W(i?`Intentos del grupo guardados: ${i}.`:`Intentos del grupo guardados: ilimitados.`),await q(B.profile)}catch(t){U(t?.message||`No se pudieron guardar los intentos del grupo.`),e.disabled=!1,e.textContent=`Guardar intentos`}}}async function wi(e){e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=String(r.get(`full_name`)||``).trim(),a=String(r.get(`email`)||``).trim().toLowerCase(),o=String(r.get(`password`)||``);if(!i||!a||o.length<12||!/[a-z]/.test(o)||!/[A-Z]/.test(o)||!/\d/.test(o)){U(`Completa los datos: nombre, correo y contraseña de al menos 12 caracteres con mayúscula, minúscula y número.`);return}let s=n.querySelector(`button[type="submit"]`);s.disabled=!0,s.textContent=`Creando…`,B.error=``,B.notice=``;try{let{data:e,error:r}=await t.functions.invoke(`admin-create-teacher`,{body:{full_name:i,email:a,password:o}});if(r)throw r;if(!e?.ok)throw Error(e?.error||`No se pudo crear el profesor`);W(`Profesor ${e.profile.full_name} creado. Entrégale el correo y la contraseña.`),n.reset(),await q(B.profile)}catch(e){U(e?.message||`No se pudo crear el profesor.`),s.disabled=!1,s.textContent=`Crear profesor`}}async function Ti(e,n){if(e&&!n.disabled){B.error=``,B.notice=``,n.disabled=!0,n.textContent=`Generando…`;try{let{data:r,error:i}=await t.functions.invoke(`admin-reset-student-password`,{body:{student_id:e}});if(i)throw i;if(!r?.temporary_password)throw Error(r?.error||`No se pudo restablecer la contraseña`);W(`Contraseña temporal de ${n.dataset.studentName||r.username||`el alumno`} (${r.username}): ${r.temporary_password}. Entrégala una sola vez.`),n.disabled=!1,n.textContent=`Nueva contraseña`}catch(e){U(e?.message||`No se pudo restablecer la contraseña.`),n.disabled=!1,n.textContent=`Nueva contraseña`}}}async function Ei(e){let n=e.dataset.toggleUser,r=e.dataset.active===`1`;if(!n||e.disabled)return;let i=e.closest(`li`)?.querySelector(`strong`)?.textContent||`usuario`;if((r||window.confirm(`¿Activar la cuenta de ${i}?`))&&(!r||window.confirm(`¿Desactivar la cuenta de ${i}? Perderá el acceso de inmediato.`))){B.error=``,B.notice=``,e.disabled=!0;try{let{data:e,error:a}=await t.functions.invoke(`deactivate-user`,{body:{user_id:n,active:!r}});if(a)throw a;if(!e?.ok)throw Error(e?.error||`No se pudo actualizar la cuenta`);W(`Cuenta de ${i} ${e.active?`activada`:`desactivada`}.`),await q(B.profile)}catch(t){U(t?.message||`No se pudo actualizar la cuenta.`),e.disabled=!1}}}async function Di(e){let n=e.dataset.banAccount,r=e.dataset.ban===`1`;if(!n||e.disabled)return;let i=e.closest(`li`)?.querySelector(`strong`)?.textContent||`la cuenta`;if(window.confirm(r?`¿Bloquear ${i}? No podrá iniciar sesión con esa cuenta.`:`¿Desbloquear ${i}? Volverá a poder iniciar sesión (seguirá sin ver contenido hasta que se vincule).`)){B.error=``,B.notice=``,e.disabled=!0;try{let{data:e,error:a}=await t.rpc(`app_ban_account`,{p_user_id:n,p_ban:r});if(a)throw a;if(!e?.ok)throw Error(e?.error||`No se pudo actualizar la cuenta`);W(`Cuenta ${i} ${r?`bloqueada`:`desbloqueada`}.`),await q(B.profile)}catch(t){U(t?.message||`No se pudo actualizar la cuenta.`),e.disabled=!1}}}async function Oi(e,n){let r=V.querySelector(`[data-setting-value="${e}"]`);if(!r||n.disabled)return;let i;try{i=JSON.parse(r.value)}catch{U(`El valor de ${e} debe ser JSON válido.`);return}B.error=``,B.notice=``,n.disabled=!0,n.textContent=`Guardando…`;try{let{error:r}=await t.from(`settings`).upsert({key:e,value:i,updated_by:B.profile?.id??null});if(r)throw r;W(`Configuración ${e} guardada.`),n.disabled=!1,n.textContent=`Guardar`}catch(t){U(t?.message||`No se pudo guardar ${e}.`),n.disabled=!1,n.textContent=`Guardar`}}function ki(){return`
    <ul class="password-checklist" data-password-checklist aria-label="Requisitos de la contraseña">
      <li data-req="length">Mínimo 12 caracteres</li>
      <li data-req="upper">Una mayúscula</li>
      <li data-req="lower">Una minúscula</li>
      <li data-req="number">Un número</li>
    </ul>
  `}function Ai(e,t){let n=e.querySelector(`[data-create-result]`);n&&(n.innerHTML=`
      <div class="answer-box incorrect">
        <strong>No se pudo dar de alta</strong>
        <p>${H(t)}</p>
      </div>
    `,n.scrollIntoView({behavior:`smooth`,block:`nearest`}))}async function ji(e,n){e.preventDefault();let r=e.currentTarget,i=new FormData(r),a=String(i.get(`full_name`)||``).trim(),o=String(i.get(`username`)||``).trim().toLowerCase(),s=String(i.get(`password`)||``),c=String(i.get(`student_code`)||``).trim().toUpperCase(),l=r.querySelector(`[data-create-student-group-select]`)?.value||n;if(!l){let e=`Selecciona un grupo para el alumno. Si no tienes grupos, crea uno primero.`;Ai(r,e),U(e);return}if(!a){let e=`Escribe el nombre completo del alumno.`;Ai(r,e),U(e);return}if(s.length<12||!/[a-z]/.test(s)||!/[A-Z]/.test(s)||!/\d/.test(s)){let e=`La contraseña temporal debe tener 12+ caracteres con mayúscula, minúscula y número. El usuario se genera del nombre si lo dejas vacío.`;Ai(r,e),U(e);return}let u=r.querySelector(`button[type="submit"]`);u&&(u.disabled=!0,u.textContent=`Dando de alta…`),B.error=``,B.notice=``;try{let e=r.querySelector(`[data-create-result]`),{data:n,error:i}=await t.functions.invoke(`admin-create-student`,{body:{full_name:a,username:o||null,password:s,group_id:l,student_code:c||null}});if(i)throw i;if(!n?.ok)throw Error(n?.error||`No se pudo dar de alta al alumno`);e&&(e.innerHTML=`
        <div class="answer-box correct">
          <strong>Alumno dado de alta</strong>
          <p>Usuario: <b>${H(n.access.username)}</b><br>
          Contraseña temporal: <b>${H(s)}</b><br>
          <small>Entrégaselas una vez. En su primer ingreso, el alumno deberá crear su propia contraseña.</small></p>
        </div>
      `),W(`Alumno ${n.student?.student_code||o} dado de alta en el grupo.`),r.reset(),await q(B.profile)}catch(e){let t=e?.message||`No se pudo dar de alta al alumno.`;Ai(r,t),U(t),u&&(u.disabled=!1,u.textContent=`Dar de alta`)}}function Mi(e){let t=new URL(window.location.href);return t.search=``,t.hash=``,t.searchParams.set(`link_token`,e),t.toString()}function Ni(e){let t=new Date(e||``);return Number.isNaN(t.getTime())?``:t.toLocaleString(`es-MX`,{dateStyle:`medium`,timeStyle:`short`})}async function Pi(e,n){e.preventDefault();let r=e.currentTarget,i=new FormData(r),a=String(i.get(`full_name`)||``).trim(),o=String(i.get(`username`)||``).trim().toLowerCase(),s=String(i.get(`student_code`)||``).trim().toUpperCase();if(!n){U(`Selecciona un grupo para el alumno.`);return}if(!a){U(`Escribe el nombre completo del alumno.`);return}let c=r.querySelector(`button[type="submit"]`);c&&(c.disabled=!0,c.textContent=`Generando…`),B.error=``,B.notice=``,B.studentInvitation=null;try{let{data:e,error:r}=await t.functions.invoke(`issue-student-link-token`,{body:{full_name:a,username:o||null,group_id:n,student_code:s||null}});if(r)throw r;if(!e?.ok)throw Error(e?.error||`No se pudo generar la invitación`);let i=e.invitation?.token;if(!i)throw Error(`La invitación llegó sin token.`);let c=Mi(i);B.studentInvitation={fullName:a,username:e.access?.username||``,studentCode:e.student?.student_code||s||``,redeemUrl:c,expiresAtLabel:Ni(e.invitation?.expires_at)},W(`Invitación generada para ${a}. Comparte el enlace; vence en 72 h.`),await q(B.profile)}catch(e){U(await mt(e,`No se pudo generar la invitación.`)),$()}}async function Fi(e,n){if(e&&!n.disabled){B.error=``,B.notice=``,n.disabled=!0,n.textContent=`Generando…`;try{let{data:r,error:i}=await t.functions.invoke(`issue-student-link-token`,{body:{student_id:e}});if(i)throw i;if(!r?.ok)throw Error(r?.error||`No se pudo generar el enlace`);let a=r.invitation?.token;if(!a)throw Error(`La invitación llegó sin token.`);let o=Mi(a),s=r.access?.full_name||n.dataset.studentName||`el alumno`;B.studentInvitation={fullName:s,username:r.access?.username||``,studentCode:r.student?.student_code||``,redeemUrl:o,expiresAtLabel:Ni(r.invitation?.expires_at)},B.staffTab=`alumnos`,W(`Enlace de acceso generado para ${s}. Compártelo; vence en 72 h.`),await q(B.profile)}catch(e){U(await mt(e,`No se pudo generar el enlace de acceso.`)),n.disabled=!1,n.textContent=`Enlace de acceso`}}}function Ii(e){let t=V.querySelector(`[data-advise-form="${e}"]`);if(!t)return;let n=(B.dashboard?.groups||[]).find(t=>t.students.some(t=>t.id===e))?.students.find(t=>t.id===e),r=n?.guardians||[];t.classList.toggle(`hidden`),t.classList.contains(`hidden`)||(r.length?(t.innerHTML=`
    <span class="card-label">Aviso para ${H(n?.full_name||`el alumno`)}</span>
    <select data-advise-guardian>
      ${r.map(e=>`
        <option value="${H(e.id)}" data-phone="${H(e.phone||``)}">
          ${H(e.full_name)}${e.relationship?` (${H(e.relationship)})`:``}
        </option>
      `).join(``)}
    </select>
    <textarea data-advise-body rows="3" placeholder="Escribe el aviso que quieres enviar…"></textarea>
    <div class="row">
      <button class="btn primary" data-advise-send="${H(e)}">Enviar por WhatsApp</button>
      <button class="btn ghost" data-advise-close="${H(e)}">Cerrar</button>
    </div>
  `,t.querySelector(`[data-advise-send]`).addEventListener(`click`,()=>Li(e,n)),t.querySelector(`[data-advise-close]`).addEventListener(`click`,()=>t.classList.add(`hidden`))):t.innerHTML=`<p class="empty-state">Este alumno no tiene tutores vinculados. Usa "Invitar tutor" primero.</p>`)}async function Li(e,n){let r=V.querySelector(`[data-advise-form="${e}"]`);if(!r)return;let i=r.querySelector(`[data-advise-guardian]`),a=r.querySelector(`[data-advise-body]`),o=i?.selectedOptions?.[0],s=i?.value,c=o?.dataset?.phone||``,l=o?.textContent?.trim()||`el tutor`,u=String(a?.value||``).trim();if(!u){U(`Escribe el aviso que quieres enviar.`);return}if(!c){U(`El tutor no tiene teléfono registrado. Edita su ficha o comparte el aviso por otro medio.`);return}let d=`Aviso sobre ${n?.full_name||`el alumno`}`;try{let{error:n}=await t.from(`guardian_messages`).insert({student_id:e,guardian_id:s,channel:`whatsapp`,subject:d,body:u,status:`sent`,sent_at:new Date().toISOString()});if(n)throw n;let i=[`Hola ${l} 👋`,d+`:`,u].join(`
`);window.open(`https://wa.me/${c.replace(/[^\d]/g,``)}?text=${encodeURIComponent(i)}`,`_blank`,`noopener`),W(`Aviso registrado. Se abrió WhatsApp para enviarlo.`),r.classList.add(`hidden`),await q(B.profile)}catch(e){U(e?.message||`No se pudo registrar el aviso.`)}}async function Ri(e,t){let n=V.querySelector(`[data-attendance-area="${e}"]`);if(!n)return;let r=V.querySelector(`[data-attendance-open="${e}"]`);if(!n.classList.contains(`hidden`)&&!t){n.classList.add(`hidden`),n.innerHTML=``,r&&(r.style.display=``);return}let i=mi(e);if(!i.length){U(`El grupo no tiene alumnos.`);return}n.classList.remove(`hidden`),n.innerHTML=`<div class="spinner" aria-hidden="true"></div>`,r&&(r.style.display=`none`),B.error=``,B.notice=``;let a=new Date().toISOString().slice(0,10);await zi(e,i,n,t||a)}async function zi(e,n,r,i){try{let{data:a,error:o}=await t.from(`attendance_sessions`).select(`id,session_date`).eq(`group_id`,e).eq(`session_date`,i).order(`created_at`,{ascending:!0}).limit(1).maybeSingle();if(o)throw o;if(!a){let n=await t.from(`attendance_sessions`).insert({group_id:e,session_date:i,created_by:B.profile?.id??null}).select(`id,session_date`).single();if(n.error)throw n.error;a=n.data}let s=await t.from(`attendance`).select(`student_id,status`).eq(`session_id`,a.id);if(s.error)throw s.error;let c=new Map((s.data||[]).map(e=>[e.student_id,e.status])),l=new Date().toISOString().slice(0,10);r.innerHTML=`
      <div class="attendance-toolbar">
        <label class="attendance-date">
          <span>Fecha</span>
          <input type="date" value="${H(i)}" max="${H(l)}" data-attendance-date>
        </label>
        <div class="attendance-bulk">
          <button class="btn-mini" type="button" data-attendance-all="present">Todos presentes</button>
          <button class="btn-mini" type="button" data-attendance-all="absent">Todos ausentes</button>
        </div>
        <button class="btn-mini ghost" type="button" data-attendance-dismiss>Listo</button>
      </div>
      <div class="attendance-summary" data-attendance-summary></div>
      <ul class="attendance-list">
        ${n.map(e=>{let t=c.get(e.id)||`present`;return`
            <li class="attendance-row" data-attendance-row data-student-id="${H(e.id)}" data-status="${H(t)}">
              <div class="attendance-who">
                <span class="avatar small">${H((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                <div>
                  <strong>${H(e.full_name)}</strong>
                  <small>${H(e.student_code)}</small>
                </div>
              </div>
              <div class="status-seg" role="group" aria-label="Estado de ${H(e.full_name)}">
                ${Object.entries(Ae).map(([e,n])=>`
                  <button class="status-btn ${t===e?`active`:``}" type="button" data-att-status="${e}">${H(n)}</button>
                `).join(``)}
              </div>
            </li>
          `}).join(``)}
      </ul>
      <div class="row end attendance-actions">
        <span class="muted" data-attendance-save-note><small>Los cambios se guardan por fecha.</small></span>
        <button class="btn primary" data-attendance-save="${H(a.id)}" data-attendance-group="${H(e)}">Guardar asistencia</button>
      </div>
    `,Bi(r,e,n),Vi(r)}catch(e){r.innerHTML=`<p class="empty-state">No se pudo cargar la asistencia: ${H(e?.message||`error`)}</p>`}}function Bi(e,t,n){let r=e.querySelector(`[data-attendance-date]`);r&&r.addEventListener(`change`,()=>{let i=r.value||new Date().toISOString().slice(0,10);e.innerHTML=`<div class="spinner" aria-hidden="true"></div>`,zi(t,n,e,i)}),e.querySelectorAll(`[data-att-status]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.closest(`[data-attendance-row]`);n&&(n.dataset.status=t.dataset.attStatus,n.querySelectorAll(`[data-att-status]`).forEach(e=>{e.classList.toggle(`active`,e===t)}),Vi(e))})}),e.querySelectorAll(`[data-attendance-all]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.dataset.attendanceAll;e.querySelectorAll(`[data-attendance-row]`).forEach(e=>{e.dataset.status=n,e.querySelectorAll(`[data-att-status]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.attStatus===n)})}),Vi(e)})});let i=e.querySelector(`[data-attendance-dismiss]`);i&&i.addEventListener(`click`,()=>{e.classList.add(`hidden`),e.innerHTML=``;let n=V.querySelector(`[data-attendance-open="${t}"]`);n&&(n.style.display=``)});let a=e.querySelector(`[data-attendance-save]`);a&&a.addEventListener(`click`,()=>Hi(a.dataset.attendanceSave,t,a,e))}function Vi(e){let t=e.querySelector(`[data-attendance-summary]`);if(!t)return;let n={present:0,late:0,excused:0,absent:0};e.querySelectorAll(`[data-attendance-row]`).forEach(e=>{let t=e.dataset.status||`present`;n[t]!=null&&(n[t]+=1)});let r=Object.values(n).reduce((e,t)=>e+t,0);t.innerHTML=`
    <span class="pill pill-green">${n.present} presentes</span>
    <span class="pill pill-amber">${n.late} tarde</span>
    <span class="pill">${n.excused} justificados</span>
    <span class="pill pill-red">${n.absent} faltas</span>
    <span class="pill pill-blue">${r} alumnos</span>
  `}async function Hi(e,n,r,i){if(i){r.disabled=!0,r.textContent=`Guardando…`,B.error=``,B.notice=``;try{let n=[...i.querySelectorAll(`[data-attendance-row]`)],a=n.map(n=>t.from(`attendance`).upsert({session_id:e,student_id:n.dataset.studentId,status:n.dataset.status||`present`,recorded_by:B.profile?.id??null},{onConflict:`session_id,student_id`})),o=(await Promise.all(a)).find(e=>e.error)?.error;if(o)throw o;let s=i.querySelector(`[data-attendance-save-note]`);s&&(s.innerHTML=`<small>Guardado a las ${H(new Date().toLocaleTimeString(`es-MX`,{hour:`2-digit`,minute:`2-digit`}))} · ${n.length} alumnos.</small>`),r.disabled=!1,r.textContent=`Guardar asistencia`}catch(e){U(e?.message||`No se pudo guardar la asistencia.`),r.disabled=!1,r.textContent=`Guardar asistencia`}}}async function Ui(e){e.preventDefault();let n=e.currentTarget,r=n.dataset.inviteForm,i=String(n.dataset.studentCode||`alumno`).toLowerCase(),a=new FormData(n),o=String(a.get(`full_name`)||``).trim(),s=String(a.get(`phone`)||``).trim(),c=String(a.get(`relationship`)||``).trim(),l=String(a.get(`email`)||``).trim().toLowerCase()||`tutor.${i}@tutores.ecoems.mx`;if(!o)return;let u=n.querySelector(`button[type="submit"]`);u&&(u.disabled=!0,u.textContent=`Creando…`),B.error=``,B.notice=``;try{let{data:e,error:i}=await t.functions.invoke(`invite-guardian`,{body:{student_id:r,full_name:o,phone:s||null,relationship:c||null,email:l}});if(i)throw i;if(!e?.ok)throw Error(e?.error||`No se pudo crear la invitación`);n.classList.add(`hidden`);let a=V.querySelector(`[data-invite-result="${r}"]`);a&&(a.classList.remove(`hidden`),a.innerHTML=`
        <span class="card-label">Invitación enviada · ${H(o)}</span>
        <p>${H(e.message||`Correo encolado para ${e.email||`el tutor`}.`)}</p>
        <p class="hint">El enlace de acceso viaja en el correo, no en esta pantalla ni en un chat. Si caduca, vuelve a generarlo con el mismo botón.</p>
      `)}catch(e){U(e?.message||`No se pudo crear la invitación. Revisa la conexión.`),u&&(u.disabled=!1,u.textContent=`Crear invitación`)}}async function Wi(e,n){if(!e||n.disabled)return;if(!V.querySelector(`[data-consent-ack]`)?.checked){U(`Marca la casilla “He leído y entiendo” antes de aceptar el aviso de privacidad.`);return}B.error=``,B.notice=``,n.disabled=!0,n.textContent=`Enviando…`;let r=B.dashboard?.privacy?.version||we;try{let{data:n,error:i}=await t.functions.invoke(`guardian-consent`,{body:{student_id:e,document_version:r,accepted:!0,acknowledged:!0}});if(i)throw i;if(n?.status!==`accepted`)throw Error(n?.error||`No se pudo registrar el consentimiento`);B.notice=`Consentimiento registrado. Gracias por confiar en nosotros.`,await q(B.profile)}catch(e){U(await mt(e,`No se pudo registrar el consentimiento. Revisa la conexión e intenta de nuevo.`)),n.disabled=!1,n.textContent=`Aceptar y ver datos`}}async function Gi(e,n,r){if(!e||r.disabled)return;let i=n?`a ${n}`:`a este alumno`;if(typeof window.confirm==`function`&&window.confirm(`¿Revocar el consentimiento ${i}? Dejarás de ver su información hasta que vuelvas a aceptar el aviso de privacidad.`)){B.error=``,B.notice=``,r.disabled=!0,r.textContent=`Revocando…`;try{let{data:n,error:r}=await t.functions.invoke(`guardian-consent`,{body:{student_id:e,revoke:!0,confirm:!0}});if(r)throw r;if(n?.status!==`revoked`)throw Error(n?.error||`No se pudo revocar el consentimiento`);B.notice=`Consentimiento revocado. La información del alumno ya no se muestra.`,await q(B.profile)}catch(e){U(await mt(e,`No se pudo revocar el consentimiento. Intenta de nuevo.`)),r.disabled=!1,r.textContent=`Revocar consentimiento`}}}async function Ki(){await t.auth.signOut(),We(),Je(),B.session=null,B.profile=null,B.dashboard=null,B.dashboardError=``,B.error=``,B.notice=``,B.mode=`student`,Ie=null,K()}function qi(e){if(!e)return;if(V=e,Je(),!n){Qe();return}let r=new URLSearchParams(window.location.search).get(`link_token`);r?(t.auth.signOut().catch(()=>{}),ft(r)):(Ze(),document.addEventListener(`click`,e=>{e.target.closest(`#data-request-btn`)&&ot()}),window.addEventListener(`hashchange`,bt),t.auth.getSession().then(({data:e})=>{e.session?gt(e.session):K()}),t.auth.onAuthStateChange((e,t)=>{e===`SIGNED_OUT`?(We(),Je(),B.session=null,B.profile=null,B.dashboard=null,B.dashboardError=``,B.view=`dashboard`,B.unitView=null,B.unitResults={},Ie=null,K()):e===`PASSWORD_RECOVERY`&&t?(async()=>{await gt(t),B.profile&&(B.passwordRecovery=!0,B.view=`change-password`,lt())})():t&&(e===`SIGNED_IN`||e===`TOKEN_REFRESHED`)&&gt(t)}))}qi(document.querySelector(`#app`));