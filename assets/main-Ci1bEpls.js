import{a as e,i as t,n,r,t as i}from"./supabase-7ZEGS8Ys.js";import{r as a,t as o}from"./lectura-exam-data-CVpRb_wI.js";import{n as s,r as c}from"./hv-exam-data-CUaojWfp.js";import{n as l}from"./vocational-DeeQSnZz.js";var u=612,d=792,f=56;function p(e){return String(e??``).split(``).map(e=>e.codePointAt(0)<=255?e:`?`).join(``)}function m(e){return p(e).replace(/\\/g,`\\\\`).replace(/\(/g,`\\(`).replace(/\)/g,`\\)`).replace(/[\r\n]+/g,` `).trim()}function h(e){let t=0;for(let n=0;n<e.length;n++)t+=e.charCodeAt(n)<=255?1:2;return t}function g(e){let t=new Uint8Array(h(e)),n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<=255?t[n++]=i:(t[n++]=63,i>65535&&(t[n++]=63))}return t}function _(e,t,n,{size:r=11,bold:i=!1,x:a=f}={}){e.push(`BT /${i?`F2`:`F1`} ${r} Tf 1 0 0 1 ${a} ${n} Tm (${m(t)}) Tj ET`)}function v(e,t){e.push(`0.6 w ${f} ${t} m 556 ${t} l S`)}function y(e,t,n,r){_(e,t,r,{size:9,bold:!0}),_(e,n,r-15,{size:11})}function b(e){let t=e||{},n=t.status===`voided`,r=[];_(r,`ECOEMS`,722,{size:22,bold:!0}),_(r,`Recibo de pago`,696,{size:13}),n&&_(r,`PAGO ANULADO`,670,{size:14,bold:!0}),v(r,656),y(r,`FOLIO`,t.receipt_no||t.id||`SIN FOLIO`,628),y(r,`ALUMNO`,t.student_name||`—`,582),y(r,`CODIGO Y GRUPO`,`${t.student_code||`—`}${t.group_name?` · ${t.group_name}`:``}`,536),y(r,`FECHA DE PAGO`,t.paid_at||`—`,490),y(r,`METODO`,t.method||`—`,444),y(r,`PERIODO CUBIERTO`,t.period_start||t.period?`${t.period_start||t.period}${t.period_end?` — ${t.period_end}`:``}`:`No especificado`,398),y(r,`PLAN`,t.plan||`No especificado`,352),y(r,`ESTADO`,n?`Anulado`:`Pagado`,306),n&&t.void_reason&&y(r,`MOTIVO DE ANULACION`,t.void_reason,260),v(r,250),_(r,`Importe pagado`,226,{size:12,bold:!0}),_(r,p(t.amount||`—`),226,{size:16,bold:!0,x:420}),v(r,208),_(r,`Documento generado por la plataforma ECOEMS. Conserve este recibo para sus registros.`,176,{size:9}),_(r,`Folio: ${t.receipt_no||t.id||`SIN FOLIO`}`,158,{size:9});let i=r.join(`
`)+`
`,a=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${u} ${d}] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>`,`<< /Length ${h(i)} >>\nstream\n${i}endstream`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>`],o=`%PDF-1.4
%âãÏÓ
`,s=[0];a.forEach((e,t)=>{s[t+1]=h(o),o+=`${t+1} 0 obj\n${e}\nendobj\n`});let c=h(o),l=a.length+1;o+=`xref\n0 ${l}\n0000000000 65535 f\r\n`;for(let e=1;e<l;e++)o+=`${String(s[e]).padStart(10,`0`)} 00000 n\r\n`;return o+=`trailer\n<< /Size ${l} /Root 1 0 R >>\nstartxref\n${c}\n%%EOF\n`,g(o)}function x(e){return`recibo-${String(e?.receipt_no||e?.id||`recibo`).replace(/[^A-Za-z0-9._-]+/g,`-`).replace(/^-+|-+$/g,``)||`ecoems`}.pdf`}function S(e){let t=new Blob([b(e)],{type:`application/pdf`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=x(e),document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}var C=`./guia-examen-espanol.html`,w=`/CursosProfeLuis/`,T=[`A`,`B`,`C`,`D`,`E`,`F`];function E(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function D(e){let t=Math.max(0,Math.round(Number(e||0)/1e3)),n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function O(e){if(!e)return`—`;let t=new Date(e);return Number.isNaN(t.getTime())?`—`:t.toLocaleString(`es-MX`,{year:`numeric`,month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}async function k(){let e={available:!1,enabled:!1,last:null,sessions:[],best:null,inProgress:null,status:null,maxAttempts:0,attemptsUsed:0,attemptsRemaining:null};if(!t)return e;try{let[e,n]=await Promise.all([t.rpc(`app_effective_final_exam_status`),t.from(`final_exam_sessions`).select(`id,started_at,finished_at,status,score,correct_answers,total_questions,answered_questions`).order(`started_at`,{ascending:!1}).limit(200)]);if(e.error){let n=await t.rpc(`app_final_exam_status`);if(n.error)throw n.error;e.data=n.data}if(n.error)throw n.error;let r=e.data||{},i=Array.isArray(n.data)?n.data:[],a=i.filter(e=>e?.status===`completed`),o=i.find(e=>e?.status===`in_progress`)||null,s=a.filter(e=>e.score!=null).reduce((e,t)=>!e||Number(t.score)>Number(e.score)?t:e,null),c=Math.max(0,Number(r.maxAttempts??0)||0),l=Number.isFinite(Number(r.attemptsUsed))?Number(r.attemptsUsed):a.length,u=r.attemptsRemaining==null?c>0?Math.max(c-l,0):null:Math.max(0,Number(r.attemptsRemaining)||0);return{available:!0,status:r,enabled:!!r.enabled,last:i[0]||null,sessions:i,best:s,inProgress:o,maxAttempts:c,attemptsUsed:l,attemptsRemaining:u}}catch{return e}}function A(e){if(!e?.available)return``;let t=!!e.enabled,n=(e.sessions||[]).find(e=>e?.status===`completed`)||null,r=e.inProgress;e.best;let i=Number(e.maxAttempts)||0,a=Number(e.attemptsUsed)||0,o=i>0&&Number(e.attemptsRemaining)<=0,s=e.status||{},c=s.sections??13,l=s.questions??136;i>0&&Math.max(0,i-a);let u=[r?{tone:`warning`,html:`Tienes un examen en curso desde ${E(O(r.started_at))}. Tus respuestas siguen guardadas.`}:null,n?{tone:(e=>Number(e)>=70?`success`:Number(e)>=60?`warning`:`danger`)(n.score),html:`Último resultado: <strong>${Number(n.score).toFixed(2)}%</strong> · ${n.correct_answers}/${n.total_questions} aciertos`}:null].filter(Boolean),d=t?o?`Intentos agotados`:r?`Continuar examen`:a?`Nuevo intento`:`Contestar examen`:`No disponible`,f=!t||o&&!r?`disabled`:``;return`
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
            <a class="btn ghost" href="${C}" target="_blank" rel="noopener">Guía</a>
          </div>
        </div>
      </div>
    </article>
  `}function ee(){return`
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
  `}async function te(){let e={available:!1,enabled:!1,inProgressSessionId:null,lastScore:null,lastCorrectAnswers:null,lastTotalQuestions:null,lastFinishedAt:null,attemptsUsed:0,maxAttempts:0};if(!t)return e;try{let{data:n,error:r}=await t.rpc(`app_effective_hv_exam_status`);return r||!n?e:{available:!0,enabled:!!n.enabled,inProgressSessionId:n.inProgressSessionId||null,lastScore:n.lastScore==null?null:Number(n.lastScore),lastCorrectAnswers:n.lastCorrectAnswers,lastTotalQuestions:n.lastTotalQuestions,lastFinishedAt:n.lastFinishedAt,attemptsUsed:Number(n.attemptsUsed??0)||0,maxAttempts:Math.max(0,Number(n.maxAttempts??0)||0)}}catch{return e}}async function ne(){let e={available:!1,enabled:!1,inProgressSessionId:null,attemptsUsed:0,maxAttempts:0};if(!t)return e;try{let{data:n,error:r}=await t.rpc(`app_effective_reading_exam_status`);return r||!n?e:{available:!0,enabled:!!n.enabled,inProgressSessionId:n.inProgressSessionId||null,attemptsUsed:Number(n.attemptsUsed??0)||0,maxAttempts:Math.max(0,Number(n.maxAttempts??0)||0)}}catch{return e}}function re(e={}){let t=e?.lastScore!=null,n=t?{tone:(e=>Number(e)>=70?`success`:Number(e)>=60?`warning`:`danger`)(e.lastScore),html:`Último resultado: <strong>${Number(e.lastScore).toFixed(2)}%</strong> · ${e.lastCorrectAnswers}/${e.lastTotalQuestions} aciertos`}:null;return`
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
            <small>${t?`Entregado el ${E(O(e.lastFinishedAt))}`:`Formato ECOEMS · 16 reactivos tipo examen · Se guarda tu resultado`}</small>
          </div>
          <div class="exam-card-buttons">
            <a class="btn primary" href="./habilidad-examen.html">${t?`Volver a intentar`:`Contestar examen`}</a>
          </div>
        </div>
      </div>
    </article>
  `}var j=null;function ie(e,{onClose:t,preview:n=!1,resume:r=!1}={}){M(),j={root:e,onClose:t,preview:n,resume:r,loading:!1,view:`intro`,error:``,status:null,summary:null,sessionId:null,sections:[],questions:[],index:0,answers:new Map,questionStart:0,result:null,startedAt:0,sessionStart:0,timerId:null,away:!1,pendingFinish:!1,guardsWired:!1},I(),r&&!n?ve():F()}function M(){j&&(N(),j.guardsWired&&(document.removeEventListener(`fullscreenchange`,se),document.removeEventListener(`visibilitychange`,P),window.removeEventListener(`blur`,ce)))}function ae(){N(),j.timerId=setInterval(()=>{let e=j?.root?.querySelector(`#exam-timer`);e&&(e.textContent=D(performance.now()-j.sessionStart))},1e3)}function N(){j?.timerId&&(clearInterval(j.timerId),j.timerId=null)}function oe(e){j&&j.view===`question`&&(j.away=e,j.root.querySelectorAll(`.exam-away`).forEach(t=>{t.classList.toggle(`hidden`,!e)}))}function se(){oe(!document.fullscreenElement)}function P(){oe(document.hidden)}function ce(){oe(!0)}function le(){!j||j.guardsWired||j.preview||(j.guardsWired=!0,document.addEventListener(`fullscreenchange`,se),document.addEventListener(`visibilitychange`,P),window.addEventListener(`blur`,ce))}function ue(){try{document.fullscreenElement||document.documentElement.requestFullscreen?.()}catch{}}async function F(){if(!j||j.preview)return;let e=await k();j&&j.view===`intro`&&(j.summary=e,j.status=e.status,e.enabled||(j.error=`El examen todavía no está activo. Puedes seguir estudiando con la guía.`),I())}function de(e){return`
    <div class="shell">
      <header class="top">
        <a class="brand" href="${w}" aria-label="ECOEMS inicio">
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
        ${j.error?`<div class="alert error" role="alert">${E(j.error)}</div>`:``}
        ${e}
      </main>
    </div>
  `}function I(){if(!j)return;j.view!==`question`&&N();let e=j.view===`question`?me():j.view===`results`?we():fe();j.root.innerHTML=de(e),j.root.querySelector(`#exam-back`)?.addEventListener(`click`,()=>{!j.preview&&j.view===`question`&&!j.pendingFinish&&!j.pendingExit?(j.pendingExit=!0,I()):(M(),j.onClose?.())}),j.root.querySelector(`#exam-fullscreen`)?.addEventListener(`click`,ue),j.root.querySelectorAll(`[data-exam-action]`).forEach(e=>{e.addEventListener(`click`,()=>ge(e.dataset.examAction,e.dataset))}),j.view===`question`&&le()}function fe(){let e=j.status,t=j.summary||{},n=!!e?.enabled,r=e?.sections??13,i=e?.questions??136,a=j.preview,o=Number(t.maxAttempts??e?.maxAttempts??0)||0,s=Number(t.attemptsUsed??e?.attemptsUsed??0)||0,c=!a&&o>0&&Number(t.attemptsRemaining??e?.attemptsRemaining??0)<=0,l=t.best,u=t.inProgress;return`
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
        <a class="btn ghost" href="${C}" target="_blank" rel="noopener">📖 Estudiar con la guía</a>
      </div>
      ${a||n?``:`<p class="muted"><small>Cuando se active, regresa aquí y podrás contestarlo en la plataforma. La guía ya está lista para estudiar en casa.</small></p>`}
    </article>
  `}function pe(e){return j.sections.find(t=>t.key===e.sectionKey)}function me(){let e=j.questions[j.index];if(!e)return we();let t=pe(e),n=j.questions.filter(t=>t.sectionKey===e.sectionKey&&j.answers.get(t.id)?.selected!=null).length,r=j.questions.filter(t=>t.sectionKey===e.sectionKey).length,i=j.answers.get(e.id)?.selected,a=j.questions.filter(e=>j.answers.get(e.id)?.selected!=null).length,o=j.questions.length-a;return`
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
                  <span>${E(t.title)}</span>
                  <small>${r}/${n} · ${D(he(t.key))}</small>
                </button>
              </li>
            `}).join(``)}
        </ol>
      </aside>

      <section class="card exam-question">
        <div class="exam-progress-top">
          <span>Pregunta ${j.index+1} de ${j.questions.length}</span>
          <span>Sección ${t?.order??`—`} · ${E(t?.title||`Tema`)} (${n}/${r})</span>
          <span class="pill ${i==null?``:`success`}">${i==null?`Sin responder`:`Respondida`}</span>
        </div>
        <progress class="exam-progress" max="${j.questions.length}" value="${a}"></progress>
        <h2>${E(e.prompt)}</h2>
        <div class="exam-options">
          ${(e.options||[]).map((e,t)=>`
            <button class="exam-option ${i===t?`selected`:``}" data-exam-action="answer" data-option="${t}">
              <span class="exam-letter">${T[t]||t+1}</span>
              <span>${E(e)}</span>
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
  `}function he(e){let t=0;for(let n of j.questions)n.sectionKey===e&&(t+=j.answers.get(n.id)?.elapsed||0,n.id===j.questions[j.index]?.id&&(t+=Math.max(0,Math.round(performance.now()-j.questionStart))));return t}async function ge(e,t){if(e===`start`)return _e();if(e===`resume`)return ve();if(e===`answer`)return be(Number(t.option));if(e===`next`)return xe(j.index+1);if(e===`prev`)return xe(j.index-1);if(e===`jump`)return xe(Number(t.index));if(e===`finish`)return j.pendingFinish?void 0:(j.pendingFinish=!0,I());if(e===`cancel-finish`)return j.pendingFinish=!1,I();if(e===`confirm-finish`)return j.pendingFinish=!1,Se();if(e===`cancel-exit`)return j.pendingExit=!1,I();if(e===`confirm-exit`)return M(),j.onClose?.();if(e===`retry`)return ie(j.root,{onClose:j.onClose,preview:j.preview})}async function _e(){if(j.error=``,j.preview||ue(),!t)return j.error=`La plataforma no está conectada a la base de datos.`,I();let{data:e,error:n}=await t.rpc(j.preview?`app_preview_final_exam`:`app_start_final_exam`);if(n)return j.error=n.message||`No se pudo iniciar el examen.`,I();j.sessionId=j.preview?null:e.sessionId,j.questions=e.questions||[],j.sections=e.sections||[],j.startedAt=Date.now(),j.answers=new Map,j.index=0,j.view=`question`,j.error=``,j.questionStart=performance.now(),j.sessionStart=performance.now(),I(),ae()}async function ve(){if(!(!j||j.preview||j.loading)){j.loading=!0,j.error=``,I(),ue();try{if(!t)throw Error(`La plataforma no está conectada a la base de datos.`);let{data:e,error:n}=await t.rpc(`app_resume_final_exam`);if(n)throw n;if(!e?.sessionId)throw Error(`No se pudo recuperar el examen en curso.`);let r=new Map((Array.isArray(e.answers)?e.answers:[]).map(e=>[Number(e.questionId),{selected:e.selected==null?null:Number(e.selected),elapsed:Math.max(0,Number(e.elapsed)||0)}]));if(j.sessionId=e.sessionId,j.questions=Array.isArray(e.questions)?e.questions:[],j.sections=Array.isArray(e.sections)?e.sections:[],j.answers=r,!j.questions.length)throw Error(`El examen en curso no tiene preguntas. Vuelve al panel e inténtalo de nuevo.`);let i=j.questions.findIndex(e=>r.get(Number(e.id))?.selected==null);j.index=i>=0?i:j.questions.length-1;let a=Date.parse(e.startedAt);j.startedAt=Number.isFinite(a)?a:Date.now(),j.result=null,j.view=`question`,j.questionStart=performance.now(),j.sessionStart=performance.now(),j.error=``}catch(e){let t=e?.message||`No se pudo continuar el examen.`;j.view=`intro`,await F(),j.error=t}finally{j.loading=!1,I(),j.view===`question`&&ae()}}}function ye(){let e=j.questions[j.index];if(!e)return;let t=Math.max(0,Math.round(performance.now()-j.questionStart)),n=j.answers.get(e.id)||{selected:null,elapsed:0};n.elapsed+=t,j.answers.set(e.id,n),j.questionStart=performance.now()}async function be(e){let n=j.questions[j.index];if(!n||!Number.isInteger(e))return;let r=j.answers.get(n.id)||{selected:null,elapsed:0},i=r.selected,a=Math.max(0,Math.round(performance.now()-j.questionStart));if(j.questionStart=performance.now(),j.answers.set(n.id,{selected:e,elapsed:r.elapsed+a}),j.root.querySelectorAll(`.exam-option`).forEach(t=>{t.classList.toggle(`selected`,Number(t.dataset.option)===e)}),j.preview)return;let{error:o}=await t.rpc(`app_answer_final_exam`,{p_session_id:j.sessionId,p_question_id:n.id,p_selected_index:e,p_duration_ms:r.elapsed+a});o?(j.answers.set(n.id,{selected:i,elapsed:r.elapsed}),j.error=o.message||`No se pudo guardar la respuesta; vuelve a intentarlo.`,I()):j.root.querySelector(`.exam-question`)?.querySelectorAll(`.exam-option`).forEach(t=>{t.classList.toggle(`selected`,Number(t.dataset.option)===e)})}function xe(e){e<0||e>=j.questions.length||(ye(),j.index=e,j.error=``,I(),j.root.querySelector(`.exam-question h2`)?.scrollIntoView({block:`start`,behavior:`smooth`}))}async function Se(){if(ye(),j.preview){j.result=Ce(),j.view=`results`,j.error=``,I();return}let{data:e,error:n}=await t.rpc(`app_finish_final_exam`,{p_session_id:j.sessionId});if(n)return j.error=n.message||`No se pudo terminar el examen.`,I();j.result=e,j.view=`results`,j.error=``,I()}function Ce(){let e=j.questions.map(e=>{let t=j.answers.get(e.id)||{selected:null,elapsed:0},n=Number(e.correctIndex);return{id:e.id,prompt:e.prompt,selectedIndex:t.selected??null,correctIndex:n,isCorrect:t.selected===n,durationMs:t.elapsed||0,explanation:e.explanation||``}}),t=e.filter(e=>e.isCorrect).length,n=e.length,r=j.sections.map(t=>{let n=j.questions.map((t,n)=>({question:t,answer:e[n]})).filter(e=>e.question.sectionKey===t.key);return{num:t.order??t.num,title:t.title,correct:n.filter(e=>e.answer.isCorrect).length,total:n.length,answered:n.filter(e=>e.answer.selectedIndex!=null).length,timeMs:n.reduce((e,t)=>e+t.answer.durationMs,0)}});return{sessionId:`Vista previa · no guardada`,score:n?Math.round(t*1e4/n)/100:0,correct:t,total:n,answered:e.filter(e=>e.selectedIndex!=null).length,durationMs:e.reduce((e,t)=>e+t.durationMs,0),sections:r,answers:e}}function we(){let e=j.result;if(!e)return fe();let t=Date.now()-j.startedAt,n=Number(e.score||0),r=n>=70?`good`:n>=60?`fair`:`bad`;return`
    <article class="card wide exam-result">
      ${j.preview?`<p class="pill">Vista previa: nada se guardó en la base ni en el panel de resultados.</p>`:``}
      <div class="exam-result-head">
        <div>
          <span class="card-label">${j.preview?`Revisión del profesorado`:`Resultado`}</span>
          <h1>Examen final de Español</h1>
          <p class="muted">Sesión ${E(e.sessionId)} · terminado ${E(O(new Date))}</p>
        </div>
        <div class="exam-score ${r}">
          <strong>${n.toFixed(2)}%</strong>
          <small>${e.correct}/${e.total} aciertos</small>
        </div>
      </div>

      <div class="exam-facts">
        <div><strong>${D(t)}</strong><small>tiempo total de la sesión</small></div>
        <div><strong>${D(e.durationMs)}</strong><small>tiempo contestando</small></div>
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
                <td>${E(e.title)}</td>
                <td>${e.correct}/${e.total}</td>
                <td>${D(e.timeMs)}</td>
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
              <span>${t+1}. ${E(e.prompt)}</span>
              <span class="pill ${e.isCorrect?`success`:`pill-amber`}">${e.isCorrect?`Correcta`:`Incorrecta`} · ${D(e.durationMs)}</span>
            </summary>
            <p>Tu respuesta: <strong>${e.selectedIndex==null?`Sin responder`:E(T[e.selectedIndex]||e.selectedIndex+1)}</strong> · Correcta: <strong>${E(T[e.correctIndex]||e.correctIndex+1)}</strong></p>
            ${e.explanation?`<p class="muted">${E(e.explanation)}</p>`:``}
          </details>
        `).join(``)}
      </div>

      <div class="row exam-result-actions">
        <button class="btn ghost" data-exam-action="retry">Volver al inicio</button>
        <a class="btn ghost" href="${C}" target="_blank" rel="noopener">📖 Repasar con la guía</a>
      </div>
    </article>
  `}var Te=[{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Significado y uso de los números enteros`,tema:`Ejercicio 1 · Unidad 1`,q:`Simétrico de 14`,fig:``,a:`−14`,v:[`-14`],pasos:[`El simétrico es el mismo número con el signo contrario.`,`El simétrico de 14 es −14.`,`Respuesta: −14.`],p:`El simétrico cambia el signo.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Significado y uso de los números enteros`,tema:`Ejercicio 2 · Unidad 1`,q:`Valor absoluto: |−25|`,fig:``,a:`25`,v:[`25`],pasos:[`El valor absoluto es la distancia al cero, siempre positiva.`,`La distancia de −25 al 0 es 25.`,`|−25| = 25.`],p:`La distancia al cero, sin signo.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Significado y uso de los números enteros`,tema:`Ejercicio 3 · Unidad 1`,q:`−6 + (−4)`,fig:``,a:`−10`,v:[`-10`],pasos:[`Signos iguales (ambos negativos): se suman 6 + 4 = 10.`,`Se conserva el signo negativo.`,`Respuesta: −10.`],p:`Signos iguales: se suman y se conserva el signo.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Significado y uso de los números enteros`,tema:`Ejercicio 4 · Unidad 1`,q:`12 + (−7)`,fig:``,a:`5`,v:[`5`],pasos:[`Signos distintos: se restan los valores absolutos, 12 − 7 = 5.`,`Gana el signo del de mayor valor absoluto (12, positivo).`,`Respuesta: 5.`],p:`Signos distintos: se restan (12 − 7) y gana el mayor.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Significado y uso de los números enteros`,tema:`Ejercicio 5 · Unidad 1`,q:`−9 + 2`,fig:``,a:`−7`,v:[`-7`],pasos:[`Signos distintos: 9 − 2 = 7.`,`Gana el signo del mayor valor absoluto (−9).`,`Respuesta: −7.`],p:`Se restan (9 − 2) y gana el signo de −9.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Significado y uso de los números enteros`,tema:`Ejercicio 6 · Unidad 1`,q:`Simétrico de 0`,fig:``,a:`0`,v:[`0`],pasos:[`El simétrico cambia el signo.`,`0 con el signo cambiado sigue siendo 0.`,`El cero es su propio simétrico.`],p:`El cero es su propio simétrico.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Significado y uso de los números enteros`,tema:`Ejercicio 7 · Unidad 1`,q:`|0|`,fig:``,a:`0`,v:[`0`],pasos:[`El valor absoluto es la distancia al cero.`,`El 0 está a distancia 0 de sí mismo.`,`Respuesta: 0.`],p:`Está a distancia 0 del cero.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Significado y uso de los números enteros`,tema:`Ejercicio 8 · Unidad 1`,q:`−3 + 3`,fig:``,a:`0`,v:[`0`],pasos:[`Son números opuestos (simétricos).`,`La suma de un número con su simétrico siempre da 0.`,`Respuesta: 0.`],p:`Un número más su simétrico da cero.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Significado y uso de los números enteros`,tema:`Ejercicio 9 · Unidad 1`,q:`8 + 5`,fig:``,a:`13`,v:[`13`],pasos:[`Ambos son positivos: se suman 8 + 5.`,`Se conserva el signo positivo.`,`Respuesta: 13.`],p:`Ambos positivos: se suman.`},{area:`Números y proporcionalidad`,topic:`jerarquia`,unidad:`Signos de agrupación`,tema:`Ejercicio 1 · Unidad 2`,q:`(9 − 4) × 2`,fig:``,a:`10`,v:[`10`],pasos:[`Primero resuelvo el paréntesis: 9 − 4 = 5.`,`Después la multiplicación: 5 × 2 = 10.`,`Respuesta: 10.`],p:`5 × 2 = 10.`},{area:`Números y proporcionalidad`,topic:`jerarquia`,unidad:`Signos de agrupación`,tema:`Ejercicio 2 · Unidad 2`,q:`18 − (6 + 3)`,fig:``,a:`9`,v:[`9`],pasos:[`Primero el paréntesis: 6 + 3 = 9.`,`Después resto: 18 − 9 = 9.`,`Respuesta: 9.`],p:`6+3=9; 18−9=9.`},{area:`Números y proporcionalidad`,topic:`jerarquia`,unidad:`Signos de agrupación`,tema:`Ejercicio 3 · Unidad 2`,q:`4 × 3 + 5`,fig:``,a:`17`,v:[`17`],pasos:[`La multiplicación tiene prioridad: 4 × 3 = 12.`,`Luego la suma: 12 + 5 = 17.`,`Respuesta: 17.`],p:`Primero 4×3=12, luego 12+5=17.`},{area:`Números y proporcionalidad`,topic:`jerarquia`,unidad:`Signos de agrupación`,tema:`Ejercicio 4 · Unidad 2`,q:`8 + 12 ÷ 4`,fig:``,a:`11`,v:[`11`],pasos:[`La división va antes que la suma: 12 ÷ 4 = 3.`,`Después sumo: 8 + 3 = 11.`,`Respuesta: 11.`],p:`Primero 12÷4=3; 8+3=11.`},{area:`Números y proporcionalidad`,topic:`jerarquia`,unidad:`Signos de agrupación`,tema:`Ejercicio 5 · Unidad 2`,q:`(5 + 2) × (8 − 3)`,fig:``,a:`35`,v:[`35`],pasos:[`Resuelvo cada paréntesis: 5 + 2 = 7 y 8 − 3 = 5.`,`Multiplico: 7 × 5 = 35.`,`Respuesta: 35.`],p:`7 y 5; 7×5=35.`},{area:`Números y proporcionalidad`,topic:`jerarquia`,unidad:`Signos de agrupación`,tema:`Ejercicio 6 · Unidad 2`,q:`20 − (7 + 3) − 5`,fig:``,a:`5`,v:[`5`],pasos:[`Paréntesis: 7 + 3 = 10.`,`20 − 10 = 10; después 10 − 5 = 5.`,`Respuesta: 5.`],p:`7+3=10; 20−10−5=5.`},{area:`Números y proporcionalidad`,topic:`jerarquia`,unidad:`Signos de agrupación`,tema:`Ejercicio 7 · Unidad 2`,q:`(3 + 4) × 2 − 5`,fig:``,a:`9`,v:[`9`],pasos:[`Paréntesis: 3 + 4 = 7; multiplico 7 × 2 = 14.`,`Resto: 14 − 5 = 9.`,`Respuesta: 9.`],p:`7×2=14; 14−5=9.`},{area:`Números y proporcionalidad`,topic:`jerarquia`,unidad:`Signos de agrupación`,tema:`Ejercicio 8 · Unidad 2`,q:`−[−(−5)]`,fig:``,a:`−5`,v:[`-5`],pasos:[`De dentro hacia fuera: −(−5) = 5.`,`Luego −(5) = −5.`,`Respuesta: −5.`],p:`−(−5)=5 y −(5) = −5.`},{area:`Números y proporcionalidad`,topic:`jerarquia`,unidad:`Signos de agrupación`,tema:`Ejercicio 9 · Unidad 2`,q:`(10 − 2) ÷ 4`,fig:``,a:`2`,v:[`2`],pasos:[`Paréntesis: 10 − 2 = 8.`,`Divido: 8 ÷ 4 = 2.`,`Respuesta: 2.`],p:`8÷4=2.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Resolución de problemas con operaciones básicas`,tema:`Ejercicio 1 · Unidad 3`,q:`Ana vende 8 boletos y Luis 3 veces más. ¿Cuántos boletos vendió Luis?`,fig:``,a:`24`,v:[`24`],pasos:[`Luis vendió 3 veces lo de Ana (8).`,`3 × 8 = 24.`,`Luis vendió 24 boletos.`],p:`3 × 8 = 24.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Resolución de problemas con operaciones básicas`,tema:`Ejercicio 2 · Unidad 3`,q:`Tenías $50 y compraste 9 cuadernos de $5. ¿Cuánto te sobró?`,fig:``,a:`$5`,v:[`5`,`$5`],pasos:[`Costo de los 9 cuadernos: 9 × 5 = 45.`,`Lo que sobra: 50 − 45 = 5.`,`Te sobraron $5.`],p:`Costo 9 × 5 = 45; 50 − 45 = 5.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Resolución de problemas con operaciones básicas`,tema:`Ejercicio 3 · Unidad 3`,q:`Reparten 72 dulces entre 8 niños. ¿Cuántos por niño?`,fig:``,a:`9`,v:[`9`],pasos:[`Repartir en partes iguales es dividir.`,`72 ÷ 8 = 9.`,`9 dulces por niño.`],p:`72 ÷ 8 = 9.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Resolución de problemas con operaciones básicas`,tema:`Ejercicio 4 · Unidad 3`,q:`Un termómetro marca −4 °C y sube 10. ¿Qué marca?`,fig:``,a:`6 °C`,v:[`6`],pasos:[`Subir es sumar: −4 + 10.`,`Signos distintos: 10 − 4 = 6.`,`El termómetro marca 6 °C.`],p:`−4 + 10 = 6.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Resolución de problemas con operaciones básicas`,tema:`Ejercicio 5 · Unidad 3`,q:`3 cajas con 12 vasos y una con 5: ¿cuántos vasos en total?`,fig:``,a:`41`,v:[`41`],pasos:[`3 cajas de 12: 3 × 12 = 36.`,`Más la caja de 5: 36 + 5 = 41.`,`Hay 41 vasos en total.`],p:`3×12=36; 36+5=41.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Resolución de problemas con operaciones básicas`,tema:`Ejercicio 6 · Unidad 3`,q:`Pedro pesaba 80 kg y bajó 4 kg por mes durante 3 meses. ¿Cuánto pesa?`,fig:``,a:`68 kg`,v:[`68`],pasos:[`Bajó 4 kg cada mes durante 3 meses: 4 × 3 = 12 kg.`,`80 − 12 = 68.`,`Pedro pesa 68 kg.`],p:`80 − 12 = 68.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Resolución de problemas con operaciones básicas`,tema:`Ejercicio 7 · Unidad 3`,q:`Un avión despega a −5 m del nivel (sótano) y sube 120. ¿A qué altura?`,fig:``,a:`115 m`,v:[`115`],pasos:[`Subir es sumar: −5 + 120.`,`120 − 5 = 115.`,`Está a 115 m.`],p:`−5 + 120 = 115.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Resolución de problemas con operaciones básicas`,tema:`Ejercicio 8 · Unidad 3`,q:`Si cada paquete trae 6 y llegan 9 paquetes, ¿cuántas piezas hay?`,fig:``,a:`54`,v:[`54`],pasos:[`Cada paquete trae 6 y llegan 9 paquetes.`,`6 × 9 = 54.`,`Hay 54 piezas.`],p:`6 × 9 = 54.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Resolución de problemas con operaciones básicas`,tema:`Ejercicio 9 · Unidad 3`,q:`Se compran 15 refrescos y se reparten en partes iguales 3 personas. ¿Cuántos cada una?`,fig:``,a:`5`,v:[`5`],pasos:[`Repartir 15 entre 3 es dividir.`,`15 ÷ 3 = 5.`,`5 refrescos a cada una.`],p:`15 ÷ 3 = 5.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Teoría de números`,tema:`Ejercicio 1 · Unidad 4`,q:`¿Cuáles son primos? (3, 6, 9, 13)`,fig:``,a:`3 y 13`,v:[`3 y 13`,`3, 13`,`13 y 3`,`3 13`,`3y13`],pasos:[`Un primo solo es divisible entre 1 y sí mismo.`,`3 es primo y 13 es primo.`,`6 = 2 × 3 y 9 = 3 × 3 son compuestos.`,`Respuesta: 3 y 13.`],p:`6 y 9 tienen más divisores.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Teoría de números`,tema:`Ejercicio 2 · Unidad 4`,q:`¿36 divisible entre 4?`,fig:``,a:`Sí`,v:[`Si`,`sí`],pasos:[`Criterio del 4: las dos últimas cifras deben ser múltiplo de 4.`,`36 es múltiplo de 4 (4 × 9 = 36).`,`Respuesta: Sí.`],p:`Termina en 36 y sus dos últimas cifras (36) son múltiplo de 4.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Teoría de números`,tema:`Ejercicio 3 · Unidad 4`,q:`¿405 divisible entre 9?`,fig:``,a:`Sí`,v:[`Si`,`sí`],pasos:[`Criterio del 9: la suma de las cifras debe ser múltiplo de 9.`,`4 + 0 + 5 = 9.`,`9 es múltiplo de 9, entonces Sí.`],p:`4+0+5=9, múltiplo de 9.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Teoría de números`,tema:`Ejercicio 4 · Unidad 4`,q:`Descompón 45`,fig:``,a:`3² × 5`,v:[`3^2x5`,`3²×5`,`3²x5`,`3·3·5`,`3x3x5`,`3*3*5`,`15`,`3 al cuadrado por 5`],pasos:[`45 = 9 × 5.`,`9 = 3 × 3.`,`45 = 3 × 3 × 5 = 3² × 5.`],p:`45 = 9×5 = 3×3×5.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Teoría de números`,tema:`Ejercicio 5 · Unidad 4`,q:`Descompón 100`,fig:``,a:`2² × 5²`,v:[`2^2x5^2`,`2²×5²`,`2²x5²`,`2x2x5x5`,`2·2·5·5`,`100`,`2 al cuadrado por 5 al cuadrado`],pasos:[`100 = 10 × 10.`,`10 = 2 × 5.`,`100 = 2 × 5 × 2 × 5 = 2² × 5².`],p:`100 = 10×10 = 2×5×2×5.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Teoría de números`,tema:`Ejercicio 6 · Unidad 4`,q:`MCD de 8 y 12`,fig:``,a:`4`,v:[`4`],pasos:[`8 = 2³ y 12 = 2² × 3.`,`Factores comunes al menor exponente: 2².`,`MCD = 4.`],p:`8=2³, 12=2²×3 → común 2².`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Teoría de números`,tema:`Ejercicio 7 · Unidad 4`,q:`MCM de 6 y 8`,fig:``,a:`24`,v:[`24`],pasos:[`6 = 2 × 3 y 8 = 2³.`,`Factores comunes y no comunes al mayor exponente: 2³ × 3.`,`MCM = 24.`],p:`6=2×3, 8=2³ → 2³×3 = 24.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Teoría de números`,tema:`Ejercicio 8 · Unidad 4`,q:`¿55 divisible entre 5?`,fig:``,a:`Sí`,v:[`Si`,`sí`],pasos:[`Criterio del 5: el número termina en 0 o en 5.`,`55 termina en 5.`,`Respuesta: Sí.`],p:`Termina en 5.`},{area:`Números y proporcionalidad`,topic:`mental`,unidad:`Teoría de números`,tema:`Ejercicio 9 · Unidad 4`,q:`¿Es 29 primó?`,fig:``,a:`Sí`,v:[`Si`,`sí`],pasos:[`Pruebo divisores primos hasta √29 ≈ 5.4: 2, 3 y 5.`,`29 no es par; 2 + 9 = 11 (no múltiplo de 3); no termina en 0 ni 5.`,`Ninguno lo divide, entonces 29 es primo.`],p:`No se divide entre 2,3 ni 5.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Números fraccionarios y decimales: proporcionalidad`,tema:`Ejercicio 1 · Unidad 5`,q:`4 latas cuestan $20, ¿cuánto cuestan 7?`,fig:``,a:`$35`,v:[`35`,`$35`],pasos:[`Es directa: a más latas, más costo.`,`Precio de una: 20 ÷ 4 = 5.`,`7 × 5 = 35. Respuesta: $35.`],p:`7×20÷4 = 35.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Números fraccionarios y decimales: proporcionalidad`,tema:`Ejercicio 2 · Unidad 5`,q:`A 60 km/h un viaje dura 2 h; a 120 km/h dura…`,fig:``,a:`1 h`,v:[`1`],pasos:[`Es inversa: a más velocidad, menos tiempo.`,`60 × 2 = 120 (recorrido constante).`,`120 ÷ 120 = 1. Dura 1 hora.`],p:`Inversa: 60×2÷120 = 1.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Números fraccionarios y decimales: proporcionalidad`,tema:`Ejercicio 3 · Unidad 5`,q:`En a/b = c/d el producto de medios es…`,fig:``,a:`igual al de extremos`,v:[`igual al de extremos`,`igual al producto de extremos`,`el producto de extremos`,`extremos`,`producto de extremos`],pasos:[`En toda proporción a/b = c/d se cumple a·d = b·c.`,`El producto de medios (b·c) es igual al de extremos (a·d).`,`Respuesta: igual al de extremos.`],p:`a×d = b×c.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Números fraccionarios y decimales: proporcionalidad`,tema:`Ejercicio 4 · Unidad 5`,q:`3 obreros pintan un muro en 8 h; 4 obreros tardan…`,fig:``,a:`6 h`,v:[`6`],pasos:[`Es inversa: más obreros, menos tiempo.`,`3 × 8 = 24 (obreros·hora).`,`24 ÷ 4 = 6. Tardan 6 horas.`],p:`Inversa: 3×8÷4 = 6.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Números fraccionarios y decimales: proporcionalidad`,tema:`Ejercicio 5 · Unidad 5`,q:`10 pasos miden 8 m; 15 pasos miden…`,fig:``,a:`12 m`,v:[`12`],pasos:[`Es directa.`,`8 ÷ 10 = 0.8 m por paso.`,`15 × 0.8 = 12. Miden 12 m.`],p:`15×8÷10 = 12.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Números fraccionarios y decimales: proporcionalidad`,tema:`Ejercicio 6 · Unidad 5`,q:`Si 2/5 = 6/x, x = …`,fig:``,a:`15`,v:[`15`],pasos:[`Producto cruzado: 2 · x = 5 · 6.`,`2x = 30.`,`x = 15.`],p:`2x = 30 → x = 15.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Números fraccionarios y decimales: proporcionalidad`,tema:`Ejercicio 7 · Unidad 5`,q:`Un coche recorre 90 km con 6 L; con 10 L recorre…`,fig:``,a:`150 km`,v:[`150`],pasos:[`Es directa.`,`90 ÷ 6 = 15 km por litro.`,`10 × 15 = 150. Recorre 150 km.`],p:`10×90÷6 = 150.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Números fraccionarios y decimales: proporcionalidad`,tema:`Ejercicio 8 · Unidad 5`,q:`A más personas para un pastel, menos rebanadas por persona: es…`,fig:``,a:`proporcionalidad inversa`,v:[`inversa`,`proporcionalidad inversa`],pasos:[`Una cantidad crece mientras la otra disminuye.`,`Eso define la proporcionalidad inversa.`,`Respuesta: proporcionalidad inversa.`],p:`Una crece y la otra disminuye.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Números fraccionarios y decimales: proporcionalidad`,tema:`Ejercicio 9 · Unidad 5`,q:`1 docena = 12; 3 docenas = 36. Es…`,fig:``,a:`proporcionalidad directa`,v:[`directa`,`proporcionalidad directa`],pasos:[`Las dos cantidades crecen a la vez.`,`1 → 12 y 3 → 36 conservan la misma razón (×3).`,`Respuesta: proporcionalidad directa.`],p:`Ambas crecen a la vez.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Operaciones con números fraccionarios y decimales`,tema:`Ejercicio 1 · Unidad 6`,q:`2/7 + 3/7`,fig:``,a:`5/7`,v:[`5/7`],pasos:[`Mismo denominador: sumo los numeradores.`,`2 + 3 = 5.`,`Resultado: 5/7.`],p:`Igual denominador: sumo numeradores.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Operaciones con números fraccionarios y decimales`,tema:`Ejercicio 2 · Unidad 6`,q:`1/4 + 2/4`,fig:``,a:`3/4`,v:[`3/4`],pasos:[`Mismo denominador: sumo los numeradores.`,`1 + 2 = 3.`,`Resultado: 3/4.`],p:`Solo sumo numeradores.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Operaciones con números fraccionarios y decimales`,tema:`Ejercicio 3 · Unidad 6`,q:`1/2 + 1/4`,fig:``,a:`3/4`,v:[`3/4`],pasos:[`El MCM de 2 y 4 es 4.`,`1/2 = 2/4; entonces 2/4 + 1/4 = 3/4.`,`Resultado: 3/4.`],p:`MCM 4: 2/4 + 1/4 = 3/4.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Operaciones con números fraccionarios y decimales`,tema:`Ejercicio 4 · Unidad 6`,q:`5/6 − 1/3`,fig:``,a:`1/2`,v:[`1/2`],pasos:[`Convierto 1/3 a sextos: 1/3 = 2/6.`,`5/6 − 2/6 = 3/6.`,`Simplifico: 3/6 = 1/2.`],p:`1/3 = 2/6; 5/6 − 2/6 = 3/6 = 1/2.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Operaciones con números fraccionarios y decimales`,tema:`Ejercicio 5 · Unidad 6`,q:`2/3 × 9/4`,fig:``,a:`3/2`,v:[`3/2`],pasos:[`Multiplico numeradores y denominadores: (2 × 9)/(3 × 4) = 18/12.`,`Simplifico entre 6.`,`18/12 = 3/2.`],p:`(2×9)/(3×4) = 18/12 = 3/2.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Operaciones con números fraccionarios y decimales`,tema:`Ejercicio 6 · Unidad 6`,q:`3/5 ÷ 6/10`,fig:``,a:`1`,v:[`1`],pasos:[`Dividir es multiplicar por el recíproco: 3/5 × 10/6.`,`= 30/30.`,`= 1.`],p:`3/5 × 10/6 = 30/30 = 1.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Operaciones con números fraccionarios y decimales`,tema:`Ejercicio 7 · Unidad 6`,q:`17/5 en mixta`,fig:``,a:`3⅖`,v:[`3 2/5`,`3.4`,`17/5`],pasos:[`Divido 17 ÷ 5 = 3 y sobran 2.`,`El cociente es el entero y el residuo el numerador.`,`Resultado: 3 2/5.`],p:`17 ÷ 5 = 3, sobra 2.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Operaciones con números fraccionarios y decimales`,tema:`Ejercicio 8 · Unidad 6`,q:`2¾ en impropia`,fig:``,a:`11/4`,v:[`11/4`],pasos:[`Multiplico el entero por el denominador: 2 × 4 = 8.`,`Sumo el numerador: 8 + 3 = 11.`,`Resultado: 11/4.`],p:`2×4+3 = 11.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Operaciones con números fraccionarios y decimales`,tema:`Ejercicio 9 · Unidad 6`,q:`¿2/3 y 6/9 son equivalentes?`,fig:``,a:`Sí`,v:[`Si`,`sí`],pasos:[`Producto cruzado: 2 × 9 = 18 y 3 × 6 = 18.`,`Los productos son iguales.`,`Sí son equivalentes.`],p:`2×9 = 18 y 3×6 = 18.`},{area:`Números y proporcionalidad`,topic:`porcentaje`,unidad:`Porcentajes`,tema:`Ejercicio 1 · Unidad 7`,q:`50% de 620`,fig:``,a:`310`,v:[`310`],pasos:[`50% = 1/2.`,`620 ÷ 2 = 310.`],p:`Es la mitad: 620 ÷ 2.`},{area:`Números y proporcionalidad`,topic:`porcentaje`,unidad:`Porcentajes`,tema:`Ejercicio 2 · Unidad 7`,q:`10% de 340`,fig:``,a:`34`,v:[`34`],pasos:[`10% = 0.1.`,`0.1 × 340 = 34.`],p:`Mueve el punto un lugar.`},{area:`Números y proporcionalidad`,topic:`porcentaje`,unidad:`Porcentajes`,tema:`Ejercicio 3 · Unidad 7`,q:`25% de 80`,fig:``,a:`20`,v:[`20`],pasos:[`25% = 1/4.`,`80 ÷ 4 = 20.`],p:`80 ÷ 4 = 20.`},{area:`Números y proporcionalidad`,topic:`porcentaje`,unidad:`Porcentajes`,tema:`Ejercicio 4 · Unidad 7`,q:`1/4 como %`,fig:``,a:`25%`,v:[`25%`,`25`],pasos:[`Divido 1 ÷ 4 = 0.25.`,`Multiplico por 100.`,`Resultado: 25%.`],p:`1 ÷ 4 = 0.25 → 25.`},{area:`Números y proporcionalidad`,topic:`porcentaje`,unidad:`Porcentajes`,tema:`Ejercicio 5 · Unidad 7`,q:`0.8 como %`,fig:``,a:`80%`,v:[`80%`,`80`],pasos:[`Multiplico por 100: 0.8 × 100.`,`Resultado: 80%.`],p:`Multiplica por 100.`},{area:`Números y proporcionalidad`,topic:`porcentaje`,unidad:`Porcentajes`,tema:`Ejercicio 6 · Unidad 7`,q:`40% como fracción`,fig:``,a:`2/5`,v:[`2/5`,`40/100`],pasos:[`40% = 40/100.`,`Simplifico dividiendo entre 20.`,`Resultado: 2/5.`],p:`40/100 = 2/5.`},{area:`Números y proporcionalidad`,topic:`porcentaje`,unidad:`Porcentajes`,tema:`Ejercicio 7 · Unidad 7`,q:`15% de 200`,fig:``,a:`30`,v:[`30`],pasos:[`15% = 0.15.`,`0.15 × 200 = 30.`],p:`0.15 × 200 = 30.`},{area:`Números y proporcionalidad`,topic:`porcentaje`,unidad:`Porcentajes`,tema:`Ejercicio 8 · Unidad 7`,q:`Un boleto de $300 con 10% de descuento cuesta…`,fig:``,a:`$270`,v:[`270`,`$270`],pasos:[`Descuento: 10% de 300 = 30.`,`Precio final: 300 − 30 = 270.`,`Resultado: $270.`],p:`Descuento 30; 300 − 30 = 270.`},{area:`Números y proporcionalidad`,topic:`porcentaje`,unidad:`Porcentajes`,tema:`Ejercicio 9 · Unidad 7`,q:`12 de 15 = …%`,fig:``,a:`80%`,v:[`80%`,`80`],pasos:[`Divido 12 ÷ 15 = 0.8.`,`0.8 × 100 = 80%.`,`Resultado: 80%.`],p:`12÷15 = 0.8 → 80%.`},{area:`Números y proporcionalidad`,topic:`potencias`,unidad:`Potenciación y radicación`,tema:`Ejercicio 1 · Unidad 8`,q:`3³`,fig:``,a:`27`,v:[`27`],pasos:[`3³ = 3 × 3 × 3.`,`3 × 3 = 9 y 9 × 3 = 27.`],p:`3×3×3 = 27.`},{area:`Números y proporcionalidad`,topic:`potencias`,unidad:`Potenciación y radicación`,tema:`Ejercicio 2 · Unidad 8`,q:`5²`,fig:``,a:`25`,v:[`25`],pasos:[`5² = 5 × 5.`,`5 × 5 = 25.`],p:`5×5.`},{area:`Números y proporcionalidad`,topic:`potencias`,unidad:`Potenciación y radicación`,tema:`Ejercicio 3 · Unidad 8`,q:`7⁰`,fig:``,a:`1`,v:[`1`],pasos:[`Todo número distinto de 0 elevado a 0 es 1.`,`7⁰ = 1.`],p:`Todo número a la 0 es 1.`},{area:`Números y proporcionalidad`,topic:`potencias`,unidad:`Potenciación y radicación`,tema:`Ejercicio 4 · Unidad 8`,q:`2⁻¹`,fig:``,a:`1/2`,v:[`1/2`,`0.5`],pasos:[`El exponente negativo da el recíproco.`,`2⁻¹ = 1/2.`],p:`Recíproco de 2.`},{area:`Números y proporcionalidad`,topic:`potencias`,unidad:`Potenciación y radicación`,tema:`Ejercicio 5 · Unidad 8`,q:`√64`,fig:``,a:`8`,v:[`8`],pasos:[`Busco un número que al cuadrado dé 64.`,`8 × 8 = 64.`,`√64 = 8.`],p:`8×8 = 64.`},{area:`Números y proporcionalidad`,topic:`potencias`,unidad:`Potenciación y radicación`,tema:`Ejercicio 6 · Unidad 8`,q:`∛27`,fig:``,a:`3`,v:[`3`],pasos:[`Busco un número que al cubo dé 27.`,`3 × 3 × 3 = 27.`,`∛27 = 3.`],p:`3³ = 27.`},{area:`Números y proporcionalidad`,topic:`potencias`,unidad:`Potenciación y radicación`,tema:`Ejercicio 7 · Unidad 8`,q:`10⁴`,fig:``,a:`10000`,v:[`10000`,`10,000`],pasos:[`10⁴ es 1 seguido de 4 ceros.`,`10⁴ = 10000.`],p:`Cuatro ceros.`},{area:`Números y proporcionalidad`,topic:`potencias`,unidad:`Potenciación y radicación`,tema:`Ejercicio 8 · Unidad 8`,q:`8500 en notación científica`,fig:``,a:`8.5 × 10³`,v:[`8.5x10^3`,`8.5×10³`,`8.5·10^3`,`8.5*10^3`,`8,5x10^3`,`8.5 x 10^3`],pasos:[`Muevo el punto para dejar un número entre 1 y 10: 8.5.`,`Conté 3 lugares hacia la izquierda.`,`Resultado: 8.5 × 10³.`],p:`a entre 1 y 10.`},{area:`Números y proporcionalidad`,topic:`potencias`,unidad:`Potenciación y radicación`,tema:`Ejercicio 9 · Unidad 8`,q:`√144`,fig:``,a:`12`,v:[`12`],pasos:[`Busco un número que al cuadrado dé 144.`,`12 × 12 = 144.`,`√144 = 12.`],p:`12×12 = 144.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Resolución de problemas con números fraccionarios y decimales`,tema:`Ejercicio 1 · Unidad 9`,q:`1/4 de 200`,fig:``,a:`50`,v:[`50`],pasos:[`Un cuarto de 200 es dividir entre 4.`,`200 ÷ 4 = 50.`],p:`200 ÷ 4.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Resolución de problemas con números fraccionarios y decimales`,tema:`Ejercicio 2 · Unidad 9`,q:`2/5 de 150`,fig:``,a:`60`,v:[`60`],pasos:[`Dos quintos: divido entre 5 y multiplico por 2.`,`150 ÷ 5 = 30; 30 × 2 = 60.`],p:`150 ÷ 5 × 2.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Resolución de problemas con números fraccionarios y decimales`,tema:`Ejercicio 3 · Unidad 9`,q:`«20 es el 25% del total» → total:`,fig:``,a:`80`,v:[`80`],pasos:[`El total es x y 25% de x es 20: 0.25x = 20.`,`x = 20 ÷ 0.25 = 80.`],p:`20 ÷ 0.25 = 80.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Resolución de problemas con números fraccionarios y decimales`,tema:`Ejercicio 4 · Unidad 9`,q:`3/4 de 40`,fig:``,a:`30`,v:[`30`],pasos:[`Tres cuartos de 40.`,`40 ÷ 4 = 10; 10 × 3 = 30.`],p:`40 ÷ 4 × 3.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Resolución de problemas con números fraccionarios y decimales`,tema:`Ejercicio 5 · Unidad 9`,q:`0.25 × 800`,fig:``,a:`200`,v:[`200`],pasos:[`0.25 equivale a 25%.`,`800 × 0.25 = 200.`],p:`25% de 800.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Resolución de problemas con números fraccionarios y decimales`,tema:`Ejercicio 6 · Unidad 9`,q:`5 personas hacen un trabajo en 12 horas; 10 personas en…`,fig:``,a:`6 h`,v:[`6`],pasos:[`Es inversa: más personas, menos tiempo.`,`5 × 12 = 60; 60 ÷ 10 = 6.`,`Tardan 6 horas.`],p:`Inversa: 5×12÷10.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Resolución de problemas con números fraccionarios y decimales`,tema:`Ejercicio 7 · Unidad 9`,q:`Con $45 compras 3 kg; con $75 compras…`,fig:``,a:`5 kg`,v:[`5`],pasos:[`Es directa: 45 ÷ 3 = 15 por kg.`,`75 ÷ 15 = 5.`,`Compras 5 kg.`],p:`Directa: 75×3÷45.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Resolución de problemas con números fraccionarios y decimales`,tema:`Ejercicio 8 · Unidad 9`,q:`El 30% de un número es 15; el número es…`,fig:``,a:`50`,v:[`50`],pasos:[`0.30x = 15.`,`x = 15 ÷ 0.30 = 50.`,`El número es 50.`],p:`15 ÷ 0.30.`},{area:`Números y proporcionalidad`,topic:`fracciones`,unidad:`Resolución de problemas con números fraccionarios y decimales`,tema:`Ejercicio 9 · Unidad 9`,q:`1/6 de 72`,fig:``,a:`12`,v:[`12`],pasos:[`Un sexto de 72 es dividir entre 6.`,`72 ÷ 6 = 12.`],p:`72 ÷ 6.`},{area:`Álgebra`,topic:`algebra`,unidad:`Significado y uso de las literales`,tema:`Ejercicio 1 · Unidad 10`,q:`Coeficiente de 5y`,fig:``,a:`5`,v:[`5`],pasos:[`El coeficiente es el número que multiplica a la literal.`,`En 5y, el 5 multiplica a y.`,`Respuesta: 5.`],p:`El número que multiplica a la literal.`},{area:`Álgebra`,topic:`algebra`,unidad:`Significado y uso de las literales`,tema:`Ejercicio 2 · Unidad 10`,q:`Parte literal de −4x²y`,fig:``,a:`x²y`,v:[`x^2y`,`x²y`],pasos:[`La parte literal son las literales con sus exponentes.`,`En −4x²y la parte literal es x²y.`,`Respuesta: x²y.`],p:`Las literales con sus potencias.`},{area:`Álgebra`,topic:`algebra`,unidad:`Significado y uso de las literales`,tema:`Ejercicio 3 · Unidad 10`,q:`«El doble de x más 3»`,fig:``,a:`2x + 3`,v:[`2x+3`,`2x + 3`],pasos:[`El doble de x es 2x.`,`Más 3: 2x + 3.`,`Expresión: 2x + 3.`],p:`Doble → 2x.`},{area:`Álgebra`,topic:`algebra`,unidad:`Significado y uso de las literales`,tema:`Ejercicio 4 · Unidad 10`,q:`«Un número menos su mitad»`,fig:``,a:`x − x/2`,v:[`x-x/2`,`x - x/2`,`x−x/2`,`x - 1/2 x`,`x(1 - 1/2)`],pasos:[`Un número es x y su mitad es x/2.`,`Resto la mitad: x − x/2.`,`Expresión: x − x/2.`],p:`Literal menos la mitad.`},{area:`Álgebra`,topic:`algebra`,unidad:`Significado y uso de las literales`,tema:`Ejercicio 5 · Unidad 10`,q:`«El cuadrado de a»`,fig:``,a:`a²`,v:[`a^2`,`a2`,`a²`],pasos:[`El cuadrado es elevar a la 2.`,`Expresión: a².`],p:`Potencia al cuadrado.`},{area:`Álgebra`,topic:`algebra`,unidad:`Significado y uso de las literales`,tema:`Ejercicio 6 · Unidad 10`,q:`Número de términos de 4x − 2y + 9`,fig:``,a:`3`,v:[`3`],pasos:[`Los términos se separan con + o −.`,`4x, −2y y 9 son tres términos.`,`Respuesta: 3.`],p:`4x, −2y y 9.`},{area:`Álgebra`,topic:`algebra`,unidad:`Significado y uso de las literales`,tema:`Ejercicio 7 · Unidad 10`,q:`«La tercera parte de b»`,fig:``,a:`b/3`,v:[`b/3`,`b÷3`,`b entre 3`],pasos:[`La tercera parte es dividir entre 3.`,`Expresión: b/3.`],p:`Dividir entre 3.`},{area:`Álgebra`,topic:`algebra`,unidad:`Significado y uso de las literales`,tema:`Ejercicio 8 · Unidad 10`,q:`«El producto de dos números»`,fig:``,a:`xy`,v:[`xy`,`x·y`,`x*y`,`x × y`],pasos:[`Producto = multiplicar.`,`Dos números: x y y.`,`Expresión: xy.`],p:`Producto = multiplicación.`},{area:`Álgebra`,topic:`algebra`,unidad:`Significado y uso de las literales`,tema:`Ejercicio 9 · Unidad 10`,q:`Expresión para «5 más el doble de z»`,fig:``,a:`5 + 2z`,v:[`5+2z`,`5 + 2z`,`2z+5`,`2z + 5`],pasos:[`El doble de z es 2z.`,`5 más eso: 5 + 2z.`,`Expresión: 5 + 2z.`],p:`Si z es el número.`},{area:`Álgebra`,topic:`algebra`,unidad:`Valor numérico`,tema:`Ejercicio 1 · Unidad 11`,q:`x + 7 con x = 5`,fig:``,a:`12`,v:[`12`],pasos:[`Sustituyo x = 5: 5 + 7.`,`= 12.`],p:`5 + 7.`},{area:`Álgebra`,topic:`algebra`,unidad:`Valor numérico`,tema:`Ejercicio 2 · Unidad 11`,q:`3x con x = 4`,fig:``,a:`12`,v:[`12`],pasos:[`Sustituyo x = 4: 3 × 4.`,`= 12.`],p:`3 × 4.`},{area:`Álgebra`,topic:`algebra`,unidad:`Valor numérico`,tema:`Ejercicio 3 · Unidad 11`,q:`2x + 1 con x = 3`,fig:``,a:`7`,v:[`7`],pasos:[`Sustituyo x = 3: 2 × 3 + 1.`,`6 + 1 = 7.`],p:`2×3 + 1.`},{area:`Álgebra`,topic:`algebra`,unidad:`Valor numérico`,tema:`Ejercicio 4 · Unidad 11`,q:`x² con x = 6`,fig:``,a:`36`,v:[`36`],pasos:[`Sustituyo x = 6: 6².`,`6 × 6 = 36.`],p:`6×6.`},{area:`Álgebra`,topic:`algebra`,unidad:`Valor numérico`,tema:`Ejercicio 5 · Unidad 11`,q:`x² con x = −2`,fig:``,a:`4`,v:[`4`],pasos:[`Sustituyo x = −2: (−2)².`,`(−2) × (−2) = 4.`],p:`(−2)² = 4.`},{area:`Álgebra`,topic:`algebra`,unidad:`Valor numérico`,tema:`Ejercicio 6 · Unidad 11`,q:`y/4 con y = 20`,fig:``,a:`5`,v:[`5`],pasos:[`Sustituyo y = 20: 20 ÷ 4.`,`= 5.`],p:`20 ÷ 4.`},{area:`Álgebra`,topic:`algebra`,unidad:`Valor numérico`,tema:`Ejercicio 7 · Unidad 11`,q:`3a + b con a=2, b=5`,fig:``,a:`11`,v:[`11`],pasos:[`Sustituyo: 3 × 2 + 5.`,`6 + 5 = 11.`],p:`3×2 + 5.`},{area:`Álgebra`,topic:`algebra`,unidad:`Valor numérico`,tema:`Ejercicio 8 · Unidad 11`,q:`2x − y con x=8, y=3`,fig:``,a:`13`,v:[`13`],pasos:[`Sustituyo: 2 × 8 − 3.`,`16 − 3 = 13.`],p:`16 − 3.`},{area:`Álgebra`,topic:`algebra`,unidad:`Valor numérico`,tema:`Ejercicio 9 · Unidad 11`,q:`x² − 4 con x = 5`,fig:``,a:`21`,v:[`21`],pasos:[`Sustituyo x = 5: 5² − 4.`,`25 − 4 = 21.`],p:`25 − 4.`},{area:`Álgebra`,topic:`algebra`,unidad:`Operaciones con polinomios`,tema:`Ejercicio 1 · Unidad 12`,q:`(2x + 3) + (4x + 1)`,fig:``,a:`6x + 4`,v:[`6x+4`,`6x + 4`],pasos:[`Elimino los paréntesis (nada cambia de signo).`,`Sumo semejantes: 2x + 4x = 6x.`,`Constantes: 3 + 1 = 4.`,`Resultado: 6x + 4.`],p:`Junta semejantes.`},{area:`Álgebra`,topic:`algebra`,unidad:`Operaciones con polinomios`,tema:`Ejercicio 2 · Unidad 12`,q:`(5x − 2) − (3x + 1)`,fig:``,a:`2x − 3`,v:[`2x-3`,`2x − 3`,`2x - 3`],pasos:[`Al restar, cambio los signos de (3x + 1): −3x − 1.`,`5x − 3x = 2x.`,`−2 − 1 = −3.`,`Resultado: 2x − 3.`],p:`Cambia signos: −3x−1.`},{area:`Álgebra`,topic:`algebra`,unidad:`Operaciones con polinomios`,tema:`Ejercicio 3 · Unidad 12`,q:`x³ · x²`,fig:``,a:`x⁵`,v:[`x^5`,`x⁵`],pasos:[`Al multiplicar potencias de la misma base, sumo los exponentes.`,`3 + 2 = 5.`,`Resultado: x⁵.`],p:`5 salido de exponentes: 3+2.`},{area:`Álgebra`,topic:`algebra`,unidad:`Operaciones con polinomios`,tema:`Ejercicio 4 · Unidad 12`,q:`3x · 2y`,fig:``,a:`6xy`,v:[`6xy`,`6xy`],pasos:[`Multiplico coeficientes: 3 × 2 = 6.`,`Multiplico literales: x · y = xy.`,`Resultado: 6xy.`],p:`Coeﬁcientes y letras.`},{area:`Álgebra`,topic:`algebra`,unidad:`Operaciones con polinomios`,tema:`Ejercicio 5 · Unidad 12`,q:`(2x² + x) − (x² + x)`,fig:``,a:`x²`,v:[`x^2`,`x²`],pasos:[`Cambio los signos del segundo: −x² − x.`,`2x² − x² = x².`,`x − x = 0.`,`Resultado: x².`],p:`2x²−x² = x²; x−x = 0.`},{area:`Álgebra`,topic:`algebra`,unidad:`Operaciones con polinomios`,tema:`Ejercicio 6 · Unidad 12`,q:`4x ÷ x`,fig:``,a:`4`,v:[`4`],pasos:[`Divido coeficientes: 4 ÷ 1 = 4.`,`x ÷ x = x¹⁻¹ = x⁰ = 1.`,`Resultado: 4.`],p:`x¹⁻¹ = x⁰ = 1.`},{area:`Álgebra`,topic:`algebra`,unidad:`Operaciones con polinomios`,tema:`Ejercicio 7 · Unidad 12`,q:`6x⁵ ÷ 2x²`,fig:``,a:`3x³`,v:[`3x^3`,`3x³`],pasos:[`Divido coeficientes: 6 ÷ 2 = 3.`,`Divido potencias: x⁵ ÷ x² = x³.`,`Resultado: 3x³.`],p:`6÷2 y 5−2.`},{area:`Álgebra`,topic:`algebra`,unidad:`Operaciones con polinomios`,tema:`Ejercicio 8 · Unidad 12`,q:`(x + 2) + (x + 3)`,fig:``,a:`2x + 5`,v:[`2x+5`,`2x + 5`],pasos:[`Sumo semejantes: x + x = 2x.`,`Constantes: 2 + 3 = 5.`,`Resultado: 2x + 5.`],p:`x+x y 2+3.`},{area:`Álgebra`,topic:`algebra`,unidad:`Operaciones con polinomios`,tema:`Ejercicio 9 · Unidad 12`,q:`x⁶ ÷ x⁴`,fig:``,a:`x²`,v:[`x^2`,`x²`],pasos:[`Al dividir potencias de la misma base, resto los exponentes.`,`6 − 4 = 2.`,`Resultado: x².`],p:`Resta exponentes: 6−4.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con expresiones algebraicas`,tema:`Ejercicio 1 · Unidad 13`,q:`Un número más 8 es 20 → el número es…`,fig:``,a:`12`,v:[`12`],pasos:[`x + 8 = 20.`,`x = 20 − 8 = 12.`],p:`x + 8 = 20.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con expresiones algebraicas`,tema:`Ejercicio 2 · Unidad 13`,q:`El doble de un número es 8 → el número es…`,fig:``,a:`4`,v:[`4`],pasos:[`2x = 8.`,`x = 8 ÷ 2 = 4.`],p:`2x = 8.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con expresiones algebraicas`,tema:`Ejercicio 3 · Unidad 13`,q:`x + 2x = 30 → x = …`,fig:``,a:`10`,v:[`10`],pasos:[`x + 2x = 3x = 30.`,`x = 30 ÷ 3 = 10.`],p:`3x = 30.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con expresiones algebraicas`,tema:`Ejercicio 4 · Unidad 13`,q:`3x + 4 = 19 → x = …`,fig:``,a:`5`,v:[`5`],pasos:[`3x + 4 = 19 → 3x = 19 − 4 = 15.`,`x = 15 ÷ 3 = 5.`],p:`3x = 15.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con expresiones algebraicas`,tema:`Ejercicio 5 · Unidad 13`,q:`Un número menos 5 es 9 → el número…`,fig:``,a:`14`,v:[`14`],pasos:[`x − 5 = 9.`,`x = 9 + 5 = 14.`],p:`x − 5 = 9.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con expresiones algebraicas`,tema:`Ejercicio 6 · Unidad 13`,q:`La mitad de un número es 9 → el número…`,fig:``,a:`18`,v:[`18`],pasos:[`x/2 = 9.`,`x = 9 × 2 = 18.`],p:`x/2 = 9.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con expresiones algebraicas`,tema:`Ejercicio 7 · Unidad 13`,q:`Edad: hijo x, padre el triple; suman 48 → x = …`,fig:``,a:`12`,v:[`12`],pasos:[`El padre tiene el triple: 3x.`,`x + 3x = 4x = 48.`,`x = 48 ÷ 4 = 12.`],p:`x + 3x = 48.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con expresiones algebraicas`,tema:`Ejercicio 8 · Unidad 13`,q:`Dos números consecutivos suman 15 → los números…`,fig:``,a:`7 y 8`,v:[`7 y 8`,`7, 8`,`8 y 7`],pasos:[`Planteo x + (x+1) = 15.`,`2x + 1 = 15 → 2x = 14 → x = 7.`,`Los números son 7 y 8.`],p:`x + (x+1) = 15.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con expresiones algebraicas`,tema:`Ejercicio 9 · Unidad 13`,q:`«Un número aumentado en su triple es 40» → x = …`,fig:``,a:`10`,v:[`10`],pasos:[`Un número x, su triple 3x.`,`x + 3x = 4x = 40.`,`x = 40 ÷ 4 = 10.`],p:`x + 3x = 40.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de primer grado y despejes`,tema:`Ejercicio 1 · Unidad 14`,q:`x + 3 = 10 → x =`,fig:``,a:`7`,v:[`7`],pasos:[`El +3 pasa restando: x = 10 − 3.`,`x = 7.`],p:`+3 → −3.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de primer grado y despejes`,tema:`Ejercicio 2 · Unidad 14`,q:`x − 7 = 4 → x =`,fig:``,a:`11`,v:[`11`],pasos:[`El −7 pasa sumando: x = 4 + 7.`,`x = 11.`],p:`−7 → +7.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de primer grado y despejes`,tema:`Ejercicio 3 · Unidad 14`,q:`2x = 14 → x =`,fig:``,a:`7`,v:[`7`],pasos:[`El 2 pasa dividiendo: x = 14 ÷ 2.`,`x = 7.`],p:`El 2 divide.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de primer grado y despejes`,tema:`Ejercicio 4 · Unidad 14`,q:`4x + 1 = 13 → x =`,fig:``,a:`3`,v:[`3`],pasos:[`4x = 13 − 1 = 12.`,`x = 12 ÷ 4 = 3.`],p:`4x = 12 → x = 3.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de primer grado y despejes`,tema:`Ejercicio 5 · Unidad 14`,q:`x/3 = 6 → x =`,fig:``,a:`18`,v:[`18`],pasos:[`El ÷3 pasa multiplicando: x = 6 × 3.`,`x = 18.`],p:`×3.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de primer grado y despejes`,tema:`Ejercicio 6 · Unidad 14`,q:`5x − 2 = 8 → x =`,fig:``,a:`2`,v:[`2`],pasos:[`5x = 8 + 2 = 10.`,`x = 10 ÷ 5 = 2.`],p:`5x = 10 → 2.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de primer grado y despejes`,tema:`Ejercicio 7 · Unidad 14`,q:`2x + 3 = 3x → x =`,fig:``,a:`3`,v:[`3`],pasos:[`Resto 2x en ambos lados: 3 = x.`,`x = 3.`],p:`3 = x.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de primer grado y despejes`,tema:`Ejercicio 8 · Unidad 14`,q:`3(x + 1) = 12 → x =`,fig:``,a:`3`,v:[`3`],pasos:[`Distribuyo: 3x + 3 = 12.`,`3x = 12 − 3 = 9.`,`x = 9 ÷ 3 = 3.`],p:`Distribuye: 3x+3 = 12.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de primer grado y despejes`,tema:`Ejercicio 9 · Unidad 14`,q:`x + 5 = 5x + 1 → x =`,fig:``,a:`1`,v:[`1`],pasos:[`Quito x a la izquierda: 5 = 5x + 1 − x = 4x + 1.`,`Resto 1: 4 = 4x.`,`x = 1.`],p:`5−1 = 5x−x → 4 = 4x.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de ecuaciones de primer grado`,tema:`Ejercicio 1 · Unidad 15`,q:`x + 3 = 9`,fig:``,a:`6`,v:[`6`],pasos:[`x = 9 − 3.`,`x = 6.`],p:`x = 9 − 3.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de ecuaciones de primer grado`,tema:`Ejercicio 2 · Unidad 15`,q:`4x = 28`,fig:``,a:`7`,v:[`7`],pasos:[`x = 28 ÷ 4.`,`x = 7.`],p:`x = 28 ÷ 4.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de ecuaciones de primer grado`,tema:`Ejercicio 3 · Unidad 15`,q:`2x − 1 = 7`,fig:``,a:`4`,v:[`4`],pasos:[`2x = 7 + 1 = 8.`,`x = 8 ÷ 2 = 4.`],p:`2x = 8.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de ecuaciones de primer grado`,tema:`Ejercicio 4 · Unidad 15`,q:`x/4 = 5`,fig:``,a:`20`,v:[`20`],pasos:[`x = 4 × 5.`,`x = 20.`],p:`x = 4×5.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de ecuaciones de primer grado`,tema:`Ejercicio 5 · Unidad 15`,q:`x/3 + 1 = 4`,fig:``,a:`9`,v:[`9`],pasos:[`x/3 = 4 − 1 = 3.`,`x = 3 × 3 = 9.`],p:`x/3 = 3 → 9.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de ecuaciones de primer grado`,tema:`Ejercicio 6 · Unidad 15`,q:`3x/2 = 6`,fig:``,a:`4`,v:[`4`],pasos:[`3x = 6 × 2 = 12.`,`x = 12 ÷ 3 = 4.`],p:`3x = 12 → 4.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de ecuaciones de primer grado`,tema:`Ejercicio 7 · Unidad 15`,q:`2x + x = 15`,fig:``,a:`5`,v:[`5`],pasos:[`2x + x = 3x = 15.`,`x = 15 ÷ 3 = 5.`],p:`3x = 15.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de ecuaciones de primer grado`,tema:`Ejercicio 8 · Unidad 15`,q:`5x = 2x + 9`,fig:``,a:`3`,v:[`3`],pasos:[`5x − 2x = 9.`,`3x = 9 → x = 3.`],p:`3x = 9.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de ecuaciones de primer grado`,tema:`Ejercicio 9 · Unidad 15`,q:`x + 6 = 4x`,fig:``,a:`2`,v:[`2`],pasos:[`6 = 4x − x = 3x.`,`x = 6 ÷ 3 = 2.`],p:`6 = 3x → 2.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con ecuaciones de primer grado`,tema:`Ejercicio 1 · Unidad 16`,q:`La mitad de un número es 15 → el número…`,fig:``,a:`30`,v:[`30`],pasos:[`x/2 = 15.`,`x = 15 × 2 = 30.`],p:`x/2 = 15.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con ecuaciones de primer grado`,tema:`Ejercicio 2 · Unidad 16`,q:`Un número más 12 es 25 → el número…`,fig:``,a:`13`,v:[`13`],pasos:[`x + 12 = 25.`,`x = 25 − 12 = 13.`],p:`x + 12 = 25.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con ecuaciones de primer grado`,tema:`Ejercicio 3 · Unidad 16`,q:`Dos consecutivos suman 17 → los números…`,fig:``,a:`8 y 9`,v:[`8 y 9`,`8, 9`,`9 y 8`],pasos:[`Planteo x + (x+1) = 17.`,`2x + 1 = 17 → 2x = 16 → x = 8.`,`Son 8 y 9.`],p:`x + x+1 = 17.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con ecuaciones de primer grado`,tema:`Ejercicio 4 · Unidad 16`,q:`El doble de un número menos 2 es 10 → x =…`,fig:``,a:`6`,v:[`6`],pasos:[`2x − 2 = 10.`,`2x = 10 + 2 = 12.`,`x = 12 ÷ 2 = 6.`],p:`2x − 2 = 10.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con ecuaciones de primer grado`,tema:`Ejercicio 5 · Unidad 16`,q:`Tres números consecutivos suman 21 → el menor…`,fig:``,a:`6`,v:[`6`],pasos:[`El menor es x: x + (x+1) + (x+2) = 21.`,`3x + 3 = 21 → 3x = 18 → x = 6.`],p:`6+7+8 = 21.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con ecuaciones de primer grado`,tema:`Ejercicio 6 · Unidad 16`,q:`El triple de un número es 27 → x =…`,fig:``,a:`9`,v:[`9`],pasos:[`3x = 27.`,`x = 27 ÷ 3 = 9.`],p:`3x = 27.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con ecuaciones de primer grado`,tema:`Ejercicio 7 · Unidad 16`,q:`«Ana tiene 5 más que Beto; suman 25» → Beto…`,fig:``,a:`10`,v:[`10`],pasos:[`Beto = x, Ana = x + 5.`,`x + (x+5) = 25 → 2x = 20.`,`x = 10. Beto tiene 10.`],p:`x + (x+5) = 25 → x = 10.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con ecuaciones de primer grado`,tema:`Ejercicio 8 · Unidad 16`,q:`Un número aumentado en la mitad de sí mismo es 9 → x =…`,fig:``,a:`6`,v:[`6`],pasos:[`x + x/2 = 9 → (3/2)x = 9.`,`x = 9 · (2/3) = 6.`],p:`x + x/2 = 9 → 3x/2 = 9 → x = 6.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con ecuaciones de primer grado`,tema:`Ejercicio 9 · Unidad 16`,q:`Suma de pares consecutivos que da 14 → los números…`,fig:``,a:`6 y 8`,v:[`6 y 8`,`6, 8`,`8 y 6`],pasos:[`Pares consecutivos: x y x + 2.`,`x + (x+2) = 14 → 2x = 12 → x = 6.`,`Son 6 y 8.`],p:`x + (x+2) = 14 → x = 6.`},{area:`Álgebra`,topic:`algebra`,unidad:`Sistemas de ecuaciones lineales (2 × 2)`,tema:`Ejercicio 1 · Unidad 17`,q:`x + y = 4, x − y = 0 → x =…`,fig:``,a:`2`,v:[`2`],pasos:[`Sumo las ecuaciones: (x+y) + (x−y) = 4 + 0.`,`2x = 4.`,`x = 4 ÷ 2 = 2.`],p:`Sumo: 2x = 4.`},{area:`Álgebra`,topic:`algebra`,unidad:`Sistemas de ecuaciones lineales (2 × 2)`,tema:`Ejercicio 2 · Unidad 17`,q:`Mismo sistema → y =…`,fig:``,a:`2`,v:[`2`],pasos:[`Sustituyo x = 2 en x + y = 4.`,`2 + y = 4 → y = 2.`],p:`2 + y = 4.`},{area:`Álgebra`,topic:`algebra`,unidad:`Sistemas de ecuaciones lineales (2 × 2)`,tema:`Ejercicio 3 · Unidad 17`,q:`x + y = 8, x = 3 → y =…`,fig:``,a:`5`,v:[`5`],pasos:[`Sustituyo x = 3: 3 + y = 8.`,`y = 8 − 3 = 5.`],p:`3 + y = 8.`},{area:`Álgebra`,topic:`algebra`,unidad:`Sistemas de ecuaciones lineales (2 × 2)`,tema:`Ejercicio 4 · Unidad 17`,q:`2x = 10 → x =…`,fig:``,a:`5`,v:[`5`],pasos:[`2x = 10.`,`x = 10 ÷ 2 = 5.`],p:`Primer paso de reducción.`},{area:`Álgebra`,topic:`algebra`,unidad:`Sistemas de ecuaciones lineales (2 × 2)`,tema:`Ejercicio 5 · Unidad 17`,q:`En x − y = 2 con x = 5 → y =…`,fig:``,a:`3`,v:[`3`],pasos:[`Sustituyo x = 5: 5 − y = 2.`,`5 − 2 = y → y = 3.`],p:`5 − y = 2.`},{area:`Álgebra`,topic:`algebra`,unidad:`Sistemas de ecuaciones lineales (2 × 2)`,tema:`Ejercicio 6 · Unidad 17`,q:`y = 2x − 1 sustituido en x + y = 8 → x =…`,fig:``,a:`3`,v:[`3`],pasos:[`Sustituyo y en la primera: x + (2x − 1) = 8.`,`3x − 1 = 8 → 3x = 9.`,`x = 3.`],p:`x + 2x − 1 = 8 → 3x = 9.`},{area:`Álgebra`,topic:`algebra`,unidad:`Sistemas de ecuaciones lineales (2 × 2)`,tema:`Ejercicio 7 · Unidad 17`,q:`x + y = 10, x − y = 4 → x =…`,fig:``,a:`7`,v:[`7`],pasos:[`Sumo: x + y + x − y = 10 + 4.`,`2x = 14.`,`x = 7.`],p:`2x = 14.`},{area:`Álgebra`,topic:`algebra`,unidad:`Sistemas de ecuaciones lineales (2 × 2)`,tema:`Ejercicio 8 · Unidad 17`,q:`Mismo sistema → y =…`,fig:``,a:`3`,v:[`3`],pasos:[`Sustituyo x = 7: 7 + y = 10.`,`y = 3.`],p:`7 + y = 10.`},{area:`Álgebra`,topic:`algebra`,unidad:`Sistemas de ecuaciones lineales (2 × 2)`,tema:`Ejercicio 9 · Unidad 17`,q:`Sistema con 0 = 5 al reducir significa…`,fig:``,a:`no hay solución`,v:[`no hay solución`,`sin solución`,`no existe`,`ninguna`],pasos:[`Al reducir se obtiene 0 = 5, una falsedad.`,`Es imposible → el sistema no tiene solución.`,`Las rectas son paralelas.`],p:`Falsedad → rectas paralelas.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con sistemas de ecuaciones`,tema:`Ejercicio 1 · Unidad 18`,q:`Dos números suman 20 y se diferencian en 4 → el mayor…`,fig:``,a:`12`,v:[`12`],pasos:[`Planteo x + y = 20 y x − y = 4.`,`Sumo: 2x = 24.`,`x = 12. El mayor es 12.`],p:`x+y=20, x−y=4.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con sistemas de ecuaciones`,tema:`Ejercicio 2 · Unidad 18`,q:`El mayor es 12 → el menor…`,fig:``,a:`8`,v:[`8`],pasos:[`12 + y = 20.`,`y = 20 − 12 = 8. El menor es 8.`],p:`12+8 = 20.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con sistemas de ecuaciones`,tema:`Ejercicio 3 · Unidad 18`,q:`3x + 2y = 19 y x = 3 → y =…`,fig:``,a:`5`,v:[`5`],pasos:[`Sustituyo x = 3: 3(3) + 2y = 19.`,`9 + 2y = 19 → 2y = 10.`,`y = 5.`],p:`9+2y = 19.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con sistemas de ecuaciones`,tema:`Ejercicio 4 · Unidad 18`,q:`Si A = 2B y A + B = 27 → B =…`,fig:``,a:`9`,v:[`9`],pasos:[`Sustituyo A = 2B en A + B = 27.`,`2B + B = 3B = 27.`,`B = 27 ÷ 3 = 9.`],p:`3B = 27.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con sistemas de ecuaciones`,tema:`Ejercicio 5 · Unidad 18`,q:`2 boletos + 1 palomita = 70; 1 boleto + 1 palomita = 45 → boleto =…`,fig:``,a:`25`,v:[`25`,`$25`],pasos:[`Resto las ecuaciones: (2B + P) − (B + P) = 70 − 45.`,`B = 25.`,`El boleto cuesta $25.`],p:`Resta: boleto = 25.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con sistemas de ecuaciones`,tema:`Ejercicio 6 · Unidad 18`,q:`Mismo problema → palomita =…`,fig:``,a:`20`,v:[`20`,`$20`],pasos:[`Sustituyo 25 + P = 45.`,`P = 45 − 25 = 20. La palomita cuesta $20.`],p:`25 + p = 45.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con sistemas de ecuaciones`,tema:`Ejercicio 7 · Unidad 18`,q:`x + y = 15 y x = y + 5 → y =…`,fig:``,a:`5`,v:[`5`],pasos:[`x = y + 5: (y + 5) + y = 15.`,`2y + 5 = 15 → 2y = 10.`,`y = 5.`],p:`2y + 5 = 15.`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con sistemas de ecuaciones`,tema:`Ejercicio 8 · Unidad 18`,q:`Mismo sistema → x =…`,fig:``,a:`10`,v:[`10`],pasos:[`x = y + 5 = 5 + 5 = 10.`,`x = 10.`],p:`x = y + 5 = 5 + 5 = 10`},{area:`Álgebra`,topic:`algebra`,unidad:`Resolución de problemas con sistemas de ecuaciones`,tema:`Ejercicio 9 · Unidad 18`,q:`Un sistema que da x negativa para «cantidad de sillas»…`,fig:``,a:`Revisa el planteo`,v:[`Revisa el planteo`,`revisar el planteo`,`revisar el planteamiento`],pasos:[`Una cantidad (sillas) no puede ser negativa.`,`Si x sale negativa, el planteamiento está mal.`,`Respuesta: revisar el planteo.`],p:`Las cantidades no pueden ser negativas.`},{area:`Álgebra`,topic:`algebra`,unidad:`Productos notables y factorización`,tema:`Ejercicio 1 · Unidad 19`,q:`(x + 1)²`,fig:``,a:`x² + 2x + 1`,v:[`x^2+2x+1`,`x²+2x+1`,`x^2 + 2x + 1`],pasos:[`Binomio al cuadrado: cuadrado del primero + doble producto + cuadrado del segundo.`,`x² + 2(x)(1) + 1².`,`= x² + 2x + 1.`],p:`Doble producto 2x.`},{area:`Álgebra`,topic:`algebra`,unidad:`Productos notables y factorización`,tema:`Ejercicio 2 · Unidad 19`,q:`(x − 2)²`,fig:``,a:`x² − 4x + 4`,v:[`x^2-4x+4`,`x²−4x+4`,`x² - 4x + 4`,`x^2 - 4x + 4`],pasos:[`x² − 2(x)(2) + 2².`,`= x² − 4x + 4.`],p:`Termino −2·x·2.`},{area:`Álgebra`,topic:`algebra`,unidad:`Productos notables y factorización`,tema:`Ejercicio 3 · Unidad 19`,q:`(x + 4)(x − 4)`,fig:``,a:`x² − 16`,v:[`x^2-16`,`x²−16`,`x^2 - 16`],pasos:[`Conjugados: cuadrado del primero menos cuadrado del segundo.`,`x² − 4².`,`= x² − 16.`],p:`Conjugados.`},{area:`Álgebra`,topic:`algebra`,unidad:`Productos notables y factorización`,tema:`Ejercicio 4 · Unidad 19`,q:`(x + 1)(x + 2)`,fig:``,a:`x² + 3x + 2`,v:[`x^2+3x+2`,`x²+3x+2`],pasos:[`Término común: x² + (1+2)x + (1)(2).`,`= x² + 3x + 2.`],p:`Suma 3, producto 2.`},{area:`Álgebra`,topic:`algebra`,unidad:`Productos notables y factorización`,tema:`Ejercicio 5 · Unidad 19`,q:`Factor común de 8x + 12`,fig:``,a:`4(2x + 3)`,v:[`4(2x+3)`,`4(2x + 3)`,`2(4x+6)`],pasos:[`MCD de 8 y 12 es 4.`,`8x ÷ 4 = 2x y 12 ÷ 4 = 3.`,`= 4(2x + 3).`],p:`4 es el MCD.`},{area:`Álgebra`,topic:`algebra`,unidad:`Productos notables y factorización`,tema:`Ejercicio 6 · Unidad 19`,q:`x² − 25`,fig:``,a:`(x + 5)(x − 5)`,v:[`(x+5)(x-5)`,`(x + 5)(x - 5)`,`(x-5)(x+5)`],pasos:[`Es una diferencia de cuadrados: x² − 5².`,`= (x + 5)(x − 5).`],p:`Dif. de cuadrados.`},{area:`Álgebra`,topic:`algebra`,unidad:`Productos notables y factorización`,tema:`Ejercicio 7 · Unidad 19`,q:`x² + 6x + 9`,fig:``,a:`(x + 3)²`,v:[`(x+3)^2`,`(x+3)²`,`(x + 3)^2`],pasos:[`Es un trinomio cuadrado perfecto: x² + 2(x)(3) + 3².`,`= (x + 3)².`],p:`TCP.`},{area:`Álgebra`,topic:`algebra`,unidad:`Productos notables y factorización`,tema:`Ejercicio 8 · Unidad 19`,q:`x² + 5x + 6`,fig:``,a:`(x + 2)(x + 3)`,v:[`(x+2)(x+3)`,`(x + 2)(x + 3)`,`(x+3)(x+2)`],pasos:[`Busco dos números que sumen 5 y multipliquen 6.`,`2 + 3 = 5 y 2 × 3 = 6.`,`= (x + 2)(x + 3).`],p:`2 y 3 suman 5, producto 6.`},{area:`Álgebra`,topic:`algebra`,unidad:`Productos notables y factorización`,tema:`Ejercicio 9 · Unidad 19`,q:`(2x + 1)²`,fig:``,a:`4x² + 4x + 1`,v:[`4x^2+4x+1`,`4x²+4x+1`],pasos:[`(2x)² + 2(2x)(1) + 1².`,`= 4x² + 4x + 1.`],p:`(2x)², 2·2x·1, 1².`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de segundo grado`,tema:`Ejercicio 1 · Unidad 20`,q:`x² − 4 = 0 → x =`,fig:``,a:`2 y −2`,v:[`2 y -2`,`2 y −2`,`-2 y 2`,`±2`],pasos:[`x² − 4 = 0 → x² = 4.`,`x = ±√4 = ±2.`,`Soluciones: 2 y −2.`],p:`x² = 4.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de segundo grado`,tema:`Ejercicio 2 · Unidad 20`,q:`x² − 4x + 4 = 0 → x =`,fig:``,a:`2 (doble)`,v:[`2`,`2 (doble)`],pasos:[`Es (x − 2)² = 0.`,`x − 2 = 0 → x = 2.`,`Solución doble: 2.`],p:`TCP (x−2)².`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de segundo grado`,tema:`Ejercicio 3 · Unidad 20`,q:`x² + 5x + 4 = 0 → x =`,fig:``,a:`−1 y −4`,v:[`-1 y -4`,`−1 y −4`,`-4 y -1`,`-1 y −4`],pasos:[`Busco dos números que sumen 5 y multipliquen 4: 1 y 4.`,`(x + 1)(x + 4) = 0.`,`x = −1 y x = −4.`],p:`1 y 4 suman 5.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de segundo grado`,tema:`Ejercicio 4 · Unidad 20`,q:`x² = 25 → x =`,fig:``,a:`5 y −5`,v:[`5 y -5`,`5 y −5`,`±5`],pasos:[`x = ±√25.`,`x = 5 y x = −5.`],p:`Ambas raíces.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de segundo grado`,tema:`Ejercicio 5 · Unidad 20`,q:`x² + 6x + 9 = 0 → x =`,fig:``,a:`−3 (doble)`,v:[`-3`,`−3`,`-3 (doble)`],pasos:[`Es (x + 3)² = 0.`,`x + 3 = 0 → x = −3.`,`Solución doble: −3.`],p:`TCP.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de segundo grado`,tema:`Ejercicio 6 · Unidad 20`,q:`x² − 7x + 12 = 0 → x =`,fig:``,a:`3 y 4`,v:[`3 y 4`,`3, 4`,`4 y 3`],pasos:[`Busco dos números que sumen 7 y multipliquen 12: 3 y 4.`,`(x − 3)(x − 4) = 0.`,`x = 3 y x = 4.`],p:`3 y 4.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de segundo grado`,tema:`Ejercicio 7 · Unidad 20`,q:`x² + x = 0 → x =`,fig:``,a:`0 y −1`,v:[`0 y -1`,`0 y −1`,`-1 y 0`,`0, -1`],pasos:[`Factorizo x(x + 1) = 0.`,`x = 0 o x + 1 = 0.`,`x = 0 y x = −1.`],p:`x(x+1) = 0.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de segundo grado`,tema:`Ejercicio 8 · Unidad 20`,q:`Discriminante Δ < 0 significa…`,fig:``,a:`sin soluciones reales`,v:[`sin soluciones reales`,`no tiene solución real`,`no hay solución real`,`ninguna`],pasos:[`El discriminante es Δ = b² − 4ac.`,`Si Δ < 0, su raíz no existe en los reales.`,`La ecuación no tiene soluciones reales.`],p:`Raíz negativa.`},{area:`Álgebra`,topic:`algebra`,unidad:`Ecuaciones de segundo grado`,tema:`Ejercicio 9 · Unidad 20`,q:`En x² + 2x + 1 = 0, Δ = …`,fig:``,a:`0`,v:[`0`],pasos:[`a = 1, b = 2, c = 1.`,`Δ = 2² − 4(1)(1) = 4 − 4.`,`Δ = 0.`],p:`4 − 4 = 0 (una solución).`},{area:`Álgebra`,topic:`algebra`,unidad:`Problemas con ecuaciones de segundo grado`,tema:`Ejercicio 1 · Unidad 21`,q:`x² = 64 → x (medida)`,fig:``,a:`8`,v:[`8`],pasos:[`x = ±√64 = ±8.`,`Como x es una medida, tomamos el positivo.`,`x = 8.`],p:`Descarto −8.`},{area:`Álgebra`,topic:`algebra`,unidad:`Problemas con ecuaciones de segundo grado`,tema:`Ejercicio 2 · Unidad 21`,q:`x(x + 1) = 12 → x > 0`,fig:``,a:`3`,v:[`3`],pasos:[`Busco dos números consecutivos cuyo producto sea 12: 3 y 4.`,`x(x+1) = 3·4 = 12.`,`x = 3.`],p:`3·4 = 12.`},{area:`Álgebra`,topic:`algebra`,unidad:`Problemas con ecuaciones de segundo grado`,tema:`Ejercicio 3 · Unidad 21`,q:`x² + 3x − 4 = 0 → x > 0`,fig:``,a:`1`,v:[`1`],pasos:[`Factorizo: (x + 4)(x − 1) = 0.`,`x = −4 o x = 1.`,`Como x > 0, x = 1.`],p:`(x+4)(x−1).`},{area:`Álgebra`,topic:`algebra`,unidad:`Problemas con ecuaciones de segundo grado`,tema:`Ejercicio 4 · Unidad 21`,q:`Rectángulo de área 20 con un lado el doble → lado menor`,fig:``,a:`√10 ≈ 3.16`,v:[`3.16`,`3,16`,`√10`,`3.2`],pasos:[`Lados x y 2x; el área es x · 2x = 2x².`,`2x² = 20 → x² = 10.`,`x = √10 ≈ 3.16.`],p:`2x² = 20.`},{area:`Álgebra`,topic:`algebra`,unidad:`Problemas con ecuaciones de segundo grado`,tema:`Ejercicio 5 · Unidad 21`,q:`x² = 2x → x (positivo)`,fig:``,a:`2`,v:[`2`],pasos:[`x² = 2x → x² − 2x = 0.`,`x(x − 2) = 0 → x = 0 o x = 2.`,`Positivo: x = 2.`],p:`x(x−2) = 0.`},{area:`Álgebra`,topic:`algebra`,unidad:`Problemas con ecuaciones de segundo grado`,tema:`Ejercicio 6 · Unidad 21`,q:`Cuadrado de área 121 → lado`,fig:``,a:`11`,v:[`11`],pasos:[`Lado = √121.`,`= 11.`],p:`√121.`},{area:`Álgebra`,topic:`algebra`,unidad:`Problemas con ecuaciones de segundo grado`,tema:`Ejercicio 7 · Unidad 21`,q:`Producto de 7 y 8 =`,fig:``,a:`56`,v:[`56`],pasos:[`7 × 8 = 56.`,`El producto es 56.`],p:`consecutivos.`},{area:`Álgebra`,topic:`algebra`,unidad:`Problemas con ecuaciones de segundo grado`,tema:`Ejercicio 8 · Unidad 21`,q:`¿Cuál se descarta en x = 8 o x = −9 para «lado»?`,fig:``,a:`−9`,v:[`-9`,`−9`,`9`],pasos:[`Un lado no puede medir una cantidad negativa.`,`x = −9 no tiene sentido.`,`Se descarta x = −9.`],p:`Medida negativa.`},{area:`Álgebra`,topic:`algebra`,unidad:`Problemas con ecuaciones de segundo grado`,tema:`Ejercicio 9 · Unidad 21`,q:`x(x + 5) = 36 con x > 0 → x`,fig:``,a:`4`,v:[`4`],pasos:[`Busco x tal que x(x+5) = 36.`,`4 · 9 = 36.`,`x = 4.`],p:`4·9 = 36.`},{area:`Álgebra`,topic:`algebra`,unidad:`Gráficas de función lineal y cuadrática`,tema:`Ejercicio 1 · Unidad 22`,q:`y = 3x + 2: ¿recta o parábola?`,fig:``,a:`Recta`,v:[`Recta`,`recta`,`una recta`],pasos:[`El grado de x es 1.`,`Las funciones lineales trazan una recta.`],p:`Grado 1.`},{area:`Álgebra`,topic:`algebra`,unidad:`Gráficas de función lineal y cuadrática`,tema:`Ejercicio 2 · Unidad 22`,q:`y = x² − 1: ¿recta o parábola?`,fig:``,a:`Parábola`,v:[`Parábola`,`parabola`,`una parábola`],pasos:[`El grado de x es 2.`,`Las funciones cuadráticas trazan una parábola.`],p:`Grado 2.`},{area:`Álgebra`,topic:`algebra`,unidad:`Gráficas de función lineal y cuadrática`,tema:`Ejercicio 3 · Unidad 22`,q:`En y = 2x, si x = 3 → y =`,fig:``,a:`6`,v:[`6`],pasos:[`y = 2x = 2 × 3.`,`y = 6.`],p:`2·3.`},{area:`Álgebra`,topic:`algebra`,unidad:`Gráficas de función lineal y cuadrática`,tema:`Ejercicio 4 · Unidad 22`,q:`En y = 3x + 1, si x = 0 → y =`,fig:``,a:`1`,v:[`1`],pasos:[`y = 3(0) + 1.`,`= 1. Es la ordenada al origen.`],p:`Ordenada al origen.`},{area:`Álgebra`,topic:`algebra`,unidad:`Gráficas de función lineal y cuadrática`,tema:`Ejercicio 5 · Unidad 22`,q:`y = −x² abre hacia…`,fig:``,a:`abajo`,v:[`abajo`,`hacia abajo`,`hacia abajo`],pasos:[`El coeficiente a = −1 (negativo).`,`Una parábola con a < 0 abre hacia abajo.`],p:`a < 0.`},{area:`Álgebra`,topic:`algebra`,unidad:`Gráficas de función lineal y cuadrática`,tema:`Ejercicio 6 · Unidad 22`,q:`¿y = −2x + 1 sube o baja?`,fig:``,a:`baja`,v:[`baja`,`decrece`,`hacia abajo`],pasos:[`La pendiente es m = −2.`,`Pendiente negativa → la recta baja.`],p:`Pendiente −2.`},{area:`Álgebra`,topic:`algebra`,unidad:`Gráficas de función lineal y cuadrática`,tema:`Ejercicio 7 · Unidad 22`,q:`Puntos de y = x + 1 para x = 2`,fig:``,a:`(2, 3)`,v:[`(2,3)`,`2, 3`,`(2, 3)`],pasos:[`y = x + 1 = 2 + 1 = 3.`,`El punto es (2, 3).`],p:`2+1.`},{area:`Álgebra`,topic:`algebra`,unidad:`Gráficas de función lineal y cuadrática`,tema:`Ejercicio 8 · Unidad 22`,q:`Vértice de y = x² está en…`,fig:``,a:`(0,0)`,v:[`(0,0)`,`el origen`,`(0, 0)`],pasos:[`y = x² tiene su mínimo en x = 0.`,`y = 0. El vértice está en (0, 0).`],p:`Mínimo de la parábola.`},{area:`Álgebra`,topic:`algebra`,unidad:`Gráficas de función lineal y cuadrática`,tema:`Ejercicio 9 · Unidad 22`,q:`y = 5 es…`,fig:``,a:`una recta horizontal`,v:[`una recta horizontal`,`recta horizontal`,`horizontal`],pasos:[`La pendiente es 0 (no aparece x).`,`y siempre vale 5.`,`Es una recta horizontal.`],p:`Pendiente 0.`},{area:`Álgebra`,topic:`algebra`,unidad:`Relaciones de proporcionalidad en el plano cartesiano`,tema:`Ejercicio 1 · Unidad 23`,q:`En (4, 7), 4 es la…`,fig:``,a:`abscisa (x)`,v:[`abscisa`,`abscisa (x)`,`la abscisa`],pasos:[`La primera coordenada es la abscisa (eje x).`,`En (4, 7), el 4 es la abscisa.`],p:`Primera coordenada.`},{area:`Álgebra`,topic:`algebra`,unidad:`Relaciones de proporcionalidad en el plano cartesiano`,tema:`Ejercicio 2 · Unidad 23`,q:`La constante de 3/1 = 6/2 es…`,fig:``,a:`3`,v:[`3`],pasos:[`k = y/x.`,`3/1 = 3 y 6/2 = 3.`,`La constante de proporcionalidad es 3.`],p:`k = y/x.`},{area:`Álgebra`,topic:`algebra`,unidad:`Relaciones de proporcionalidad en el plano cartesiano`,tema:`Ejercicio 3 · Unidad 23`,q:`¿(2,4) y (3,6) son proporcionales?`,fig:``,a:`Sí`,v:[`Si`,`sí`,`S`],pasos:[`Razones: 4/2 = 2 y 6/3 = 2.`,`La constante es la misma.`,`Sí son proporcionales.`],p:`Ambas razones 2.`},{area:`Álgebra`,topic:`algebra`,unidad:`Relaciones de proporcionalidad en el plano cartesiano`,tema:`Ejercicio 4 · Unidad 23`,q:`¿(1,1) y (2,3)?`,fig:``,a:`No`,v:[`No`,`no`,`No.`],pasos:[`Razones: 1/1 = 1 y 3/2 = 1.5.`,`Son distintas.`,`No son proporcionales.`],p:`1 vs 1.5.`},{area:`Álgebra`,topic:`algebra`,unidad:`Relaciones de proporcionalidad en el plano cartesiano`,tema:`Ejercicio 5 · Unidad 23`,q:`Recta proporcional pasa por…`,fig:``,a:`el origen (0,0)`,v:[`el origen`,`pasa por el origen`,`(0,0)`,`el origen (0,0)`],pasos:[`En y = kx, si x = 0 entonces y = 0.`,`La recta proporcional pasa por el origen (0,0).`],p:`Clave del bloque.`},{area:`Álgebra`,topic:`algebra`,unidad:`Relaciones de proporcionalidad en el plano cartesiano`,tema:`Ejercicio 6 · Unidad 23`,q:`y = 4x: con x = 3, y =`,fig:``,a:`12`,v:[`12`],pasos:[`y = 4x = 4 × 3.`,`y = 12.`],p:`4·3.`},{area:`Álgebra`,topic:`algebra`,unidad:`Relaciones de proporcionalidad en el plano cartesiano`,tema:`Ejercicio 7 · Unidad 23`,q:`Tabla x: 2→6, 3→9, k =`,fig:``,a:`3`,v:[`3`],pasos:[`k = 6/2 = 3 (y 9/3 = 3).`,`La constante es 3.`],p:`6/2 = 3.`},{area:`Álgebra`,topic:`algebra`,unidad:`Relaciones de proporcionalidad en el plano cartesiano`,tema:`Ejercicio 8 · Unidad 23`,q:`Graficar (0,0) y (1,5) → recta con k =`,fig:``,a:`5`,v:[`5`],pasos:[`k = y/x = 5/1.`,`La pendiente de la recta es 5.`],p:`Pendiente 5.`},{area:`Álgebra`,topic:`algebra`,unidad:`Relaciones de proporcionalidad en el plano cartesiano`,tema:`Ejercicio 9 · Unidad 23`,q:`Un punto en el eje y tiene x =`,fig:``,a:`0`,v:[`0`],pasos:[`Todos los puntos del eje y tienen x = 0.`],p:`Está sobre el eje vertical.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Estadística: conceptos básicos`,tema:`Ejercicio 1 · Unidad 24`,q:`Estudiamos TODOS los autos del estacionamiento → …`,fig:``,a:`población`,v:[`población`,`poblacion`],pasos:[`Se estudia el conjunto completo.`,`Eso es la población.`],p:`El conjunto completo.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Estadística: conceptos básicos`,tema:`Ejercicio 2 · Unidad 24`,q:`Investigamos a 40 de 1000 alumnos → …`,fig:``,a:`muestra`,v:[`muestra`],pasos:[`Solo se observa una parte del conjunto.`,`Eso es la muestra.`],p:`Subconjunto.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Estadística: conceptos básicos`,tema:`Ejercicio 3 · Unidad 24`,q:`'Rojo' es un …`,fig:``,a:`dato`,v:[`dato`],pasos:[`'Rojo' es un valor registrado.`,`Es un dato.`],p:`Un valor.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Estadística: conceptos básicos`,tema:`Ejercicio 4 · Unidad 24`,q:`Edad es variable…`,fig:``,a:`cuantitativa`,v:[`cuantitativa`],pasos:[`La edad se expresa con números.`,`Es una variable cuantitativa.`],p:`Números.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Estadística: conceptos básicos`,tema:`Ejercicio 5 · Unidad 24`,q:`Color de ojos es variable…`,fig:``,a:`cualitativa`,v:[`cualitativa`],pasos:[`El color de ojos se clasifica en categorías.`,`Es una variable cualitativa.`],p:`Categorías.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Estadística: conceptos básicos`,tema:`Ejercicio 6 · Unidad 24`,q:`Cada elemento de la población es un…`,fig:``,a:`individuo`,v:[`individuo`],pasos:[`Cada unidad de la población.`,`Es el individuo.`],p:`Unidad estadística.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Estadística: conceptos básicos`,tema:`Ejercicio 7 · Unidad 24`,q:`Elegir la muestra es el…`,fig:``,a:`muestreo`,v:[`muestreo`],pasos:[`Es el proceso de selección de la muestra.`,`Se llama muestreo.`],p:`Proceso de selección.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Estadística: conceptos básicos`,tema:`Ejercicio 8 · Unidad 24`,q:`Lanzar un dado y registrar 5 → '5' es un…`,fig:``,a:`dato`,v:[`dato`],pasos:[`El '5' es un valor observado.`,`Es un dato.`],p:`Valor registrado.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Estadística: conceptos básicos`,tema:`Ejercicio 9 · Unidad 24`,q:`Número de hermanos es variable…`,fig:``,a:`cuantitativa discreta`,v:[`cuantitativa discreta`,`discreta`],pasos:[`Se mide con números enteros contables.`,`Es una variable cuantitativa discreta.`],p:`Entero contable.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Frecuencias absoluta y relativa`,tema:`Ejercicio 1 · Unidad 25`,q:`Con N = 20, fi = 5 → hi =`,fig:``,a:`0.25 (25%)`,v:[`0.25`,`25%`,`0.25 (25%)`],pasos:[`hi = fi ÷ N = 5 ÷ 20.`,`= 0.25 = 25%.`],p:`5/20.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Frecuencias absoluta y relativa`,tema:`Ejercicio 2 · Unidad 25`,q:`Con N = 50, fi = 10 → hi =`,fig:``,a:`0.2`,v:[`0.2`],pasos:[`hi = 10 ÷ 50 = 0.2.`],p:`10/50.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Frecuencias absoluta y relativa`,tema:`Ejercicio 3 · Unidad 25`,q:`El 35% en decimal =`,fig:``,a:`0.35`,v:[`0.35`],pasos:[`35 ÷ 100 = 0.35.`],p:`35/100.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Frecuencias absoluta y relativa`,tema:`Ejercicio 4 · Unidad 25`,q:`El 0.75 en fracción =`,fig:``,a:`3/4`,v:[`3/4`],pasos:[`0.75 = 75/100.`,`Simplifico entre 25: 3/4.`],p:`75/100 = 3/4.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Frecuencias absoluta y relativa`,tema:`Ejercicio 5 · Unidad 25`,q:`Suma de las frecuencias relativas =`,fig:``,a:`1 (100%)`,v:[`1`,`1 (100%)`,`100%`],pasos:[`Las frecuencias relativas siempre suman 1.`,`Es decir, 100%.`],p:`Siempre.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Frecuencias absoluta y relativa`,tema:`Ejercicio 6 · Unidad 25`,q:`Suma de frecuencias absolutas =`,fig:``,a:`N (total de datos)`,v:[`N`,`el total de datos`,`N (total de datos)`],pasos:[`Cada dato se cuenta una vez.`,`La suma es N, el total de datos.`],p:`Definición.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Frecuencias absoluta y relativa`,tema:`Ejercicio 7 · Unidad 25`,q:`N = 40, fi = 10 → hi`,fig:``,a:`0.25`,v:[`0.25`,`25%`],pasos:[`hi = 10 ÷ 40 = 0.25.`,`= 25%.`],p:`1/4, 25%.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Frecuencias absoluta y relativa`,tema:`Ejercicio 8 · Unidad 25`,q:`hi = 0.1 es…`,fig:``,a:`10%`,v:[`10%`,`10`],pasos:[`0.1 × 100 = 10%.`],p:`×100.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Frecuencias absoluta y relativa`,tema:`Ejercicio 9 · Unidad 25`,q:`En 100 lanzamientos, sol = 60 → fi sol =`,fig:``,a:`60`,v:[`60`],pasos:[`La frecuencia absoluta es el número de veces.`,`La moneda cayó sol 60 veces.`],p:`Absoluta.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Gráficas estadísticas`,tema:`Ejercicio 1 · Unidad 26`,q:`Para comparar categorías →`,fig:``,a:`barras`,v:[`barras`,`gráfica de barras`,`de barras`,`barras`],pasos:[`Cada categoría es una barra.`,`Sirve para comparar categorías.`],p:`Típico.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Gráficas estadísticas`,tema:`Ejercicio 2 · Unidad 26`,q:`Parte del total (25%, etc.) →`,fig:``,a:`circular`,v:[`circular`,`pastel`,`de pastel`,`sectores`],pasos:[`Cada parte se representa como sector del total.`,`Es la gráfica circular (de pastel).`],p:`Pastel.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Gráficas estadísticas`,tema:`Ejercicio 3 · Unidad 26`,q:`Datos agrupados en rangos →`,fig:``,a:`histograma`,v:[`histograma`],pasos:[`Los datos se agrupan en intervalos con barras contiguas.`,`Es el histograma.`],p:`Barras juntas.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Gráficas estadísticas`,tema:`Ejercicio 4 · Unidad 26`,q:`Ver tendencia en el tiempo →`,fig:``,a:`poligonal`,v:[`poligonal`,`de línea`,`línea`,`poligonal de línea`],pasos:[`Une los puntos con una línea.`,`Muestra la tendencia en el tiempo.`],p:`Línea.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Gráficas estadísticas`,tema:`Ejercicio 5 · Unidad 26`,q:`25% en un pastel es…`,fig:``,a:`90°`,v:[`90°`,`90`],pasos:[`25% de 360°.`,`0.25 × 360 = 90°.`],p:`0.25×360.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Gráficas estadísticas`,tema:`Ejercicio 6 · Unidad 26`,q:`50% en un pastel es…`,fig:``,a:`180°`,v:[`180°`,`180`],pasos:[`50% de 360° = 180°.`,`Media vuelta.`],p:`Media vuelta.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Gráficas estadísticas`,tema:`Ejercicio 7 · Unidad 26`,q:`Barras del histograma se tocan…`,fig:``,a:`porque hay continuidad`,v:[`por continuidad`,`porque hay continuidad`,`continuidad`],pasos:[`Los intervalos son continuos, sin huecos.`,`Por eso las barras se tocan.`],p:`Intervalos.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Gráficas estadísticas`,tema:`Ejercicio 8 · Unidad 26`,q:`Una barra de altura 8 de N=24 es…`,fig:``,a:`un tercio (≈33%)`,v:[`33%`,`un tercio`,`1/3`,`≈33%`],pasos:[`8 ÷ 24 = 1/3 ≈ 0.33.`,`≈ 33%.`],p:`8/24.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Gráficas estadísticas`,tema:`Ejercicio 9 · Unidad 26`,q:`La barra más alta es la…`,fig:``,a:`de mayor frecuencia`,v:[`la de mayor frecuencia`,`mayor frecuencia`,`de mayor frecuencia`],pasos:[`La altura representa la frecuencia.`,`La más alta es la más frecuente.`],p:`Interpretación.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Media, mediana y moda`,tema:`Ejercicio 1 · Unidad 27`,q:`Media de 2, 4, 6 =`,fig:``,a:`4`,v:[`4`],pasos:[`(2 + 4 + 6) ÷ 3 = 12 ÷ 3.`,`= 4.`],p:`12/3.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Media, mediana y moda`,tema:`Ejercicio 2 · Unidad 27`,q:`Mediana de 1, 1, 2, 2 =`,fig:``,a:`1.5`,v:[`1.5`],pasos:[`Hay 4 datos (par): los dos centrales son 1 y 2.`,`(1 + 2) ÷ 2 = 1.5.`],p:`(1+2)/2.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Media, mediana y moda`,tema:`Ejercicio 3 · Unidad 27`,q:`Moda de 2, 2, 3, 4 =`,fig:``,a:`2`,v:[`2`],pasos:[`El 2 se repite dos veces.`,`Moda = 2.`],p:`El repetido.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Media, mediana y moda`,tema:`Ejercicio 4 · Unidad 27`,q:`Moda de 1, 2, 3, 4 =`,fig:``,a:`no existe`,v:[`no existe`,`no hay`,`ninguna`],pasos:[`Ningún valor se repite.`,`No hay moda.`],p:`Todos distintos.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Media, mediana y moda`,tema:`Ejercicio 5 · Unidad 27`,q:`Mediana de 7, 1, 4, 2, 5 =`,fig:``,a:`4`,v:[`4`],pasos:[`Ordeno: 1, 2, 4, 5, 7.`,`El dato central es 4.`],p:`Ordena: 1,2,4,5,7.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Media, mediana y moda`,tema:`Ejercicio 6 · Unidad 27`,q:`Media de 100, 2, 3 =`,fig:``,a:`35`,v:[`35`],pasos:[`(100 + 2 + 3) ÷ 3 = 105 ÷ 3.`,`= 35. El 100 sesga el promedio.`],p:`105/3, sesgada por el 100.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Media, mediana y moda`,tema:`Ejercicio 7 · Unidad 27`,q:`Mediana de 1,2,2,3,40 =`,fig:``,a:`2`,v:[`2`],pasos:[`Ordenada: 1, 2, 2, 3, 40.`,`El dato central (posición 3) es 2.`],p:`Central tras ordenar.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Media, mediana y moda`,tema:`Ejercicio 8 · Unidad 27`,q:`Si N es par, la mediana es el promedio de…`,fig:``,a:`los dos centrales`,v:[`los dos centrales`,`los dos datos centrales`,`los centrales`],pasos:[`Con N par no hay valor central único.`,`La mediana es el promedio de los dos datos centrales.`],p:`Regla.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Media, mediana y moda`,tema:`Ejercicio 9 · Unidad 27`,q:`Dos valores con moda → se llama…`,fig:``,a:`bimodal`,v:[`bimodal`],pasos:[`Dos valores comparten la mayor frecuencia.`,`La distribución es bimodal.`],p:`Dos modas.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Experimentos y espacio muestral`,tema:`Ejercicio 1 · Unidad 28`,q:`Lanzar un dado es un experimento…`,fig:``,a:`aleatorio`,v:[`aleatorio`],pasos:[`No se puede predecir el resultado.`,`Es un experimento aleatorio.`],p:`No se predice.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Experimentos y espacio muestral`,tema:`Ejercicio 2 · Unidad 28`,q:`Sol a 1000 °C se derrite es…`,fig:``,a:`determinista`,v:[`determinista`],pasos:[`El resultado es siempre el mismo (seguro).`,`Es un experimento determinista.`],p:`Resultado seguro.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Experimentos y espacio muestral`,tema:`Ejercicio 3 · Unidad 28`,q:`Nº de caras de una moneda (Ω) =`,fig:``,a:`2`,v:[`2`],pasos:[`Los resultados son águila o sol.`,`El espacio muestral tiene 2 resultados.`],p:`Águila o sol.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Experimentos y espacio muestral`,tema:`Ejercicio 4 · Unidad 28`,q:`Ω de un dado =`,fig:``,a:`{1,2,3,4,5,6}`,v:[`{1,2,3,4,5,6}`,`1,2,3,4,5,6`,`{1, 2, 3, 4, 5, 6}`,`1, 2, 3, 4, 5, 6`],pasos:[`Resultados posibles de un dado.`,`Ω = {1, 2, 3, 4, 5, 6}.`],p:`6 resultados.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Experimentos y espacio muestral`,tema:`Ejercicio 5 · Unidad 28`,q:`Primos en un dado (1–6) =`,fig:``,a:`{2, 3, 5}`,v:[`{2,3,5}`,`{2, 3, 5}`,`2, 3 y 5`,`2,3,5`],pasos:[`Los números primos entre 1 y 6.`,`Son 2, 3 y 5.`],p:`Evento.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Experimentos y espacio muestral`,tema:`Ejercicio 6 · Unidad 28`,q:`Moneda × dado da…`,fig:``,a:`12`,v:[`12`],pasos:[`2 resultados de la moneda por 6 del dado.`,`2 × 6 = 12.`],p:`2×6.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Experimentos y espacio muestral`,tema:`Ejercicio 7 · Unidad 28`,q:`Dos monedas dan…`,fig:``,a:`4 resultados`,v:[`4`,`4 resultados`],pasos:[`Águila-Águila, Águila-Sol, Sol-Águila, Sol-Sol.`,`4 resultados.`],p:`HH, HT, TH, TT.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Experimentos y espacio muestral`,tema:`Ejercicio 8 · Unidad 28`,q:`«Sacar 7» en un dado es un evento…`,fig:``,a:`imposible (nunca)`,v:[`imposible`,`imposible (nunca)`,`0`],pasos:[`El dado solo da del 1 al 6.`,`Sacar 7 nunca ocurre: evento imposible.`],p:`No está en Ω.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Experimentos y espacio muestral`,tema:`Ejercicio 9 · Unidad 28`,q:`Ω de {dado par} =`,fig:``,a:`{2, 4, 6}`,v:[`{2,4,6}`,`{2, 4, 6}`,`2, 4 y 6`,`2,4,6`],pasos:[`Los resultados pares de un dado.`,`Ω = {2, 4, 6}.`],p:`Evento.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Probabilidad: teórica y frecuencial`,tema:`Ejercicio 1 · Unidad 29`,q:`P(6) en un dado =`,fig:``,a:`1/6`,v:[`1/6`],pasos:[`1 caso favorable (el 6) de 6 posibles.`,`P = 1/6.`],p:`1 favorable.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Probabilidad: teórica y frecuencial`,tema:`Ejercicio 2 · Unidad 29`,q:`P(impar) en un dado =`,fig:``,a:`3/6 = 1/2`,v:[`1/2`,`3/6`],pasos:[`Impares: 1, 3 y 5 → 3 casos.`,`P = 3/6 = 1/2.`],p:`1,3,5.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Probabilidad: teórica y frecuencial`,tema:`Ejercicio 3 · Unidad 29`,q:`P(águila o sol) =`,fig:``,a:`1 (seguro)`,v:[`1`,`1 (seguro)`,`100%`],pasos:[`Siempre sale águila o sol.`,`P = 2/2 = 1 (evento seguro).`],p:`2/2.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Probabilidad: teórica y frecuencial`,tema:`Ejercicio 4 · Unidad 29`,q:`P(de 7 en dado) =`,fig:``,a:`0`,v:[`0`,`0%`],pasos:[`El 7 no está en el espacio muestral de un dado.`,`P = 0 (imposible).`],p:`Imposible.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Probabilidad: teórica y frecuencial`,tema:`Ejercicio 5 · Unidad 29`,q:`P(no par) en dado =`,fig:``,a:`1/2`,v:[`1/2`],pasos:[`Pares: 2, 4, 6 → P(par) = 1/2.`,`Complemento: 1 − 1/2 = 1/2.`],p:`Complemento.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Probabilidad: teórica y frecuencial`,tema:`Ejercicio 6 · Unidad 29`,q:`En 50 intentos, 20 éxitos → P ≈`,fig:``,a:`0.4`,v:[`0.4`,`40%`,`2/5`],pasos:[`Probabilidad frecuencial = éxitos ÷ intentos.`,`20 ÷ 50 = 0.4.`],p:`20/50.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Probabilidad: teórica y frecuencial`,tema:`Ejercicio 7 · Unidad 29`,q:`P(rojo) si rojos = 4 de 10 =`,fig:``,a:`0.4`,v:[`0.4`,`2/5`,`40%`],pasos:[`P = casos favorables ÷ total.`,`4 ÷ 10 = 0.4.`],p:`4/10.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Probabilidad: teórica y frecuencial`,tema:`Ejercicio 8 · Unidad 29`,q:`Saco de 3 bolas rojas y 2 azules → P(azul) =`,fig:``,a:`2/5`,v:[`2/5`,`0.4`,`40%`],pasos:[`2 bolas azules de 5 en total.`,`P = 2/5.`],p:`2 de 5.`},{area:`Estadística y probabilidad`,topic:`estadistica`,unidad:`Probabilidad: teórica y frecuencial`,tema:`Ejercicio 9 · Unidad 29`,q:`0.75 en % =`,fig:``,a:`75%`,v:[`75%`,`75`],pasos:[`0.75 × 100 = 75%.`],p:`×100.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Figuras geométricas y ángulos`,tema:`Ejercicio 1 · Unidad 30`,q:`90° es un ángulo…`,fig:`<svg viewBox="0 0 170 120" width="160" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="100" x2="150" y2="100" stroke="#2563EB" stroke-width="2"/><line x1="20" y1="100" x2="20" y2="18" stroke="#2563EB" stroke-width="2"/><rect x="20" y="85" width="15" height="15" fill="none" stroke="#10B981" stroke-width="1.6"/><text x="42" y="93" font-size="13" fill="#065F46">90° recto</text></svg>`,a:`recto`,v:[`recto`],pasos:[`Mide exactamente 90°.`,`Es un ángulo recto.`],p:`Cuadradito.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Figuras geométricas y ángulos`,tema:`Ejercicio 2 · Unidad 30`,q:`30° es…`,fig:`<svg viewBox="0 0 170 120" width="160" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="100" x2="150" y2="100" stroke="#2563EB" stroke-width="2"/><line x1="20" y1="100" x2="128" y2="34" stroke="#2563EB" stroke-width="2"/><path d="M62,100 A42,42 0 0,0 50,72" fill="none" stroke="#10B981" stroke-width="1.6"/><text x="66" y="88" font-size="13" fill="#065F46">30° agudo</text></svg>`,a:`agudo`,v:[`agudo`],pasos:[`Es menor de 90°.`,`Es un ángulo agudo.`],p:`< 90°.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Figuras geométricas y ángulos`,tema:`Ejercicio 3 · Unidad 30`,q:`170° es…`,fig:`<svg viewBox="0 0 190 120" width="180" xmlns="http://www.w3.org/2000/svg"><line x1="95" y1="100" x2="180" y2="100" stroke="#2563EB" stroke-width="2"/><line x1="95" y1="100" x2="14" y2="86" stroke="#2563EB" stroke-width="2"/><path d="M135,100 A40,40 0 0,1 65,84" fill="none" stroke="#10B981" stroke-width="1.6"/><text x="70" y="74" font-size="13" fill="#065F46">170° obtuso</text></svg>`,a:`obtuso`,v:[`obtuso`],pasos:[`Está entre 90° y 180°.`,`Es un ángulo obtuso.`],p:`Entre 90 y 180.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Figuras geométricas y ángulos`,tema:`Ejercicio 4 · Unidad 30`,q:`180° es…`,fig:`<svg viewBox="0 0 210 95" width="200" xmlns="http://www.w3.org/2000/svg"><line x1="15" y1="72" x2="195" y2="72" stroke="#2563EB" stroke-width="2"/><path d="M60,72 A45,45 0 0,1 150,72" fill="none" stroke="#10B981" stroke-width="1.6"/><circle cx="105" cy="72" r="3.5" fill="#2563EB"/><text x="86" y="48" font-size="13" fill="#065F46">180° llano</text></svg>`,a:`llano`,v:[`llano`],pasos:[`Mide 180° y forma una línea recta.`,`Es un ángulo llano.`],p:`Recta.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Figuras geométricas y ángulos`,tema:`Ejercicio 5 · Unidad 30`,q:`Rectas que nunca se cruzan →`,fig:``,a:`paralelas`,v:[`paralelas`],pasos:[`Tienen la misma dirección y nunca se cruzan.`,`Son rectas paralelas.`],p:`Misma dirección.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Figuras geométricas y ángulos`,tema:`Ejercicio 6 · Unidad 30`,q:`Rectas que forman 90° →`,fig:``,a:`perpendiculares`,v:[`perpendiculares`],pasos:[`Forman un ángulo de 90°.`,`Son rectas perpendiculares.`],p:`Esquina recta.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Figuras geométricas y ángulos`,tema:`Ejercicio 7 · Unidad 30`,q:`Rectas que se cruzan en un punto →`,fig:``,a:`secantes`,v:[`secantes`],pasos:[`Se cruzan en un punto.`,`Son rectas secantes.`],p:`Corte.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Figuras geométricas y ángulos`,tema:`Ejercicio 8 · Unidad 30`,q:`La vuelta completa mide…`,fig:``,a:`360°`,v:[`360°`,`360`],pasos:[`Una vuelta completa equivale a todo el círculo.`,`Mide 360°.`],p:`Todo el círculo.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Figuras geométricas y ángulos`,tema:`Ejercicio 9 · Unidad 30`,q:`Opuestos por el vértice son…`,fig:``,a:`iguales`,v:[`iguales`,`son iguales`],pasos:[`Al cruzar dos rectas, los ángulos opuestos por el vértice miden igual.`,`Son iguales.`],p:`Regla del cruce.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Polígonos: triángulos y cuadriláteros`,tema:`Ejercicio 1 · Unidad 31`,q:`Suma de ángulos de un pentágono =`,fig:`<svg viewBox="0 0 200 175" width="175" xmlns="http://www.w3.org/2000/svg"><polygon points="100,15 185,78 152,168 48,168 15,78" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><text x="58" y="100" font-size="13" fill="#1E3A8A">5 lados</text></svg>`,a:`540°`,v:[`540°`,`540`],pasos:[`Suma de ángulos internos = (n − 2) · 180°.`,`(5 − 2) · 180° = 3 · 180°.`,`= 540°.`],p:`(5−2)×180.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Polígonos: triángulos y cuadriláteros`,tema:`Ejercicio 2 · Unidad 31`,q:`Triángulo con 3 lados iguales →`,fig:``,a:`equilátero`,v:[`equilátero`,`equilatero`],pasos:[`Tiene sus tres lados iguales.`,`Es un triángulo equilátero.`],p:`3 iguales.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Polígonos: triángulos y cuadriláteros`,tema:`Ejercicio 3 · Unidad 31`,q:`Triángulo con 2 lados iguales →`,fig:``,a:`isósceles`,v:[`isósceles`,`isosceles`],pasos:[`Tiene dos lados iguales.`,`Es un triángulo isósceles.`],p:`2 iguales.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Polígonos: triángulos y cuadriláteros`,tema:`Ejercicio 4 · Unidad 31`,q:`Cuadrilátero con un par de paralelos →`,fig:``,a:`trapecio`,v:[`trapecio`],pasos:[`Tiene un solo par de lados paralelos.`,`Es un trapecio.`],p:`Un solo par.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Polígonos: triángulos y cuadriláteros`,tema:`Ejercicio 5 · Unidad 31`,q:`Suma de ángulos de un triángulo =`,fig:``,a:`180°`,v:[`180°`,`180`],pasos:[`La suma de los ángulos internos de un triángulo.`,`Siempre es 180°.`],p:`Regla de oro.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Polígonos: triángulos y cuadriláteros`,tema:`Ejercicio 6 · Unidad 31`,q:`Ángulo recto en un triángulo → es…`,fig:``,a:`rectángulo`,v:[`rectángulo`,`rectangulo`],pasos:[`Tiene un ángulo de 90°.`,`Es un triángulo rectángulo.`],p:`90°.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Polígonos: triángulos y cuadriláteros`,tema:`Ejercicio 7 · Unidad 31`,q:`Todos los ángulos menores de 90° →`,fig:``,a:`acutángulo`,v:[`acutángulo`,`acutangulo`],pasos:[`Todos sus ángulos son menores de 90°.`,`Es acutángulo.`],p:`Fino.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Polígonos: triángulos y cuadriláteros`,tema:`Ejercicio 8 · Unidad 31`,q:`Un cuadrilátero con 4 ángulos rectos y 4 lados iguales →`,fig:``,a:`cuadrado`,v:[`cuadrado`],pasos:[`Cuatro lados iguales y cuatro ángulos de 90°.`,`Es un cuadrado.`],p:`Perfecto.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Polígonos: triángulos y cuadriláteros`,tema:`Ejercicio 9 · Unidad 31`,q:`n = 6 → suma interna`,fig:``,a:`720°`,v:[`720°`,`720`],pasos:[`(6 − 2) · 180° = 4 · 180°.`,`= 720°.`],p:`(6−2)×180.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Área y perímetro de figuras`,tema:`Ejercicio 1 · Unidad 32`,q:`Área del cuadrado de lado 5 =`,fig:`<svg viewBox="0 0 165 160" width="140" xmlns="http://www.w3.org/2000/svg"><rect x="28" y="28" width="110" height="110" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><text x="76" y="152" font-size="14" fill="#1E3A8A">5</text><text x="6" y="88" font-size="14" fill="#1E3A8A">5</text></svg>`,a:`25`,v:[`25`,`25 m²`,`25 cm²`],pasos:[`Área del cuadrado = lado².`,`5² = 25.`],p:`5².`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Área y perímetro de figuras`,tema:`Ejercicio 2 · Unidad 32`,q:`Perímetro del cuadrado de lado 5 =`,fig:``,a:`20`,v:[`20`],pasos:[`Perímetro = 4 × lado.`,`4 × 5 = 20.`],p:`4×5.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Área y perímetro de figuras`,tema:`Ejercicio 3 · Unidad 32`,q:`Área del rectángulo 6 × 2 =`,fig:`<svg viewBox="0 0 210 110" width="185" xmlns="http://www.w3.org/2000/svg"><rect x="22" y="25" width="165" height="60" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><text x="96" y="103" font-size="14" fill="#1E3A8A">6</text><text x="4" y="60" font-size="14" fill="#1E3A8A">2</text></svg>`,a:`12`,v:[`12`],pasos:[`Área del rectángulo = base × altura.`,`6 × 2 = 12.`],p:`b×h.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Área y perímetro de figuras`,tema:`Ejercicio 4 · Unidad 32`,q:`Área del triángulo base 8, altura 6 =`,fig:`<svg viewBox="0 0 220 150" width="190" xmlns="http://www.w3.org/2000/svg"><polygon points="30,120 200,120 30,30" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><line x1="30" y1="30" x2="30" y2="120" stroke="#10B981" stroke-width="1.6" stroke-dasharray="4 3"/><rect x="30" y="105" width="15" height="15" fill="none" stroke="#2563EB" stroke-width="1.3"/><text x="96" y="138" font-size="13" fill="#1E3A8A">base = 8</text><text x="6" y="80" font-size="13" fill="#065F46">h = 6</text></svg>`,a:`24`,v:[`24`],pasos:[`Área del triángulo = (base × altura) ÷ 2.`,`(8 × 6) ÷ 2 = 48 ÷ 2.`,`= 24.`],p:`8×6/2.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Área y perímetro de figuras`,tema:`Ejercicio 5 · Unidad 32`,q:`Área del círculo de r = 10 (π=3.14) =`,fig:`<svg viewBox="0 0 180 160" width="150" xmlns="http://www.w3.org/2000/svg"><circle cx="90" cy="80" r="62" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><line x1="90" y1="80" x2="152" y2="80" stroke="#10B981" stroke-width="1.8"/><circle cx="90" cy="80" r="3" fill="#2563EB"/><text x="110" y="74" font-size="13" fill="#065F46">r = 10</text></svg>`,a:`314`,v:[`314`],pasos:[`Área del círculo = πr².`,`3.14 × 10² = 3.14 × 100.`,`= 314.`],p:`3.14×100.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Área y perímetro de figuras`,tema:`Ejercicio 6 · Unidad 32`,q:`Perímetro de un círculo de r = 5 =`,fig:``,a:`31.4`,v:[`31.4`,`31,4`],pasos:[`Perímetro del círculo = 2πr.`,`2 × 3.14 × 5.`,`= 31.4.`],p:`2×3.14×5.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Área y perímetro de figuras`,tema:`Ejercicio 7 · Unidad 32`,q:`Rombo con D=8, d=6 → A =`,fig:`<svg viewBox="0 0 180 172" width="150" xmlns="http://www.w3.org/2000/svg"><polygon points="90,14 166,86 90,158 14,86" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><line x1="14" y1="86" x2="166" y2="86" stroke="#F97316" stroke-width="1.6"/><line x1="90" y1="14" x2="90" y2="158" stroke="#F97316" stroke-width="1.6"/><text x="120" y="80" font-size="12" fill="#9A3412">D = 8</text><text x="96" y="46" font-size="12" fill="#9A3412">d = 6</text></svg>`,a:`24`,v:[`24`],pasos:[`Área del rombo = (D × d) ÷ 2.`,`(8 × 6) ÷ 2 = 24.`],p:`8×6/2.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Área y perímetro de figuras`,tema:`Ejercicio 8 · Unidad 32`,q:`A del trapecio B=10, b=4, h=5 =`,fig:`<svg viewBox="0 0 225 150" width="195" xmlns="http://www.w3.org/2000/svg"><polygon points="58,32 168,32 198,116 28,116" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><line x1="113" y1="32" x2="113" y2="116" stroke="#10B981" stroke-width="1.5" stroke-dasharray="4 3"/><text x="90" y="27" font-size="12" fill="#1E3A8A">B = 10</text><text x="100" y="134" font-size="12" fill="#1E3A8A">b = 4</text><text x="120" y="80" font-size="12" fill="#065F46">h = 5</text></svg>`,a:`35`,v:[`35`],pasos:[`Área del trapecio = (B + b) · h ÷ 2.`,`(10 + 4) × 5 ÷ 2.`,`= 35.`],p:`(10+4)×5/2.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Área y perímetro de figuras`,tema:`Ejercicio 9 · Unidad 32`,q:`m² es medida de…`,fig:``,a:`área`,v:[`área`,`area`,`superficie`],pasos:[`El metro cuadrado (m²) mide superficies.`,`Es una medida de área.`],p:`Superficie.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Cuerpos geométricos y volumen`,tema:`Ejercicio 1 · Unidad 33`,q:`Ortoedro de 1×2×3 → V =`,fig:``,a:`6`,v:[`6`,`6 cm³`],pasos:[`Volumen = largo × ancho × alto.`,`1 × 2 × 3 = 6.`],p:`base 1×2 = 2, ×3.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Cuerpos geométricos y volumen`,tema:`Ejercicio 2 · Unidad 33`,q:`Cubo de arista 3 → V =`,fig:`<svg viewBox="0 0 185 170" width="155" xmlns="http://www.w3.org/2000/svg"><polygon points="40,60 120,60 120,140 40,140" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><polygon points="40,60 72,34 152,34 120,60" fill="#BFDBFE" stroke="#2563EB" stroke-width="2"/><polygon points="120,60 152,34 152,114 120,140" fill="#93C5FD" stroke="#2563EB" stroke-width="2"/><text x="72" y="160" font-size="14" fill="#1E3A8A">3</text></svg>`,a:`27`,v:[`27`],pasos:[`Volumen del cubo = arista³.`,`3³ = 27.`],p:`3³.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Cuerpos geométricos y volumen`,tema:`Ejercicio 3 · Unidad 33`,q:`Cubitos de 1 cm³ en una caja de 2×2×8=`,fig:``,a:`32`,v:[`32`],pasos:[`2 × 2 × 8 = 32.`,`Caben 32 cubitos.`],p:`2×2×8.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Cuerpos geométricos y volumen`,tema:`Ejercicio 4 · Unidad 33`,q:`Prisma base 5×2, h=6 → V =`,fig:``,a:`60`,v:[`60`],pasos:[`Área de la base = 5 × 2 = 10.`,`V = base × altura = 10 × 6.`,`= 60.`],p:`10×6.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Cuerpos geométricos y volumen`,tema:`Ejercicio 5 · Unidad 33`,q:`Cilindro r=2, h=3 → V ≈`,fig:``,a:`37.68`,v:[`37.68`,`37,68`],pasos:[`Área de la base = πr² = 3.14 × 4 = 12.56.`,`V = 12.56 × 3.`,`≈ 37.68.`],p:`3.14×4×3.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Cuerpos geométricos y volumen`,tema:`Ejercicio 6 · Unidad 33`,q:`Pirámide base 9, h=9 → V =`,fig:``,a:`27`,v:[`27`],pasos:[`Volumen de la pirámide = (área de la base × h) ÷ 3.`,`(9 × 9) ÷ 3 = 81 ÷ 3.`,`= 27.`],p:`(9 × 9) ÷ 3 = 27`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Cuerpos geométricos y volumen`,tema:`Ejercicio 7 · Unidad 33`,q:`Sólido con 2 bases iguales =`,fig:``,a:`prisma`,v:[`prisma`],pasos:[`Los prismas tienen dos bases iguales y paralelas.`,`Es un prisma.`],p:`Identifica.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Cuerpos geométricos y volumen`,tema:`Ejercicio 8 · Unidad 33`,q:`Un L =`,fig:``,a:`1000 cm³`,v:[`1000 cm³`,`1000`,`1000cm3`],pasos:[`1 L equivale a 1 dm³.`,`1 dm³ = 1000 cm³.`],p:`Medida típica.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Cuerpos geométricos y volumen`,tema:`Ejercicio 9 · Unidad 33`,q:`La esfera NO tiene…`,fig:``,a:`bases`,v:[`bases`,`base`],pasos:[`La esfera es totalmente redonda.`,`No tiene bases.`],p:`Es totalmente circular.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Teorema de Pitágoras`,tema:`Ejercicio 1 · Unidad 34`,q:`c² = 25 → c =`,fig:``,a:`5`,v:[`5`],pasos:[`c² = 25.`,`c = √25 = 5.`],p:`√25.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Teorema de Pitágoras`,tema:`Ejercicio 2 · Unidad 34`,q:`Terna 5-12-…`,fig:``,a:`13`,v:[`13`],pasos:[`c² = 5² + 12² = 25 + 144 = 169.`,`c = √169 = 13.`],p:`25+144=169.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Teorema de Pitágoras`,tema:`Ejercicio 3 · Unidad 34`,q:`Catetos 6 y 8 → c =`,fig:`<svg viewBox="0 0 250 155" width="230" xmlns="http://www.w3.org/2000/svg"><polygon points="35,125 35,25 215,125" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><rect x="35" y="110" width="15" height="15" fill="none" stroke="#2563EB" stroke-width="1.4"/><text x="14" y="80" font-size="14" fill="#1E3A8A">6</text><text x="116" y="145" font-size="14" fill="#1E3A8A">8</text><text x="130" y="66" font-size="14" fill="#1E3A8A">c = ?</text></svg>`,a:`10`,v:[`10`],pasos:[`c² = 6² + 8² = 36 + 64 = 100.`,`c = √100 = 10.`],p:`36+64=100.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Teorema de Pitágoras`,tema:`Ejercicio 4 · Unidad 34`,q:`c=13, a=12 → b =`,fig:`<svg viewBox="0 0 250 155" width="230" xmlns="http://www.w3.org/2000/svg"><polygon points="35,125 35,25 215,125" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><rect x="35" y="110" width="15" height="15" fill="none" stroke="#2563EB" stroke-width="1.4"/><text x="14" y="80" font-size="14" fill="#1E3A8A">a = 12</text><text x="116" y="145" font-size="14" fill="#1E3A8A">b = ?</text><text x="130" y="66" font-size="14" fill="#1E3A8A">c = 13</text></svg>`,a:`5`,v:[`5`],pasos:[`b² = c² − a² = 169 − 144 = 25.`,`b = √25 = 5.`],p:`169−144=25.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Teorema de Pitágoras`,tema:`Ejercicio 5 · Unidad 34`,q:`Hipotenusa = lado…`,fig:``,a:`más largo (± opuesto al recto)`,v:[`el lado más largo`,`más largo`,`opuesto al ángulo recto`],pasos:[`La hipotenusa está opuesta al ángulo recto.`,`Es el lado más largo del triángulo rectángulo.`],p:`Opuesto al recto.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Teorema de Pitágoras`,tema:`Ejercicio 6 · Unidad 34`,q:`c=15, a=9 → b =`,fig:``,a:`12`,v:[`12`],pasos:[`b² = c² − a² = 225 − 81 = 144.`,`b = √144 = 12.`],p:`225−81=144.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Teorema de Pitágoras`,tema:`Ejercicio 7 · Unidad 34`,q:`Triángulo de lados 3,4,5 es…`,fig:``,a:`rectángulo`,v:[`rectángulo`,`rectangulo`],pasos:[`3² + 4² = 9 + 16 = 25 = 5².`,`Cumple el teorema de Pitágoras.`,`Es un triángulo rectángulo.`],p:`Cumple el teorema.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Teorema de Pitágoras`,tema:`Ejercicio 8 · Unidad 34`,q:`9-12-15 es una terna (¿por qué?)`,fig:``,a:`múltiplo de 3-4-5`,v:[`múltiplo de 3-4-5`,`multiplo de 3-4-5`,`es múltiplo de 3-4-5`,`múltiplo de 3,4,5`],pasos:[`9 = 3×3, 12 = 3×4, 15 = 3×5.`,`Es la terna 3-4-5 multiplicada por 3.`],p:`×3.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Teorema de Pitágoras`,tema:`Ejercicio 9 · Unidad 34`,q:`Pitágoras SOLO aplica a triángulos…`,fig:``,a:`rectángulos`,v:[`rectángulos`,`rectangulos`,`triángulos rectángulos`,`con un ángulo recto`],pasos:[`El teorema solo vale en triángulos con un ángulo de 90°.`,`Aplica solo a triángulos rectángulos.`],p:`Con 90°.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Semejanza y congruencia`,tema:`Ejercicio 1 · Unidad 35`,q:`Misma forma y tamaño →`,fig:``,a:`congruentes`,v:[`congruentes`],pasos:[`Tienen la misma forma y el mismo tamaño.`,`Son congruentes (≅).`],p:`≅.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Semejanza y congruencia`,tema:`Ejercicio 2 · Unidad 35`,q:`Misma forma, otro tamaño →`,fig:``,a:`semejantes`,v:[`semejantes`],pasos:[`Tienen la misma forma pero distinto tamaño.`,`Son semejantes (∼).`],p:`∼.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Semejanza y congruencia`,tema:`Ejercicio 3 · Unidad 35`,q:`Razón entre 2 y 6 es…`,fig:``,a:`3 (o 1/3)`,v:[`3`,`1/3`,`3 (o 1/3)`],pasos:[`Razón = 6 ÷ 2.`,`= 3. La mayor es el triple de la menor.`],p:`6/2.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Semejanza y congruencia`,tema:`Ejercicio 4 · Unidad 35`,q:`Si k = 2, lados de 5 →`,fig:``,a:`10`,v:[`10`],pasos:[`Cada lado se multiplica por k.`,`5 × 2 = 10.`],p:`×2.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Semejanza y congruencia`,tema:`Ejercicio 5 · Unidad 35`,q:`Figuras semejantes se…`,fig:``,a:`proporcionales`,v:[`proporcionales`,`son proporcionales`,`se conservan la proporción`],pasos:[`Todos los lados guardan la misma razón.`,`Las figuras semejantes son proporcionales.`],p:`Razón constante.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Semejanza y congruencia`,tema:`Ejercicio 6 · Unidad 35`,q:`Si k = 2, el área se hace…`,fig:``,a:`4 veces`,v:[`4 veces`,`4`,`cuatro veces`],pasos:[`Las áreas crecen con k².`,`k² = 2² = 4 veces.`],p:`k².`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Semejanza y congruencia`,tema:`Ejercicio 7 · Unidad 35`,q:`Dos rectángulos 2×4 y 4×8 son…`,fig:``,a:`semejantes (k=2)`,v:[`semejantes`,`semejantes (k=2)`,`son semejantes`],pasos:[`4 ÷ 2 = 2 y 8 ÷ 4 = 2.`,`La razón es k = 2, así que son semejantes.`],p:`Dobles.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Semejanza y congruencia`,tema:`Ejercicio 8 · Unidad 35`,q:`Ángulos correspondientes en semejantes =`,fig:``,a:`iguales`,v:[`iguales`,`son iguales`],pasos:[`En figuras semejantes los ángulos se conservan.`,`Los ángulos correspondientes son iguales.`],p:`Misma forma.`},{area:`Geometría y trigonometría`,topic:`geometria`,unidad:`Semejanza y congruencia`,tema:`Ejercicio 9 · Unidad 35`,q:`Perímetro de la copia con k=2 =`,fig:``,a:`doble`,v:[`doble`,`el doble`],pasos:[`El perímetro crece con la razón k.`,`Con k = 2, el perímetro es el doble.`],p:`Razón k.`},{area:`Geometría y trigonometría`,topic:`trigonometria`,unidad:`Trigonometría: razones en el triángulo rectángulo`,tema:`Ejercicio 1 · Unidad 36`,q:`Calcula sen 30°.`,fig:``,a:`1/2`,v:[`1/2`,`0.5`],pasos:[`30° es un ángulo notable.`,`sen 30° = 1/2.`,`Resultado: 1/2.`],p:`Ángulo notable.`},{area:`Geometría y trigonometría`,topic:`trigonometria`,unidad:`Trigonometría: razones en el triángulo rectángulo`,tema:`Ejercicio 2 · Unidad 36`,q:`Calcula cos 60°.`,fig:``,a:`1/2`,v:[`1/2`,`0.5`],pasos:[`60° es un ángulo notable.`,`cos 60° = 1/2.`,`Resultado: 1/2.`],p:`Ángulo notable.`},{area:`Geometría y trigonometría`,topic:`trigonometria`,unidad:`Trigonometría: razones en el triángulo rectángulo`,tema:`Ejercicio 3 · Unidad 36`,q:`Calcula tan 45°.`,fig:``,a:`1`,v:[`1`],pasos:[`tan α = sen α ÷ cos α.`,`sen 45° = cos 45° = √2/2.`,`Se cancelan: tan 45° = 1.`],p:`sen y cos son iguales.`},{area:`Geometría y trigonometría`,topic:`trigonometria`,unidad:`Trigonometría: razones en el triángulo rectángulo`,tema:`Ejercicio 4 · Unidad 36`,q:`Calcula sen 45°.`,fig:``,a:`√2/2 ≈ 0.71`,v:[`√2/2`,`0.71`,`0.7`,`raiz de 2 entre 2`],pasos:[`45° es un ángulo notable.`,`sen 45° = √2/2.`,`≈ 0.71.`],p:`Ángulo notable.`},{area:`Geometría y trigonometría`,topic:`trigonometria`,unidad:`Trigonometría: razones en el triángulo rectángulo`,tema:`Ejercicio 5 · Unidad 36`,q:`Calcula cos 30°.`,fig:``,a:`√3/2 ≈ 0.87`,v:[`√3/2`,`0.87`,`raiz de 3 entre 2`],pasos:[`30° es un ángulo notable.`,`cos 30° = √3/2.`,`≈ 0.87.`],p:`Ángulo notable.`},{area:`Geometría y trigonometría`,topic:`trigonometria`,unidad:`Trigonometría: razones en el triángulo rectángulo`,tema:`Ejercicio 6 · Unidad 36`,q:`En un triángulo rectángulo el cateto opuesto mide 4 y la hipotenusa 5. ¿Cuánto vale sen α?`,fig:`<svg viewBox="0 0 260 160" width="230" xmlns="http://www.w3.org/2000/svg"><polygon points="35,130 35,30 215,130" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><rect x="35" y="115" width="15" height="15" fill="none" stroke="#2563EB" stroke-width="1.4"/><path d="M78,130 A43,43 0 0,0 63,99" fill="none" stroke="#F97316" stroke-width="2"/><text x="82" y="122" font-size="14" fill="#9A3412">&#945;</text><text x="16" y="84" font-size="12" fill="#1E3A8A">opuesto</text><text x="105" y="150" font-size="12" fill="#1E3A8A">adyacente</text><text x="130" y="72" font-size="12" fill="#1E3A8A">hipotenusa</text></svg>`,a:`4/5 = 0.8`,v:[`4/5`,`0.8`],pasos:[`sen α = cateto opuesto ÷ hipotenusa.`,`4 ÷ 5 = 0.8.`,`Resultado: 4/5 = 0.8.`],p:`sen = opuesto ÷ hipotenusa.`},{area:`Geometría y trigonometría`,topic:`trigonometria`,unidad:`Trigonometría: razones en el triángulo rectángulo`,tema:`Ejercicio 7 · Unidad 36`,q:`¿Cuánto vale sen 90°?`,fig:``,a:`1`,v:[`1`],pasos:[`Cuando el ángulo es 90°, el opuesto coincide con la hipotenusa.`,`sen 90° = hipotenusa ÷ hipotenusa.`,`Resultado: 1.`],p:`Ángulo de 90°.`},{area:`Geometría y trigonometría`,topic:`trigonometria`,unidad:`Trigonometría: razones en el triángulo rectángulo`,tema:`Ejercicio 8 · Unidad 36`,q:`Aplica sen²30° + cos²30°.`,fig:``,a:`1`,v:[`1`],pasos:[`sen²30° = (1/2)² = 1/4.`,`cos²30° = (√3/2)² = 3/4.`,`1/4 + 3/4 = 1.`],p:`Identidad pitagórica.`},{area:`Geometría y trigonometría`,topic:`trigonometria`,unidad:`Trigonometría: razones en el triángulo rectángulo`,tema:`Ejercicio 9 · Unidad 36`,q:`Calcula tan 60°.`,fig:``,a:`√3 ≈ 1.73`,v:[`√3`,`1.73`,`1.7`,`raiz de 3`],pasos:[`60° es un ángulo notable.`,`tan 60° = √3.`,`≈ 1.73.`],p:`Ángulo notable.`}],Ee={admin:`Administrador`,teacher:`Profesor`,student:`Alumno`,guardian:`Tutor`},De={admin:`Administra usuarios, contenido y configuración del piloto.`,teacher:`Activa unidades, registra asistencia y da seguimiento a tu grupo.`,student:`Tus unidades activas aparecerán aquí cuando el profesor las abra.`,guardian:`Aquí verás el avance de tus hijos cuando la cuenta esté vinculada.`},Oe={not_started:`Sin empezar`,in_progress:`En progreso`,completed:`Completada`,mastered:`Dominada`},ke={tipo:`Preguntas tipo examen`,reto:`Reto final`,capitulo:`Repaso por conceptos`},Ae=`v3-2026`,je=`v9-grupos`,Me=20,Ne={dashboard:`📊 Dashboard`,grupos:`🏫 Grupos`,alumnos:`👥 Alumnos`,examen:`🎓 Exámenes`,materias:`📚 Materias`,asistencia:`📅 Asistencia`,pagos:`💳 Pagos`,tareas:`📝 Tareas`,actividad:`📈 Actividad`,tutores:`💬 Tutores`,usuarios:`🛠️ Usuarios`,contenido:`🗂️ Contenido`,auditoria:`🧾 Auditoría`,configuracion:`⚙️ Configuración`},L=`xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`,Pe={dashboard:`<svg ${L}><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>`,grupos:`<svg ${L}><path d="M14 22v-4a2 2 0 1 0-4 0v4"/><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2"/><path d="M18 5v17"/><path d="m12 3 10 5-10 5L2 8Z"/></svg>`,alumnos:`<svg ${L}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,examen:`<svg ${L}><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>`,materias:`<svg ${L}><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>`,asistencia:`<svg ${L}><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>`,pagos:`<svg ${L}><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,tareas:`<svg ${L}><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>`,actividad:`<svg ${L}><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>`,tutores:`<svg ${L}><path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/></svg>`,usuarios:`<svg ${L}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,contenido:`<svg ${L}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>`,auditoria:`<svg ${L}><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3"/><path d="m9 18-1.5-1.5"/><circle cx="5" cy="14" r="3"/></svg>`,configuracion:`<svg ${L}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,vocacional:`<svg ${L}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,collapse:`<svg ${L}><path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/></svg>`,expand:`<svg ${L}><path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/></svg>`,logout:`<svg ${L}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`};function Fe(e){return Pe[e]||Pe.dashboard}var Ie={present:`Presente`,late:`Tarde`,excused:`Justificado`,absent:`Falta`},Le={diagnostic:`Diagnóstico`,quiz:`Examen corto`,exam:`Examen`,project:`Tarea / Proyecto`,participation:`Participación`,other:`Otra`},Re={apertura:{label:`Apertura a la experiencia`,emoji:`💡`,copy:`Curiosidad, imaginación y ganas de aprender cosas nuevas.`},responsabilidad:{label:`Responsabilidad`,emoji:`🎯`,copy:`Constancia, orden y cumplimiento de tus metas.`},extraversion:{label:`Extraversión`,emoji:`🗣️`,copy:`Energía social y facilidad para conectar con otras personas.`},amabilidad:{label:`Amabilidad`,emoji:`🤝`,copy:`Empatía, respeto y ganas de colaborar.`},estabilidad:{label:`Estabilidad emocional`,emoji:`🌊`,copy:`Calma y manejo de la presión en momentos difíciles.`}},ze=[{id:`p1`,dim:`apertura`,text:`Me gusta probar cosas nuevas y aprender temas distintos.`},{id:`p2`,dim:`apertura`,text:`Soy imaginativo/a y disfruto crear ideas, historias o proyectos.`},{id:`p3`,dim:`apertura`,reverse:!0,text:`Prefiero quedarme con las rutinas de siempre antes que probar novedades.`},{id:`p4`,dim:`responsabilidad`,text:`Cumplo mis tareas aunque no tenga muchas ganas.`},{id:`p5`,dim:`responsabilidad`,text:`Organizo mi tiempo y mis materiales con anticipación.`},{id:`p6`,dim:`responsabilidad`,reverse:!0,text:`Dejo las cosas para el último momento.`},{id:`p7`,dim:`extraversion`,text:`Disfruto hablar con gente nueva y hacer amigos.`},{id:`p8`,dim:`extraversion`,text:`Me siento con energía cuando estoy en grupo.`},{id:`p9`,dim:`extraversion`,reverse:!0,text:`Prefiero quedarme callado/a en reuniones grandes.`},{id:`p10`,dim:`amabilidad`,text:`Escucho y ayudo cuando alguien tiene un problema.`},{id:`p11`,dim:`amabilidad`,reverse:!0,text:`Me cuesta ponerme en el lugar de los demás.`},{id:`p12`,dim:`amabilidad`,text:`Trato con respeto a quienes piensan distinto a mí.`},{id:`p13`,dim:`estabilidad`,text:`Me recupero rápido cuando algo me sale mal.`},{id:`p14`,dim:`estabilidad`,reverse:!0,text:`Me preocupo mucho por cosas que todavía no pasan.`},{id:`p15`,dim:`estabilidad`,text:`Mantengo la calma en situaciones de presión.`}],Be=[{label:`Nada`,emoji:`😐`},{label:`Poco`,emoji:`🙂`},{label:`A veces`,emoji:`😌`},{label:`Bastante`,emoji:`😄`},{label:`Mucho`,emoji:`🤩`}],R=[{id:`series`,title:`Contenido que disfrutas`,prompt:`¿Qué series, películas o videos sueles ver?`,help:`Elige todo lo que de verdad ves. Tus gustos nos ayudan a detectar áreas de interés.`,options:[{label:`Novelas y K-dramas`,tags:[`personas`,`emociones`]},{label:`Series de policías, crimen o misterio`,tags:[`análisis`,`lógica`,`justicia`]},{label:`Anime`,tags:[`creatividad`,`arte`]},{label:`Ciencia ficción y fantasía`,tags:[`ciencia`,`tecnología`,`creatividad`]},{label:`Documentales de naturaleza`,tags:[`ciencia`,`naturaleza`]},{label:`Documentales de historia`,tags:[`historia`,`cultura`]},{label:`Deportes`,tags:[`deporte`,`equipo`,`salud`]},{label:`Comedia`,tags:[`creatividad`,`personas`]},{label:`Drama`,tags:[`personas`,`emociones`]},{label:`Terror o suspenso`,tags:[`análisis`,`creatividad`]},{label:`Caricaturas`,tags:[`arte`,`creatividad`]},{label:`Reality shows`,tags:[`personas`,`actualidad`]},{label:`Superhéroes`,tags:[`justicia`,`creatividad`]},{label:`Videos de YouTube`,tags:[`actualidad`,`tecnología`]},{label:`Podcasts`,tags:[`cultura`,`actualidad`]},{label:`Videojuegos`,tags:[`tecnología`,`lógica`]},{label:`Contenido de cocina`,tags:[`cocina`,`creatividad`]},{label:`Música y conciertos`,tags:[`música`,`arte`]},{label:`Moda y belleza`,tags:[`diseño`,`creatividad`]},{label:`Tecnología y gadgets`,tags:[`tecnología`,`ciencia`]}]},{id:`subjects`,title:`Materias favoritas`,prompt:`¿Qué materias de la escuela disfrutas o se te dan mejor?`,help:`Piensa en las clases que más te gustan, aunque no seas el mejor de tu grupo.`,options:[{label:`Español y Literatura`,tags:[`lectura`,`escritura`]},{label:`Matemáticas`,tags:[`cálculo`,`lógica`]},{label:`Física y Química`,tags:[`ciencia`,`experimentos`]},{label:`Biología`,tags:[`ciencia`,`naturaleza`]},{label:`Historia`,tags:[`historia`,`cultura`]},{label:`Geografía`,tags:[`naturaleza`,`cultura`]},{label:`Inglés u otros idiomas`,tags:[`idiomas`,`cultura`]},{label:`Computación`,tags:[`tecnología`,`lógica`]},{label:`Artes`,tags:[`arte`,`creatividad`]},{label:`Música`,tags:[`música`,`arte`]},{label:`Educación física`,tags:[`deporte`,`salud`]},{label:`Civismo o Ética`,tags:[`sociedad`,`debate`]},{label:`Tecnología o taller`,tags:[`manualidades`,`construcción`]}]},{id:`activities`,title:`Actividades favoritas`,prompt:`¿Qué actividades disfrutas hacer en tu tiempo libre o en la escuela?`,help:`Marca todas las que realmente disfrutes, no las que creas que deberías elegir.`,options:[{label:`Leer`,tags:[`lectura`,`cultura`]},{label:`Escribir`,tags:[`escritura`,`creatividad`]},{label:`Resolver problemas matemáticos`,tags:[`cálculo`,`lógica`]},{label:`Hacer experimentos`,tags:[`ciencia`,`experimentos`]},{label:`Dibujar o diseñar`,tags:[`arte`,`diseño`]},{label:`Tocar un instrumento o cantar`,tags:[`música`,`arte`]},{label:`Hacer deporte`,tags:[`deporte`,`salud`]},{label:`Bailar`,tags:[`arte`,`deporte`]},{label:`Ayudar a otras personas`,tags:[`ayudar`,`empatía`]},{label:`Usar computadoras o programar`,tags:[`tecnología`,`lógica`]},{label:`Jugar videojuegos`,tags:[`tecnología`,`lógica`]},{label:`Cuidar plantas o animales`,tags:[`naturaleza`,`animales`]},{label:`Cocinar`,tags:[`cocina`,`creatividad`]},{label:`Armar o reparar cosas`,tags:[`manualidades`,`construcción`]},{label:`Debatir`,tags:[`debate`,`sociedad`]},{label:`Organizar eventos`,tags:[`organización`,`liderazgo`]},{label:`Aprender idiomas`,tags:[`idiomas`,`cultura`]},{label:`Vender o emprender`,tags:[`negocios`,`emprendimiento`]}]},{id:`aptitudes`,title:`Aptitudes`,prompt:`¿En qué te sientes bueno/a o crees que destacas?`,help:`Piensa en lo que profesores, familiares o amigos te han reconocido.`,options:[{label:`Cálculo mental`,tags:[`cálculo`]},{label:`Comprensión de lectura`,tags:[`lectura`]},{label:`Escritura`,tags:[`escritura`]},{label:`Memorizar`,tags:[`memoria`]},{label:`Creatividad`,tags:[`creatividad`]},{label:`Comunicación`,tags:[`comunicación`]},{label:`Liderazgo`,tags:[`liderazgo`]},{label:`Organización`,tags:[`organización`]},{label:`Tecnología`,tags:[`tecnología`]},{label:`Deporte`,tags:[`deporte`]},{label:`Música`,tags:[`música`]},{label:`Dibujo o arte`,tags:[`arte`]},{label:`Empatía`,tags:[`empatía`]},{label:`Resolver conflictos`,tags:[`sociedad`,`empatía`]},{label:`Manualidades`,tags:[`manualidades`]},{label:`Análisis de datos`,tags:[`datos`,`análisis`]}]},{id:`workdays`,title:`Un día de trabajo`,prompt:`¿Qué te gustaría hacer en un día de trabajo?`,help:`Imagina tu rutina ideal. Elige las actividades que más te emocionen.`,options:[{label:`Atender y ayudar personas`,tags:[`ayudar`,`personas`]},{label:`Resolver problemas con números`,tags:[`cálculo`,`análisis`]},{label:`Crear diseños o contenido`,tags:[`creatividad`,`diseño`]},{label:`Construir o reparar cosas`,tags:[`construcción`,`manualidades`]},{label:`Investigar y experimentar`,tags:[`ciencia`,`experimentos`]},{label:`Vender o negociar`,tags:[`negocios`,`comunicación`]},{label:`Enseñar o capacitar`,tags:[`comunicación`,`personas`]},{label:`Organizar equipos o eventos`,tags:[`organización`,`liderazgo`]},{label:`Cuidar animales`,tags:[`animales`,`naturaleza`]},{label:`Cuidar la salud de personas`,tags:[`salud`,`ayudar`]},{label:`Programar o crear apps`,tags:[`tecnología`,`lógica`]},{label:`Escribir historias o noticias`,tags:[`escritura`,`lectura`]},{label:`Defender causas o personas`,tags:[`justicia`,`debate`]},{label:`Cocinar o preparar alimentos`,tags:[`cocina`,`creatividad`]},{label:`Producir música o videos`,tags:[`música`,`creatividad`]},{label:`Entrenar o competir`,tags:[`deporte`,`salud`]}]},{id:`environment`,title:`Ambiente de trabajo`,prompt:`¿Cómo te imaginas trabajando en el futuro?`,help:`Puedes elegir varios ambientes. No hay respuestas correctas o incorrectas.`,options:[{label:`Solo/a`,tags:[`autonomía`]},{label:`En equipo`,tags:[`equipo`]},{label:`Al aire libre`,tags:[`naturaleza`]},{label:`En oficina`,tags:[`organización`]},{label:`En laboratorio`,tags:[`experimentos`]},{label:`Con personas`,tags:[`personas`]},{label:`Con animales`,tags:[`animales`]},{label:`Con números y datos`,tags:[`datos`,`cálculo`]},{label:`Con tecnología`,tags:[`tecnología`]},{label:`Creando cosas`,tags:[`creatividad`,`diseño`]},{label:`Ayudando a la comunidad`,tags:[`ayudar`,`sociedad`]},{label:`Liderando proyectos`,tags:[`liderazgo`]}]},{id:`values`,title:`Lo que valoras`,prompt:`¿Qué es lo más importante para ti en un futuro trabajo?`,help:`Elige hasta tres opciones que más te importen.`,options:[{label:`Ayudar a los demás`,tags:[`ayudar`]},{label:`Creatividad`,tags:[`creatividad`]},{label:`Estabilidad económica`,tags:[`estabilidad`]},{label:`Libertad`,tags:[`autonomía`]},{label:`Aprender siempre`,tags:[`ciencia`,`cultura`]},{label:`Liderar`,tags:[`liderazgo`]},{label:`Impacto social`,tags:[`sociedad`]},{label:`Trabajo seguro`,tags:[`estabilidad`]},{label:`Reconocimiento`,tags:[`liderazgo`]},{label:`Tiempo libre`,tags:[`bienestar`]}]},{id:`future`,title:`Tu futuro`,prompt:`¿Cómo te imaginas en el futuro?`,help:`Elige las escenas que más te gustaría vivir dentro de unos años.`,options:[{label:`Ayudando a mi comunidad`,tags:[`ayudar`,`sociedad`]},{label:`Con mi propio negocio`,tags:[`negocios`,`liderazgo`]},{label:`Viviendo de mi arte`,tags:[`arte`,`creatividad`]},{label:`Siendo reconocido en mi profesión`,tags:[`liderazgo`]},{label:`Viajando por mi trabajo`,tags:[`idiomas`,`actualidad`]},{label:`Trabajando con tecnología`,tags:[`tecnología`]},{label:`En un hospital o laboratorio`,tags:[`salud`,`ciencia`]},{label:`En una oficina`,tags:[`organización`,`negocios`]},{label:`Al aire libre`,tags:[`naturaleza`,`deporte`]},{label:`Dando clases`,tags:[`comunicación`,`personas`]},{label:`En un juzgado o despacho`,tags:[`justicia`,`debate`]},{label:`Con estabilidad económica`,tags:[`estabilidad`]}]}],Ve=[{name:`Medicina`,tags:[`salud`,`ciencia`,`ayudar`,`personas`]},{name:`Enfermería`,tags:[`salud`,`ayudar`,`personas`,`equipo`]},{name:`Psicología`,tags:[`personas`,`emociones`,`ayudar`,`ciencia`]},{name:`Nutrición`,tags:[`salud`,`ciencia`,`ayudar`,`bienestar`]},{name:`Veterinaria`,tags:[`animales`,`salud`,`ciencia`,`naturaleza`]},{name:`Biología`,tags:[`ciencia`,`naturaleza`,`experimentos`,`análisis`]},{name:`Química`,tags:[`ciencia`,`experimentos`,`análisis`,`cálculo`]},{name:`Física`,tags:[`ciencia`,`cálculo`,`análisis`,`tecnología`]},{name:`Matemáticas`,tags:[`cálculo`,`análisis`,`datos`,`lógica`]},{name:`Ingeniería en sistemas`,tags:[`tecnología`,`cálculo`,`lógica`,`datos`]},{name:`Ciencia de datos`,tags:[`datos`,`cálculo`,`tecnología`,`análisis`]},{name:`Ingeniería civil`,tags:[`cálculo`,`construcción`,`naturaleza`,`organización`]},{name:`Ingeniería mecánica`,tags:[`cálculo`,`construcción`,`tecnología`,`manualidades`]},{name:`Ingeniería industrial`,tags:[`cálculo`,`organización`,`negocios`,`liderazgo`]},{name:`Arquitectura`,tags:[`arte`,`construcción`,`creatividad`,`diseño`]},{name:`Diseño gráfico`,tags:[`arte`,`creatividad`,`tecnología`,`diseño`]},{name:`Animación y videojuegos`,tags:[`arte`,`tecnología`,`creatividad`,`lógica`]},{name:`Diseño de modas`,tags:[`diseño`,`arte`,`creatividad`,`actualidad`]},{name:`Comunicación`,tags:[`escritura`,`personas`,`creatividad`,`actualidad`]},{name:`Periodismo`,tags:[`escritura`,`lectura`,`actualidad`,`sociedad`]},{name:`Derecho`,tags:[`lectura`,`debate`,`sociedad`,`justicia`]},{name:`Criminología`,tags:[`justicia`,`análisis`,`sociedad`,`lógica`]},{name:`Administración`,tags:[`organización`,`liderazgo`,`negocios`,`datos`]},{name:`Contaduría`,tags:[`cálculo`,`organización`,`datos`,`negocios`]},{name:`Docencia`,tags:[`ayudar`,`personas`,`comunicación`,`lectura`]},{name:`Trabajo social`,tags:[`ayudar`,`sociedad`,`personas`,`empatía`]},{name:`Gastronomía`,tags:[`cocina`,`creatividad`,`manualidades`,`emprendimiento`]},{name:`Música`,tags:[`música`,`arte`,`creatividad`,`disciplina`]},{name:`Artes escénicas`,tags:[`arte`,`creatividad`,`personas`,`comunicación`]},{name:`Ciencias del deporte`,tags:[`deporte`,`salud`,`equipo`,`disciplina`]},{name:`Turismo`,tags:[`personas`,`idiomas`,`organización`,`actualidad`]},{name:`Mercadotecnia`,tags:[`creatividad`,`negocios`,`personas`,`actualidad`]},{name:`Relaciones internacionales`,tags:[`idiomas`,`sociedad`,`debate`,`actualidad`]},{name:`Ciencias políticas`,tags:[`sociedad`,`debate`,`actualidad`,`liderazgo`]},{name:`Historia`,tags:[`historia`,`cultura`,`lectura`,`sociedad`]},{name:`Literatura`,tags:[`lectura`,`escritura`,`cultura`,`creatividad`]},{name:`Lenguas extranjeras`,tags:[`idiomas`,`cultura`,`comunicación`,`lectura`]}],z={mode:`student`,session:null,profile:null,dashboard:null,dashboardError:``,view:`dashboard`,unitView:null,unitResults:{},error:``,notice:``,staffTab:`dashboard`,paymentsPage:1,sidebarCollapsed:localStorage.getItem(`ecoems_sidebar`)===`collapsed`,collapsedSubjects:Ge(),fichaStudentId:null,fichaTrigger:null,fichaEscHandler:null,unitAssign:null,payDialog:null,subjectsGroupId:null,activeTest:null,subjectFilter:`all`,loading:!0,pendingLoginUsername:``,studentInvitation:null,passwordRecovery:!1,examAnalytics:null,examPassingScore:70,practiceLogs:[],taskGenSource:`mate`,taskGenTopic:``,taskGenCount:5,studentsGroupFilter:`all`,examScope:`all`,examScopeGroup:``,examTopicCohort:`all`,examStatusFilter:`all`,examExpandedStudent:``,examSubjectOpen:`espanol`,examOpen:`espanol:final`,examRulesOpen:``},B=null,He=null,Ue=null,We=null;function V(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function Ge(){try{let e=JSON.parse(localStorage.getItem(`ecoems_collapsed_subjects`)||`[]`);return new Set(Array.isArray(e)?e:[])}catch{return new Set}}function Ke(){localStorage.setItem(`ecoems_collapsed_subjects`,JSON.stringify([...z.collapsedSubjects]))}function qe(e){z.collapsedSubjects.has(e)?z.collapsedSubjects.delete(e):z.collapsedSubjects.add(e),Ke()}function Je(e){let[t,...n]=String(e).split(` `);return{emoji:t,text:n.join(` `)}}var Ye=[`ecoems_nav_open`,`ecoems_sidebar_off`,`curso_comipems_v1`,`curso_ecoems_alumnos_v1`,`curso_ecoems_pagos_v1`,`curso_ecoems_asistencia_v1`,`curso_ecoems_plan_v1`,`curso_ecoems_perfiles_v1`,`curso_ecoems_entregas_v1`,`lectura_reto_v1`,`mate_reto_v1`];function Xe(){let e=new Set;for(let t=0;t<localStorage.length;t+=1){let n=localStorage.key(t);n&&n.startsWith(`ecoems_`)&&e.add(n)}for(let t of Ye)e.add(t);for(let t of e)localStorage.removeItem(t);z.sidebarCollapsed=!1,z.collapsedSubjects=new Set}function H(e){z.error=e,z.notice=``}function U(e){z.notice=e,z.error=``}function Ze(e,t){if(!e)return()=>{};let n=document.activeElement,r=`a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])`,i=n=>{if(n.key===`Escape`){n.preventDefault(),t();return}if(n.key!==`Tab`)return;let i=[...e.querySelectorAll(r)].filter(e=>e.offsetParent!==null||e===document.activeElement);if(!i.length)return;let a=i[0],o=i[i.length-1];n.shiftKey&&document.activeElement===a?(n.preventDefault(),o.focus()):!n.shiftKey&&document.activeElement===o&&(n.preventDefault(),a.focus())};return document.addEventListener(`keydown`,i),requestAnimationFrame(()=>{(e.querySelector(`[autofocus]`)||e.querySelector(r))?.focus()}),()=>{document.removeEventListener(`keydown`,i),n?.isConnected&&typeof n.focus==`function`&&n.focus()}}function Qe(){if(!z.error&&!z.notice)return``;let e=!!z.error,t=e?`error`:`notice`,n=z.error||z.notice;return`<div class="alert ${t}" role="${e?`alert`:`status`}" aria-live="${e?`assertive`:`polite`}">${V(n)}</div>`}function W(){return`
    <header class="top">
      <a class="brand" href="/" aria-label="ECOEMS inicio">
        <span class="brand-mark">E</span>
        <span class="brand-copy">ECOEMS <small>Plataforma</small></span>
      </a>
      <div class="top-actions">
        <span class="env-pill">${V(i)}</span>
        <span class="env-pill" title="Versión del build">${V(je)}</span>
        <button class="theme-toggle" id="theme-toggle" aria-label="Cambiar tema" title="Cambiar entre modo oscuro y claro">🌓</button>
      </div>
    </header>
  `}function $e(){let e=z.dashboard?.privacy?.version||Ae;return`
    <footer class="privacy-footer">
      <a href="${V(z.dashboard?.privacy?.url||`/privacidad.html`)}" target="_blank" rel="noopener">Aviso de privacidad</a>
      ${z.session?`
        <span aria-hidden="true">·</span>
        <button class="link-button" type="button" id="data-request-btn">Solicitar mis datos</button>
      `:``}
      <span aria-hidden="true">·</span>
      <span>Versión ${V(e)}</span>
      <span aria-hidden="true">·</span>
      <span>Documento en revisión legal</span>
    </footer>
  `}function et(){let e=localStorage.getItem(`ecoems_theme`);document.documentElement.setAttribute(`data-theme`,e===`dark`?`dark`:`light`)}function tt(){let e=(document.documentElement.getAttribute(`data-theme`)===`light`?`light`:`dark`)==`light`?`dark`:`light`;document.documentElement.setAttribute(`data-theme`,e),localStorage.setItem(`ecoems_theme`,e);let t=B.querySelector(`#theme-toggle`);t&&(t.textContent=e===`light`?`☀️`:`🌙`)}function nt(){let e=B.querySelector(`#theme-toggle`);e&&(e.textContent=document.documentElement.getAttribute(`data-theme`)===`light`?`☀️`:`🌙`,e.addEventListener(`click`,tt))}function rt(){B.innerHTML=`
    <div class="shell">
      ${W()}
      <main id="main-content" tabindex="-1" class="center">
        <div class="panel loading-panel">
          <div class="spinner" aria-hidden="true"></div>
          <p>Cargando sesión…</p>
        </div>
      </main>
    </div>
  `}function it(){B.innerHTML=`
    <div class="shell">
      ${W()}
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
          <p class="muted">El dominio de alumnos configurado es <strong>${V(r)}</strong>.</p>
          <div class="row">
            <span class="pill">Sin datos reales</span>
            <span class="pill">Sin llaves privadas en el frontend</span>
          </div>
        </section>
      </main>
    </div>
  `}function at({kicker:e=`Plataforma ECOEMS`,title:t,copy:n,points:r=[],foot:i=``}){return`
    <aside class="auth-aside">
      <span class="kicker">${V(e)}</span>
      <div class="auth-aside-copy">
        <p class="auth-aside-title">${V(t)}</p>
        <p>${V(n)}</p>
      </div>
      <ul class="auth-points">
        ${r.map(([e,t,n])=>`
          <li>
            <span class="auth-point-icon" aria-hidden="true">${e}</span>
            <div><strong>${V(t)}</strong><small>${V(n)}</small></div>
          </li>
        `).join(``)}
      </ul>
      ${i?`<p class="auth-aside-foot">${V(i)}</p>`:``}
    </aside>
  `}function G(){let e=z.mode===`student`,t=z.mode===`guardian`,n=z.pendingLoginUsername||``;z.pendingLoginUsername=``,B.innerHTML=`
    <div class="shell">
      ${W()}
      <main id="main-content" tabindex="-1" class="center auth-center">
        <div class="auth-shell">
          ${at({title:`Todo tu avance, en un solo lugar.`,copy:`Entra para consultar tus unidades, calificaciones, asistencia y resultados del examen final.`,points:[[`📚`,`Ruta de estudio`,`Unidades, ejercicios y quizzes con tu avance al día.`],[`🎓`,`Examen final`,`Resultados, intentos y guía de estudio en un mismo panel.`],[`👪`,`Seguimiento familiar`,`Los tutores consultan el avance con consentimiento.`]],foot:`Sin autorregistro · Las cuentas las crea la institución.`})}
          <div class="auth-panel">
        <section class="panel login-panel">
          <span class="kicker">Acceso al piloto</span>
          <h1>Entra a tu cuenta</h1>
          <p class="muted">Sin autorregistro. Las cuentas las crea el profesor o el administrador.</p>

          <div class="mode-tabs" role="tablist" aria-label="Tipo de acceso">
            <button class="mode-tab ${e?`active`:``}" data-mode="student" role="tab" aria-selected="${e}">Alumno</button>
            <button class="mode-tab ${z.mode===`teacher`?`active`:``}" data-mode="teacher" role="tab" aria-selected="${z.mode===`teacher`}">Profesor</button>
            <button class="mode-tab ${t?`active`:``}" data-mode="guardian" role="tab" aria-selected="${t}">Tutor</button>
          </div>

          ${Qe()}

          <form id="login-form" class="form">
            ${e?`
              <label class="field">
                <span>Usuario</span>
                <input name="username" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="ana.martinez o tu correo" value="${V(n)}" required>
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
          ${$e()}
        </section>
          </div>
        </div>
      </main>
    </div>
  `,B.querySelectorAll(`[data-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{z.mode=e.dataset.mode,z.error=``,z.notice=``,G()})}),B.querySelector(`#login-form`).addEventListener(`submit`,xt),B.querySelector(`#forgot-password-btn`)?.addEventListener(`click`,ct),nt()}function ot(e){return`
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
            <input name="email" type="email" autocomplete="email" value="${V(e)}" placeholder="tu@correo.com" required>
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
  `}function st(){let t=B.querySelector(`#login-form input[name="username"], #login-form input[name="email"]`),n=String(t?.value||``).trim();return n?n.includes(`@`)?n.toLowerCase():e(n):``}function ct(){lt(),document.body.insertAdjacentHTML(`beforeend`,ot(st())),document.body.classList.add(`unit-assign-open`);let e=document.querySelector(`[data-password-reset-overlay]`);Ue=Ze(e,lt),e.querySelectorAll(`[data-password-reset-close]`).forEach(e=>{e.addEventListener(`click`,lt)}),e.addEventListener(`click`,t=>{t.target===e&&lt()}),e.querySelector(`#password-reset-form`).addEventListener(`submit`,ut)}function lt(){Ue&&=(Ue(),null),document.querySelectorAll(`[data-password-reset-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`unit-assign-open`)}async function ut(e){e.preventDefault();let n=e.currentTarget,r=String(new FormData(n).get(`email`)||``).trim().toLowerCase(),i=n.querySelector(`#password-reset-submit`),a=n.querySelector(`[data-password-reset-error]`);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r))a&&(a.textContent=`Escribe un correo válido.`,a.hidden=!1);else{i.disabled=!0,i.textContent=`Enviando…`;try{let{error:e}=await t.auth.resetPasswordForEmail(r,{redirectTo:window.location.href.split(`#`)[0]});if(e)throw e}catch{a&&(a.textContent=`No se pudo enviar el enlace. Intenta de nuevo en unos minutos.`,a.hidden=!1),i.disabled=!1,i.textContent=`Enviar enlace`;return}lt(),U(`Si el correo está registrado, ya recibiste las instrucciones para crear tu contraseña.`),G()}}function dt(){return`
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
  `}function ft(){pt(),document.body.insertAdjacentHTML(`beforeend`,dt()),document.body.classList.add(`unit-assign-open`);let e=document.querySelector(`[data-data-request-overlay]`);We=Ze(e,pt),e.querySelectorAll(`[data-data-request-close]`).forEach(e=>{e.addEventListener(`click`,pt)}),e.addEventListener(`click`,t=>{t.target===e&&pt()}),e.querySelector(`#data-request-form`).addEventListener(`submit`,mt)}function pt(){We&&=(We(),null),document.querySelectorAll(`[data-data-request-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`unit-assign-open`)}async function mt(e){e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=n.querySelector(`[data-data-request-error]`),a=n.querySelector(`button[type="submit"]`);a.disabled=!0,a.textContent=`Enviando…`;let o;try{let e=await t.rpc(`app_create_data_request`,{p_kind:String(r.get(`kind`)||``),p_details:String(r.get(`details`)||``).trim()||null});if(e.error)throw e.error;o=e.data}catch(e){i&&(i.textContent=e?.message||`No se pudo registrar la solicitud. Intenta de nuevo.`,i.hidden=!1),a.disabled=!1,a.textContent=`Enviar solicitud`;return}pt(),U(`Solicitud registrada. Plazo de respuesta: ${J(String(o?.due_at||``).slice(0,10))}.`),$()}function ht(){let e=z.profile?.full_name||``,t=!!z.passwordRecovery;B.innerHTML=`
    <div class="shell">
      ${W()}
      <main id="main-content" tabindex="-1" class="center auth-center">
        <div class="auth-shell">
          ${at({kicker:`Seguridad`,title:t?`Protege tu cuenta.`:`Un último paso para entrar.`,copy:`Crea una contraseña nueva que solo tú conozcas. La usarás en cada inicio de sesión.`,points:[[`🔐`,`Mínimo 12 caracteres`,`Incluye mayúscula, minúscula y número.`],[`🙈`,`No la compartas`,`Ni con compañeros ni por mensaje.`],[`♻️`,`Puedes cambiarla`,`Si algo no cuadra, pide apoyo a la institución.`]],foot:`Tu contraseña se guarda cifrada en Supabase.`})}
          <div class="auth-panel">
        <section class="panel login-panel">
          <span class="kicker">${t?`Recuperación de acceso`:`Primer ingreso`}</span>
          <h1>${t?`Elige una nueva contraseña`:`Hola, ${V(e.split(` `)[0]||`alumno`)} 👋`}</h1>
          <p class="muted">${t?`Usamos el enlace de recuperación que enviamos a tu correo. Crea una contraseña nueva para entrar.`:`Tu contraseña actual es temporal. Crea una nueva que solo tú conozcas para continuar.`}</p>

          ${Qe()}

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
          ${$e()}
        </section>
          </div>
        </div>
      </main>
    </div>
  `,B.querySelector(`#change-password-form`).addEventListener(`submit`,gt),nt()}async function gt(e){e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=B.querySelector(`#change-password-btn`),a=String(r.get(`password`)||``),o=String(r.get(`confirm`)||``);if(z.error=``,z.notice=``,a.length<12)H(`La contraseña debe tener al menos 12 caracteres.`),ht();else if(!/[a-z]/.test(a)||!/[A-Z]/.test(a)||!/\d/.test(a))H(`La contraseña debe incluir al menos una minúscula, una mayúscula y un número.`),ht();else if(a!==o)H(`Las contraseñas no coinciden.`),ht();else{i.disabled=!0,i.textContent=`Guardando…`;try{let{data:e,error:n}=await t.rpc(`app_change_password`,{p_new_password:a});if(n)throw n;if(!e?.ok)throw Error(e?.error||`No se pudo actualizar la contraseña`);z.profile={...z.profile||{},must_change_password:!1},z.passwordRecovery=!1,U(`Contraseña actualizada. ¡Bienvenido!`),z.view=`dashboard`,$(),await K(z.profile),Et()}catch(e){H(e?.message||`No se pudo actualizar la contraseña. Intenta de nuevo.`),ht()}}}function _t(){let e=new URL(window.location.href);e.searchParams.has(`link_token`)&&(e.searchParams.delete(`link_token`),window.history.replaceState({},``,e.pathname+e.search+e.hash))}function vt(e){B.innerHTML=`
    <div class="shell">
      ${W()}
      <main id="main-content" tabindex="-1" class="center auth-center">
        <div class="auth-shell">
          ${at({kicker:`Invitación de alumno`,title:`Activa tu cuenta.`,copy:`Este enlace es de un solo uso. Al crear tu contraseña podrás entrar a la plataforma.`,points:[[`🎓`,`Tu cuenta de alumno`,`Con acceso a unidades, tareas y examen.`],[`🔐`,`Contraseña personal`,`Mínimo 12 caracteres, con mayúscula, minúscula y número.`],[`⏳`,`Enlace temporal`,`Si venció, tu profesor puede generar otro.`]],foot:`No compartas este enlace: cualquiera podría activar la cuenta.`})}
          <div class="auth-panel">
        <section class="panel login-panel">
          <span class="kicker">Invitación de alumno</span>
          <h1>Crea tu contraseña</h1>
          <p class="muted">Tu profesor generó este enlace de un solo uso. Elige una contraseña que solo tú conozcas.</p>

          ${Qe()}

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
          ${$e()}
        </section>
          </div>
        </div>
      </main>
    </div>
  `,B.querySelector(`#link-redeem-form`).addEventListener(`submit`,t=>{yt(t,e)}),B.querySelector(`#link-redeem-cancel`).addEventListener(`click`,()=>{_t(),z.error=``,z.notice=``,G()}),nt()}async function yt(e,n){e.preventDefault();let r=e.currentTarget,i=new FormData(r),a=B.querySelector(`#link-redeem-btn`),o=String(i.get(`password`)||``),s=String(i.get(`confirm`)||``);if(z.error=``,z.notice=``,o.length<12)H(`La contraseña debe tener al menos 12 caracteres.`),vt(n);else if(!/[a-z]/.test(o)||!/[A-Z]/.test(o)||!/\d/.test(o))H(`La contraseña debe incluir al menos una minúscula, una mayúscula y un número.`),vt(n);else if(o!==s)H(`Las contraseñas no coinciden.`),vt(n);else{a.disabled=!0,a.textContent=`Guardando…`;try{let{data:e,error:r}=await t.functions.invoke(`redeem-student-link-token`,{body:{token:n,new_password:o}});if(r)throw r;if(!e?.ok)throw Error(e?.error||`No se pudo canjear la invitación`);_t(),z.mode=`student`,z.pendingLoginUsername=e.username||e.email||``,U(`Contraseña creada. Entra con tu usuario ${e.username||e.email}.`),G()}catch(e){H(await bt(e,`No se pudo canjear la invitación. Pide un enlace nuevo.`)),vt(n)}}}async function bt(e,t){try{let t=e?.context;if(t&&typeof t.clone==`function`){let e=await t.clone().json();if(e?.error)return String(e.error)}}catch{}return e?.message||t}async function xt(n){n.preventDefault();let r=n.currentTarget,i=B.querySelector(`#submit-btn`),a=new FormData(r);z.error=``,z.notice=``,i.disabled=!0,i.textContent=`Conectando…`;try{let n=String(a.get(`username`)||``).trim(),r=z.mode===`student`?n.includes(`@`)?n.toLowerCase():e(n):String(a.get(`email`)||``).trim().toLowerCase();if(!r)throw Error(`Escribe un usuario válido.`);let{data:i,error:o}=await t.auth.signInWithPassword({email:r,password:String(a.get(`password`)||``)});if(o)throw o;i.session&&await St(i.session)}catch(e){let t=String(e?.message||``);t.toLowerCase().includes(`invalid login`)?H(`Usuario o contraseña incorrectos.`):t.toLowerCase().includes(`email not confirmed`)?H(`La cuenta aún no está confirmada. Pide apoyo al administrador.`):t.toLowerCase().includes(`rate limit`)?H(`Demasiados intentos. Espera un momento y vuelve a probar.`):H(`No se pudo iniciar sesión. Revisa tus datos o consulta a soporte.`),G()}finally{i.disabled=!1,i.textContent=`Entrar`}}async function St(e){if(!e){z.session=null,z.profile=null,z.dashboard=null,z.dashboardError=``,z.view=`dashboard`,z.unitView=null,z.unitResults={},He=null,G();return}if(He===e.access_token)return;He=e.access_token,z.session=e;let{data:n,error:r}=await t.from(`profiles`).select(`id, role, full_name, username, email, active, must_change_password`).eq(`id`,e.user.id).maybeSingle();r?(He=null,H(`No se pudo cargar tu perfil. Revisa la conexión con Supabase.`),Ft(`No se pudo cargar el perfil`,z.error)):n?n.active?(z.profile=n,z.dashboard=null,z.dashboardError=``,z.view=`dashboard`,z.unitView=null,z.unitResults={},z.error=``,z.notice=``,n.must_change_password?(z.view=`change-password`,ht()):($(),await K(n),Et())):(await t.auth.signOut(),He=null,H(`Tu cuenta está inactiva. Consulta a la institución.`),G()):(await t.auth.signOut(),He=null,H(`Tu cuenta existe, pero no tiene perfil. Pide al administrador que la complete.`),G())}async function K(e){try{let t=await Ot(e);if(z.profile?.id!==e.id)return;z.dashboard=t,z.dashboardError=``}catch(t){if(z.profile?.id!==e.id)return;console.error(`dashboard_error`,t?.message||t),z.dashboard=null,z.dashboardError=`No se pudieron cargar los datos de tu panel. ${t?.message||``}`}$(),(z.profile?.role===`teacher`||z.profile?.role===`admin`)&&Mt().then(()=>{z.profile?.id===e.id&&z.staffTab===`dashboard`&&$()})}var Ct={dashboard:`dashboard`,grupos:`grupos`,alumnos:`alumnos`,examen:`examenes`,materias:`materias`,asistencia:`asistencia`,pagos:`pagos`,tareas:`tareas`,actividad:`actividad`,tutores:`tutores`,usuarios:`usuarios`,contenido:`contenido`,auditoria:`auditoria`,configuracion:`configuracion`,vocacional:`vocacional`},wt=[`mis-unidades`,`examenes`,`vocacional`];function Tt(){return String(window.location.hash||``).replace(/^#\/?/,``).split(`?`)[0].toLowerCase()}function Et(){let e=Tt();if(z.session&&z.profile&&z.view!==`change-password`){if(e===`examen`||e===`final-exam`){if(z.profile.role!==`student`)return;window.history.replaceState({},``,window.location.pathname+window.location.search),ie(B,{onClose:()=>{$(),K(z.profile)}})}else if(e===`vocacional`||e===`vocational`){if(z.profile.role!==`teacher`&&z.profile.role!==`admin`){window.history.replaceState({},``,window.location.pathname+window.location.search),window.location.assign(new URL(`vocacional.html`,window.location.href).href);return}z.staffTab=`vocacional`,z.error=``,z.notice=``,$()}else if(z.profile.role===`teacher`||z.profile.role===`admin`){let t=Object.keys(Ct).find(t=>Ct[t]===e);t&&(z.staffTab=t,z.error=``,z.notice=``,$(),t===`examen`&&jt().then(()=>{z.staffTab===`examen`&&$()}))}else if(z.profile.role===`student`){let t=wt.find(t=>t===e);t&&requestAnimationFrame(()=>{let e=document.getElementById(t);e&&e.scrollIntoView({behavior:`smooth`,block:`start`})})}}}function Dt(e){let t=`#/${e}`;window.location.hash!==t&&window.history.replaceState({},``,window.location.pathname+window.location.search+t)}function q(e){if(e)throw e}async function Ot(e){return e.role===`admin`?kt():e.role===`teacher`?At(e.id):e.role===`guardian`?Pt(e):Nt(e.id)}async function kt(){let[e,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D]=await Promise.all([t.from(`academic_years`).select(`name,starts_on,ends_on`).eq(`is_active`,!0).maybeSingle(),t.from(`groups`).select(`id,name,level,schedule,schedule_days,schedule_start,schedule_end,active,teacher_id`).order(`name`),t.from(`profiles`).select(`id,role,full_name,email,username,active,phone,created_at`).order(`created_at`),t.from(`students`).select(`id,student_code,group_id,profile_id,status`).order(`student_code`),t.from(`guardians`).select(`id,profile_id,email,full_name,phone,active`).order(`email`),t.from(`student_guardians`).select(`student_id,guardian_id`),t.from(`settings`).select(`key,value,updated_at,updated_by`).order(`key`),t.rpc(`app_admin_content_stats`),t.from(`units`).select(`id,subject_id,num,title,status`).order(`num`),t.rpc(`app_staff_dashboard`),t.rpc(`app_subject_board`),t.from(`student_profiles`).select(`*`),t.from(`terms`).select(`id,academic_year_id,name,starts_on,ends_on`).order(`starts_on`),t.from(`unit_assignments`).select(`id,group_id,unit_id,unit_version_id,status,visible,opens_at,closes_at`),t.from(`unit_versions`).select(`id,unit_id,version,published_at`).not(`published_at`,`is`,null).order(`version`,{ascending:!1}),t.from(`student_unit_overrides`).select(`assignment_id,student_id,status,opens_at,closes_at`),t.rpc(`app_staff_tasks`),t.rpc(`app_activity_log`,{p_limit:80}),t.rpc(`app_external_accounts`),t.from(`student_billing`).select(`*`),t.from(`payments`).select(`id,student_id,amount,paid_at,method,period,notes,period_start,period_end,status,receipt_no,voided_at,void_reason`).order(`paid_at`,{ascending:!1}).limit(600),t.from(`student_billing_status`).select(`*`),t.from(`audit_log`).select(`id,actor_id,action,entity_type,entity_id,created_at`).order(`created_at`,{ascending:!1}).limit(200),t.from(`data_requests`).select(`id,profile_id,student_id,kind,details,status,received_at,due_at,resolved_at,resolution`).order(`received_at`,{ascending:!1}).limit(200),t.from(`final_exam_sessions`).select(`id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at`).order(`started_at`,{ascending:!1}).limit(300),t.from(`group_exam_config`).select(`group_id,exam_enabled,max_attempts`),t.from(`academic_years`).select(`id,name`).eq(`is_active`,!0).maybeSingle()]);q(e.error),q(n.error),q(r.error),q(i.error),q(a.error),q(o.error),q(s.error),q(c.error),q(l.error),q(u.error),q(d.error),q(f.error),q(p.error),q(m.error),q(h.error),q(g.error),q(_.error),q(v.error),q(y.error),q(b.error),q(x.error),q(S.error),q(C.error),q(w.error),q(T.error),q(E.error),q(D.error);let O=[];if(A.length){let e=A.map(e=>e.id),n=await t.from(`reading_exam_sessions`).select(`id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at`).in(`student_id`,e).order(`started_at`,{ascending:!1}).limit(300);n.error||(O=n.data||[])}let k=r.data||[],A=i.data||[],ee=a.data||[],te=n.data||[],ne=l.data||[],re=new Map((c.data||[]).map(e=>[e.subject_id,e.subject_name])),j=new Map;for(let e of h.data||[])j.has(e.unit_id)||j.set(e.unit_id,[]),j.get(e.unit_id).push(e);let ie=ne.filter(e=>e.status===`published`).map(e=>({...e,subject_name:re.get(e.subject_id)||e.subject_id,versions:j.get(e.id)||[]})),M=new Map;for(let e of g.data||[])M.has(e.assignment_id)||M.set(e.assignment_id,[]),M.get(e.assignment_id).push(e);let ae=k.reduce((e,t)=>(e[t.role]=(e[t.role]||0)+1,e),{}),N=new Map(k.map(e=>[e.id,e.full_name])),oe=new Map(te.map(e=>[e.id,e.name])),se=new Map(k.map(e=>[e.id,e.full_name])),P=new Map(A.map(e=>[e.id,e.student_code])),ce=new Map(A.map(e=>[e.id,e])),le=new Map;for(let e of o.data||[])le.has(e.guardian_id)||le.set(e.guardian_id,[]),le.get(e.guardian_id).push(P.get(e.student_id)||`?`);return{kind:`admin`,year:e.data,activeYear:D.data,groups:te.map(e=>({...e,exam_enabled:!!(E.data||[]).find(t=>t.group_id===e.id)?.exam_enabled,max_attempts:Math.max(0,Number((E.data||[]).find(t=>t.group_id===e.id)?.max_attempts)||0),teacher_name:se.get(e.teacher_id)||`Sin profesor`})),profiles:k,students:A.map(e=>({...e,full_name:N.get(e.profile_id)||`Alumno sin nombre`,group_name:oe.get(e.group_id)||`Sin grupo`})),guardians:ee.map(e=>({...e,students:le.get(e.id)||[]})),settings:s.data||[],stats:c.data||[],units:ne,overview:u.data||null,board:(d.data||{}).subjects||[],assignments:(m.data||[]).map(e=>({...e,overrides:M.get(e.id)||[]})),publishedUnits:ie,tasks:(_.data||{}).tasks||[],activity:(v.data||{}).entries||[],externalAccounts:y.data||[],billingByStudent:new Map((b.data||[]).map(e=>[e.student_id,e])),payments:x.data||[],billingStatusByStudent:new Map((S.data||[]).map(e=>[e.student_id,e])),auditLog:C.data||[],dataRequests:w.data||[],examSessions:[...(T.data||[]).map(e=>{let t=ce.get(e.student_id)||{};return{...e,kind:`final`,exam_label:`Examen final`,student_name:N.get(t.profile_id)||`Alumno sin nombre`,student_code:P.get(e.student_id)||`—`,group_name:oe.get(t.group_id)||`Sin grupo`}}),...O.map(e=>{let t=ce.get(e.student_id)||{};return{...e,kind:`reading`,exam_label:`Lectura y comprensión`,student_name:N.get(t.profile_id)||`Alumno sin nombre`,student_code:P.get(e.student_id)||`—`,group_name:oe.get(t.group_id)||`Sin grupo`}})].sort((e,t)=>new Date(t.started_at||0)-new Date(e.started_at||0)),studentProfiles:new Map((f.data||[]).map(e=>[e.student_id,e])),terms:p.data||[],subjectNames:new Map((c.data||[]).map(e=>[e.subject_id,e.subject_name])),counts:{profiles:k.length,students:A.length,...ae}}}async function At(e){let n=await t.from(`groups`).select(`id,name,level,schedule,schedule_days,schedule_start,schedule_end,active`).eq(`teacher_id`,e).order(`name`);q(n.error);let r=n.data||[],i=r.map(e=>e.id),a=[],[o,s]=await Promise.all([i.length?t.from(`students`).select(`id,student_code,group_id,profile_id`).in(`group_id`,i).order(`student_code`):Promise.resolve({data:[],error:null}),t.rpc(`app_teacher_students`)]);q(o.error),a=o.data||[];let c=s.error?[]:Array.isArray(s.data)?s.data:[],l=new Set(a.map(e=>e.id));for(let e of c)e?.groupId==null&&!l.has(e.id)&&a.push({id:e.id,student_code:e.studentCode,group_id:null,profile_id:e.profileId});let u=a.map(e=>e.id),d=[...new Set(a.map(e=>e.profile_id))],f=[];if(d.length){let e=await t.from(`profiles`).select(`id,full_name`).in(`id`,d);q(e.error),f=e.data||[]}for(let e of c)e?.profileId&&e?.fullName&&!f.some(t=>t.id===e.profileId)&&f.push({id:e.profileId,full_name:e.fullName});let[p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,ee,te,ne]=await Promise.all([t.from(`units`).select(`id,title,subject_id,estimated_minutes`).eq(`status`,`published`).order(`title`),t.from(`unit_versions`).select(`id,unit_id,version,published_at`).not(`published_at`,`is`,null).order(`version`,{ascending:!1}),i.length?t.from(`unit_assignments`).select(`id,group_id,unit_id,unit_version_id,status,visible,opens_at,closes_at`).in(`group_id`,i).order(`created_at`,{ascending:!1}):Promise.resolve({data:[],error:null}),i.length?t.from(`student_unit_overrides`).select(`assignment_id,student_id,status,opens_at,closes_at`):Promise.resolve({data:[],error:null}),t.from(`subjects`).select(`id,name`).order(`name`),t.rpc(`app_staff_dashboard`),u.length?t.from(`student_stats`).select(`student_id,xp_total,current_streak,best_streak,units_completed,last_activity_date`).in(`student_id`,u):Promise.resolve({data:[],error:null}),u.length?t.from(`student_guardians`).select(`student_id,guardian_id`).in(`student_id`,u):Promise.resolve({data:[],error:null}),t.from(`guardians`).select(`id,full_name,email,phone,relationship`),t.rpc(`app_subject_board`),u.length?t.from(`student_profiles`).select(`*`).in(`student_id`,u):Promise.resolve({data:[],error:null}),t.from(`terms`).select(`id,academic_year_id,name,starts_on,ends_on`).order(`starts_on`),t.rpc(`app_staff_tasks`),t.rpc(`app_activity_log`,{p_limit:80}),u.length?t.from(`student_billing`).select(`*`).in(`student_id`,u):Promise.resolve({data:[],error:null}),u.length?t.from(`payments`).select(`id,student_id,amount,paid_at,method,period,notes,period_start,period_end,status,receipt_no,voided_at,void_reason`).in(`student_id`,u).order(`paid_at`,{ascending:!1}).limit(400):Promise.resolve({data:[],error:null}),u.length?t.from(`student_billing_status`).select(`*`).in(`student_id`,u):Promise.resolve({data:[],error:null}),u.length?t.from(`final_exam_sessions`).select(`id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at`).in(`student_id`,u).order(`started_at`,{ascending:!1}).limit(300):Promise.resolve({data:[],error:null}),i.length?t.from(`group_exam_config`).select(`group_id,exam_enabled,max_attempts`).in(`group_id`,i):Promise.resolve({data:[],error:null}),t.from(`academic_years`).select(`id,name`).eq(`is_active`,!0).maybeSingle(),t.rpc(`app_get_final_exam_max_attempts`)]);q(p.error),q(m.error),q(h.error),q(g.error),q(_.error),q(v.error),q(y.error),q(b.error),q(x.error),q(S.error),q(C.error),q(w.error),q(T.error),q(E.error),q(D.error),q(O.error),q(k.error),q(A.error),q(ee.error),q(te.error);let re=[];if(u.length){let e=await t.from(`reading_exam_sessions`).select(`id,student_id,subject_id,status,score,correct_answers,answered_questions,total_questions,duration_ms,started_at,finished_at`).in(`student_id`,u).order(`started_at`,{ascending:!1}).limit(300);e.error||(re=e.data||[])}let j=new Map(f.map(e=>[e.id,e.full_name])),ie=new Map(a.map(e=>[e.id,e])),M=new Map(r.map(e=>[e.id,e.name])),ae=new Map((_.data||[]).map(e=>[e.id,e.name])),N=new Map;for(let e of m.data||[])N.has(e.unit_id)||N.set(e.unit_id,[]),N.get(e.unit_id).push(e);let oe=(p.data||[]).map(e=>({...e,subject_name:ae.get(e.subject_id)||e.subject_id,versions:N.get(e.id)||[]})),se=new Map(oe.map(e=>[e.id,e.title])),P=new Map;for(let e of g.data||[])P.has(e.assignment_id)||P.set(e.assignment_id,[]),P.get(e.assignment_id).push(e);let ce=(h.data||[]).map(e=>({...e,unit_title:se.get(e.unit_id)||`Unidad`,overrides:P.get(e.id)||[]})),le=new Map((y.data||[]).map(e=>[e.student_id,e])),ue=new Map((x.data||[]).map(e=>[e.id,e])),F=new Map;for(let e of b.data||[]){F.has(e.student_id)||F.set(e.student_id,[]);let t=ue.get(e.guardian_id);t&&F.get(e.student_id).push(t)}return{kind:`teacher`,globalMaxAttempts:Number(ne?.data??0)||0,overview:v.data||null,board:(S.data||{}).subjects||[],tasks:(T.data||{}).tasks||[],activity:(E.data||{}).entries||[],billingByStudent:new Map((D.data||[]).map(e=>[e.student_id,e])),payments:O.data||[],billingStatusByStudent:new Map((k.data||[]).map(e=>[e.student_id,e])),examSessions:[...(A.data||[]).map(e=>{let t=ie.get(e.student_id)||{};return{...e,kind:`final`,exam_label:`Examen final`,student_name:j.get(t.profile_id)||`Alumno sin nombre`,student_code:t.student_code||`—`,group_name:M.get(t.group_id)||`Sin grupo`}}),...re.map(e=>{let t=ie.get(e.student_id)||{};return{...e,kind:`reading`,exam_label:`Lectura y comprensión`,student_name:j.get(t.profile_id)||`Alumno sin nombre`,student_code:t.student_code||`—`,group_name:M.get(t.group_id)||`Sin grupo`}})].sort((e,t)=>new Date(t.started_at||0)-new Date(e.started_at||0)),studentProfiles:new Map((C.data||[]).map(e=>[e.student_id,e])),terms:w.data||[],activeYear:te.data,groups:r.map(e=>({...e,exam_enabled:!!(ee.data||[]).find(t=>t.group_id===e.id)?.exam_enabled,max_attempts:Math.max(0,Number((ee.data||[]).find(t=>t.group_id===e.id)?.max_attempts)||0),students:a.filter(t=>t.group_id===e.id).map(e=>({...e,full_name:j.get(e.profile_id)||`Alumno sin nombre`,stats:le.get(e.id)||null,guardians:F.get(e.id)||[]}))})),students:[...r.map(e=>({...e,students:a.filter(t=>t.group_id===e.id).map(t=>({...t,full_name:j.get(t.profile_id)||`Alumno sin nombre`,stats:le.get(t.id)||null,guardians:F.get(t.id)||[],group_name:e.name}))})).flatMap(e=>e.students),...a.filter(e=>e.group_id==null).map(e=>({...e,full_name:j.get(e.profile_id)||`Alumno sin nombre`,stats:le.get(e.id)||null,guardians:F.get(e.id)||[],group_name:`Sin grupo`}))],publishedUnits:oe,assignments:ce}}async function jt(){try{let[e,n]=await Promise.all([t.rpc(`app_teacher_exam_analytics`,{p_subject_id:`espanol`}),t.rpc(`app_teacher_exam_analytics`,{p_subject_id:`habilidad-verbal`})]),r=[];e.error||r.push(...Array.isArray(e.data)?e.data:[]),n.error||r.push(...Array.isArray(n.data)?n.data:[]),z.examAnalytics=r}catch(e){console.error(`exam_analytics_error`,e?.message||e),z.examAnalytics=[]}}async function Mt(){try{let{data:e,error:n}=await t.rpc(`app_teacher_practice_logs`,{p_limit:50});if(n)throw n;z.practiceLogs=Array.isArray(e)?e:[]}catch(e){console.error(`practice_logs_error`,e?.message||e),z.practiceLogs=[]}}async function Nt(e){let n=await t.from(`students`).select(`id,student_code,group_id,status`).eq(`profile_id`,e).maybeSingle();if(q(n.error),!n.data)return{kind:`student`,student:null,group:null,units:[],activeAssignments:0};let[r,i,a,o]=await Promise.all([t.from(`groups`).select(`name,level,schedule`).eq(`id`,n.data.group_id).maybeSingle(),t.from(`unit_assignments`).select(`id,unit_id,unit_version_id,instructions,opens_at,closes_at,status,visible`).eq(`group_id`,n.data.group_id).in(`status`,[`active`,`closed`]).eq(`visible`,!0).order(`created_at`),t.from(`student_guidance`).select(`*`).eq(`student_id`,n.data.id).maybeSingle(),t.from(`student_stats`).select(`xp_total,current_streak,best_streak,units_completed,last_activity_date`).eq(`student_id`,n.data.id).maybeSingle()]);q(r.error),q(i.error),q(a.error),q(o.error);let s=i.data||[],c=s.map(e=>e.id),l=[];if(c.length){let e=await t.from(`student_unit_overrides`).select(`assignment_id,status,opens_at,closes_at`).eq(`student_id`,n.data.id).in(`assignment_id`,c);q(e.error),l=e.data||[]}let u=new Map(l.map(e=>[e.assignment_id,e])),d=Date.now(),f=s.filter(e=>{let t=u.get(e.id);if((t?.status||e.status)!==`active`)return!1;let n=t?.opens_at||e.opens_at,r=t?.closes_at||e.closes_at;return!(n&&new Date(n).getTime()>d||r&&new Date(r).getTime()<=d)}),p=[...new Set(f.map(e=>e.unit_id))],m=f.map(e=>e.id),h=[],g=[],_=[];if(p.length){let[e,r,i]=await Promise.all([t.from(`units`).select(`id,title,subject_id,estimated_minutes`).in(`id`,p),t.from(`subjects`).select(`id,name`).order(`name`),t.from(`unit_progress`).select(`assignment_id,status,attempts_count,best_accuracy,completed_at`).eq(`student_id`,n.data.id).in(`assignment_id`,m)]);q(e.error),q(r.error),q(i.error),h=e.data||[],g=r.data||[],_=i.data||[]}let v=new Map(h.map(e=>[e.id,e])),y=new Map(g.map(e=>[e.id,e.name])),b=new Map(_.map(e=>[e.assignment_id,e])),x=f.map(e=>{let t=v.get(e.unit_id);return{...e,unit:t?{...t,subject_name:y.get(t.subject_id)||t.subject_id}:null,progress:b.get(e.id)||null}}),[S,C,w]=await Promise.all([k(),te(),ne()]);return{kind:`student`,student:n.data,group:r.data,profile:a.data||{},stats:o.data||{},units:x,activeAssignments:x.length,exam:S,hvExam:C,readingExam:w}}async function Pt(e){let[n,r]=await Promise.all([t.from(`guardians`).select(`id`).eq(`profile_id`,e.id).maybeSingle(),t.from(`privacy_document`).select(`version,url,sha256`).maybeSingle()]);q(n.error);let i=r.error||!r.data?{version:Ae,url:`/privacidad.html`,sha256:``}:r.data,a=n.data?.id;if(!a)return{kind:`guardian`,privacy:i,billingByStudent:new Map,payments:[],children:[],pending:[]};let o=await t.from(`student_guardians`).select(`student_id`).eq(`guardian_id`,a).order(`student_id`);q(o.error);let s=[...new Set((o.data||[]).map(e=>e.student_id))];if(!s.length)return{kind:`guardian`,privacy:i,billingByStudent:new Map,payments:[],children:[],pending:[]};let c=await t.from(`privacy_consents`).select(`student_id,document_version,accepted_at,revoked_at`).eq(`guardian_id`,a).in(`student_id`,s);q(c.error);let l=i.version||Ae,u=new Map;for(let e of c.data||[])e.document_version===l&&!e.revoked_at&&u.set(e.student_id,e);let d=s.filter(e=>u.has(e)),f=s.filter(e=>!u.has(e)),p=d.length?await t.from(`students`).select(`id,student_code,group_id,profile_id`).in(`id`,d).order(`student_code`):{data:[],error:null};q(p.error);let m=p.data||[],h=[...new Set(m.map(e=>e.profile_id))],g=[...new Set(m.map(e=>e.group_id))],_=m.map(e=>e.id),[v,y,b,x,S,C,w,T,E,D,O,k,A,ee,te,ne,re]=await Promise.all([h.length?t.from(`profiles`).select(`id,full_name`).in(`id`,h):Promise.resolve({data:[],error:null}),g.length?t.from(`groups`).select(`id,name`).in(`id`,g):Promise.resolve({data:[],error:null}),_.length?t.from(`student_billing`).select(`*`).in(`student_id`,_):Promise.resolve({data:[],error:null}),_.length?t.from(`payments`).select(`id,student_id,amount,paid_at,method,period,period_start,period_end,status,receipt_no,voided_at,void_reason`).in(`student_id`,_).order(`paid_at`,{ascending:!1}).limit(120):Promise.resolve({data:[],error:null}),_.length?t.from(`student_billing_status`).select(`*`).in(`student_id`,_):Promise.resolve({data:[],error:null}),_.length?t.from(`student_guidance`).select(`*`).in(`student_id`,_):Promise.resolve({data:[],error:null}),_.length?t.from(`unit_progress`).select(`student_id,assignment_id,status,best_accuracy,completed_at,attempts_count`).in(`student_id`,_):Promise.resolve({data:[],error:null}),g.length?t.from(`unit_assignments`).select(`id,group_id,unit_id,status,visible,opens_at,closes_at`).in(`group_id`,g):Promise.resolve({data:[],error:null}),_.length?t.from(`grades`).select(`student_id,assessment_id,score,status,notes,recorded_at`).in(`student_id`,_):Promise.resolve({data:[],error:null}),g.length?t.from(`assessments`).select(`id,group_id,subject_id,name,type,max_score,assessment_date`).in(`group_id`,g):Promise.resolve({data:[],error:null}),_.length?t.from(`attendance`).select(`student_id,session_id,status,minutes_late`).in(`student_id`,_):Promise.resolve({data:[],error:null}),g.length?t.from(`attendance_sessions`).select(`id,group_id,session_date,topic`).in(`group_id`,g):Promise.resolve({data:[],error:null}),_.length?t.from(`observations`).select(`student_id,category,body,created_at`).in(`student_id`,_).eq(`visibility`,`family`):Promise.resolve({data:[],error:null}),g.length?t.from(`tasks`).select(`id,group_id,subject_id,title,due_at,max_score,task_type`).in(`group_id`,g).is(`archived_at`,null):Promise.resolve({data:[],error:null}),_.length?t.from(`task_submissions`).select(`task_id,student_id,status,score,feedback,submitted_at`).in(`student_id`,_):Promise.resolve({data:[],error:null}),_.length?t.from(`student_stats`).select(`student_id,xp_total,units_completed,units_mastered,accuracy,reading_wpm,reading_comprehension`).in(`student_id`,_):Promise.resolve({data:[],error:null}),t.from(`subjects`).select(`id,name`).order(`name`)]);q(v.error),q(y.error),q(b.error),q(x.error),q(S.error),q(C.error),q(w.error),q(T.error),q(E.error),q(D.error),q(O.error),q(k.error),q(A.error),q(ee.error),q(te.error),q(ne.error),q(re.error);let j=[...new Set((T.data||[]).map(e=>e.unit_id).filter(Boolean))],ie=j.length?await t.from(`units`).select(`id,title,subject_id`).in(`id`,j):{data:[],error:null};q(ie.error);let M=new Map((v.data||[]).map(e=>[e.id,e.full_name])),ae=new Map((y.data||[]).map(e=>[e.id,e.name])),N=new Map((re.data||[]).map(e=>[e.id,e.name])),oe=new Map((ie.data||[]).map(e=>[e.id,e])),se=new Map((T.data||[]).map(e=>[e.id,e])),P=new Map((D.data||[]).map(e=>[e.id,e])),ce=new Map((k.data||[]).map(e=>[e.id,e]));new Map((ee.data||[]).map(e=>[e.id,e]));let le=new Map((C.data||[]).map(e=>[e.student_id,e])),ue=new Map((ne.data||[]).map(e=>[e.student_id,e])),F=(e,t)=>{let n=new Map;for(let r of e||[]){let e=r[t];n.has(e)||n.set(e,[]),n.get(e).push(r)}return n},de=F(w.data,`student_id`),I=F(E.data,`student_id`),fe=F(O.data,`student_id`),pe=F(A.data,`student_id`),me=F(te.data,`student_id`),he=new Map(m.map(e=>{let t=(de.get(e.id)||[]).map(e=>{let t=se.get(e.assignment_id),n=t?oe.get(t.unit_id):null;return{...e,unit_title:n?.title||`Unidad`,subject_name:n?N.get(n.subject_id)||n.subject_id:``,opens_at:t?.opens_at||null,closes_at:t?.closes_at||null}}),n=(I.get(e.id)||[]).map(e=>{let t=P.get(e.assessment_id);return{...e,assessment_name:t?.name||`Evaluación`,subject_name:t?N.get(t.subject_id)||t.subject_id:``,max_score:t?.max_score??null,assessment_date:t?.assessment_date||null}}).sort((e,t)=>String(t.assessment_date||``).localeCompare(String(e.assessment_date||``))),r=(fe.get(e.id)||[]).map(e=>{let t=ce.get(e.session_id);return{...e,session_date:t?.session_date||null,topic:t?.topic||``}}).sort((e,t)=>String(t.session_date||``).localeCompare(String(e.session_date||``))),i=(pe.get(e.id)||[]).slice().sort((e,t)=>String(t.created_at||``).localeCompare(String(e.created_at||``))),a=me.get(e.id)||[],o=(ee.data||[]).filter(t=>t.group_id===e.group_id).map(e=>({...e,subject_name:N.get(e.subject_id)||e.subject_id,submission:a.find(t=>t.task_id===e.id)||null})).sort((e,t)=>String(e.due_at||``).localeCompare(String(t.due_at||``)));return[e.id,{guidance:le.get(e.id)||{},stats:ue.get(e.id)||{},progress:t,grades:n,attendance:r,observations:i,tasks:o}]}));return{kind:`guardian`,privacy:i,billingByStudent:new Map((b.data||[]).map(e=>[e.student_id,e])),payments:x.data||[],billingStatusByStudent:new Map((S.data||[]).map(e=>[e.student_id,e])),academics:he,children:m.map(e=>({...e,full_name:M.get(e.profile_id)||`Alumno sin nombre`,group_name:ae.get(e.group_id)||`Sin grupo`,consent_accepted:!0,consent_accepted_at:u.get(e.id)?.accepted_at||null})),pending:f.map((e,t)=>({id:e,label:f.length===1?`el alumno vinculado`:`el alumno ${t+1}`}))}}function Ft(e,n){B.innerHTML=`
    <div class="shell">
      ${W()}
      <main id="main-content" tabindex="-1" class="center">
        <section class="panel config-panel">
          <span class="kicker">Error de acceso</span>
          <h1>${V(e)}</h1>
          <p>${V(n)}</p>
          <div class="row">
            <button class="btn primary" id="retry-btn">Reintentar</button>
            <button class="btn ghost" id="fatal-logout">Cerrar sesión</button>
          </div>
        </section>
      </main>
    </div>
  `,B.querySelector(`#retry-btn`).addEventListener(`click`,()=>{z.error=``,rt(),t.auth.getSession().then(({data:e})=>{e.session?St(e.session):G()})}),B.querySelector(`#fatal-logout`).addEventListener(`click`,na)}function J(e){if(!e)return``;let[t,n,r]=String(e).split(`-`).map(Number);return!t||!n||!r?String(e):new Intl.DateTimeFormat(`es-MX`,{day:`2-digit`,month:`short`,year:`numeric`,timeZone:`UTC`}).format(new Date(Date.UTC(t,n-1,r)))}function It(e,t,n){return`${e} ${e===1?t:n}`}function Lt(e){return Qt(e)}function Rt(e){let t=e.profiles.filter(e=>e.role===`teacher`),n=e.guardians,r=e.externalAccounts||[],i=e.students||[],a=new Set(i.map(e=>e.profile_id)),o=e.profiles.filter(e=>e.role===`student`&&!a.has(e.id));return`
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
          <h2>${t.length?It(t.length,`profesor`,`profesores`):`Sin profesores`}</h2>
        </div>
        <span class="pill">${e.profiles.filter(e=>e.role===`teacher`||e.role===`admin`).length} ${e.profiles.filter(e=>e.role===`teacher`||e.role===`admin`).length===1?`cuenta`:`cuentas`}</span>
      </div>
      <ul class="data-list user-list">
        ${e.profiles.filter(e=>e.role===`teacher`||e.role===`admin`).map(e=>`
    <li class="user-row">
      <div class="user-identity">
        <span class="avatar small">${V((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
        <div class="user-meta">
          <strong>${V(e.full_name)}${e.role===`admin`?` · Tú`:``}</strong>
          <small>${V(e.email||e.username||`Sin identificador`)}</small>
        </div>
      </div>
      ${e.role===`admin`?`
        <span class="pill success">Activo</span>
      `:`
        <div class="user-actions">
          <span class="pill ${e.active?`success`:`pill-red`}">${e.active?`Activo`:`Inactivo`}</span>
          <button class="btn ghost" data-toggle-user="${V(e.id)}" data-active="${e.active?`1`:`0`}">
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
          <h2>${i.length?It(i.length,`alumno`,`alumnos`):`Sin alumnos`}</h2>
        </div>
        <span class="pill">${i.length}</span>
      </div>
      ${i.length?`
        <ul class="data-list user-list">
          ${i.map(e=>`
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${V((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${V(e.full_name)}</strong>
                  <small>${V(e.student_code)} · ${V(e.group_name)} · ${V(e.status)}</small>
                </div>
              </div>
              <div class="user-actions">
                <button class="btn ghost" data-reset-student="${V(e.id)}" data-student-name="${V(e.full_name)}">Nueva contraseña</button>
                <button class="btn ghost" data-reissue-invite="${V(e.id)}" data-student-name="${V(e.full_name)}">Enlace de acceso</button>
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
          <h2>${n.length?It(n.length,`tutor`,`tutores`):`Sin tutores`}</h2>
        </div>
        <span class="pill">${n.length}</span>
      </div>
      ${n.length?`
        <ul class="data-list user-list">
          ${n.map(e=>`
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${V((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${V(e.full_name)}</strong>
                  <small>${V(e.email||e.phone||`Sin contacto`)} · Alumnos: ${e.students.map(V).join(`, `)||`—`}</small>
                </div>
              </div>
              <span class="pill ${e.active?`success`:`pill-red`}">${e.active?`Activo`:`Inactivo`}</span>
            </li>
          `).join(``)}
        </ul>
      `:`<p class="empty-state">Todavía no hay tutores. Invítalos desde el panel del profesor.</p>`}
    </article>

    ${zt(r,o)}
  `}function zt(e,t){return`
    <article class="card wide admin-user-card">
      <div class="card-heading">
        <div>
          <span class="card-label">Detección de colados</span>
          <h2>Cuentas externas</h2>
        </div>
        <span class="pill ${e.length?`pill-red`:`success`}">${e.length?It(e.length,`cuenta`,`cuentas`):`Ninguna`}</span>
      </div>
      <p class="muted">Cuentas creadas fuera de la plataforma (sin perfil ni grupo). No pueden ver nada del curso. Aquí puedes <strong>bloquearlas</strong> o vincularlas desde el alta de alumnos con su correo.</p>
      ${e.length?`
        <ul class="data-list user-list">
          ${e.map(e=>`
            <li class="user-row">
              <div class="user-identity">
                <span class="avatar small">${V((e.email||`?`).slice(0,1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${V(e.email)}</strong>
                  <small>
                    ${e.banned?`⛔ Bloqueada`:e.email_confirmed?`Correo confirmado`:`⚠️ Correo sin confirmar`}
                    · Creada ${V(Y(e.created_at))}
                    · Último acceso: ${e.last_sign_in_at?V(Y(e.last_sign_in_at)):`nunca`}
                  </small>
                </div>
              </div>
              <button class="btn ghost ${e.banned?``:`danger`}" data-ban-account="${V(e.id)}" data-ban="${e.banned?`0`:`1`}">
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
                <span class="avatar small">${V((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                <div class="user-meta">
                  <strong>${V(e.full_name)}</strong>
                  <small>${V(e.email||e.username||`Sin identificador`)} · Sin ficha de alumno en ningún grupo</small>
                </div>
              </div>
              <button class="btn ghost" data-toggle-user="${V(e.id)}" data-active="${e.active?`1`:`0`}">
                ${e.active?`Desactivar`:`Activar`}
              </button>
            </li>
          `).join(``)}
        </ul>
      </article>
    `:``}
  `}function Bt(e){let t=new Map;for(let n of e.units)t.has(n.subject_id)||t.set(n.subject_id,[]),t.get(n.subject_id).push(n);let n=e.stats.reduce((e,t)=>(e.units+=Number(t.units_total||0),e.published+=Number(t.units_published||0),e.exercises+=Number(t.exercises||0),e.quizzes+=Number(t.quiz_count||0),e),{units:0,published:0,exercises:0,quizzes:0});return`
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
                    <strong>${V(e.subject_name)}</strong>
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
                          <span>${V(e.title)}</span>
                        </div>
                        <span class="pill ${e.status===`published`?`success`:`pill-amber`}">${e.status===`published`?`Publicada`:V(e.status)}</span>
                      </li>
                    `).join(``)}
                  </ul>
                `:`<p class="empty-state">Esta materia aún no tiene unidades.</p>`}
              </section>
            `}).join(``)}
        </div>
      `:`<p class="empty-state">Sin estadísticas de contenido.</p>`}
    </article>
  `}var Vt={access:`Acceso`,rectification:`Rectificación`,cancellation:`Cancelación`,opposition:`Oposición`,portability:`Portabilidad`,revocation:`Revocación`},Ht={received:`Recibida`,in_progress:`En proceso`,resolved:`Resuelta`,rejected:`Rechazada`};function Ut(e){let t=e.auditLog||[],n=e.dataRequests||[],r=new Map((e.profiles||[]).map(e=>[e.id,e.full_name||e.email||e.id])),i=n.filter(e=>e.status===`received`||e.status===`in_progress`),a=n.filter(e=>e.status===`resolved`);return`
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
              <li class="audit-request status-${V(e.status)}">
                <div class="audit-request-head">
                  <div class="audit-request-copy">
                    <strong>${V(Vt[e.kind]||e.kind)}</strong>
                    <small>
                      Recibida: ${V(J(String(e.received_at).slice(0,10)))}
                      · Plazo: ${V(J(String(e.due_at).slice(0,10)))}
                      ${e.resolved_at?`· Resuelta: ${V(J(String(e.resolved_at).slice(0,10)))}`:``}
                    </small>
                  </div>
                  <span class="pill ${e.status===`resolved`?`success`:e.status===`rejected`?`pill-red`:`pill-amber`}">
                    ${V(Ht[e.status]||e.status)}
                  </span>
                </div>
                ${e.details?`<p class="audit-request-detail">${V(e.details)}</p>`:``}
                ${e.resolution?`<p class="audit-request-resolution"><strong>Resolución:</strong> ${V(e.resolution)}</p>`:``}
                ${t?`
                  <div class="audit-request-actions">
                    <select data-request-status="${V(e.id)}" aria-label="Nuevo estado">
                      <option value="in_progress">En proceso</option>
                      <option value="resolved">Resuelta</option>
                      <option value="rejected">Rechazada</option>
                    </select>
                    <input data-request-resolution="${V(e.id)}" placeholder="Motivo de la resolución (mín. 10)" minlength="10" aria-label="Motivo de la resolución">
                    <button class="btn primary" data-resolve-request="${V(e.id)}">Resolver</button>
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
                <strong>${V(e.action)}</strong>
                <small>${V(r.get(e.actor_id)||`Sistema`)} · ${V(e.entity_type)}${e.entity_id?` · ${V(e.entity_id)}`:``}</small>
              </div>
              <span class="pill">${V(J(String(e.created_at).slice(0,10)))}</span>
            </li>
          `).join(``)}
        </ul>
      `:`<p class="empty-state">Todavía no hay eventos auditados.</p>`}
    </article>
  `}async function Wt(e){let n=e.dataset.resolveRequest,r=B.querySelector(`[data-request-status="${n}"]`)?.value,i=String(B.querySelector(`[data-request-resolution="${n}"]`)?.value||``).trim();if(r!==`in_progress`&&r!==`resolved`&&r!==`rejected`){H(`Selecciona un estado válido.`),$();return}if(r!==`in_progress`&&i.length<10){H(`Escribe una resolución de al menos 10 caracteres.`),$();return}e.disabled=!0,e.textContent=`Guardando…`;let{error:a}=await t.rpc(`app_resolve_data_request`,{p_request_id:n,p_status:r,p_resolution:i||`Solicitud tomada en atención.`});a?H(a.message||`No se pudo actualizar la solicitud.`):U(`Solicitud actualizada y registrada en auditoría.`),$(),await K(z.profile)}function Gt(e){return`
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
        <div class="stat-num stat-num-sm">${V(i)}</div>
        <p class="stat-note">GitHub Pages.</p>
      </article>
      <article class="stat-card stat-violet">
        <div class="stat-top"><span class="stat-label">Aviso de privacidad</span><span class="stat-icon" aria-hidden="true">🔒</span></div>
        <div class="stat-num stat-num-sm">${V(Ae)}</div>
        <p class="stat-note">Versión vigente.</p>
      </article>
      <article class="stat-card stat-amber">
        <div class="stat-top"><span class="stat-label">Supabase</span><span class="stat-icon" aria-hidden="true">🗄️</span></div>
        <div class="stat-num stat-num-sm">${V(Kt())}</div>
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
                <strong>${V(e.key)}</strong>
                <small>Actualizado: ${V(e.updated_at?new Date(e.updated_at).toLocaleString():`—`)}</small>
              </div>
              <div class="row setting-edit">
                <input data-setting-value="${V(e.key)}" value="${V(JSON.stringify(e.value))}">
                <button class="btn primary" data-save-setting="${V(e.key)}">Guardar</button>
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
        <li><span>App</span><strong>${V(i)} · GitHub Pages</strong></li>
        <li><span>Supabase</span><strong>${V(Kt())}</strong></li>
        <li><span>Aviso de privacidad vigente</span><strong>${V(Ae)}</strong></li>
      </ul>
    </article>
  `}function Kt(){try{return new URL(`https://ioikcrdxneuydylyhvwi.supabase.co`).host}catch{return`sin configurar`}}function qt(e){if(!e)return``;let t=new Date(`${String(e).slice(0,10)}T12:00:00`);return Number.isNaN(t.getTime())?``:t.toLocaleDateString(`es-MX`,{weekday:`short`,day:`numeric`})}function Y(e){if(!e)return``;let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=Math.max(0,Math.round((Date.now()-t.getTime())/1e3));if(n<60)return`ahora`;let r=Math.round(n/60);if(r<60)return`hace ${r} min`;let i=Math.round(r/60);if(i<24)return`hace ${i} h`;let a=Math.round(i/24);return a===1?`ayer`:a<30?`hace ${a} días`:t.toLocaleDateString(`es-MX`)}function Jt(e){let t=[],n=e?.pending_consent||[],r=e?.inactive_students||[],i=e?.assignments_ending_soon||[];n.length&&t.push(`
      <div class="attention-item attention-warning">
        <span class="dot dot-amber"></span>
        <div><strong>${n.length} ${n.length===1?`tutor sin consentimiento`:`tutores sin consentimiento`}</strong>
        <div class="muted"><small>${n.slice(0,4).map(e=>`${V(e.student)} · ${V(e.guardian)}`).join(` · `)}${n.length>4?`…`:``}</small></div></div>
      </div>
    `);for(let e of r.slice(0,3))t.push(`
      <div class="attention-item attention-danger">
        <span class="dot dot-red"></span>
        <div><strong>${V(e.name||e.student)}</strong> sin actividad reciente
        <div class="muted"><small>${e.days?`última actividad hace ${e.days} días`:`sin actividad registrada`} · ${V(e.student)}</small></div></div>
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
      <div><strong>«${V(e.unit)}» por cerrar</strong>
      <div class="muted"><small>${V(e.group)} · cierra ${V(J(String(e.closes).slice(0,10)))}</small></div></div>
    `);return t.length?t.join(``):`<div class="attention-item attention-success"><span class="dot dot-green"></span><div><strong>Todo en orden 🎉</strong><div class="muted"><small>No hay pendientes que requieran tu atención.</small></div></div></div>`}function Yt(e){let t=Array.isArray(e)?e:[];return t.length?`
    <div class="feed-list">
      ${t.map(e=>`
        <div class="feed-item">
          <span class="feed-emoji">${e.kind===`completed`?`🏆`:`✏️`}</span>
          <div>
            <strong>${V(e.name||e.student)}</strong> ${V(e.text)}
            <div><small>${V(e.student)} · ${V(Y(e.ts))}</small></div>
          </div>
          <span class="${e.ok?`feed-ok`:`feed-bad`}">${e.ok?`✓`:`✗`}</span>
        </div>
      `).join(``)}
    </div>
  `:`<p class="empty-state">Todavía no hay actividad reciente. Cuando los alumnos trabajen, aparecerá aquí.</p>`}function Xt(e){if(!e)return``;let t=e.counts||{},n=e.activity||{};return`
    <div class="dash-stats">
      ${[{label:`Alumnos activos`,value:t.students??0,icon:`👥`,tone:`blue`},{label:`Unidades publicadas`,value:t.published_units??0,icon:`📘`,tone:`violet`},{label:`Intentos hoy`,value:n.today_attempts??0,icon:`📈`,tone:`green`},{label:`Completadas · 7 días`,value:n.week_completions??0,icon:`✅`,tone:`amber`},{label:`XP del grupo`,value:n.xp_total??0,icon:`⚡`,tone:`pink`}].map(e=>`
        <article class="stat-card stat-${e.tone}">
          <div class="stat-top">
            <span class="stat-label">${V(e.label)}</span>
            <span class="stat-icon" aria-hidden="true">${e.icon}</span>
          </div>
          <span class="stat-num">${V(String(e.value))}</span>
        </article>
      `).join(``)}
    </div>
  `}function Zt(e){if(!e)return``;let t=e.activity||{},n=Array.isArray(t.series)?t.series:[],r=Math.max(1,...n.map(e=>Math.max(e.attempts||0,e.completions||0)));return`
    <div class="dash-grid dash-grid-even">
      <article class="card">
        <div class="card-heading">
          <div><span class="card-label">Actividad</span><h2>Últimos 7 días</h2></div>
          <span class="pill pill-blue">${t.week_attempts??0} intentos</span>
        </div>
        <p class="dash-hint">Intentos de práctica registrados por día.</p>
        <div class="mini-chart" role="img" aria-label="Intentos de práctica de los últimos 7 días">
          ${n.map(e=>{let t=e.attempts||0;return`
              <div class="bar-wrap" title="${V(qt(e.day))}: ${t} intentos">
                <span class="bar-count">${t}</span>
                <div class="bar-track">
                  <div class="bar" style="height:${Math.max(4,Math.round(t/r*100))}%"></div>
                </div>
                <span class="bar-label">${V(qt(e.day))}</span>
              </div>
            `}).join(``)}
        </div>
      </article>

      <article class="card">
        <div class="card-heading">
          <div><span class="card-label">Recordatorios</span><h2>Requiere tu atención</h2></div>
        </div>
        <div class="attention-list">${Jt(e.attention)}</div>
      </article>
    </div>
  `}function Qt(e){let t=z.profile?.role===`admin`,n=z.staffTab||`dashboard`,r=!!z.sidebarCollapsed;return`
    <div class="staff-app ${r?`collapsed`:``}">
      <aside class="staff-sidebar" aria-label="Secciones">
        <a class="brand staff-brand" href="/" aria-label="ECOEMS inicio">
          <span class="brand-mark">E</span>
          <span class="brand-copy">ECOEMS <small>Plataforma</small></span>
        </a>

        <nav class="staff-nav">
          <span class="side-label">${t?`Administración`:`Mi espacio`}</span>
          ${(t?[`dashboard`,`grupos`,`alumnos`,`examen`,`materias`,`asistencia`,`pagos`,`tareas`,`actividad`,`usuarios`,`contenido`,`auditoria`,`configuracion`,`vocacional`]:[`dashboard`,`grupos`,`alumnos`,`examen`,`materias`,`asistencia`,`pagos`,`tareas`,`actividad`,`tutores`,`vocacional`]).map(e=>{let t=Je(Ne[e]);return`
              <button class="staff-tab-btn ${n===e?`active`:``}" data-staff-tab="${e}" title="${V(t.text)}">
                <span class="nav-icon" aria-hidden="true">${Fe(e)}</span>
                <span class="nav-text">${V(t.text)}</span>
              </button>
            `}).join(``)}

          <span class="side-label">Orientación</span>
          <a class="staff-tab-btn" href="#" data-staff-tab="vocacional" title="Abrir taller vocacional">
            <span class="nav-icon" aria-hidden="true">${Fe(`vocacional`)}</span>
            <span class="nav-text">Taller vocacional</span>
          </a>
        </nav>

        <div class="staff-sidebar-footer">
          <button class="staff-tab-btn sidebar-toggle" id="sidebar-toggle" title="${r?`Mostrar menú`:`Ocultar menú`}" aria-label="${r?`Mostrar menú`:`Ocultar menú`}" aria-expanded="${r?`false`:`true`}">
            <span class="nav-icon" aria-hidden="true">${Fe(r?`expand`:`collapse`)}</span>
            <span class="nav-text">${r?`Mostrar menú`:`Ocultar menú`}</span>
          </button>
          <button class="theme-toggle" id="theme-toggle" aria-label="Cambiar tema" title="Cambiar entre modo oscuro y claro">🌓</button>
          <button class="staff-tab-btn" id="logout-btn" title="Cerrar sesión">
            <span class="nav-icon" aria-hidden="true">${Fe(`logout`)}</span>
            <span class="nav-text">Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <div class="staff-main">
        <main id="main-content" tabindex="-1" class="staff-content">
          ${Qe()}
          ${$t(e,n)}
          ${$e()}
        </main>
      </div>
    </div>
  `}function $t(e,t){return e?t===`grupos`?ln(e):t===`alumnos`?un(e):t===`examen`?dn(e):t===`materias`?hn(e):t===`asistencia`?gn(e):t===`pagos`?En(e):t===`tareas`?zn(e):t===`actividad`?Bn(e):t===`vocacional`?Vn(e):t===`tutores`?Hn(e):t===`usuarios`?Rt(e):t===`contenido`?Bt(e):t===`auditoria`?Ut(e):t===`configuracion`?Gt(e):nn(e):z.dashboardError?`
        <article class="card wide">
          <span class="card-label">Panel</span>
          <h2>No se pudo cargar</h2>
          <p>${V(z.dashboardError)}</p>
        </article>
      `:`
      <article class="card wide">
        <span class="card-label">Panel</span>
        <h2>Cargando datos…</h2>
        <p>Estamos consultando tu grupo y tu avance.</p>
      </article>
    `}function en(){let e=z.profile;if(!e)return``;let t=Ee[e.role]||`Usuario`,n=e.full_name||e.username||e.email||`Sin nombre`,r=e.username?`@${e.username}`:e.email||`Sin identificador`;return`
    <section class="welcome staff-greeting">
      <div class="welcome-copy">
        <span class="kicker">Sesión activa</span>
        <h1>Hola, ${V(n.split(` `)[0])} 👋</h1>
        <p class="muted">${V(De[e.role]||`Tu cuenta está conectada.`)}</p>
      </div>
      <div class="identity">
        <span class="avatar">${V(n.slice(0,1).toUpperCase())}</span>
        <div class="identity-copy">
          <strong>${V(n)}</strong>
          <small>${V(t)} · ${V(r)}</small>
        </div>
      </div>
    </section>
  `}function tn(){let e=Array.isArray(z.practiceLogs)?z.practiceLogs.slice(0,15):[],t={lectura:{icon:`📖`,label:`Lectura`,tone:`success`},matematicas:{icon:`📐`,label:`Mate`,tone:`info`}},n={ejercicio:`ejercicio resuelto`,reto:`reto de lectura completado`,quiz:`pregunta de quiz`};return`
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
                <strong>${V(e.studentName||`Alumna`)}</strong>
                <small>${V(e.studentCode||``)} · ${V(n[e.activity]||e.activity)}${i?` · ${V(i)}`:``}</small>
                <span class="pill ${e.isCorrect===!0?`success`:e.isCorrect===!1?`danger`:``}">${e.isCorrect===!0?`✓`:e.isCorrect===!1?`✗`:`·`}</span>
                <small>${V(a)}</small>
              </li>
            `}).join(``)}
        </div>
      `:`<p class="empty-state" style="margin-top:12px">Todavía no hay práctica registrada. Cuando una alumna use las herramientas, verás aquí qué hizo y cómo le fue.</p>`}
    </article>
  `}function nn(e){let t=e.overview?.scores||{},n=Array.isArray(t.students)?t.students:[],r=Number(t.group)||0;return`
    ${en()}

    <div class="section-title">
      <div>
        <span class="card-label">Panel de control</span>
        <h2>¿Cómo va el grupo?</h2>
      </div>
      <span class="pill info">${V(e.kind===`admin`?`Vista global`:`Tu grupo`)}</span>
    </div>

    ${Xt(e.overview)}
    ${Zt(e.overview)}
    ${tn()}

    <div class="dash-grid dash-grid-even">
      <article class="card">
        <div class="card-heading card-heading-center">
          <div>
            <span class="card-label">Score del grupo</span>
            <h2 class="score-value">${r} <span class="score-den">/ 100</span></h2>
          </div>
          ${Xr(r,{mini:!0})}
        </div>
        <p class="dash-hint">Promedio del grupo: 50 % avance de unidades + 50 % precisión en ejercicios.</p>
        ${n.length?`
          <div class="score-list">
            ${n.map(e=>{let t=Number(e.score)||0;return`
                <button type="button" class="score-row" data-student-detail="${V(e.id)}" title="Ver ficha de ${V(e.name)}">
                  <span class="score-row-main">
                    <strong>${V(e.name)}</strong>
                    <small>${V(e.code)} · ⚡ ${e.xp} XP · 📚 ${e.units_done}/${e.units_total} unidades · ${e.accuracy==null?`sin precisión`:`🎯 ${Math.round(e.accuracy)}%`} · faltas: ${e.absences}</small>
                  </span>
                  ${Xr(t,{mini:!0,hidden:!0})}
                </button>
              `}).join(``)}
          </div>
        `:`<p class="empty-state">Aún no hay alumnos en el grupo.</p>`}
      </article>

      <article class="card">
        <div class="card-heading">
          <div><span class="card-label">En vivo</span><h2>Actividad reciente</h2></div>
        </div>
        ${Yt(e.overview?.recent)}
      </article>
    </div>
  `}function rn(e){return e>=80?`high`:e>=50?`mid`:`low`}function an(e,t){let n=[];for(let r of e.board||[]){let e=0,i=0,a=0,o=0;for(let n of r.units||[]){i+=1;let r=(n.students||[]).find(e=>e.code===t||e.id===t);r&&(r.status===`completed`||r.status===`mastered`)&&(e+=1),r&&r.accuracy!=null&&(a+=Number(r.accuracy),o+=1)}i>0&&n.push({subject:r.name,color:r.color,done:e,total:i,accuracy:o?Math.round(a/o):null})}return n}function on(e,t){for(let n of e.board||[])for(let e of n.units||[]){let r=(e.students||[]).find(e=>e.code===t||e.id===t);if(!r||r.status===`not_started`)return`${n.name} · ${e.title}`}return null}var sn=[`Dom`,`Lun`,`Mar`,`Mié`,`Jue`,`Vie`,`Sáb`];function cn(e){if(e.schedule)return String(e.schedule);let t=(Array.isArray(e.schedule_days)?e.schedule_days:[]).map(e=>sn[e]).filter(Boolean),n=e.schedule_start?`${String(e.schedule_start).slice(0,5)}–${String(e.schedule_end||e.schedule_start).slice(0,5)}`:``;return[t.join(`, `),n].filter(Boolean).join(` `)||`Sin horario`}function ln(e){let t=e.kind===`admin`,n=e.groups||[],r=(e.profiles||[]).filter(e=>e.role===`teacher`);return`
    ${en()}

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
                <option value="${V(e.id)}">${V(e.full_name)}</option>
              `).join(``)}
            </select>
          </label>
          <label class="field">
            <span>Año escolar</span>
            <input value="${V(e.activeYear?.name||e.year?.name||`Activo`)}" disabled>
          </label>
          <div class="row form-grid-actions">
            <button class="btn primary" type="submit">Crear grupo</button>
          </div>
        </form>
      </article>
    `:``}

    ${n.length?n.map(t=>{let n=(t.students||[]).length,r=String(t.name||`G`).trim().slice(0,1).toUpperCase();return`
        <article class="card group-card" data-group-id="${V(t.id)}">
          <div class="group-head">
            <div class="group-identity">
              <span class="group-avatar" aria-hidden="true">${V(r)}</span>
              <div class="group-title">
                <span class="card-label">Grupo</span>
                <h2>${V(t.name)}</h2>
                <small>${V([t.level,t.teacher_name].filter(Boolean).join(` · `)||`Sin nivel asignado`)}</small>
              </div>
            </div>
            <div class="group-head-pills">
              <span class="pill ${t.active===!1?``:`success`}">${t.active===!1?`Inactivo`:`Activo`}</span>
            </div>
          </div>

          <div class="group-facts">
            <span class="group-fact"><strong>${n}</strong> ${n===1?`alumno`:`alumnos`}</span>
            <span class="group-fact">🕘 ${V(cn(t))}</span>
          </div>

          <div class="group-config-grid">
            <form class="form group-data-form" data-group-data-form="${V(t.id)}">
              <span class="card-label">Datos del grupo</span>
              <label class="field">
                <span>Nombre</span>
                <input name="name" autocomplete="off" value="${V(t.name)}" required>
              </label>
              <label class="field">
                <span>Nivel (opcional)</span>
                <input name="level" autocomplete="off" value="${V(t.level||``)}" placeholder="Ej. 1º de bachillerato">
              </label>
              <button class="btn primary" type="submit">Guardar datos</button>
            </form>

            <form class="form group-schedule-form" data-group-schedule-form="${V(t.id)}">
              <span class="card-label">Horario</span>
              <div class="weekday-picker" role="group" aria-label="Días de la semana">
                ${sn.map((e,n)=>`
                    <label class="weekday-chip">
                      <input type="checkbox" name="days" value="${n}" ${Array.isArray(t.schedule_days)&&t.schedule_days.includes(n)?`checked`:``}>
                      <span>${e}</span>
                    </label>
                  `).join(``)}
              </div>
              <div class="row">
                <label class="field">
                  <span>Desde</span>
                  <input name="start" type="time" value="${V(String(t.schedule_start||``).slice(0,5))}">
                </label>
                <label class="field">
                  <span>Hasta</span>
                  <input name="end" type="time" value="${V(String(t.schedule_end||``).slice(0,5))}">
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
                        <strong>${V(e.full_name||`Alumno`)}</strong>
                        <small>${V(e.student_code||`—`)}</small>
                      </span>
                      <button class="btn ghost btn-mini" type="button" data-group-remove-student="${V(e.id)}" data-group-remove-name="${V(e.full_name||`Alumno`)}" data-group-remove-group="${V(t.name)}">
                        Quitar
                      </button>
                    </li>
                  `).join(``)}
                </ul>
              `:`<p class="muted" style="margin:10px 0"><small>Este grupo no tiene alumnos todavía.</small></p>`}
              <form class="row" data-group-add-student-form="${V(t.id)}" style="margin-top:10px;gap:8px;flex-wrap:wrap">
                <select name="student_id" required style="min-width:220px;flex:1">
                  <option value="">Agregar alumno…</option>
                  ${e.students.filter(e=>e.group_id!==t.id).map(e=>`
                      <option value="${V(e.id)}">${V(e.full_name||`Alumno`)} (${V(e.student_code||`—`)})${e.group_name?` · hoy en ${V(e.group_name)}`:``}</option>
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
  `}function un(e){let t=e.students||[],n=new Map((e.overview?.scores?.students||[]).map(e=>[e.code,e])),r=[...new Set(t.map(e=>e.group_name||`Sin grupo`).filter(Boolean))],i=z.studentsGroupFilter||`all`,a=i===`all`?t:t.filter(e=>(e.group_name||`Sin grupo`)===i),o=r.length,s=t.map(e=>Number(n.get(e.student_code)?.score)).filter(e=>Number.isFinite(e)),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):null;return t.length?`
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
        <button type="button" class="exam-status-pill ${i===e?`active`:``}" data-students-filter="${V(e)}">
          ${V(e)} <span class="exam-status-count">${t.filter(t=>(t.group_name||`Sin grupo`)===e).length}</span>
        </button>
      `).join(``)}
    </div>

    ${a.length?`
    <div class="student-cards" style="margin-top:14px">
      ${a.map(e=>{let t=n.get(e.student_code)||{},r=t.score??0,i=t.absences??0;return`
          <article class="student-card" data-student-id="${V(e.id)}">
            <div class="student-card-body">
              <div class="student-card-head">
                <div class="avatar-big">${V((e.full_name||`A`).slice(0,1).toUpperCase())}</div>
                ${Xr(r,{mini:!0})}
              </div>
              <div class="student-card-copy">
                <strong>${V(e.full_name)}</strong>
                <small><span class="student-code">${V(e.student_code)}</span> · ${V(e.group_name||`Sin grupo`)}</small>
              </div>
              <div class="student-mini-stats">
                <span class="pill violet">⚡ ${t.xp??0} XP</span>
                <span class="pill success">📚 ${t.units_done??0}/${t.units_total??`—`}</span>
                ${t.accuracy==null?``:`<span class="pill info">🎯 ${Math.round(t.accuracy)}%</span>`}
                <span class="pill ${i>0?`danger`:``}">Faltas: ${i}</span>
              </div>
            </div>
            <button class="btn ghost student-card-action" data-ficha-toggle="${V(e.id)}">Ver ficha completa</button>
          </article>
        `}).join(``)}
    </div>
    `:`<p class="empty-state" style="margin-top:12px">No hay alumnos en este grupo.</p>`}

    ${fn(e)}
  `:`
      <div class="section-title"><div><span class="card-label">Alumnos</span><h2>Grupo</h2></div></div>
      <article class="card wide"><p class="empty-state">Todavía no hay alumnos. Da de alta al primero aquí abajo.</p></article>
      ${fn(e)}
    `}function dn(e){let t=Array.isArray(e.examSessions)?e.examSessions:[],n=Array.isArray(e.groups)?e.groups:[],r=!!(e.settings||[]).find(e=>e.key===`final_exam_spanish_enabled`)?.value,i=Math.max(0,Number((e.settings||[]).find(e=>e.key===`final_exam_spanish_max_attempts`)?.value??e.globalMaxAttempts)||0);t.filter(e=>e.status===`completed`),t.filter(e=>e.status===`in_progress`);let a=e=>{let t=[i,Math.max(0,Number(e)||0)].filter(e=>e>0);return t.length?Math.min(...t):0},o=e=>Number(e)>0?Number(e):`∞`,s=e=>{let t=Math.max(0,Math.round(Number(e||0)/1e3));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`},c=[{subjectId:`espanol`,subjectName:`Español`,exams:[{id:`final`,label:`Examen final`,title:`Español`,color:`var(--subject-espanol)`,icon:`E`,enabled:r,enabledLabel:r?`Disponible`:`Desactivado`,description:`Preguntas de opción múltiple sobre todo lo visto en el curso.`,stats:[{value:`13`,label:`secciones`},{value:`136`,label:`preguntas`},{value:`—`,label:`minutos`}],preview:!0,guide:!0},{id:`lectura`,label:`Examen`,title:`Lectura y comprensión`,color:`#7c6cff`,icon:`L`,enabled:!0,enabledLabel:`Disponible`,description:`5 lecturas completas y 30 preguntas de comprensión.`,stats:[{value:`5`,label:`secciones`},{value:`30`,label:`preguntas`},{value:`60`,label:`minutos`}],link:`./lectura-examen.html`,cta:`Contestar examen`}]},{subjectId:`habilidad-verbal`,subjectName:`Habilidad Verbal`,exams:[{id:`habilidad`,label:`Examen final`,title:`Habilidad Verbal`,color:`#0d9488`,icon:`H`,enabled:!0,enabledLabel:`Disponible`,description:`Comprensión de lectura y reactivos tipo ECOEMS: analogías, sinónimos y antónimos.`,stats:[{value:`4`,label:`secciones`},{value:`30`,label:`preguntas`},{value:`40`,label:`minutos`}],link:`./habilidad-examen.html`,cta:`Contestar examen`,config:!1,rules:!1}]}],l=Array.isArray(z.examAnalytics)?z.examAnalytics:[],u=e=>l.filter(t=>t.kind===e),d=e=>`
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
                    <strong>${V(e.name)}</strong>
                    <small>${t} ${t===1?`alumno`:`alumnos`} · Efectivo: <strong>${o(n)}</strong></small>
                  </div>
                  <div class="exam-group-actions">
                    <span class="pill ${e.exam_enabled?`success`:``}">${e.exam_enabled?`Habilitado`:`Bloqueado`}</span>
                    <button class="btn ${e.exam_enabled?`ghost`:`primary`}" type="button" data-toggle-group-exam="${V(e.id)}" data-enabled="${e.exam_enabled?`1`:`0`}">
                      ${e.exam_enabled?`Cerrar examen`:`Abrir examen`}
                    </button>
                    <label class="field">
                      <span>Intentos</span>
                      <input type="number" min="0" max="999" step="1" data-group-attempts-value="${V(e.id)}" value="${Math.max(0,Number(e.max_attempts)||0)}" inputmode="numeric">
                    </label>
                    <button class="btn ghost" type="button" data-save-group-attempts="${V(e.id)}">Guardar</button>
                  </div>
                </div>
              `}).join(``)}
          </div>
        `:`<p class="empty-state">Todavía no hay grupos que configurar.</p>`}
      </div>
    </div>
  `,f=e=>{let t=u(e.id),r=Number(z.examPassingScore)||70,i=z.examScope===`group`?`group`:`all`,a=i===`group`?z.examScopeGroup||n[0]?.id:null,o=i===`group`?n.find(e=>e.id===a):null,c=i===`group`&&o?t.filter(e=>e.groupId===o.id):t,l=e=>e?.sessionId?e.status===`in_progress`?`in_progress`:e.score==null?`cancelled`:Number(e.score)>=r?`passed`:`failed`:`not_started`,d={failed:0,in_progress:1,cancelled:2,passed:3,not_started:4},f=e=>c.filter(t=>l(t)===e).length,p=c.filter(e=>[`passed`,`failed`].includes(l(e))&&e.score!=null),m=p.length?(p.reduce((e,t)=>e+Number(t.score),0)/p.length).toFixed(1):`—`,h=p.length?Math.round(f(`passed`)/p.length*100):null,g={passed:{label:`Aprobado`,tone:`success`,icon:`✓`},failed:{label:`Reprobado`,tone:`danger`,icon:`✗`},in_progress:{label:`En curso`,tone:`pill-blue`,icon:`⏳`},cancelled:{label:`Cancelado`,tone:`pill-amber`,icon:`⚠️`},not_started:{label:`Sin presentar`,tone:``,icon:`—`}},_=e=>(e.topics||[]).map(e=>{let t=Number(e.total)||0,n=Number(e.correct)||0,i=t?Math.round(n/t*100):0,a=i<r?`critical`:i<85?`reinforce`:`strong`;return{...e,correct:n,total:t,accuracy:i,priority:a}}),v=[...c].sort((e,t)=>{let n=d[l(e)]??4,r=d[l(t)]??4;return n===r?(e.score??101)-(t.score??101):n-r}).map(e=>{let t=l(e),n=[`passed`,`failed`].includes(t)?_(e):[];return{row:e,outcome:t,topics:n,toReinforce:n.filter(e=>e.priority!==`strong`)}}),y=z.examTopicCohort===`failed`||z.examTopicCohort===`passed`?z.examTopicCohort:`all`,b=v.filter(e=>y===`failed`?e.outcome===`failed`:y===`passed`?e.outcome===`passed`:e.outcome===`passed`||e.outcome===`failed`),x=new Map;for(let e of b)for(let t of e.topics){let e=x.get(t.sectionKey)||{sectionKey:t.sectionKey,sectionTitle:t.sectionTitle,correct:0,total:0,students:0,need:0};e.correct+=t.correct,e.total+=t.total,e.students+=1,t.priority!==`strong`&&(e.need+=1),x.set(t.sectionKey,e)}let S=[...x.values()].map(e=>({...e,accuracy:e.total?Math.round(e.correct/e.total*100):0})).sort((e,t)=>e.accuracy-t.accuracy||t.need-e.need),C=z.examStatusFilter||`all`,w=C===`all`?v:v.filter(e=>e.outcome===C),T=[{key:`all`,label:`Todos`,count:c.length},{key:`passed`,label:`Aprobados`,count:f(`passed`)},{key:`failed`,label:`Reprobados`,count:f(`failed`)},{key:`in_progress`,label:`En curso`,count:f(`in_progress`)},{key:`cancelled`,label:`Cancelados`,count:f(`cancelled`)},{key:`not_started`,label:`Sin presentar`,count:f(`not_started`)}],E=y===`failed`?`No hay alumnos reprobados con desglose en esta vista.`:y===`passed`?`Todavía no hay alumnos aprobados con desglose en esta vista.`:`Aún no hay exámenes calificados con desglose por tema.`;return`
      <div class="exam-scope-bar">
        <div class="exam-scope-group">
          <span class="muted">Alcance del reporte:</span>
          <div class="exam-seg" role="group" aria-label="Alcance del reporte">
            <button type="button" class="${i===`all`?`active`:``}" data-exam-scope="all">Todos los grupos</button>
            <button type="button" class="${i===`group`?`active`:``}" data-exam-scope="group">Solo un grupo</button>
          </div>
          ${i===`group`?`
            <select class="exam-scope-select" data-exam-group-scope aria-label="Grupo del reporte">
              ${n.map(e=>`<option value="${V(e.id)}" ${e.id===a?`selected`:``}>${V(e.name)}</option>`).join(``)}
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
                    <strong>${V(e.sectionTitle)}</strong>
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
            ${w.map(e=>{let{row:t,outcome:n,topics:a,toReinforce:o}=e,c=g[n],l=z.examExpandedStudent===t.studentId,u=[...t.sectionTimes||[]].filter(e=>Number(e.durationMs)>0).sort((e,t)=>Number(t.durationMs)-Number(e.durationMs)).slice(0,2),d=t.score==null?``:`${Number(t.score).toFixed(1)}%`,f=t.sessionId?[`passed`,`failed`].includes(n)?`${t.correctAnswers}/${t.totalQuestions} aciertos · ⏱ ${s(t.durationMs)}`:n===`in_progress`?`${t.answeredQuestions??0}/${t.totalQuestions??`—`} respondidas`:`⏱ ${s(t.durationMs)}`:`Aún no inicia un intento`,p=n===`failed`&&t.score!=null?Math.max(.1,Math.round((r-Number(t.score))*10)/10):null,m=n===`failed`&&p!==null?`Le faltan <strong>${p} puntos</strong> para aprobar (mínimo ${r}%). Conviene repasar primero los temas marcados en rojo.`:o.length?`Examen aprobado. Para subir su calificación, puede reforzar <strong>${o.length} ${o.length===1?`tema`:`temas`}</strong> donde perdió aciertos.`:`Dominio sobresaliente en todos los temas evaluados.`;return`
                <div class="exam-student-row">
                  <div class="exam-student-head">
                    <span class="exam-student-status ${c.tone}" aria-hidden="true">${c.icon}</span>
                    <span class="exam-student-main">
                      <span class="exam-student-name">
                        <strong>${V(t.studentName||`Alumno`)}</strong>
                        ${i===`all`?`<span class="exam-student-badge">${V(t.groupName||`Sin grupo`)}</span>`:``}
                      </span>
                      <small><span class="exam-student-code">${V(t.studentCode||`—`)}</span> · ${f}</small>
                    </span>
                    <span class="exam-student-side">
                      <span class="pill ${c.tone}">${c.label}${d?` · ${d}`:``}</span>
                      ${a.length?`
                        <button type="button" class="exam-expand-btn ${l?`open`:``}" data-exam-student-toggle="${V(t.studentId)}" aria-expanded="${l?`true`:`false`}">
                          ${l?`Ocultar temas`:`Ver temas`}<span class="chev" aria-hidden="true">▾</span>
                        </button>
                      `:``}
                    </span>
                  </div>
                  ${o.length?`
                    <div class="exam-student-chips">
                      <span class="chips-label">Reforzar:</span>
                      ${o.slice(0,2).map(e=>`
                        <span class="exam-topic-chip ${e.priority===`critical`?`danger`:`warning`}">${V(e.sectionTitle)} (${e.accuracy}%)</span>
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
                                <strong>${V(e.sectionTitle)}</strong>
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
                            <span class="exam-topic-chip info">${V(e.sectionTitle)} (${s(e.durationMs)})</span>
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
                <strong>${V(e.full_name||`Alumno`)}</strong>
                <small>${V(e.student_code||`—`)} · ${V(n)}</small>
              </div>
              <span class="pill ${l?`success`:``}">${l?`Puede contestar`:`Intentos agotados`}</span>
              <div class="exam-per-student-fields">
                <label class="field"><span>Intentos usados</span><input type="number" disabled value="${s}"></label>
                <label class="field"><span>Límite (grupo)</span><input type="number" disabled value="${o(c)}"></label>
              </div>
            </div>
          `}).join(``)}
      </div>
    `},m=c.map((e,t)=>{let n=z.examSubjectOpen===e.subjectId;return`
      <article class="card wide exam-subject">
        <button class="exam-subject-head" type="button" data-exam-subject-toggle="${V(e.subjectId)}" aria-expanded="${n?`true`:`false`}">
          <span class="exam-subject-avatar" style="background:${V(e.exams[0]?.color||`var(--brand)`)}">${V(String(e.subjectName).trim().slice(0,1).toUpperCase())}</span>
          <span class="exam-subject-copy">
            <span class="card-label">Materia ${t+1}</span>
            <h3>${V(e.subjectName)}</h3>
            <small>${e.exams.length} ${e.exams.length===1?`examen`:`exámenes`} · ${e.exams.filter(e=>e.enabled).length} activo(s)</small>
          </span>
          <span class="exam-subject-chev ${n?`open`:``}" aria-hidden="true">▾</span>
        </button>
        ${n?`
        <div class="exam-subject-body">
          ${e.exams.map(t=>{let n=z.examOpen===`${e.subjectId}:${t.id}`,r=u(t.id).filter(e=>e.status===`completed`).length,i=z.examRulesOpen===`${e.subjectId}:${t.id}`;return`
              <div class="exam-unit-card">
                <button class="exam-unit-head" type="button" data-exam-toggle="${V(e.subjectId)}:${V(t.id)}" aria-expanded="${n?`true`:`false`}">
                  <span class="exam-ref-icon" style="background:${V(t.color)}">${V(t.icon)}</span>
                  <span class="exam-unit-copy">
                    <span class="card-label">${V(t.label)}</span>
                    <h3>${V(t.title)}</h3>
                    <small>${V(t.stats.map(e=>`${e.value} ${e.label}`).join(` · `))}</small>
                  </span>
                  <span class="exam-unit-side">
                    <span class="pill ${t.enabled?`success`:``}">${V(t.enabledLabel)}</span>
                    ${r?`<span class="pill info">${r} ${r===1?`resultado`:`resultados`}</span>`:``}
                  </span>
                  <span class="exam-subject-chev ${n?`open`:``}" aria-hidden="true">▾</span>
                </button>
                ${n?`
                <div class="exam-unit-body">
                  <div class="exam-unit-actions">
                    ${t.preview?`<button class="btn ghost" type="button" data-preview-final-exam>Vista previa del banco</button>`:``}
                    ${t.link?`<a class="btn ghost" href="${V(t.link)}" target="_blank" rel="noopener">Abrir examen →</a>`:``}
                    ${t.guide?`<a class="btn ghost" href="${C}" target="_blank" rel="noopener">Guía de estudio</a>`:``}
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
                    <button class="exam-unit-section-head toggle" type="button" data-exam-rules-toggle="${V(e.subjectId)}:${V(t.id)}" aria-expanded="${i?`true`:`false`}">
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
    ${en()}

    <div class="section-title">
      <div>
        <span class="card-label">Evaluación por materias</span>
        <h2>Exámenes finales</h2>
        <p class="muted" style="margin-top:4px">Despliega una materia para ver sus exámenes, configurar intentos y revisar calificaciones, reforzamiento y tiempos por alumno.</p>
      </div>
      <span class="pill violet">🛡 Modo examen supervisado</span>
    </div>

    ${m}
  `}function fn(e){let t=e.groups||[],n=e.kind===`admin`;return`
    <article class="card wide create-student-card">
      <div class="card-heading">
        <div><span class="card-label">Alta</span><h2>Nuevo alumno</h2></div>
        <span class="pill">Cuenta directa</span>
      </div>
      <p class="dash-hint">Crea el acceso del alumno con una contraseña temporal. Podrá cambiarla al entrar.</p>
      <form class="form form-grid" ${n?`id="admin-create-student-form"`:``} ${n?``:`data-create-student-group="${V(t[0]?.id||``)}"`}>
        ${n?`
          <label class="field">
            <span>Grupo</span>
            <select name="group_id" data-admin-groups required>
              <option value="">Selecciona un grupo…</option>
              ${t.map(e=>`
                <option value="${V(e.id)}">${V(e.name)}${e.teacher_name?` · ${V(e.teacher_name)}`:``}</option>
              `).join(``)}
            </select>
          </label>
        `:t.length>1?`
          <label class="field">
            <span>Grupo</span>
            <select name="group_id" data-create-student-group-select required>
              ${t.map(e=>`
                <option value="${V(e.id)}">${V(e.name)}</option>
              `).join(``)}
            </select>
          </label>
        `:t.length===1?`
          <p class="dash-hint" style="margin:0"><strong>Grupo:</strong> ${V(t[0].name)} — el alumno quedará inscrito ahí.</p>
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
        ${zi()}
        <div class="row form-grid-actions">
          <button class="btn primary" type="submit">Dar de alta</button>
        </div>
        <div class="create-student-result" data-create-result="${n?`admin`:`teacher`}"></div>
      </form>

      <details class="admin-details" ${z.studentInvitation?`open`:``}>
        <summary>Invitar alumno (elige su propia contraseña)</summary>
        <p class="hint">Crea la cuenta y genera un enlace de un solo uso para que el alumno establezca su contraseña. Entrégalo por un canal seguro: vence en 72 h y no se puede reutilizar.</p>
        <form class="form form-grid" data-invite-student-form data-invite-group-default="${V(t[0]?.id||``)}">
          ${n?`
            <label class="field">
              <span>Grupo</span>
              <select name="group_id" data-invite-groups required>
                <option value="">Selecciona un grupo…</option>
                ${t.map(e=>`
                  <option value="${V(e.id)}">${V(e.name)}${e.teacher_name?` · ${V(e.teacher_name)}`:``}</option>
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

      ${pn(z.studentInvitation)}
    </article>
  `}function pn(e){return e?`
    <div class="answer-box correct" data-student-invitation>
      <strong>Invitación para ${V(e.fullName)}</strong>
      <p>Comparte este enlace con el alumno o su tutor. Vence en 72 h y solo funciona una vez.</p>
      <label class="field">
        <span>Enlace de invitación</span>
        <input readonly value="${V(e.redeemUrl)}" data-invitation-url>
      </label>
      <div class="row">
        <button class="btn ghost" type="button" data-copy-invitation>Copiar enlace</button>
        <button class="btn ghost" type="button" data-dismiss-invitation>Ocultar</button>
      </div>
      <p><small>Usuario: ${V(e.username)} · Matrícula: ${V(e.studentCode)} · Vence: ${V(e.expiresAtLabel)}</small></p>
    </div>
  `:``}function mn(e,t){let n=(e.publishedUnits||[]).find(e=>e.id===t);return n?.versions?.length?n.versions[0].id:``}function hn(e){let t=e.board||[],n=e.groups||[],r=n.some(e=>e.id===z.subjectsGroupId)?z.subjectsGroupId:n[0]?.id||null,i=e.students||[],a=new Map;for(let t of e.assignments||[])t.group_id===r&&(a.has(t.unit_id)||a.set(t.unit_id,t));let o=e.terms||[],s=t.reduce((e,t)=>e+(t.units||[]).length,0),c=t.reduce((e,t)=>e+(t.assessments||[]).length,0),l=n.find(e=>e.id===r);return t.length?`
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
              ${n.map(e=>`<option value="${V(e.id)}" ${e.id===r?`selected`:``}>${V(e.name)}</option>`).join(``)}
            </select>
          </label>
        `:l?`<span class="pill">${V(l.name)}</span>`:``}
        <span class="pill info">${t.length} materias</span>
        <span class="pill">${s} unidades</span>
        <span class="pill">${c} evaluaciones</span>
      </div>
    </div>

    <div class="subject-board">
      ${t.map(t=>{let n=t.units||[],s=t.assessments||[],c=z.collapsedSubjects.has(t.id),l=t.color||`#5b8cff`,u=String(t.name||`M`).trim().slice(0,1).toUpperCase();return`
          <article class="board-subject ${c?`collapsed`:``}" style="--subject-color: ${V(l)}; border-left: 5px solid ${V(l)}">
            <button class="board-head subject-toggle" type="button" data-subject-toggle="${V(t.id)}" aria-expanded="${c?`false`:`true`}" title="${c?`Mostrar`:`Ocultar`} ${V(t.name)}">
              <span class="chev" aria-hidden="true">▾</span>
              <span class="subject-avatar" style="--subject-color: ${V(l)}" aria-hidden="true">${V(u)}</span>
              <span class="subject-identity">
                <span class="subject-name">${V(t.name)}</span>
                <span class="subject-meta">${n.length} ${n.length===1?`unidad`:`unidades`} · ${s.length} ${s.length===1?`evaluación`:`evaluaciones`}</span>
              </span>
              <span class="subject-head-pills">
                <span class="pill">${n.length} unidades</span>
                <span class="pill info">${s.length} evaluaciones</span>
              </span>
            </button>

            <div class="board-body" data-subject-body="${V(t.id)}">
              <section class="subject-block">
                <div class="subject-block-head">
                  <span class="card-label">Unidades (orden del curso)</span>
                  <span class="pill">${n.length}</span>
                </div>
                <div class="unit-list">
                  ${n.map(t=>{let n=a.get(t.id),o=t.students||[],s=i.filter(e=>e.group_id===r),c=(n?.overrides||[]).filter(e=>e.status===`closed`).length,l=Math.max(0,s.length-c),u=mn(e,t.id);return`
                      <div class="board-unit">
                        <span class="unit-number">U${String(t.num).padStart(2,`0`)}</span>
                        <div class="unit-main">
                          <strong>${V(t.title)}</strong>
                          <small>${t.estimated?`⏱ ${t.estimated} min`:`Sin duración estimada`}</small>
                        </div>
                        <div class="unit-actions">
                          <button class="btn-mini" data-preview-unit="${V(t.id)}:${V(u)}" title="Ver el contenido como lo ve el alumno">👁 Ver contenido</button>
                          ${n&&n.status===`active`?`<span class="pill success">Activa</span>
                               <span class="pill">${l}/${s.length} alumnos</span>
                               <button class="btn-mini" data-manage-assignment="${V(n.id)}" data-unit-group="${V(r)}">Alumnos</button>
                               <button class="btn-mini danger" data-close-assignment="${V(n.id)}">Cerrar</button>`:n&&n.status===`closed`?`<span class="pill pill-red">Cerrada</span>
                                 <button class="btn-mini" data-reopen-assignment="${V(n.id)}">Reabrir</button>`:r?`<button class="btn-mini primary" data-activate-unit="${V(t.id)}:${V(u)}" data-unit-group="${V(r)}">Activar</button>`:`<span class="pill">Sin activar</span>`}
                        </div>
                        <div class="unit-students">
                          ${o.length?o.map(e=>`
                            <span class="student-chip ${e.status===`completed`||e.status===`mastered`?`done`:e.status===`in_progress`?`progress`:`todo`}">
                              ${V(e.name||e.code)} ${e.status===`completed`||e.status===`mastered`?`✓`:e.status===`in_progress`?`…`:`·`}${e.accuracy==null?``:` ${Math.round(e.accuracy)}%`}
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
                      <div class="assessment-box" data-assessment-box="${V(e.id)}">
                        <div class="assessment-head">
                          <div>
                            <strong>${V(e.title)}</strong>
                            <div class="assessment-meta">${V(Le[e.type]||e.type)} · sobre ${e.max} · ${V(e.date?J(String(e.date).slice(0,10)):`sin fecha`)}</div>
                          </div>
                          <button class="btn-mini" data-toggle-grades="${V(e.id)}">Calificar</button>
                        </div>
                        <div class="grades-editor hidden" data-grades-editor="${V(e.id)}">
                          <div class="grades-editor-head"><span>Alumno</span><span>Nota</span><span></span></div>
                          ${i.map(t=>{let n=(e.grades||[]).find(e=>e.student===t.student_code);return`
                              <div class="grade-row">
                                <span>${V(t.full_name)}</span>
                                <input type="number" step="0.1" min="0" max="${V(e.max)}" value="${n?V(n.score??``):``}" data-grade-student="${V(t.id)}" placeholder="—">
                                <button class="btn-mini primary" data-save-grade="${V(e.id)}" data-student="${V(t.id)}">Guardar</button>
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
                    <form class="form form-grid" data-create-assessment="${V(t.id)}" data-group="${V(r)}">
                      <label class="field field-wide"><span>Nombre</span><input name="name" required placeholder="Examen parcial 1"></label>
                      <label class="field">
                        <span>Tipo</span>
                        <select name="type">
                          ${Object.entries(Le).map(([e,t])=>`<option value="${e}">${V(t)}</option>`).join(``)}
                        </select>
                      </label>
                      <label class="field"><span>Puntaje máximo</span><input name="max_score" type="number" step="0.1" value="10" required></label>
                      <label class="field"><span>Fecha</span><input name="assessment_date" type="date"></label>
                      <label class="field"><span>Trimestre</span>
                        <select name="term_id">${o.map(e=>`<option value="${V(e.id)}">${V(e.name)}</option>`).join(``)}</select>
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
    `}function gn(e){let t=e.groups||[],n=e.students||[];return t.length?`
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
                <span class="attendance-group-avatar" aria-hidden="true">${V(String(e.name||`G`).trim().slice(0,1).toUpperCase())}</span>
                <div class="attendance-group-copy">
                  <span class="card-label">Grupo</span>
                  <h2>${V(e.name)}</h2>
                  <small data-attendance-group-meta="${V(e.id)}">${t.length} ${t.length===1?`alumno`:`alumnos`} · Cargando historial…</small>
                </div>
              </div>
              <div class="attendance-group-actions">
                <button class="btn primary att-open-btn" type="button" data-attendance-open="${V(e.id)}">Tomar asistencia</button>
                <button class="btn ghost att-history-btn" type="button" data-history-open="${V(e.id)}">Ver historial</button>
              </div>
            </div>
            <div class="attendance-group-summary" data-attendance-group-summary="${V(e.id)}">
              <span class="pill">${t.length} ${t.length===1?`alumno`:`alumnos`}</span>
            </div>
            <div class="attendance-area hidden" data-attendance-area="${V(e.id)}"></div>
            <div class="attendance-history hidden" data-history-box="${V(e.id)}"></div>
          </article>
        `}).join(``)}
    </div>
  `:`
      <div class="section-title"><div><span class="card-label">Asistencia</span><h2>Grupos</h2></div></div>
      <article class="card wide"><p class="empty-state">No tienes grupos asignados.</p></article>
    `}async function _n(){let e=z.dashboard;if(!e||z.staffTab!==`asistencia`)return;let n=e.groups||[],r=e.students||[],i=n.map(e=>e.id);if(!i.length)return;let a=()=>({present:0,late:0,excused:0,absent:0,total:0});try{let{data:e,error:o}=await t.from(`attendance_sessions`).select(`id,group_id,session_date`).in(`group_id`,i).order(`session_date`,{ascending:!1}).limit(2e3);if(o)throw o;let s=new Map,c=new Map,l=new Map;for(let t of e||[]){s.set(t.id,t.group_id),c.set(t.group_id,(c.get(t.group_id)||0)+1);let e=l.get(t.group_id);(!e||String(t.session_date)>String(e))&&l.set(t.group_id,t.session_date)}let u=new Map(i.map(e=>[e,a()])),d=[...s.keys()];if(d.length){let{data:e,error:n}=await t.from(`attendance`).select(`session_id,status`).in(`session_id`,d);if(n)throw n;for(let t of e||[]){let e=s.get(t.session_id),n=u.get(e);n&&n[t.status]!=null&&(n[t.status]+=1,n.total+=1)}}if(z.staffTab!==`asistencia`)return;let f=(e,t)=>new Map([...B.querySelectorAll(e)].map(e=>[e.dataset[t],e])),p=f(`[data-attendance-group-meta]`,`attendanceGroupMeta`),m=f(`[data-attendance-group-summary]`,`attendanceGroupSummary`),h=e=>e.total?Math.round((e.present+e.late)*100/e.total):null,g=a(),_=0;for(let e of n){let t=u.get(e.id)||a(),n=r.filter(t=>t.group_id===e.id),i=c.get(e.id)||0,o=l.get(e.id),s=h(t);_+=i,g.present+=t.present,g.late+=t.late,g.excused+=t.excused,g.absent+=t.absent,g.total+=t.total;let d=p.get(e.id);d&&(d.textContent=`${n.length} ${n.length===1?`alumno`:`alumnos`} · ${i} ${i===1?`sesión`:`sesiones`}${o?` · Última: ${J(String(o).slice(0,10))}`:` · Sin registros`}`);let f=m.get(e.id);f&&(f.innerHTML=s===null?`<span class="pill">Sin registros todavía</span>`:`
            <span class="pill ${s>=80?`success`:s>=60?`warning`:`danger`}">📊 ${s}% asistencia</span>
            <span class="pill pill-green">✅ ${t.present} presentes</span>
            <span class="pill pill-amber">⏰ ${t.late} tarde</span>
            <span class="pill pill-blue">✳️ ${t.excused} justificadas</span>
            <span class="pill pill-red">❌ ${t.absent} faltas</span>
          `)}let v=(e,t)=>{let n=B.querySelector(e);n&&(n.textContent=t)},y=h(g);v(`[data-attendance-global-rate]`,y===null?`—`:`${y}%`),v(`[data-attendance-global-absent]`,String(g.absent)),v(`[data-attendance-global-excused]`,String(g.excused)),v(`[data-attendance-global-sessions]`,String(_))}catch{}}var vn={semanal:`Semanal`,quincenal:`Quincenal`,mensual:`Mensual`,contado:`Contado`,beca:`Beca`,otro:`Otro`},yn={efectivo:`Efectivo`,transferencia:`Transferencia`,tarjeta:`Tarjeta`,otro:`Otro`};function bn(e,t){return(t||[]).filter(t=>t.student_id===e&&t.status!==`voided`)}function xn(e,t){return bn(e,t).reduce((e,t)=>e+Number(t.amount||0),0)}function Sn(e,t){return bn(e,t).slice().sort((e,t)=>String(t.paid_at).localeCompare(String(e.paid_at)))[0]||null}function X(e){return Number(e||0).toLocaleString(`es-MX`,{style:`currency`,currency:`MXN`})}function Z(e){return e.toISOString().slice(0,10)}function Cn(e,t){if(![`semanal`,`quincenal`,`mensual`].includes(e))return null;let n=new Date(`${t||Z(new Date)}T00:00:00Z`);if(Number.isNaN(n.getTime()))return null;let r=n.getUTCFullYear(),i=n.getUTCMonth();if(e===`mensual`)return{start:Z(new Date(Date.UTC(r,i,1))),end:Z(new Date(Date.UTC(r,i+1,0)))};if(e===`quincenal`)return n.getUTCDate()<=15?{start:Z(new Date(Date.UTC(r,i,1))),end:Z(new Date(Date.UTC(r,i,15)))}:{start:Z(new Date(Date.UTC(r,i,16))),end:Z(new Date(Date.UTC(r,i+1,0)))};let a=(n.getUTCDay()+6)%7,o=new Date(Date.UTC(r,i,n.getUTCDate()-a)),s=new Date(Date.UTC(o.getUTCFullYear(),o.getUTCMonth(),o.getUTCDate()+6));return{start:Z(o),end:Z(s)}}function wn(e){return e===`voided`?`Anulado`:e===`partial`?`Parcial`:`Pagado`}function Tn(e){return{"al corriente":`Al corriente`,parcial:`Pago parcial`,pendiente:`Pendiente`,vencido:`Vencido`,beca:`Beca`,manual:`Plan manual`,"sin cuota":`Sin cuota`}[e]||`Pendiente`}function En(e){let t=e.students||[],n=e.billingByStudent||new Map,r=e.billingStatusByStudent||new Map,i=e.payments||[],a=Math.max(1,Math.ceil(i.length/Me)),o=Math.min(Math.max(1,z.paymentsPage),a),s=i.slice((o-1)*Me,o*Me),c=new Date,l=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,`0`)}`,u=i.filter(e=>e.status!==`voided`),d=i.length-u.length,f=u.filter(e=>String(e.paid_at||``).slice(0,7)===l),p=f.reduce((e,t)=>e+Number(t.amount||0),0),m=u.reduce((e,t)=>e+Number(t.amount||0),0),h=t.filter(e=>n.has(e.id)).length;return`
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
          <h2>${X(p)}</h2>
          <p class="muted">${f.length} ${f.length===1?`pago`:`pagos`} registrados</p>
        </div>
      </article>
      <article class="card pay-stat pay-stat-green">
        <span class="pay-stat-icon" aria-hidden="true">💰</span>
        <div>
          <span class="card-label">Ingresos totales</span>
          <h2>${X(m)}</h2>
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
          ${t.map(e=>{let t=n.get(e.id)||{},a=r.get(e.id)||{},o=t.plan||a.plan||`mensual`,s=xn(e.id,i),c=Sn(e.id,i),l=(e.full_name||`A`).trim().slice(0,1).toUpperCase(),u=a.period_start?{start:a.period_start,end:a.period_end}:Cn(o),d=a.balance==null?null:Number(a.balance),f=d==null?`is-none`:d>0?`is-debt`:d<0?`is-credit`:`is-even`,p=d==null?`Sin datos`:d>0?`Por pagar`:d<0?`A favor`:`Al corriente`,m=a.paid==null?null:Number(a.paid),h=c?String(c.paid_at).slice(0,10):a.last_paid_at?String(a.last_paid_at).slice(0,10):null,g=t.fee||a.fee;return`
              <article class="pay-card">
                <div class="pay-card-head">
                  <span class="pay-avatar" aria-hidden="true">${V(l)}</span>
                  <div class="pay-who">
                    <strong>${V(e.full_name)}</strong>
                    <small>${V(e.student_code||``)}${e.group_name?` · ${V(e.group_name)}`:``}</small>
                  </div>
                  <span class="pill ${n.has(e.id)?``:`pill-amber`}">${n.has(e.id)?V(vn[o]||o):`Sin plan`}</span>
                </div>
                <p class="pay-card-period">📆 Periodo: ${u&&u.start?`${V(J(u.start))} – ${V(J(u.end))}`:`Sin periodo definido`}</p>
                <div class="pay-balance ${f}">
                  <div>
                    <span class="card-label">Saldo</span>
                    <strong>${d==null?`—`:X(Math.abs(d))}</strong>
                  </div>
                  <span class="pay-balance-tag">${p}</span>
                </div>
                <div class="pay-card-body">
                  <div class="pay-metric">
                    <span class="card-label">Cuota</span>
                    <strong>${g?X(g):`—`}</strong>
                  </div>
                  <div class="pay-metric">
                    <span class="card-label">${m==null?`Pagado acumulado`:`Pagado en el periodo`}</span>
                    <strong class="${(m??s)>0?`pay-good`:``}">${X(m??s)}</strong>
                  </div>
                  <div class="pay-metric">
                    <span class="card-label">Estado</span>
                    <strong class="${a.status===`al corriente`||a.status===`beca`?`pay-good`:`pay-last`}">${V(Tn(a.status))}</strong>
                  </div>
                  <div class="pay-metric">
                    <span class="card-label">Último pago</span>
                    <strong class="pay-last">${h?V(J(h)):`—`}</strong>
                  </div>
                </div>
                <p class="pay-card-history">Total histórico registrado: ${X(s)}</p>
                <div class="pay-card-actions">
                  <button class="btn primary" data-open-pay-dialog="${V(e.id)}" data-pay-mode="payment">💵 Registrar pago</button>
                  <button class="btn ghost" data-open-pay-dialog="${V(e.id)}" data-pay-mode="plan">⚙️ Plan</button>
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
        ${vr({total:i.length,page:o,target:`payments`})}
        <ul class="data-list pay-list">
          ${s.map(e=>`
              <li>
                <div>
                  <strong>${V(t.find(t=>t.id===e.student_id)?.full_name||`Alumno`)}${e.receipt_no?` · ${V(e.receipt_no)}`:``}</strong>
                  <small>${V(J(String(e.paid_at).slice(0,10)))} · ${V(yn[e.method]||e.method)}${e.period_start?` · ${V(J(e.period_start))}–${V(J(e.period_end))}`:e.period?` · ${V(e.period)}`:``}${e.status===`voided`&&e.void_reason?` · Motivo: ${V(e.void_reason)}`:``}</small>
                </div>
                <div class="pay-history-actions">
                  <span class="pill ${e.status===`voided`?`pill-amber`:`success`}">${X(e.amount)} · ${V(wn(e.status))}</span>
                  <button class="btn ghost" data-receipt-payment="${V(e.id)}" aria-label="Descargar recibo ${V(e.receipt_no||e.id)}">Recibo</button>
                  ${e.status===`voided`?``:`<button class="btn ghost" data-void-payment="${V(e.id)}">Anular</button>`}
                </div>
              </li>
            `).join(``)}
        </ul>
      `:`<p class="empty-state">Aún no hay pagos registrados. Usa "Registrar pago" en cada alumno.</p>`}
    </article>
  `}function Dn(){let e=z.payDialog;if(!e)return``;let t=z.dashboard,n=(t?.students||[]).find(t=>t.id===e.studentId),r=(t?.billingByStudent||new Map).get(e.studentId)||{},i=new Date().toISOString().slice(0,10),a=(n?.full_name||`A`).trim().slice(0,1).toUpperCase(),o=e.mode===`plan`;return`
    <div class="unit-assign-overlay" data-pay-overlay>
      <section class="unit-assign-dialog pay-dialog" role="dialog" aria-modal="true" aria-labelledby="pay-title">
        <button type="button" class="ficha-close" data-pay-close aria-label="Cerrar">✕</button>

        <header class="pay-dialog-head">
          <span class="pay-avatar pay-avatar-lg" aria-hidden="true">${V(a)}</span>
          <div class="pay-who">
            <span class="card-label">${o?`Plan de pago`:`Registrar pago`}</span>
            <h2 id="pay-title">${V(n?.full_name||`Alumno`)}</h2>
            <p class="muted">${V(n?.student_code||``)}${n?.group_name?` · ${V(n.group_name)}`:``}${!o&&r.plan?` · Plan ${V(vn[r.plan]||r.plan)}`:``}</p>
          </div>
        </header>

        <form class="form pay-form" data-pay-form>
          ${o?`
            <div class="pay-plan-grid">
              ${Object.entries(vn).map(([e,t])=>`
                <button type="button" class="pay-plan-option ${(r.plan||`mensual`)===e?`selected`:``}" data-pay-plan="${e}">
                  ${V(t)}
                </button>
              `).join(``)}
              <input type="hidden" name="plan" value="${V(r.plan||`mensual`)}">
            </div>
            <label class="field">
              <span>Cuota por periodo (pesos)</span>
              <input name="fee" type="number" min="0" step="0.01" value="${r.fee??``}" placeholder="ej. 250">
            </label>
            <label class="field">
              <span>Notas (opcional)</span>
              <textarea name="notes" placeholder="ej. beca del 20%, incluye material…">${V(r.notes||``)}</textarea>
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
                ${Object.entries(yn).map(([e,t],n)=>`
                  <button type="button" class="pay-method-option ${n===0?`selected`:``}" data-pay-method="${e}">
                    ${V(t)}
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
  `}function On(e,t){z.payDialog={studentId:e,mode:t,escHandler:null},kn()}function kn(){document.querySelectorAll(`[data-pay-overlay]`).forEach(e=>e.remove()),z.payDialog?.escHandler&&(z.payDialog.escHandler(),z.payDialog.escHandler=null);let e=Dn();if(!e){document.body.classList.remove(`unit-assign-open`);return}document.body.insertAdjacentHTML(`beforeend`,e),document.body.classList.add(`unit-assign-open`);let t=document.querySelector(`[data-pay-overlay]`),n=()=>An();t.querySelectorAll(`[data-pay-close]`).forEach(e=>{e.addEventListener(`click`,n)}),t.addEventListener(`click`,e=>{e.target===t&&n()}),z.payDialog.escHandler=Ze(t,n);let r=t.querySelector(`[data-pay-form]`);r&&r.addEventListener(`submit`,e=>Nn(e,r)),t.querySelectorAll(`[data-pay-method]`).forEach(e=>{e.addEventListener(`click`,()=>{t.querySelectorAll(`[data-pay-method]`).forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`);let n=r?.querySelector(`input[name="method"]`);n&&(n.value=e.dataset.payMethod)})}),t.querySelectorAll(`[data-pay-plan]`).forEach(e=>{e.addEventListener(`click`,()=>{t.querySelectorAll(`[data-pay-plan]`).forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`);let n=r?.querySelector(`input[name="plan"]`);n&&(n.value=e.dataset.payPlan)})}),requestAnimationFrame(()=>{t.querySelector(`[data-pay-close]`)?.focus()})}function An(){z.payDialog?.escHandler&&z.payDialog.escHandler(),z.payDialog=null,document.querySelectorAll(`[data-pay-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`unit-assign-open`)}async function jn(e){let n=e.dataset.voidPayment;if(!n||e.disabled)return;let r=window.prompt(`Motivo de la anulación (mínimo 3 caracteres):`,``);if(r===null)return;let i=r.trim();if(i.length<3){H(`Escribe un motivo de al menos 3 caracteres para anular el pago.`);return}e.disabled=!0,e.textContent=`Anulando…`;let{error:a}=await t.rpc(`app_void_payment`,{p_payment_id:n,p_reason:i});a?(H(a.message||`No se pudo anular el pago.`),e.disabled=!1,e.textContent=`Anular`):(U(`Pago anulado. El historial conserva el registro y el motivo.`),await K(z.profile))}function Mn(e){let t=(z.dashboard?.payments||[]).find(t=>t.id===e);if(!t){H(`No se encontró el pago para generar el recibo.`);return}let n=(z.dashboard?.students||[]).find(e=>e.id===t.student_id),r=(z.dashboard?.billingByStudent||new Map).get(t.student_id)||{};S({id:t.id,receipt_no:t.receipt_no,paid_at:J(String(t.paid_at||``).slice(0,10)),amount:X(t.amount),method:yn[t.method]||t.method||`—`,period_start:t.period_start?J(t.period_start):``,period_end:t.period_end?J(t.period_end):``,period:t.period,status:t.status,student_name:n?.full_name||`Alumno`,student_code:n?.student_code||``,group_name:n?.group_name||``,plan:vn[r.plan]||r.plan||``,void_reason:t.void_reason||``}),U(t.status===`voided`?`Recibo descargado. El documento marca el pago como anulado.`:`Recibo descargado.`)}async function Nn(e,n){e.preventDefault();let r=z.payDialog;if(!r)return;let i=new FormData(n),a=n.querySelector(`button[type="submit"]`),o=n.querySelector(`[data-pay-error]`);a&&(a.disabled=!0);try{if(r.mode===`plan`){let e=String(i.get(`fee`)||``).trim(),{error:n}=await t.from(`student_billing`).upsert({student_id:r.studentId,plan:String(i.get(`plan`)||`mensual`),fee:e?Number(e):null,notes:String(i.get(`notes`)||``).trim()||null,updated_by:z.profile?.id??null,updated_at:new Date().toISOString()},{onConflict:`student_id`});if(n)throw n;An(),U(`Plan de pago guardado.`)}else{let e=Number(i.get(`amount`));if(!e||e<=0)throw Error(`Escribe un monto válido.`);let n=String(i.get(`paid_at`)||Z(new Date)),a=Cn(((z.dashboard?.billingByStudent||new Map).get(r.studentId)||{}).plan||`mensual`,n),{error:o}=await t.from(`payments`).insert({student_id:r.studentId,amount:e,paid_at:n,method:String(i.get(`method`)||`efectivo`),period:String(i.get(`period`)||``).trim()||null,notes:String(i.get(`notes`)||``).trim()||null,period_start:a?.start||null,period_end:a?.end||null,idempotency_key:crypto.randomUUID(),recorded_by:z.profile?.id??null});if(o)throw o.code===`23505`||/duplicad|idéntico/i.test(o.message||``)?Error(`Ya existe un pago idéntico para ese periodo. Revisa el historial antes de registrarlo otra vez.`):o;An(),U(`Pago registrado con folio.`)}await K(z.profile)}catch(e){a&&(a.disabled=!1),o&&(o.hidden=!1,o.textContent=e?.message||`No se pudo guardar.`)}}function Pn(e){if(e===`mate`){let e=[],t=new Set;for(let n of Te)t.has(n.unidad)||(t.add(n.unidad),e.push(n));return e.map(e=>`<option value="${V(e.unidad)}">${V(e.area)} · ${V(e.unidad)}</option>`).join(``)}return e===`lectura`?a.map(e=>`<option value="${V(e.id)}">${V(e.titulo)}</option>`).join(``):c.map(e=>`<option value="${V(e.id)}">${V(e.titulo)}</option>`).join(``)}function Fn(e){let t=e===`mate`?9:e===`lectura`?6:10,n=Math.min(5,t),r=``;for(let e=1;e<=t;e++)r+=`<option value="${e}" ${e===n?`selected`:``}>${e} ${e===1?`reactivo`:`reactivos`}</option>`;return r}function In(e){let t=z.taskGenSource||`mate`;return z.taskGenTopic,`
    <article class="card wide task-create-card" style="border-color:color-mix(in srgb, var(--brand) 35%, var(--line))">
      <div class="card-heading">
        <div><span class="card-label">Generador</span><h2>Crear tarea desde banco</h2></div>
        <span class="pill violet">⚡ ${Te.length} ejercicios de mate · ${a.length} lecturas · ${s.length} reactivos de español</span>
      </div>
      <p class="dash-hint">Elige fuente y tema, genera la lista de ejercicios o preguntas y crea la tarea al instante. Las instrucciones se llenan solas (sin respuestas) y puedes editarlas.</p>
      <form class="form task-form" id="task-generator-form">
        <div class="task-form-grid">
          <label class="field"><span>Fuente</span>
            <select name="gen_source" data-gen-source>
              <option value="mate" ${t===`mate`?`selected`:``}>📐 Matemáticas por tema</option>
              <option value="lectura" ${t===`lectura`?`selected`:``}>📚 Lectura de Español</option>
              <option value="quiz" ${t===`quiz`?`selected`:``}>❓ Cuestionario de Español</option>
            </select>
          </label>
          <label class="field"><span>Tema</span>
            <select name="gen_topic" data-gen-topic>
              <option value="">Elige…</option>
              ${Pn(t)}
            </select>
          </label>
          <label class="field"><span>Cantidad</span>
            <select name="gen_count" data-gen-count>
              ${Fn(t)}
            </select>
          </label>
          <label class="field"><span>Grupo</span>
            <select name="group_id" required>
              ${e.map(e=>`<option value="${V(e.id)}">${V(e.name)}</option>`).join(``)}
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
  `}function Ln(e,t,n){if(e===`mate`){let e=Te.filter(e=>e.unidad===t).slice(0,n),r=e[0];return{subjectId:`matematicas`,type:`project`,title:`Práctica de Matemáticas · ${r?.unidad||`ejercicios`} (${e.length})`,instructions:`Resuelve los siguientes ${e.length} ejercicios de «${r?.unidad||``}» (${r?.area||``}). Anota el procedimiento completo en tu cuaderno.\n\n`+e.map((e,t)=>`${t+1}. ${e.q}`).join(`

`)}}if(e===`lectura`){let e=a.find(e=>e.id===t),r=o.filter(e=>e.lecturaId===t).slice(0,n);return{subjectId:`espanol`,type:`project`,title:`Lectura: ${e?.titulo||`Lectura`} (${r.length} preguntas)`,instructions:`Lee con calma el siguiente texto y responde las preguntas en tu cuaderno.\n\nTEXTO\n─────\n${e?.texto||``}\n\nPREGUNTAS\n─────────\n`+r.map((e,t)=>`${t+1}. ${e.prompt}\n   A) ${e.options[0]}\n   B) ${e.options[1]}\n   C) ${e.options[2]}\n   D) ${e.options[3]}`).join(`

`)}}let r=c.find(e=>e.id===t),i=s.filter(e=>e.sectionKey===t).slice(0,n);return{subjectId:`espanol`,type:`quiz`,title:`Cuestionario de Español · ${r?.titulo||`Habilidad verbal`} (${i.length})`,instructions:`Contesta las siguientes ${i.length} preguntas de «${r?.titulo||``}».\n\n`+i.map((e,t)=>`${t+1}. ${e.prompt}\n   A) ${e.options[0]}\n   B) ${e.options[1]}\n   C) ${e.options[2]}\n   D) ${e.options[3]}`).join(`

`)}}async function Rn(e){e.preventDefault();let n=e.currentTarget,r=String(n.querySelector(`[data-gen-source]`)?.value||`mate`),i=String(n.querySelector(`[data-gen-topic]`)?.value||``),a=Math.max(1,Math.min(20,Number(n.querySelector(`[data-gen-count]`)?.value||5))),o=String(n.querySelector(`select[name="group_id"]`)?.value||``),s=String(n.querySelector(`[data-gen-title]`)?.value||``).trim(),c=String(n.querySelector(`[data-gen-instructions]`)?.value||``).trim();if(!i){H(`Elige un tema para generar la tarea.`);return}if(!o||!s||!c){H(`Presiona «Generar vista previa» y completa el grupo antes de crear la tarea.`);return}let l=Ln(r,i,a),u=n.querySelector(`button[type="submit"]`);u&&(u.disabled=!0,u.textContent=`Creando…`),z.error=``,z.notice=``;let{error:d}=await t.from(`tasks`).insert({group_id:o,subject_id:l.subjectId,unit_id:null,title:s,instructions:c,task_type:l.type,due_at:null,max_score:10,created_by:z.profile?.id??null});d?(H(d?.message||`No se pudo crear la tarea.`),u&&(u.disabled=!1,u.textContent=`Crear tarea generada`)):(U(`Tarea «${s}» creada desde el banco.`),n.querySelector(`[data-gen-title]`).value=``,n.querySelector(`[data-gen-instructions]`).value=``,await xi(),await Si().catch(()=>{}),$())}function zn(e){let t=e.tasks||[],n=e.groups||[],r=e.board||[],i=e.publishedUnits||e.units||[],a={pending:`Pendiente`,submitted:`Entregada`,late:`Tarde`},o=e=>{if(!e.due_at)return`Sin fecha`;let t=new Date(e.due_at),n=t.getTime()<Date.now()&&(e.submissions||[]).some(e=>e.status===`pending`),r=t.toLocaleDateString(`es-MX`,{day:`2-digit`,month:`short`});return n?`Venció ${r}`:`Entrega ${r}`},s={submissions:0,delivered:0,pending:0};for(let e of t){let t=e.submissions||[];s.submissions+=t.length,s.delivered+=t.filter(e=>e.status===`submitted`||e.status===`late`).length}s.pending=Math.max(0,s.submissions-s.delivered);let c=s.submissions?Math.round(s.delivered*100/s.submissions):null;return`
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
              ${n.map(e=>`<option value="${V(e.id)}">${V(e.name)}</option>`).join(``)}
            </select>
          </label>
          <label class="field"><span>Materia</span>
            <select name="subject_id" required>
              ${r.map(e=>`<option value="${V(e.id)}">${V(e.name)}</option>`).join(``)}
            </select>
          </label>
          <label class="field"><span>Tipo</span>
            <select name="task_type">
              ${Object.entries(Le).map(([e,t])=>`<option value="${e}" ${e===`project`?`selected`:``}>${V(t)}</option>`).join(``)}
            </select>
          </label>
          <label class="field"><span>Unidad (opcional)</span>
            <select name="unit_id">
              <option value="">Sin unidad</option>
              ${i.map(e=>`<option value="${V(e.id)}">${V(e.subject_name||e.subject_id||``)} · ${V(e.title)}</option>`).join(``)}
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

    ${In(n)}

    <div class="task-list">
      ${t.length?t.map(e=>{let t=e.submissions||[],n=t.filter(e=>e.status===`submitted`||e.status===`late`).length,r=t.length,i=r?Math.round(n*100/r):0,s=Math.max(0,r-n);return`
          <article class="task-card" data-task-card="${V(e.id)}">
            <div class="task-card-head">
              <div class="task-title-block">
                <span class="task-subject" style="color:${V(e.subject_color||`var(--brand)`)}">${V(e.subject_name||`Materia`)}</span>
                <h3>${V(e.title)}</h3>
                <div class="task-meta">
                  <span class="pill pill-blue">${V(e.group_name||`Grupo`)}</span>
                  <span class="pill ${e.due_at&&new Date(e.due_at)<new Date?`pill-red`:`pill-green`}">${V(o(e))}</span>
                  <span class="pill">${V(e.max_score)} pts</span>
                  ${e.unit_title?`<span class="pill">${V(e.unit_title)}</span>`:``}
                </div>
              </div>
              <div class="task-progress">
                <div class="task-progress-copy">
                  <strong data-task-count="${V(e.id)}">${n}/${r}</strong>
                  <small>${n===1?`entregada`:`entregadas`} · ${s} ${s===1?`pendiente`:`pendientes`}</small>
                </div>
                <div class="task-progress-bar" role="img" aria-label="${i}% de entregas">
                  <span style="width:${i}%"></span>
                </div>
              </div>
            </div>

            ${e.instructions?`<p class="muted task-instructions">${V(e.instructions)}</p>`:``}

            <div class="task-students">
              ${t.length?t.map(t=>{let n=t.status||`pending`;return`
                  <div class="task-student" data-task-row data-task-id="${V(e.id)}" data-student-id="${V(t.student_id)}" data-status="${V(n)}">
                    <div class="attendance-who">
                      <span class="avatar small">${V((t.name||`?`).slice(0,1).toUpperCase())}</span>
                      <div>
                        <strong>${V(t.name)}</strong>
                        <small>${V(t.code)}</small>
                      </div>
                    </div>
                    <div class="status-seg" role="group" aria-label="Entrega de ${V(t.name)}">
                      ${Object.entries(a).map(([e,t])=>`
                        <button class="status-btn ${n===e?`active`:``}" type="button" data-task-status="${e}">${V(t)}</button>
                      `).join(``)}
                    </div>
                    <input class="task-score" type="number" min="0" max="${V(e.max_score)}" step="0.1" value="${t.score??``}" placeholder="Pts" data-task-score aria-label="Puntaje de ${V(t.name)}">
                    <button class="btn-mini primary" type="button" data-save-task-submission>Guardar</button>
                  </div>
                `}).join(``):`<p class="empty-state">Este grupo no tiene alumnos activos.</p>`}
            </div>
          </article>
        `}).join(``):`<article class="card wide"><p class="empty-state">Aún no hay tareas. Crea la primera arriba.</p></article>`}
    </div>
  `}function Bn(e){let t=e.activity||[],n=[[`todo`,`Todo`],[`ejercicio`,`Ejercicios`],[`unidad`,`Unidades`],[`tarea`,`Tareas`],[`calificacion`,`Calificaciones`],[`observacion`,`Observaciones`]],r=Object.fromEntries(n.slice(1)),i={ejercicio:0,unidad:0,tarea:0,calificacion:0,observacion:0};for(let e of t)i[e.kind]!=null&&(i[e.kind]+=1);return`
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
            ${V(n)}
            <span class="filter-count">${e===`todo`?t.length:i[e]??0}</span>
          </button>
        `).join(``)}
      </div>

      <div class="activity-feed" data-activity-feed>
        ${t.length?t.map(e=>`
          <div class="activity-item kind-${V(e.kind)}" data-activity-kind="${V(e.kind)}">
            <span class="activity-emoji" aria-hidden="true">${V(e.emoji||`•`)}</span>
            <div class="activity-body">
              <div class="activity-title-row">
                <strong>${V(e.title||`Actividad`)}</strong>
                <span class="activity-kind">${V(r[e.kind]||e.kind||`Evento`)}</span>
              </div>
              <span>${V(e.detail||``)}</span>
              <small>${V(e.name||``)}${e.student?` · ${V(e.student)}`:``} · ${V(Y(e.ts))}</small>
            </div>
          </div>
        `).join(``):`<p class="empty-state">Todavía no hay actividad registrada. En cuanto haya ejercicios, entregas o calificaciones aparecerán aquí.</p>`}
      </div>
    </article>
  `}function Vn(e){let t=z.profile,n=Xn(t,`vocational`),r=!!n?.completed_at,i=+!!n?.personality_result;return`
    ${en()}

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
          <small>${V(n.completed_at||``)}</small>
        </div>

        <div class="vocational-result-body">
          <div class="personality-summary">
            <div class="personality-circle ${i>=1?`done`:``}" title="Personalidad completada"></div>
            <span class="pill ${i>=1?`success`:``}">${i>=1?`Completado`:`Pendiente`}</span>
          </div>

          <div class="vocational-results">
            ${i?`<p>${V(n.personality_result||`Sin resultado`)}</p>`:`<p class="empty-state">Aún no hay un resultado de personalidad registrado. Completa el taller para verlo aquí.</p>`}
          </div>
        </div>
      </article>
    `:`
      <article class="card wide">
        <p class="empty-state">Realiza el test vocacional para ver tus resultados aquí. También puedes abrir el taller completo desde el botón de arriba.</p>
      </article>
    `}
  `}function Hn(e){let t=e.students||[],n=t.reduce((e,t)=>e+(t.guardians||[]).length,0),r=t.filter(e=>!(e.guardians||[]).length).length,i=t.length?Math.round((t.length-r)*100/t.length):null;return`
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
                    <span class="avatar small">${V((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                    <div class="tutor-who-body">
                      <strong>${V(e.full_name)}</strong>
                      <small><code>${V(e.student_code)}</code> · ${t.length} ${t.length===1?`tutor vinculado`:`tutores vinculados`}</small>
                      <div class="tutor-guardians">
                        ${t.length?t.map(e=>`<span class="tutor-chip">${V(e.full_name||`Tutor`)}${e.relationship?` · ${V(e.relationship)}`:``}</span>`).join(``):`<span class="tutor-chip is-empty">Sin tutor vinculado</span>`}
                      </div>
                    </div>
                  </div>
                  <div class="tutor-actions">
                    <button class="btn ghost" type="button" data-invite-toggle="${V(e.id)}">Invitar tutor</button>
                    <button class="btn ghost" type="button" data-advise-student="${V(e.id)}">Avisar tutor</button>
                    <button class="btn ghost" type="button" data-reissue-invite="${V(e.id)}" data-student-name="${V(e.full_name)}">Enlace de acceso</button>
                  </div>
                </div>

                <form class="form invite-form hidden" data-invite-form="${V(e.id)}" data-student-code="${V(e.student_code)}">
                  <div class="tutor-form-grid">
                    <label class="field"><span>Nombre del tutor</span><input name="full_name" required placeholder="Nombre completo"></label>
                    <label class="field"><span>Teléfono (WhatsApp)</span><input name="phone" type="tel" placeholder="52 1 55 1234 5678"></label>
                    <label class="field"><span>Parentesco (opcional)</span><input name="relationship" placeholder="madre, padre…"></label>
                    <label class="field"><span>Correo (opcional)</span><input name="email" type="email" placeholder="Se genera uno interno si se deja vacío"></label>
                  </div>
                  <div class="tutor-form-actions">
                    <button class="btn primary" type="submit">Crear invitación</button>
                    <button class="btn ghost" type="button" data-invite-cancel="${V(e.id)}">Cancelar</button>
                  </div>
                </form>
                <div class="invite-result hidden" data-invite-result="${V(e.id)}"></div>
                <div class="advise-form hidden" data-advise-form="${V(e.id)}"></div>
              </div>
            `}).join(``)}
        </div>
      `:`<p class="empty-state">No hay alumnos. Da de alta primero.</p>`}
    </article>
  `}var Un={español:`var(--subject-espanol)`,espanol:`var(--subject-espanol)`,"lengua y comunicación":`var(--subject-espanol)`,"habilidad verbal":`var(--subject-verbal)`,"habilidad verbal y escrita":`var(--subject-verbal)`,matemáticas:`var(--subject-matematicas)`,matematicas:`var(--subject-matematicas)`,"habilidad matemática":`var(--subject-habmat)`,"habilidad matematica":`var(--subject-habmat)`};function Wn(e){return Un[String(e||``).trim().toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``)]||`var(--brand)`}var Gn={espanol:`Español`,"habilidad-verbal":`Habilidad Verbal`,matematicas:`Matemáticas`,"habilidad-matematica":`Habilidad Matemática`};function Kn(e){let t=String(e||``).trim().toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``);return[`español`,`espanol`,`lengua y comunicación`].includes(t)?`espanol`:t.includes(`habilidad verbal`)?`habilidad-verbal`:[`matemáticas`,`matematicas`].includes(t)?`matematicas`:t.includes(`habilidad matemática`)||t.includes(`habilidad matematica`)?`habilidad-matematica`:t.replace(/\s+/g,`-`)}function qn(e){let t=new Map([[`all`,e.length]]);for(let n of e){let e=Kn(n.unit?.subject_name);t.set(e,(t.get(e)||0)+1)}return[`all`,...Array.from(t.keys()).filter(e=>e!==`all`)].map(e=>{let n=z.subjectFilter===e,r=e===`all`?`Todas`:Gn[e]||e;return`
      <button
        type="button"
        role="tab"
        aria-selected="${n}"
        class="subject-filter-btn ${n?`active`:``}"
        data-subject-filter="${V(e)}"
      >${V(r)} · ${t.get(e)||0}</button>
    `}).join(``)}function Jn(e){let t=e.profile||{},n=(e.units||[]).filter(e=>![`completed`,`mastered`].includes(e.progress?.status)).length,r=!!e.exam?.inProgress,i=!!e.exam?.enabled&&!r&&!e.exam?.best,a=!!e.exam?.enabled&&!r&&e.exam?.best,o=!!e.readingExam?.enabled&&!e.readingExam?.inProgressSessionId&&Number(e.readingExam?.attemptsUsed??0)===0,s=!!e.readingExam?.enabled&&!e.readingExam?.inProgressSessionId&&!o,c=!!e.hvExam?.inProgressSessionId,l=!!e.hvExam?.enabled&&!c&&e.hvExam?.lastScore==null,u=!!e.hvExam?.enabled&&!c&&e.hvExam?.lastScore!=null,d=!t.personality?.completed_at,f=!t.vocational?.completed_at,p=[];n>0?p.push({done:!1,icon:`📚`,text:`Termina ${n} ${n===1?`unidad activa pendiente`:`unidades activas pendientes`} de tu ruta`,href:`#/mis-unidades`}):p.push({done:!0,icon:`📚`,text:`Todas tus unidades activas están terminadas`}),r?p.push({done:!1,icon:`🎓`,text:`Continúa tu examen final de Español en curso`,href:`#/examenes`}):i?p.push({done:!1,icon:`🎓`,text:`Contesta el examen final de Español`,href:`#/examenes`}):a&&p.push({done:!0,icon:`🎓`,text:`Examen final de Español presentado (${Number(e.exam.best.score).toFixed(2)}%)`}),o?p.push({done:!1,icon:`📖`,text:`Contesta el examen de Lectura y comprensión`,href:`./lectura-examen.html`}):s&&p.push({done:!0,icon:`📖`,text:`Lectura y comprensión: ya lo intentaste`}),c?p.push({done:!1,icon:`🧠`,text:`Continúa tu examen de Habilidad Verbal en curso`,href:`./habilidad-examen.html`}):l?p.push({done:!1,icon:`🧠`,text:`Contesta el examen de Habilidad Verbal (30 reactivos)`,href:`./habilidad-examen.html`}):u&&p.push({done:!0,icon:`🧠`,text:`Habilidad Verbal entregada (${Number(e.hvExam.lastScore).toFixed(2)}%)`}),d?p.push({done:!1,icon:`🧭`,text:`Responde el test de personalidad`,href:`#tests`}):p.push({done:!0,icon:`🧭`,text:`Test de personalidad completado`}),f?p.push({done:!1,icon:`🎯`,text:`Descubre tu perfil con el test vocacional`,href:`#vocacional`}):p.push({done:!0,icon:`🎯`,text:`Test vocacional completado`});let m=p.filter(e=>!e.done).length;return`
    <article class="card wide student-pending" style="margin-top:22px">
      <div class="card-heading">
        <div><span class="card-label">Tu pendiente</span><h2>Lo que sigue para ti</h2></div>
        <span class="pill ${m?`pill-amber`:`success`}">${m?`${m} ${m===1?`pendiente`:`pendientes`}`:`Todo al día`}</span>
      </div>
      <ul class="pending-list">
        ${p.map(e=>e.done?`<li class="done"><span class="pending-icon" aria-hidden="true">${e.icon}</span><span>${V(e.text)}</span><span class="pending-check" aria-label="Hecho">✓</span></li>`:`<li><a href="${V(e.href)}"><span class="pending-icon" aria-hidden="true">${e.icon}</span><span>${V(e.text)}</span><span class="pending-arrow" aria-hidden="true">→</span></a></li>`).join(``)}
      </ul>
    </article>
  `}function Yn(e){if(!e.student)return`
      <article class="card wide">
        <span class="card-label">Mi espacio</span>
        <h2>Sin expediente de alumno</h2>
        <p>Tu cuenta existe, pero aún no está vinculada a un grupo.</p>
      </article>
    `;let t=z.profile?.full_name||`Alumno`,n=t.split(` `)[0],r=t.trim().slice(0,1).toUpperCase(),i=e.profile||{},a=Number(!!i.personality?.completed_at)+Number(!!i.aptitude?.completed_at),o=e.stats||{},s=Number(o.xp_total)||0,c=Number(o.current_streak)||0,u=Number(o.units_completed)||0,d=e.group?[e.group.name,e.group.level,e.group.schedule].filter(Boolean).join(` · `)||`Grupo sin horario`:`Tu grupo aún no está asignado.`,f=(e,t,n)=>`
    <div class="student-hero-stat">
      <div class="student-hero-stat-label">${e} <span>${V(t)}</span></div>
      <div class="student-hero-stat-value">${V(n)}</div>
    </div>
  `;return`
    <section class="student-hero">
      <div class="student-hero-row">
        <div class="student-hero-copy">
          <span class="kicker">✨ Hola, ${V(n)}</span>
          <h1>Tu camino al bachillerato</h1>
          <p class="muted">${V(d)}</p>
        </div>
        <div class="student-hero-side">
          <div class="student-identity">
            <span class="student-avatar" aria-hidden="true">${V(r)}</span>
            <div class="student-identity-copy">
              <strong>${V(t)}</strong>
              <small>${V(e.student.student_code||`—`)}</small>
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
        ${f(`⚡`,`Experiencia`,`${s.toLocaleString(`es-MX`)} XP`)}
        ${f(`🔥`,`Racha`,`${c} ${c===1?`día`:`días`}`)}
        ${f(`✅`,`Terminadas`,`${u} de ${e.units.length}`)}
        ${f(`📚`,`Activas`,`${It(e.activeAssignments,`unidad activa`,`unidades activas`)}`)}
        ${f(`🧭`,`Orientación`,`${a} de 2 tests`)}
      </div>
    </section>

    ${Jn(e)}

    <section id="mis-unidades" class="scroll-mt">
      <div class="section-title">
        <div>
          <span class="card-label">Tu ruta de aprendizaje</span>
          <h2>Unidades completas, paso a paso</h2>
          <p class="muted" style="margin:4px 0 0">Teoría, ilustraciones, ejemplos, esquemas y práctica dentro de esta misma plataforma.</p>
        </div>
        ${e.units.length?`<span class="pill info">${It(e.units.length,`unidad asignada`,`unidades asignadas`)}</span>`:``}
      </div>

      ${e.units.length?`
        <div class="subject-filter" role="tablist" aria-label="Filtrar unidades por materia">
          ${qn(e.units)}
        </div>
        <div class="student-unit-grid">
          ${e.units.filter(e=>z.subjectFilter===`all`||Kn(e.unit?.subject_name)===z.subjectFilter).map(e=>{let t=e.progress?.status||`not_started`,n=Oe[t]||`Sin empezar`,r=e.progress?.best_accuracy==null?null:Math.round(e.progress.best_accuracy),i=e.progress?.attempts_count||0,a=e.unit?.estimated_minutes,o=Wn(e.unit?.subject_name),s=t===`completed`||t===`mastered`;return`
                <article class="student-unit-card" style="--accent:${o}">
                  <div class="student-unit-top">
                    <span class="student-unit-subject">${V(e.unit?.subject_name||`Materia`)}</span>
                    <span class="pill ${s?`success`:t===`in_progress`?`pill-blue`:``}">${V(n)}</span>
                  </div>
                  <h3>${V(e.unit?.title||`Unidad`)}</h3>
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
                  <button class="btn ${s?`ghost`:`primary`}" data-open-unit="${V(e.id)}">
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
        ${A(e.exam)}
        ${ee()}
        ${re(e.hvExam)}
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

    ${l()}
    ${Zn(e)}
  `}function Xn(e,t){let n=t===`personality`?e?.personality:e?.aptitude;return n&&typeof n==`object`?n:null}function Zn(e){let t=e.profile||{},n=Xn(t,`personality`),r=Xn(t,`vocational`),i=!!n?.completed_at,a=!!r?.completed_at,o=Array.isArray(t.interests)?t.interests:[],s=Array.isArray(t.aptitudes)?t.aptitudes:[],c=(Array.isArray(t.career_suggestions)?t.career_suggestions:[]).slice(0,3).map(e=>typeof e==`string`?e:e?.name).filter(Boolean);return`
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
                ${c.map(e=>`<span class="ficha-tag">🎓 ${V(e)}</span>`).join(``)}
              </div>
            </div>
          `:``}
          ${o.length?`
            <div class="test-summary-block">
              <span class="card-label">Tus intereses</span>
              <div class="ficha-tags">
                ${o.slice(0,8).map(e=>`<span class="ficha-tag">${V(e)}</span>`).join(``)}
              </div>
            </div>
          `:``}
          ${s.length?`
            <div class="test-summary-block">
              <span class="card-label">Tus aptitudes</span>
              <div class="ficha-tags">
                ${s.slice(0,8).map(e=>`<span class="ficha-tag">${V(e)}</span>`).join(``)}
              </div>
            </div>
          `:``}
        </div>
      `:``}
    </article>
  `}function Qn(e){let t={},n={};for(let r of ze){let i=e[r.id];if(i==null)continue;let a=r.reverse?5-i:i+1;t[r.dim]=(t[r.dim]||0)+a,n[r.dim]=(n[r.dim]||0)+1}let r={};for(let e of Object.keys(Re)){let i=n[e]||0,a=t[e]||0;r[e]=i?Math.max(0,Math.min(100,Math.round((a-i)/Math.max(1,i*4)*100))):0}return r}function $n(e){let t=new Set,n={};for(let r of R){let i=Array.isArray(e[r.id])?e[r.id]:[];n[r.id]=i;for(let e of i){let n=r.options.find(t=>t.label===e);for(let e of n?.tags||[])t.add(e)}}let r=[...new Set([...e.series||[],...e.subjects||[],...e.activities||[]])],i=[...new Set(e.aptitudes||[])],a=[...new Set(e.workdays||[])],o=[...new Set(e.environment||[])],s=[...new Set(e.values||[])],c=[...new Set(e.future||[])],l={};for(let e of Ve)for(let t of e.tags)l[t]=(l[t]||0)+1;let u=Ve.map(e=>{let n=e.tags.filter(e=>t.has(e)),r=n.reduce((e,t)=>e+1/l[t],0);return{name:e.name,matches:n,weight:r}}).filter(e=>e.matches.length>0).sort((e,t)=>t.weight-e.weight||e.name.localeCompare(t.name)).slice(0,8),d=u[0]?.weight||1,f=u.map(e=>({name:e.name,score:Math.round(e.weight/d*100),matches:e.matches}));return{version:1,completed_at:new Date().toISOString(),interests:r,aptitudes:i,workdays:a,environment:o,values:s,future:c,tags:[...t],career_suggestions:f,career_choice:e.career_choice||null}}function er(e){return Object.entries(e).sort((e,t)=>t[1]-e[1]).slice(0,2).map(([e])=>e)}function tr(e){return e.kind===`personality`?ze.length:R.length+1}function nr(e){return e.kind===`personality`?ze[e.step]||null:R[e.step]||null}function rr(e){if(e.kind===`personality`){let t=ze[e.step];if(!t)return``;let n=e.answers[t.id];return`
      <div class="test-scale">
        ${Be.map((e,t)=>`
          <button type="button" class="test-option ${n===t?`selected`:``}" data-test-option="${t}">
            <span aria-hidden="true">${e.emoji}</span>
            <strong>${V(e.label)}</strong>
          </button>
        `).join(``)}
      </div>
    `}if(e.step>=R.length){let t=$n(e.answers).career_suggestions.map(e=>e.name),n=e.answers.career_choice||``;return`
      <div class="test-career-grid">
        ${t.map(e=>`
          <button type="button" class="test-option ${n===e?`selected`:``}" data-test-option="${V(e)}">
            <span aria-hidden="true">🎓</span>
            <strong>${V(e)}</strong>
          </button>
        `).join(``)}
        <button type="button" class="test-option ${n===`Aún no lo sé`?`selected`:``}" data-test-option="Aún no lo sé">
          <span aria-hidden="true">🤔</span>
          <strong>Aún no lo sé</strong>
        </button>
      </div>
      ${t.length?`<p class="hint">Estas carreras salen de tus intereses y aptitudes. Puedes elegir una o decir que aún no lo sabes.</p>`:``}
    `}let t=R[e.step],n=e.answers[t.id]||[],r=t.id===`values`?3:null;return`
    <div class="test-choice-grid">
      ${t.options.map(e=>`
        <button type="button" class="test-option ${n.includes(e.label)?`selected`:``}" data-test-option="${V(e.label)}">
          <span class="test-check" aria-hidden="true">${n.includes(e.label)?`✓`:`+`}</span>
          <strong>${V(e.label)}</strong>
        </button>
      `).join(``)}
    </div>
    <div class="test-choice-foot">
      <span class="pill">${n.length} seleccionados${r?` · máximo ${r}`:``}</span>
      <button type="button" class="btn-mini" data-test-clear ${n.length?``:`hidden`}>Limpiar selección</button>
    </div>
  `}function ir(e){let t=e.result||{},n=e.kind===`personality`?t.personality:t.aptitude,r=z.dashboard?.profile||{};if(e.kind===`personality`){let e=n?.scores||{},t=er(e).map(e=>Re[e]?.label).filter(Boolean);return`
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
          ${Object.entries(Re).map(([t,n])=>{let r=e[t]??0;return`
              <div class="test-score">
                <div class="test-score-head">
                  <span>${n.emoji} ${V(n.label)}</span>
                  <strong>${r}%</strong>
                </div>
                <div class="ficha-bar" aria-hidden="true">
                  <div class="ficha-bar-fill" style="--bar-color:${r>=70?`var(--good)`:r>=40?`var(--brand)`:`var(--amber)`};--bar-scale:${(r/100).toFixed(3)}"></div>
                </div>
                <small>${V(n.copy)}</small>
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
          <p class="muted">${s?`Elegiste ${V(s)} como una carrera que te llama la atención.`:`Estas son las carreras que mejor combinan con tus respuestas.`}</p>
        </div>
      </div>

      ${i.length?`
        <div class="test-career-results">
          <span class="card-label">Carreras sugeridas</span>
          ${i.map(e=>`
            <div class="test-career-row">
              <div>
                <strong>${V(e.name)}</strong>
                <small>${(e.matches||[]).map(e=>V(e)).join(` · `)||`Coincide con tu perfil`}</small>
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
            <div class="ficha-tags">${a.map(e=>`<span class="ficha-tag">${V(e)}</span>`).join(``)}</div>
          </div>
        `:``}
        ${o.length?`
          <div class="test-summary-block">
            <span class="card-label">Aptitudes que reconociste</span>
            <div class="ficha-tags">${o.map(e=>`<span class="ficha-tag">${V(e)}</span>`).join(``)}</div>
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
  `}function ar(e){let t=tr(e),n=Math.min(e.step,t-1);if(e.kind===`personality`){let t=ze[n];return t?e.answers[t.id]!=null:!1}return n>=R.length?!!e.answers.career_choice:(e.answers[R[n].id]||[]).length>0}function or(){let e=z.activeTest;if(!e)return``;if(e.saved)return`
      <div class="test-overlay" data-test-overlay>
        <section class="test-dialog" role="dialog" aria-modal="true" aria-labelledby="test-title">
          <button type="button" class="ficha-close" data-test-close aria-label="Cerrar test">✕</button>
          <div class="test-body">${ir(e)}</div>
        </section>
      </div>
    `;let t=tr(e),n=Math.min(e.step,t-1),r=Math.round((n+1)/t*100),i=nr(e),a=e.kind===`vocational`&&n>=R.length,o=e.kind===`personality`?`Test de personalidad`:`Test de orientación vocacional`,s=e.kind===`personality`?`Pregunta ${n+1}`:a?`Tu carrera ideal`:R[n].title,c=e.kind===`personality`?i.text:a?`¿Cuál de estas carreras te llama más la atención?`:R[n].prompt,l=e.kind===`personality`?`Elige la opción que mejor te describa. No hay respuestas buenas o malas.`:a?`Puedes elegir una carrera o decir que aún no lo sabes.`:R[n].help,u=ar(e);return`
    <div class="test-overlay" data-test-overlay>
      <section class="test-dialog" role="dialog" aria-modal="true" aria-labelledby="test-title">
        <button type="button" class="ficha-close" data-test-close aria-label="Cerrar test">✕</button>

        <header class="test-header">
          <div>
            <span class="card-label">${V(o)}</span>
            <h2 id="test-title">${V(s)}</h2>
          </div>
          <span class="pill">${n+1} / ${t}</span>
        </header>

        <div class="test-progress" aria-hidden="true">
          <div class="test-progress-fill" style="width:${r}%"></div>
        </div>

        <div class="test-body">
          <h3 class="test-prompt">${V(c)}</h3>
          <p class="test-help">${V(l)}</p>
          ${rr(e)}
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
  `}function sr(){let e=document.querySelector(`[data-test-overlay]`);if(!e)return;let t=z.activeTest;if(!t)return;let n=()=>ur({refresh:!0});if(e.querySelectorAll(`[data-test-close]`).forEach(e=>{e.addEventListener(`click`,n)}),e.addEventListener(`click`,t=>{t.target===e&&n()}),z.activeTest.escHandler=Ze(e,n),t.saved){e.querySelectorAll(`[data-test-retry]`).forEach(e=>{e.addEventListener(`click`,()=>{let e=t.kind;ur({silent:!0}),lr(e)})});return}let r=()=>{let t=e.querySelector(`.test-dialog`);t&&(t.scrollTop=0)},i=()=>{let n=e.querySelector(`[data-test-next]`);if(!n)return;let r=ar(t);n.setAttribute(`aria-disabled`,r?`false`:`true`),r?n.removeAttribute(`data-pending`):n.setAttribute(`data-pending`,`1`)},a=()=>{let n=e.querySelector(`.test-choice-foot`);if(!n)return;let r=R[t.step];if(!r)return;let a=Array.isArray(t.answers[r.id])?t.answers[r.id]:[],o=r.id===`values`?3:null,s=n.querySelector(`.pill`);s&&(s.textContent=`${a.length} seleccionados${o?` · máximo ${o}`:``}`);let c=n.querySelector(`[data-test-clear]`);c&&(c.hidden=a.length===0),i()};e.querySelectorAll(`[data-test-option]`).forEach(n=>{n.addEventListener(`click`,()=>{let i=n.dataset.testOption,o=tr(t);if(t.kind===`personality`){let e=ze[t.step];t.answers[e.id]=Number(i),t.step<o-1?(t.step+=1,cr(),r()):dr(null);return}if(t.step>=R.length){t.answers.career_choice=i,n.classList.add(`selected`);let r=e.querySelector(`[data-test-error]`);r&&(r.hidden=!1,r.textContent=`Guardando tus resultados…`),dr(null);return}let s=R[t.step],c=Array.isArray(t.answers[s.id])?[...t.answers[s.id]]:[],l=c.indexOf(i),u=s.id===`values`?3:null;l>=0?c.splice(l,1):(!u||c.length<u)&&c.push(i),t.answers[s.id]=c;let d=c.includes(i);n.classList.toggle(`selected`,d);let f=n.querySelector(`.test-check`);f&&(f.textContent=d?`✓`:`+`),a()})});let o=e.querySelector(`[data-test-clear]`);o&&o.addEventListener(`click`,()=>{let n=R[t.step];n&&(t.answers[n.id]=[],e.querySelectorAll(`[data-test-option].selected`).forEach(e=>{e.classList.remove(`selected`);let t=e.querySelector(`.test-check`);t&&(t.textContent=`+`)}),a())}),e.querySelector(`[data-test-back]`)?.addEventListener(`click`,()=>{t.step>0&&(--t.step,cr(),r())}),e.querySelector(`[data-test-next]`)?.addEventListener(`click`,async n=>{if(!ar(t)){let n=e.querySelector(`[data-test-error]`);n&&(n.hidden=!1,n.textContent=t.kind===`personality`?`Elige una opción antes de continuar.`:`Selecciona al menos una opción antes de continuar.`);return}let r=tr(t);t.step<r-1?(t.step+=1,cr()):await dr(n.currentTarget)})}function cr(){document.querySelectorAll(`[data-test-overlay]`).forEach(e=>e.remove()),z.activeTest?.escHandler&&(z.activeTest.escHandler(),z.activeTest.escHandler=null);let e=or();e?(document.body.insertAdjacentHTML(`beforeend`,e),document.body.classList.add(`test-open`),sr(),requestAnimationFrame(()=>{document.querySelector(`[data-test-close]`)?.focus()})):document.body.classList.remove(`test-open`)}function lr(e){z.activeTest={kind:e,step:0,answers:{},saved:!1,result:null,escHandler:null},cr()}function ur({silent:e=!1,refresh:t=!1}={}){z.activeTest?.escHandler&&z.activeTest.escHandler(),z.activeTest=null,document.querySelectorAll(`[data-test-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`test-open`),t&&!e&&$()}async function dr(e){let n=z.activeTest;if(!n||n.saving||e?.disabled)return;n.saving=!0;let r=document.querySelector(`[data-test-error]`);r&&e&&(r.hidden=!0,r.textContent=``);let i;if(n.kind===`personality`){let e=Qn(n.answers);i={version:1,completed_at:new Date().toISOString(),scores:e,top:er(e),answers:n.answers}}else i=$n(n.answers);e&&(e.disabled=!0,e.textContent=`Guardando…`);let{data:a,error:o}=await t.rpc(`app_save_student_test`,{p_kind:n.kind,p_payload:i});o?(n.saving=!1,e&&(e.disabled=!1,e.textContent=`Guardar resultados`),r&&(r.hidden=!1,r.textContent=o.message||`No se pudieron guardar los resultados.`)):(n.saved=!0,n.result=a||{},n.savedAt=new Date().toISOString(),z.dashboard&&(z.dashboard.profile=z.dashboard.profile||{},n.kind===`personality`?z.dashboard.profile.personality=i:(z.dashboard.profile.aptitude=i,z.dashboard.profile.interests=i.interests,z.dashboard.profile.aptitudes=i.aptitudes,z.dashboard.profile.strengths=i.aptitudes,z.dashboard.profile.career_suggestions=i.career_suggestions,i.career_choice&&(z.dashboard.profile.career_choice=i.career_choice))),cr())}function fr(e){let t=e.privacy||{},n=t.version||Ae,r=t.url||`/privacidad.html`,i=e.children||[],a=e.pending||[],o=i.length>0,s=i.length+a.length,c=s?a.length?`Pendiente`:`Aceptado`:`Sin vínculos`,u=s&&!a.length?`success`:``;return`
    <article class="card wide privacy-gate">
      <div class="card-heading">
        <div>
          <span class="card-label">Privacidad</span>
          <h2>Aviso de privacidad ${V(n)}</h2>
        </div>
        <span class="pill ${u}">${c}</span>
      </div>
      ${s?`
        <p>Para consultar la información de tus hijos, lee el aviso y confirma que lo entiendes. Sin ese consentimiento, la plataforma no muestra datos del alumno.</p>
      `:`
        <p>Cuando la institución vincule a tus hijos, aparecerán aquí. Antes de mostrar sus datos deberás leer y aceptar el aviso de privacidad.</p>
      `}
      <div class="row">
        <a class="btn ghost" href="${V(r)}" target="_blank" rel="noopener">Leer el aviso completo</a>
      </div>
      ${a.length?`
        <label class="checkbox-field">
          <input type="checkbox" data-consent-ack>
          <span>He leído y entiendo el <a href="${V(r)}" target="_blank" rel="noopener">aviso de privacidad</a> ${V(n)}.</span>
        </label>
        <ul class="data-list">
          ${a.map(e=>`
            <li>
              <div>
                <strong>${V(e.label)}</strong>
                <small>Sin consentimiento vigente. No se muestran sus datos.</small>
              </div>
              <button class="btn primary" data-consent-student="${V(e.id)}" disabled>Aceptar y ver datos</button>
            </li>
          `).join(``)}
        </ul>
        <p class="hint">Marca la casilla para habilitar el botón. El consentimiento se registra por alumno.</p>
      `:s?`
        <p class="hint">Consentimiento vigente. Puedes revocarlo cuando quieras desde la lista de tus hijos.</p>
      `:``}
    </article>

    ${o?`
      <article class="card wide">
        <div class="card-heading">
          <div>
            <span class="card-label">Mis hijos</span>
            <h2>${It(i.length,`alumno vinculado`,`alumnos vinculados`)}</h2>
          </div>
          <span class="pill">Solo lectura</span>
        </div>
        <ul class="data-list">
          ${i.map(e=>{let t=e.consent_accepted_at?J(String(e.consent_accepted_at).slice(0,10)):``;return`
              <li>
                <div>
                  <strong>${V(e.full_name)}</strong>
                  <small>${V(e.student_code)} · ${V(e.group_name)}${t?` · Consentimiento del ${V(t)}`:``}</small>
                </div>
                <button class="btn ghost" data-revoke-consent="${V(e.id)}" data-revoke-name="${V(e.full_name)}">Revocar consentimiento</button>
              </li>
            `}).join(``)}
        </ul>
        <p class="muted"><small>Si revocas el consentimiento, dejaremos de mostrar la información del alumno hasta que vuelvas a aceptar el aviso.</small></p>
      </article>
    `:``}

    ${o?pr(e):``}

    ${o?l():``}

    ${o?hr(e):``}
  `}function pr(e){let t=e.children||[],n=e.academics||new Map;return`
    <article class="card wide">
      <div class="card-heading">
        <div>
          <span class="card-label">Seguimiento</span>
          <h2>Avance, calificaciones y tareas</h2>
        </div>
        <span class="pill">Solo lectura</span>
      </div>
      <p class="muted"><small>Ves lo que el personal registra para tus hijos. No puedes editar nada desde aquí.</small></p>
      ${t.map(e=>mr(e,n.get(e.id)||{})).join(``)}
    </article>
  `}function mr(e,t){let n=t.stats||{},r=t.progress||[],i=t.grades||[],a=t.attendance||[],o=t.observations||[],s=t.tasks||[],c=t.guidance||{},l=a.reduce((e,t)=>(e[t.status]=(e[t.status]||0)+1,e),{}),u=a.length,d=u?Math.round(((l.present||0)+(l.late||0))*100/u):null,f=r.filter(e=>e.status===`completed`||e.status===`mastered`).length,p=r.filter(e=>e.status===`in_progress`).length,m=s.filter(e=>!e.submission||e.submission.status===`pending`),h=Array.isArray(c.interests)?c.interests:[],g=Array.isArray(c.aptitudes)?c.aptitudes:[],_=Array.isArray(c.strengths)?c.strengths:[],v=Array.isArray(c.career_suggestions)?c.career_suggestions.map(e=>typeof e==`string`?e:e?.name).filter(Boolean):[],y=h.length||g.length||_.length||v.length||c.career_choice,b=e=>e.submission?{pending:`Pendiente`,submitted:`Entregada`,late:`Entregada tarde`}[e.submission.status]||`Pendiente`:`Sin registrar`,x=e=>({present:`Asistencia`,late:`Retardo`,excused:`Justificado`,absent:`Falta`})[e]||e;return`
    <section class="guardian-child">
      <div class="guardian-child-head">
        <div>
          <h3>${V(e.full_name)}</h3>
          <small>${V(e.student_code)} · ${V(e.group_name)}</small>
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
                    <strong>${V(e.unit_title)}</strong>
                    <small>${V(e.subject_name||`Materia`)} · ${V(Oe[e.status]||e.status)}${e.best_accuracy==null?``:` · ${Math.round(e.best_accuracy)}%`}</small>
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
                    <strong>${V(e.assessment_name)}</strong>
                    <small>${V(e.subject_name||`Materia`)}${e.assessment_date?` · ${V(J(e.assessment_date))}`:``}</small>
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
              ${Object.entries(l).map(([e,t])=>`<span class="hero-chip">${V(x(e))}: ${t}</span>`).join(``)}
            </div>
            <ul class="data-list compact">
              ${a.slice(0,6).map(e=>`
                <li>
                  <div>
                    <strong>${e.session_date?V(J(e.session_date)):`Sesión`}</strong>
                    <small>${V(e.topic||`Sin tema registrado`)}${e.minutes_late?` · ${e.minutes_late} min tarde`:``}</small>
                  </div>
                  <span class="pill ${e.status===`absent`?`pill-amber`:``}">${V(x(e.status))}</span>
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
                    <strong>${V(e.title)}</strong>
                    <small>${V(e.subject_name||`Materia`)}${e.due_at?` · entrega ${V(J(String(e.due_at).slice(0,10)))}`:``}</small>
                  </div>
                  <span class="pill ${e.submission?.status===`submitted`?`success`:e.submission?.status===`late`?`pill-amber`:``}">${V(b(e))}${e.submission?.score==null?``:` · ${e.submission.score}/${e.max_score??`—`}`}</span>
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
                    <strong>${V(e.category||`Observación`)}</strong>
                    <small>${V(J(String(e.created_at).slice(0,10)))}</small>
                    <p>${V(e.body)}</p>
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
            ${c.career_choice?`<p><strong>Carrera de interés:</strong> ${V(c.career_choice)}</p>`:``}
            ${h.length?`<p><strong>Intereses:</strong> ${h.map(e=>V(e)).join(` · `)}</p>`:``}
            ${g.length?`<p><strong>Aptitudes:</strong> ${g.map(e=>V(e)).join(` · `)}</p>`:``}
            ${_.length?`<p><strong>Fortalezas:</strong> ${_.map(e=>V(e)).join(` · `)}</p>`:``}
            ${v.length?`<p><strong>Carreras sugeridas:</strong> ${v.slice(0,6).map(e=>V(e)).join(` · `)}</p>`:``}
          `:`<p class="empty-state">El alumno todavía no ha completado los test de orientación.</p>`}
        </div>
      </div>
    </section>
  `}function hr(e){let t=e.billingByStudent||new Map,n=e.billingStatusByStudent||new Map;return`
    <article class="card wide">
      <div class="card-heading">
        <div>
          <span class="card-label">Cuentas</span>
          <h2>Plan y pagos de tus hijos</h2>
        </div>
        <span class="pill">Solo lectura</span>
      </div>
      ${e.children.map(r=>{let i=t.get(r.id)||{},a=n.get(r.id)||{},o=i.plan||a.plan||`mensual`,s=xn(r.id,e.payments),c=Sn(r.id,e.payments),l=bn(r.id,e.payments).slice().sort((e,t)=>String(t.paid_at).localeCompare(String(e.paid_at))).slice(0,3),u=a.period_start?{start:a.period_start,end:a.period_end}:Cn(o),d=a.balance==null?null:Number(a.balance),f=d==null?`is-none`:d>0?`is-debt`:d<0?`is-credit`:`is-even`,p=d==null?`Sin datos`:d>0?`Por pagar`:d<0?`A favor`:`Al corriente`;return`
          <div class="guardian-pay">
            <div class="guardian-pay-head">
              <div>
                <strong>${V(r.full_name)}</strong>
                <small>${V(r.student_code)}</small>
              </div>
              <div class="pay-cells">
                <span class="pill">${V(vn[o]||o)}${i.fee?` · ${X(i.fee)}`:``}</span>
                ${a.status?`<span class="pill ${a.status===`al corriente`||a.status===`beca`?`success`:`pill-amber`}">${V(Tn(a.status))}</span>`:``}
                <span class="pill ${s>0?`success`:``}">Pagado: ${X(s)}</span>
                ${c?`<span class="pill">Último pago: ${V(J(String(c.paid_at).slice(0,10)))}</span>`:`<span class="pill">Sin pagos registrados</span>`}
              </div>
            </div>
            <p class="muted pay-card-period"><small>📆 Periodo: ${u&&u.start?`${V(J(u.start))} – ${V(J(u.end))}`:`Sin periodo definido`}</small></p>
            <div class="pay-balance pay-balance-compact ${f}">
              <div>
                <span class="card-label">Saldo del periodo</span>
                <strong>${d==null?`—`:X(Math.abs(d))}</strong>
              </div>
              <span class="pay-balance-tag">${p}</span>
            </div>
            <p class="muted"><small>Total histórico registrado: ${X(s)} · Los pagos anulados no se contabilizan.</small></p>
            ${l.length?`
              <ul class="data-list">
                ${l.map(e=>`
                  <li>
                    <div>
                      <strong>${X(e.amount)}${e.receipt_no?` · ${V(e.receipt_no)}`:``}</strong>
                      <small>${V(J(String(e.paid_at).slice(0,10)))} · ${V(yn[e.method]||e.method)}${e.period_start?` · ${V(J(e.period_start))}–${V(J(e.period_end))}`:``}${e.status===`voided`?` · Anulado`:``}</small>
                    </div>
                    <div class="pay-history-actions">
                      <span class="pill ${e.status===`voided`?`pill-amber`:`success`}">${V(wn(e.status))}</span>
                      <button class="btn ghost" data-receipt-payment="${V(e.id)}" aria-label="Descargar recibo ${V(e.receipt_no||e.id)}">Recibo</button>
                    </div>
                  </li>
                `).join(``)}
              </ul>
            `:``}
            ${i.notes?`<p class="muted"><small>📝 ${V(i.notes)}</small></p>`:``}
            <p class="muted"><small>¿Algo no cuadra? Escribe a la institución para revisar tu estado de cuenta.</small></p>
          </div>
        `}).join(``)}
    </article>
  `}function gr(e){return z.dashboardError?`
      <article class="card wide">
        <span class="card-label">Panel</span>
        <h2>No se pudo cargar</h2>
        <p>${V(z.dashboardError)}</p>
      </article>
    `:z.dashboard?z.dashboard.kind===`admin`?Lt(z.dashboard):z.dashboard.kind===`teacher`?Qt(z.dashboard):z.dashboard.kind===`guardian`?fr(z.dashboard):Yn(z.dashboard):`
      <article class="card wide">
        <span class="card-label">Panel</span>
        <h2>Cargando datos…</h2>
        <p>Estamos consultando tu grupo y tu avance.</p>
      </article>
    `}function _r(e){if(e.role===`admin`||e.role===`teacher`)return Qt(z.dashboard);if(e.role===`student`)return`
      <div class="shell">
        ${W()}
        <main id="main-content" tabindex="-1" class="dashboard">
          ${Qe()}
          <div class="dashboard-data dashboard-data-solo">
            ${gr(e)}
          </div>
          <div class="row end">
            <button class="btn ghost" id="logout-btn">Cerrar sesión</button>
          </div>
        </main>
        ${$e()}
      </div>
    `;let t=Ee[e.role]||`Usuario`,n=e.full_name||e.username||e.email||`Sin nombre`,r=e.username?`@${e.username}`:e.email||`Sin identificador`;return`
    <div class="shell">
      ${W()}
      <main id="main-content" tabindex="-1" class="dashboard">
        <section class="welcome">
          <div>
            <span class="kicker">Sesión activa</span>
            <h1>Hola, ${V(n.split(` `)[0])}</h1>
            <p class="muted">${V(De[e.role]||`Tu cuenta está conectada.`)}</p>
          </div>
          <div class="identity">
            <span class="avatar">${V(n.slice(0,1).toUpperCase())}</span>
            <div>
              <strong>${V(n)}</strong>
              <small>${V(t)} · ${V(r)}</small>
            </div>
          </div>
        </section>

        ${Qe()}

        <div class="grid">
          <article class="card">
            <span class="card-label">Conexión</span>
            <h2>Supabase conectado</h2>
            <p>La sesión y el perfil se cargaron desde la base. Entorno: <strong>${V(i)}</strong>.</p>
            <span class="pill success">Operativo</span>
          </article>

          <article class="card">
            <span class="card-label">Rol</span>
            <h2>${V(t)}</h2>
            <p>${V(De[e.role]||``)}</p>
            <span class="pill">${V(e.role)}</span>
          </article>
        </div>

        <div class="dashboard-data">
          ${gr(e)}
        </div>

        <div class="row end">
          <button class="btn ghost" id="logout-btn">Cerrar sesión</button>
        </div>
      </main>
      ${$e()}
    </div>
  `}function vr({total:e,page:t,target:n,pageSize:r=Me}){let i=Math.max(1,Math.ceil(e/r)),a=Math.min(Math.max(1,t),i),o=e?(a-1)*r+1:0,s=Math.min(a*r,e);return`
    <div class="pagination" aria-label="Paginación">
      <span>Mostrando ${s-o+1} de ${e} · filas ${o}–${s}</span>
      <div class="row">
        <button class="btn-mini" data-pagination="${V(n)}" data-page="${a-1}" ${a<=1?`disabled`:``} aria-label="Página anterior">← Anterior</button>
        <span aria-live="polite">Página ${a} de ${i}</span>
        <button class="btn-mini" data-pagination="${V(n)}" data-page="${a+1}" ${a>=i?`disabled`:``} aria-label="Página siguiente">Siguiente →</button>
      </div>
    </div>
  `}function Q(e){return V(e).replaceAll(`
`,`<br>`)}function yr(e){return Oe[e?.status]||`Sin empezar`}function br(e,t){return t?e===t.correct_index?`correct`:e===t.selected_index&&!t.is_correct?`incorrect`:``:``}function xr(e,t,n){let r=Array.isArray(e.options)?e.options:[],i=n.exerciseKey?`data-answer-kind="exercise" data-answer-key="${V(n.exerciseKey)}"`:`data-answer-kind="quiz" data-answer-part="${V(n.part)}" data-answer-key="${V(n.questionKey)}"`,a=n.exerciseKey?`exercise:${n.exerciseKey}`:`quiz:${n.part}:${n.questionKey}`,o=n.disabled||!!z.unitView?.preview;return`
    <article class="card wide question-card">
      <span class="card-label">${V(n.title||`Pregunta`)}</span>
      <h2>${V(e.prompt||`Pregunta`)}</h2>
      <div class="options">
        ${r.map((e,n)=>`
          <button class="option-btn ${br(n,t)}"
            ${i}
            data-answer-index="${n}"
            ${o?`disabled`:``}>
            ${V(e)}
          </button>
        `).join(``)}
      </div>
      ${t?`
        <div class="answer-box ${t.is_correct?`correct`:`incorrect`}">
          <strong>${t.is_correct?`Correcto`:`Todavía no`}</strong>
          ${t.explanation?`<p>${V(t.explanation)}</p>`:``}
          <div class="answer-foot">
            <small>Intento ${t.attempt_no||1}</small>
            <button class="btn-mini" data-retry-question="${V(a)}">↺ Reintentar</button>
          </div>
        </div>
      `:``}
    </article>
  `}function Sr(e,t){let n=String(e.key||``);return e.type===`exercise`?xr(e,t[`exercise:${n}`],{title:`Ejercicio`,exerciseKey:n}):`
    <article class="card wide unit-section">
      <span class="card-label">${e.type===`example`?`Ejemplo`:`Lección`}</span>
      <h2>${V(e.title||`Sección`)}</h2>
      <p class="unit-body">${Q(e.body||``)}</p>
    </article>
  `}function Cr(e,t){let n=String(e.key||``),r=!!t,i=!!z.unitView?.preview;return`
    <article class="card wide question-card">
      <span class="card-label">Ejercicio ${V(n.replace(`ej-`,``))}</span>
      <h2>${V(e.prompt||`Ejercicio`)}</h2>
      ${e.figure?`<div class="figure">${V(e.figure)}</div>`:``}
      <button class="btn ghost reveal-btn" data-reveal="${V(n)}">Ver respuesta</button>
      <div class="flashcard-answer hidden" data-flashcard-answer="${V(n)}">
        <p class="unit-body"><strong>Respuesta:</strong> ${V(e.answer||``)}</p>
        ${(e.steps||[]).length?`
          <ol class="steps">
            ${e.steps.map(e=>`<li>${V(e)}</li>`).join(``)}
          </ol>
        `:``}
        ${(e.acceptedAnswers||[]).length?`
          <p class="muted"><small>También vale: ${e.acceptedAnswers.map(V).join(` · `)}</small></p>
        `:``}
        ${i?``:`
          <div class="row">
            <button class="btn primary" data-answer-kind="flashcard"
              data-answer-key="${V(n)}" data-answer-text="${V(e.answer)}"
              ${r?`disabled`:``}>Lo acerté</button>
            <button class="btn ghost" data-answer-kind="flashcard"
              data-answer-key="${V(n)}" data-answer-text="x"
              ${r?`disabled`:``}>Todavía no</button>
          </div>
        `}
      </div>
      ${t?`
        <div class="answer-box ${t.is_correct?`correct`:`incorrect`}">
          <strong>${t.is_correct?`Correcto`:`Todavía no`}</strong>
          ${t.explanation?`<p>${V(t.explanation)}</p>`:``}
          <small>Intento ${t.attempt_no||1}</small>
        </div>
      `:``}
    </article>
  `}function wr(e,t,n){return`
    <div class="unit-ref-head">
      <span class="unit-ref-icon" aria-hidden="true">${e}</span>
      <div>
        <span class="card-label">${V(t)}</span>
        <h2>${V(n)}</h2>
      </div>
    </div>
  `}function Tr(e){let t=Array.isArray(e.theory)?e.theory:[],n=Array.isArray(e.guides)?e.guides:[],r=Array.isArray(e.examples)?e.examples:[],i=Array.isArray(e.commonMistakes)?e.commonMistakes:[],a=Array.isArray(e.exercises)?e.exercises:[],o=e.chapter&&typeof e.chapter==`object`?e.chapter:null,s=e.unit?.hook||``,c=e.unit?.truco||``,l=[],u=o?.intro,d=o?.llave;(s||u||d)&&l.push({id:`unit-empezar`,icon:`💡`,label:`Para empezar`,title:u?.t||`Antes de empezar`,html:`
        ${s?`
          <div class="unit-intro-panel">
            <p class="unit-intro-text">${Q(s)}</p>
            ${u?.items?.length?`
              <div class="unit-intro-items">
                ${u.items.map(e=>`<span class="pill info">${V(String(e))}</span>`).join(``)}
              </div>
            `:``}
          </div>
        `:``}
        ${!s&&u?.p1?`<p class="unit-body">${Q(u.p1)}</p>`:``}
        ${!s&&u?.p2?`<p class="unit-body">${Q(u.p2)}</p>`:``}
        ${!s&&u?.items?.length?`
          <ul class="steps">
            ${u.items.map(e=>`<li>${V(String(e))}</li>`).join(``)}
          </ul>
        `:``}
        ${d?`
          <div class="unit-key-question">
            <span class="unit-key-prompt">${V(d.p||`Pregunta clave`)}</span>
            <p class="unit-key-q">“${V(d.q||``)}”</p>
            ${d.nota?`<p class="unit-key-note">${V(d.nota)}</p>`:``}
          </div>
        `:``}
      `});let f=o?.bloques||[];(t.length||f.length)&&l.push({id:`unit-teoria`,icon:`📘`,label:`Aprende paso a paso`,title:`Teoría esencial`,html:`
        ${t.length?`
          <div class="unit-theory-grid">
            ${t.map((e,t)=>{let n=typeof e==`string`?{title:`Idea ${t+1}`,body:e}:{title:e.title||`Idea ${t+1}`,body:e.body||e.text||``};return`
                <article class="unit-paso-card">
                  <span class="unit-paso-label mono">PASO ${String(t+1).padStart(2,`0`)}</span>
                  <h3>${V(n.title)}</h3>
                  <p>${Q(n.body)}</p>
                </article>
              `}).join(``)}
          </div>
        `:``}
        ${f.map(e=>`
          <div class="unit-block-sub">
            <h3 class="unit-sub-title">${V(e.nombre||`Bloque`)}</h3>
            ${e.intro?`<p class="unit-body">${Q(e.intro)}</p>`:``}
            <div class="unit-block-cards">
              ${(e.cards||[]).map(e=>`
                <article class="unit-block-card">
                  <div class="unit-block-card-head">
                    ${e.emoji?`<span class="unit-card-emoji" aria-hidden="true">${V(e.emoji)}</span>`:``}
                    <div>
                      <h4>${V(e.titulo||e.title||``)}</h4>
                      ${e.color?`<span class="muted"><small>${V(e.color)}</small></span>`:``}
                    </div>
                  </div>
                  ${e.hace||e.description?`<p>${Q(e.hace||e.description)}</p>`:``}
                  ${e.pista||e.hint?`<p class="unit-card-hint">${V(e.pista||e.hint)}</p>`:``}
                  ${e.muestra?`
                    <p class="unit-card-muestra">${V(e.muestra)}</p>
                  `:``}
                  ${(e.ejemplos||[]).length?`
                    <ul class="unit-card-ejemplos">
                      ${e.ejemplos.map(e=>`<li>✓ ${V(String(e))}</li>`).join(``)}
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
              <div class="unit-map-title">${V(e.t||`Mapa`)}</div>
              <div class="unit-map-nodes">
                ${(e.r||[]).map(e=>{let t=Array.isArray(e)?e[0]:String(e),n=Array.isArray(e)?e[1]:``;return`
                    <div class="unit-map-node">
                      <span class="unit-map-q">${V(String(t))}</span>
                      <span class="unit-map-arrow" aria-hidden="true">→</span>
                      <span class="unit-map-a">${V(String(n))}</span>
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
                <strong>${V(e.prompt||`Ejemplo`)}</strong>
              </div>
              <div class="unit-example-body">
                <ol class="unit-example-steps">
                  ${(e.steps||[]).map(e=>`<li>${V(String(e))}</li>`).join(``)}
                </ol>
                ${e.result?`
                  <div class="unit-example-result">✓ ${V(e.result)}</div>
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
              <thead><tr>${(e.title||[]).map(e=>`<th>${V(String(e))}</th>`).join(``)}</tr></thead>
              <tbody>
                ${(e.rows||[]).map(e=>`
                  <tr>${(e||[]).map((e,t)=>`<td class="${t===0?`strong-cell`:``}">${V(String(e))}</td>`).join(``)}</tr>
                `).join(``)}
              </tbody>
            </table>
          </div>
        `).join(``)}
        ${(m?.formula||[]).length?`
          <div class="unit-card-pills" style="margin-top:12px">
            ${m.formula.map(e=>`<span class="pill info">${V(String(e))}</span>`).join(``)}
          </div>
        `:``}
        ${(m?.ojo||[]).length?`
          <div class="unit-ojos-grid">
            ${m.ojo.map(e=>`
              <article class="unit-ojo-card">
                <strong>${V(e.f||``)}</strong>
                <p>${V(e.ej||``)}</p>
              </article>
            `).join(``)}
          </div>
        `:``}
      `}),(n.length||a.length)&&l.push({id:`unit-practica`,icon:`✍️`,label:`Aplica lo aprendido`,title:`Práctica guiada`,html:`
        ${n.length?`
          <ul class="unit-guides-grid">
            ${n.map(e=>`
              <li><span aria-hidden="true">📋</span> ${V(typeof e==`string`?e:e.body||e.text||``)}</li>
            `).join(``)}
          </ul>
        `:``}
        ${a.map(e=>Cr(e,z.unitResults[`exercise:${e.key}`])).join(``)}
      `}),i.length&&l.push({id:`unit-errores`,icon:`⚠️`,label:`Antes de terminar`,title:`Errores comunes que debes evitar`,html:`
        <div class="unit-mistake-grid">
          ${i.map(e=>`
            <article class="unit-mistake-card">
              <h3>${V(e.title||`Cuidado`)}</h3>
              <p>${Q(e.detail||``)}</p>
            </article>
          `).join(``)}
        </div>
      `}),l}function Er(e,t){let n=Array.isArray(e.quiz)?e.quiz:[],r=e.reto&&typeof e.reto==`object`?e.reto:null;return[`capitulo`,`tipo`,`reto`].map(e=>{let i=ke[e]||`Quiz`,a=e===`reto`?r?[r]:[]:n.filter(t=>(t.part||`tipo`)===e);return a.length?`
      <div class="unit-quiz-part">
        <h3 class="unit-sub-title">${V(i)}</h3>
        <div class="unit-content-grid">
          ${a.map(n=>{let r=String(n.key||``);return xr(n,t[`quiz:${e}:${r}`],{title:i,part:e,questionKey:r})}).join(``)}
        </div>
      </div>
    `:``}).join(``)}function Dr(e){if(!e)return``;if(e.loading)return`
      <div class="shell">
        ${W()}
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
    `;let t=e.assignment||{},n=e.unit||{},r=e.version?.content||{},i=!!e.preview,a=Array.isArray(r.sections)&&r.sections.length>0,o=e.progress,s=o?.status===`completed`||o?.status===`mastered`,c=Array.isArray(r.unit?.objective)?r.unit.objective[0]:r.unit?.objective||``,l=n?.estimated_minutes||r.unit?.estimatedMinutes,u=n?.subject_name||r.unit?.subjectKey||`Materia`,d=Wn(u),f=yr(o),p=String(n?.title||u||`U`).trim().slice(0,1).toUpperCase(),m=!e.requirements||e.requirements.can_complete,h=e.quizPolicy?.max_attempts,g=h===0?`sin límite de intentos`:Number.isInteger(h)&&h>0?`${h} intentos por pregunta`:``,_=Array.isArray(r.theory)?r.theory:[],v=Array.isArray(r.guides)?r.guides:[],y=Array.isArray(r.examples)?r.examples:[],b=Array.isArray(r.commonMistakes)?r.commonMistakes:[],x=Array.isArray(r.exercises)?r.exercises:[],S=Array.isArray(r.quiz)?r.quiz:[],C=Array.isArray(r.chapter?.bloques)?r.chapter.bloques.length:0,w=a?r.sections.length:+!!r.unit?.hook+_.length+ +!!r.unit?.truco+v.length+y.length+b.length+C,T=S.length+ +!!r.reto,E=a?r.sections.filter(e=>e.type===`exercise`).length:x.length,D=a||w>0||E>0,O=a?[{id:`unit-contenido`,icon:`📘`,label:`Contenido`,title:`Aprende paso a paso`,html:`<div class="unit-content-grid">${r.sections.map(e=>Sr(e,z.unitResults)).join(``)}</div>`}]:Tr(r),k=O.length?O[0].id:T>0?`unit-evaluacion`:``,A=[];t.instructions&&A.push([`unit-indicaciones`,`Indicaciones`]);for(let e of O)A.push([e.id,e.label]);return T>0&&A.push([`unit-evaluacion`,`Evaluación`]),e.requirements&&A.push([`unit-requisitos`,`Requisitos`]),`
    <div class="shell">
      ${W()}
      <main id="main-content" tabindex="-1" class="dashboard unit-page">
        <div class="unit-topbar">
          <button class="btn ghost" id="back-btn" type="button">${i?`← Volver a materias`:`← Volver a mis unidades`}</button>
          <span class="unit-topbar-note">${V(u)}${l?` · ${V(String(l))} min`:``}</span>
        </div>

        <header class="unit-hero" style="--unit-accent:${d}">
          <div class="unit-hero-grid">
            <div class="unit-hero-copy">
              <div class="unit-hero-badges">
                ${i?`<span class="pill violet">👁 Vista previa · solo lectura</span>`:`<span class="pill ${s?`success`:o?.status===`in_progress`?`pill-blue`:``}">${V(f)}</span>`}
                ${l?`<span class="pill">⏱ ${V(String(l))} min</span>`:``}
                ${e.version?.version?`<span class="pill">Versión ${V(String(e.version.version))}</span>`:``}
              </div>
              <span class="kicker">${V(u)} · ${i?`Vista previa del profesor`:`Unidad activa`}</span>
              <h1>${V(n?.title||`Unidad`)}</h1>
              <p class="unit-hero-objective">${V(c||`Contenido de la unidad.`)}</p>
              <div class="unit-hero-chips">
                ${w?`<span class="hero-chip">📚 ${w} ${w===1?`bloque`:`bloques`}</span>`:``}
                ${E?`<span class="hero-chip">✍️ ${E} ${E===1?`ejercicio`:`ejercicios`}</span>`:``}
                ${T?`<span class="hero-chip">🎯 ${T} ${T===1?`pregunta`:`preguntas`}</span>`:``}
              </div>
            </div>
            <div class="unit-hero-aside">
              <span class="unit-hero-avatar" aria-hidden="true">${V(p)}</span>
              <div class="unit-hero-progress">
                <span class="card-label">${i?`Modo de vista previa`:`Tu avance`}</span>
                <strong>${i?`Así lo ve el alumno`:V(f)}</strong>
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

        ${Qe()}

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
                <section class="unit-block unit-ref-section" id="${V(e.id)}">
                  ${wr(e.icon,e.label,e.title)}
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
                <div class="unit-content-grid">${Er(r,z.unitResults)}</div>
                ${g?`<p class="hint">Política de intentos: ${V(g)}.</p>`:``}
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
                <p>${V(e.requirements.message)}</p>
                <small class="muted">Mínimo ${V(String(e.requirements.rules?.min_exercises_pct??60))} % de ejercicios y ${V(String(e.requirements.rules?.min_quiz_accuracy??70))} % de precisión en el quiz.</small>
              </section>
            `:``}
          </div>

          <aside class="unit-index" aria-label="Índice de la unidad">
            <span class="card-label">Índice de la unidad</span>
            <nav class="unit-index-nav">
              ${A.map(([e,t],n)=>`
                <button type="button" data-unit-scroll="${e}">
                  <span class="unit-index-num">${n+1}</span>
                  ${V(t)}
                </button>
              `).join(``)}
            </nav>
            <div class="unit-index-status">
              <div class="unit-index-row"><span>Estado</span><strong>${i?`Vista previa`:V(f)}</strong></div>
              ${E?`<div class="unit-index-row"><span>Práctica</span><strong>${E}</strong></div>`:``}
              ${T?`<div class="unit-index-row"><span>Preguntas</span><strong>${T}</strong></div>`:``}
              ${l?`<div class="unit-index-row"><span>Duración</span><strong>${V(String(l))} min</strong></div>`:``}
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
  `}function Or(){B.innerHTML=Dr(z.unitView);let e=B.querySelector(`#back-btn`);e&&e.addEventListener(`click`,kr),B.querySelectorAll(`[data-unit-back]`).forEach(e=>{e.addEventListener(`click`,kr)}),B.querySelectorAll(`[data-unit-scroll]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=B.querySelector(`#${e.dataset.unitScroll}`);t&&t.scrollIntoView({behavior:`smooth`,block:`start`})})});let t=B.querySelector(`#complete-unit-btn`);t&&t.addEventListener(`click`,Pr),B.querySelectorAll(`[data-answer-key]`).forEach(e=>{e.addEventListener(`click`,Nr)}),B.querySelectorAll(`[data-retry-question]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.retryQuestion;t&&(delete z.unitResults[t],Or())})}),B.querySelectorAll(`[data-reveal]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.reveal,n=B.querySelector(`[data-flashcard-answer="${t}"]`);n&&(n.classList.toggle(`hidden`),e.textContent=n.classList.contains(`hidden`)?`Ver respuesta`:`Ocultar respuesta`)})}),nt()}function kr(){z.view=`dashboard`,z.unitView=null,z.unitResults={},z.error=``,z.notice=``,$(),K(z.profile)}async function Ar(e){let n=(z.dashboard?.units||[]).find(t=>t.id===e);if(n){z.view=`unit`,z.unitResults={},z.error=``,z.notice=``,z.unitView={assignment:n,unit:n.unit,version:null,progress:n.progress,requirements:null,quizPolicy:null,loading:!0},Or();try{let[e,r,i,a]=await Promise.all([t.from(`unit_versions`).select(`content,version`).eq(`id`,n.unit_version_id).maybeSingle(),t.rpc(`app_start_unit`,{p_assignment_id:n.id}),t.rpc(`app_unit_requirements`,{p_assignment_id:n.id}),t.rpc(`app_quiz_policy`)]);if(q(e.error),q(r.error),q(i.error),q(a.error),z.view!==`unit`||z.unitView?.assignment.id!==n.id)return;z.unitView={assignment:n,unit:n.unit,version:e.data,progress:r.data||n.progress,requirements:i.data,quizPolicy:a.data,loading:!1}}catch(e){if(z.view!==`unit`||z.unitView?.assignment.id!==n.id)return;console.error(`open_unit_error`,e?.message||e),H(`No se pudo abrir la unidad. ${e?.message||``}`.trim()),z.unitView={...z.unitView,loading:!1}}Or()}}async function jr(e,n){if(e&&n){z.view=`unit`,z.unitResults={},z.error=``,z.notice=``,z.unitView={preview:!0,assignment:{id:`preview:${e}`,instructions:``},unit:{id:e,title:`Unidad`},version:null,progress:null,requirements:null,quizPolicy:null,loading:!0},Or();try{let[r,i]=await Promise.all([t.from(`unit_versions`).select(`content,version`).eq(`id`,n).maybeSingle(),t.from(`units`).select(`id,title,subject_id,estimated_minutes`).eq(`id`,e).maybeSingle()]);if(q(r.error),q(i.error),z.view!==`unit`||!z.unitView?.preview)return;let a=i.data||{id:e,title:`Unidad`},o=(z.dashboard?.subjects||[]).find(e=>e.id===a.subject_id);z.unitView={preview:!0,assignment:z.unitView.assignment,unit:{...a,subject_name:o?.name||`Materia`},version:r.data,progress:null,requirements:null,quizPolicy:null,loading:!1}}catch(e){if(z.view!==`unit`||!z.unitView?.preview)return;console.error(`unit_preview_error`,e?.message||e),H(`No se pudo abrir la vista previa. ${e?.message||``}`.trim()),z.unitView={...z.unitView,loading:!1}}Or()}}async function Mr(){let e=z.unitView;if(!e||e.loading)return;let{data:n,error:r}=await t.rpc(`app_unit_requirements`,{p_assignment_id:e.assignment.id});r||z.view===`unit`&&z.unitView?.assignment.id===e.assignment.id&&(z.unitView={...z.unitView,requirements:n},Or())}async function Nr(e){let n=e.currentTarget,r=z.unitView;if(!r||r.loading||n.disabled||r.preview)return;let i=n.dataset.answerKind,a=n.dataset.answerKey,o=n.dataset.answerPart||`reto`,s=i===`exercise`||i===`flashcard`?`exercise:${a}`:`quiz:${o}:${a}`;if(!a)return;if(i===`flashcard`){z.error=``,z.notice=``,n.disabled=!0;try{let{data:e,error:i}=await t.rpc(`app_record_exercise_attempt`,{p_assignment_id:r.assignment.id,p_exercise_key:a,p_answer:{text:n.dataset.answerText||`x`},p_duration_ms:null});if(i)throw i;if(z.view!==`unit`||z.unitView?.assignment.id!==r.assignment.id)return;z.unitResults[s]=e,e.progress&&(z.unitView.progress=e.progress)}catch{if(z.view!==`unit`||z.unitView?.assignment.id!==r.assignment.id)return;H(`No se pudo guardar tu respuesta. Revisa la conexión e intenta de nuevo.`)}Or();return}let c=Number(n.dataset.answerIndex);if(!Number.isNaN(c)){z.error=``,z.notice=``,n.disabled=!0;try{let{data:e,error:n}=i===`exercise`?await t.rpc(`app_record_exercise_attempt`,{p_assignment_id:r.assignment.id,p_exercise_key:a,p_answer:{index:c},p_duration_ms:null}):await t.rpc(`app_submit_quiz_answer`,{p_assignment_id:r.assignment.id,p_part:o,p_question_key:a,p_selected_index:c});if(n)throw n;if(z.view!==`unit`||z.unitView?.assignment.id!==r.assignment.id)return;z.unitResults[s]={...e,selected_index:c},e.progress&&(z.unitView.progress=e.progress)}catch{if(z.view!==`unit`||z.unitView?.assignment.id!==r.assignment.id)return;H(`No se pudo guardar tu respuesta. Revisa la conexión e intenta de nuevo.`)}Or(),Mr()}}async function Pr(){let e=z.unitView;if(!e||e.loading||e.preview)return;let n=B.querySelector(`#complete-unit-btn`);n&&(n.disabled=!0,n.textContent=`Guardando…`),z.error=``,z.notice=``;let{data:r,error:i}=await t.rpc(`app_complete_unit`,{p_assignment_id:e.assignment.id});i?(H(i.message||`No se pudo completar la unidad. Revisa la conexión e intenta de nuevo.`),Or()):z.view===`unit`&&z.unitView?.assignment.id===e.assignment.id&&(z.unitView.progress=r,U(`Unidad marcada como completada.`),Or())}function Fr(e,t){let n=(z.dashboard?.groups||[]).find(t=>t.id===e),r=new Set((t?.overrides||[]).filter(e=>e.status===`closed`).map(e=>e.student_id));return(n?.students||[]).map(e=>({id:e.id,full_name:e.full_name||`Alumno sin nombre`,student_code:e.student_code||``,selected:!r.has(e.id)}))}function Ir({mode:e,unitId:t,versionId:n,groupId:r,assignmentId:i=null}){let a=z.dashboard,o=i?(a?.assignments||[]).find(e=>e.id===i):null,s=r||o?.group_id,c=t||o?.unit_id,l=n||o?.unit_version_id,u=(a?.groups||[]).find(e=>e.id===s);if(!u||!c){H(`No se pudo identificar la unidad o el grupo.`);return}let d=(a?.publishedUnits||[]).find(e=>e.id===c),f=Fr(s,o);z.unitAssign={mode:e,unitId:c,versionId:l||mn(a,c),groupId:s,assignmentId:i,unitTitle:d?.title||`Unidad`,groupName:u.name,students:f,closesAt:o?.closes_at?String(o.closes_at).slice(0,10):``,saving:!1,escHandler:null},zr()}function Lr(){let e=z.unitAssign;if(!e)return``;let t=e.students.filter(e=>e.selected).length,n=t===e.students.length,r=t===0;return`
    <div class="unit-assign-overlay" data-unit-assign-overlay>
      <section class="unit-assign-dialog" role="dialog" aria-modal="true" aria-labelledby="unit-assign-title">
        <button type="button" class="ficha-close" data-unit-assign-close aria-label="Cerrar">✕</button>

        <header class="unit-assign-head">
          <span class="card-label">${e.mode===`activate`?`Activar unidad`:`Alumnos de la unidad`}</span>
          <h2 id="unit-assign-title">${V(e.unitTitle)}</h2>
          <p class="muted">${V(e.groupName)} · elige a qué alumnos se activa esta unidad.</p>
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
                <input type="checkbox" data-unit-assign-student="${V(e.id)}" ${e.selected?`checked`:``}>
                <span class="unit-assign-avatar" aria-hidden="true">${V((e.full_name||`A`).trim().slice(0,1).toUpperCase())}</span>
                <span class="unit-assign-name">
                  <strong>${V(e.full_name)}</strong>
                  <small>${V(e.student_code||`Sin matrícula`)}</small>
                </span>
                <span class="unit-assign-state">${e.selected?`Incluido`:`Excluido`}</span>
              </label>
            `).join(``)}
          </div>
        `:`<p class="ficha-empty">Este grupo todavía no tiene alumnos.</p>`}

        <label class="field unit-assign-date">
          <span>Fecha de cierre (opcional)</span>
          <input type="date" data-unit-assign-closes value="${V(e.closesAt)}">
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
  `}function Rr(){let e=document.querySelector(`[data-unit-assign-overlay]`),t=z.unitAssign;if(!e||!t)return;let n=()=>Br();e.querySelectorAll(`[data-unit-assign-close]`).forEach(e=>{e.addEventListener(`click`,n)}),e.addEventListener(`click`,t=>{t.target===e&&n()}),t.escHandler=Ze(e,n),e.querySelectorAll(`[data-unit-assign-student]`).forEach(e=>{e.addEventListener(`change`,()=>{let n=t.students.find(t=>t.id===e.dataset.unitAssignStudent);n&&(n.selected=e.checked),zr()})}),e.querySelector(`[data-unit-assign-all]`)?.addEventListener(`click`,()=>{t.students.forEach(e=>{e.selected=!0}),zr()}),e.querySelector(`[data-unit-assign-none]`)?.addEventListener(`click`,()=>{t.students.forEach(e=>{e.selected=!1}),zr()});let r=e.querySelector(`[data-unit-assign-closes]`);r&&r.addEventListener(`change`,()=>{t.closesAt=r.value}),e.querySelector(`[data-unit-assign-save]`)?.addEventListener(`click`,e=>{Vr(e.currentTarget)})}function zr(){document.querySelectorAll(`[data-unit-assign-overlay]`).forEach(e=>e.remove()),z.unitAssign?.escHandler&&(z.unitAssign.escHandler(),z.unitAssign.escHandler=null);let e=Lr();e?(document.body.insertAdjacentHTML(`beforeend`,e),document.body.classList.add(`unit-assign-open`),Rr(),requestAnimationFrame(()=>{document.querySelector(`[data-unit-assign-close]`)?.focus()})):document.body.classList.remove(`unit-assign-open`)}function Br(){z.unitAssign?.escHandler&&z.unitAssign.escHandler(),z.unitAssign=null,document.querySelectorAll(`[data-unit-assign-overlay]`).forEach(e=>e.remove()),document.body.classList.remove(`unit-assign-open`)}async function Vr(e){let n=z.unitAssign;if(!n||n.saving)return;let r=n.students.filter(e=>e.selected);if(!r.length)return;let i=document.querySelector(`[data-unit-assign-error]`),a=()=>{n.saving=!1,e&&(e.disabled=!1,e.textContent=n.mode===`activate`?`Activar para ${r.length} ${r.length===1?`alumno`:`alumnos`}`:`Guardar cambios`)};i&&(i.hidden=!0,i.textContent=``),n.saving=!0,e&&(e.disabled=!0,e.textContent=`Guardando…`);let o=n.closesAt?`${n.closesAt}T23:59:59`:null;try{let e=n.assignmentId;if(n.mode===`activate`){if(!n.versionId)throw Error(`La unidad no tiene una versión publicada.`);let{data:r,error:i}=await t.from(`unit_assignments`).insert({group_id:n.groupId,unit_id:n.unitId,unit_version_id:n.versionId,status:`active`,visible:!0,opens_at:new Date().toISOString(),closes_at:o,created_by:z.profile?.id??null}).select(`id`).single();if(i)throw i;e=r.id}else{let{error:n}=await t.from(`unit_assignments`).update({closes_at:o}).eq(`id`,e);if(n)throw n}let i=n.students.filter(e=>!e.selected);if(i.length){let n=i.map(t=>({assignment_id:e,student_id:t.id,status:`closed`,created_by:z.profile?.id??null})),{error:r}=await t.from(`student_unit_overrides`).upsert(n,{onConflict:`assignment_id,student_id`});if(r)throw r}if(n.mode===`manage`&&r.length){let{error:n}=await t.from(`student_unit_overrides`).update({status:`active`}).eq(`assignment_id`,e).in(`student_id`,r.map(e=>e.id));if(n)throw n}let a=r.length;Br(),U(n.mode===`activate`?`Unidad activada para ${a} ${a===1?`alumno`:`alumnos`}.`:`Alumnos de la unidad actualizados.`),await K(z.profile)}catch(e){a(),i&&(i.hidden=!1,i.textContent=e?.message||`No se pudo guardar la activación.`)}}function Hr(e){let[t,n]=String(e.dataset.activateUnit||``).split(`:`),r=e.dataset.unitGroup||e.closest(`[data-group-id]`)?.dataset.groupId||z.subjectsGroupId;!t||!n||!r||e.disabled?H(`No se pudo identificar la unidad o el grupo.`):(z.error=``,z.notice=``,Ir({mode:`activate`,unitId:t,versionId:n,groupId:r}))}function Ur(e){let t=e.dataset.manageAssignment,n=e.dataset.unitGroup;t&&!e.disabled&&(z.error=``,z.notice=``,Ir({mode:`manage`,assignmentId:t,groupId:n}))}async function Wr(e,n){let r=e.dataset.closeAssignment||e.dataset.reopenAssignment;if(!r||e.disabled)return;let i=n===`active`;z.error=``,z.notice=``,e.disabled=!0,e.textContent=i?`Reabriendo…`:`Cerrando…`;try{let{error:e}=await t.from(`unit_assignments`).update({status:n,...i?{closes_at:null,opens_at:new Date().toISOString()}:{}}).eq(`id`,r);if(e)throw e;U(i?`Unidad reabierta. Los alumnos pueden continuar.`:`Unidad cerrada. El progreso de los alumnos se conserva.`),await K(z.profile)}catch(t){H(t?.message||`No se pudo ${i?`reabrir`:`cerrar`} la unidad.`),e.disabled=!1,e.textContent=i?`Reabrir`:`Cerrar`}}function Gr(e){return Array.isArray(e)?e.filter(Boolean).map(Kr).join(`, `):``}function Kr(e){return typeof e==`string`?e:e&&typeof e==`object`&&e.name?e.name:``}function qr(e){let t=(Array.isArray(e)?e:[]).map(e=>({name:typeof e==`string`?e:e?.name,matches:Array.isArray(e?.matches)?e.matches.map(String):[]})).filter(e=>!!e.name),n={};for(let e of Ve)for(let t of e.tags)n[t]=(n[t]||0)+1;let r=t.map(e=>({...e,weight:e.matches.reduce((e,t)=>e+1/(n[t]||1),0)})).sort((e,t)=>t.weight-e.weight||e.name.localeCompare(t.name)),i=r[0]?.weight||1;return r.map(e=>({name:e.name,matches:e.matches,score:Math.round(e.weight/i*100)}))}function Jr(e){return`<div class="ficha-loading"><span class="spinner" aria-hidden="true"></span><span>${V(e)}</span></div>`}function Yr(e,t,n,r,i){return`
    <div class="ficha-stat ${V(r||``)}">
      <span class="ficha-stat-icon" aria-hidden="true">${e}</span>
      <div class="ficha-stat-copy">
        <strong data-ficha-stat="${V(i)}">${V(t)}</strong>
        <small data-ficha-stat-label="${V(i)}">${V(n)}</small>
      </div>
    </div>
  `}function Xr(e,{mini:t=!1,hidden:n=!1}={}){let r=Math.max(0,Math.min(100,Math.round(Number(e)||0))),i=2*Math.PI*42,a=i*(1-r/100),o=t?`score-ring`:`ficha-ring`,s=t?`<strong>${r}</strong>`:`<div class="ficha-ring-center"><strong>${r}</strong><small>/100</small></div>`;return`
    <div class="${o} ${rn(r)}" ${n?`aria-hidden="true"`:`role="img" aria-label="Score general ${r} de 100"`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle class="ring-track" cx="50" cy="50" r="42" />
        <circle class="ring-fill" cx="50" cy="50" r="42" style="--dash:${i.toFixed(2)};--offset:${a.toFixed(2)}" />
      </svg>
      ${s}
    </div>
  `}function Zr(e){return e.length?`
    <div class="ficha-subject-list">
      ${e.map(e=>{let t=e.total?Math.round(e.done/e.total*100):0;return`
          <div class="ficha-subject">
            <div class="ficha-subject-head">
              <strong>${V(e.subject)}</strong>
              <span>${e.done}/${e.total} · ${t}%</span>
            </div>
            <div class="ficha-bar" aria-hidden="true">
              <div class="ficha-bar-fill" style="--bar-color:${V(e.color||`var(--brand)`)};--bar-scale:${(t/100).toFixed(3)}"></div>
            </div>
            <div class="ficha-subject-meta">
              ${e.accuracy==null?`Sin precisión registrada`:`🎯 ${e.accuracy}% precisión`}
              · ${e.done===e.total?`materia completa`:`${e.total-e.done} por completar`}
            </div>
          </div>
        `}).join(``)}
    </div>
  `:`<p class="ficha-empty">Sin avance registrado todavía. Cuando empiece una unidad aparecerá aquí.</p>`}function Qr(e){return e?`
    <article class="ficha-card ficha-focus">
      <span class="card-label">Siguiente paso</span>
      <h3>⏭️ ${V(e)}</h3>
      <p class="card-sub">Recomendación: abrir esta unidad en la siguiente sesión y revisar los ejercicios con menor precisión.</p>
      <span class="ficha-focus-chip">Enfoque sugerido</span>
    </article>
  `:`
      <article class="ficha-card ficha-focus ficha-focus-done">
        <span class="card-label">Siguiente paso</span>
        <h3>🎉 ¡Al día!</h3>
        <p class="card-sub">No le falta ninguna unidad por empezar. Aprovecha para reforzar las materias con menor precisión.</p>
      </article>
    `}function $r(e){return new Map((e.board||[]).map(e=>[e.id,e.name]))}function ei(e,t){let n=Array.isArray(t?.units)?t.units:[];if(!n.length)return null;let r=$r(e),i=new Map((e.board||[]).map(e=>[e.id,e.color||`#5b8cff`])),a=new Map;for(let e of n){let t=e.subject||`unknown`,n=r.get(t)||String(t);a.has(t)||a.set(t,{subject:n,color:i.get(t)||`#5b8cff`,done:0,total:0,accuracySum:0,accuracyCount:0});let o=a.get(t);o.total+=1,(e.status===`completed`||e.status===`mastered`)&&(o.done+=1),e.accuracy!=null&&(o.accuracySum+=Number(e.accuracy),o.accuracyCount+=1)}return[...a.values()].map(e=>({subject:e.subject,color:e.color,done:e.done,total:e.total,accuracy:e.accuracyCount?Math.round(e.accuracySum/e.accuracyCount):null}))}function ti(e,t){let n=Array.isArray(t?.units)?t.units:[],r=$r(e);return n.length?`
    <div class="ficha-unit-list">
      ${n.map(e=>{let t=e.status||`not_started`,n=t===`completed`||t===`mastered`?`success`:t===`in_progress`?`pill-blue`:``;return`
          <div class="ficha-unit-row">
            <div class="ficha-unit-main">
              <strong>${V(e.unit||`Unidad`)}</strong>
              <small>${V(r.get(e.subject)||`Materia`)} · ${e.attempts||0} intentos${e.accuracy==null?``:` · 🎯 ${Math.round(e.accuracy)}%`}</small>
            </div>
            <span class="pill ${n}">${V(Oe[t]||t)}</span>
            <small class="ficha-unit-when">${e.last?V(Y(e.last)):`Sin actividad`}</small>
          </div>
        `}).join(``)}
    </div>
  `:`<p class="ficha-empty">Este alumno no tiene unidades asignadas.</p>`}function ni(e,t,n){let r=Array.isArray(n?.recent)?n.recent:[],i=(e.overview?.recent||[]).filter(e=>e.student===t.student_code).map(e=>({ts:e.ts,kind:e.kind===`completed`?`unidad`:`ejercicio`,text:e.text,ok:e.ok})),a=[...r,...i].filter(e=>e.ts).sort((e,t)=>new Date(t.ts)-new Date(e.ts)).slice(0,10);return a.length?`
    <div class="ficha-timeline">
      ${a.map(e=>{let t=e.kind===`quiz`?`🧠`:e.kind===`unidad`?`📚`:`✏️`;return`
          <div class="ficha-timeline-item">
            <span class="ficha-timeline-dot ${e.ok?`ok`:`bad`}" aria-hidden="true">${e.ok?`✓`:`✗`}</span>
            <div class="ficha-timeline-copy">
              <strong>${V(e.text)}</strong>
              <small>${V(Y(e.ts))}</small>
            </div>
            <span class="ficha-timeline-emoji" aria-hidden="true">${t}</span>
          </div>
        `}).join(``)}
    </div>
  `:`<p class="ficha-empty">Sin actividad registrada todavía.</p>`}function ri(e,t){let n=Array.isArray(t)?t.map(Kr).filter(Boolean):[];return n.length?`
    <div class="ficha-tag-group">
      <span class="card-label">${V(e)}</span>
      <div class="ficha-tags">
        ${n.map(e=>`<span class="ficha-tag">${V(e)}</span>`).join(``)}
      </div>
    </div>
  `:``}function ii(e){let t=e.personality&&typeof e.personality==`object`?e.personality:null,n=e.aptitude&&typeof e.aptitude==`object`?e.aptitude:null,r=!!t?.completed_at,i=!!n?.completed_at,a=t?.scores||{},o=Array.isArray(n?.career_suggestions)?n.career_suggestions:[],s=Array.isArray(n?.interests)?n.interests:[];return`
    <div class="ficha-test-results">
      <article class="ficha-card">
        <div class="ficha-card-head">
          <div>
            <h3>🧠 Test de personalidad</h3>
            <p class="card-sub">${r?`Respondido ${V(Y(t.completed_at))}`:`El alumno todavía no ha respondido este test.`}</p>
          </div>
          <span class="pill ${r?`success`:``}">${r?`Completado`:`Pendiente`}</span>
        </div>
        ${r?`
          <div class="test-score-list">
            ${Object.entries(Re).map(([e,t])=>{let n=Number(a[e]??0);return`
                <div class="test-score">
                  <div class="test-score-head">
                    <span>${t.emoji} ${V(t.label)}</span>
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
            <p class="card-sub">${i?`Respondido ${V(Y(n.completed_at))}`:`El alumno todavía no ha respondido este test.`}</p>
          </div>
          <span class="pill ${i?`success`:``}">${i?`Completado`:`Pendiente`}</span>
        </div>
        ${i?`
          ${o.length?`
            <div class="test-career-results">
              ${qr(o).slice(0,6).map(e=>`
                  <div class="test-career-row">
                    <div>
                      <strong>${V(e.name)}</strong>
                      <small>${e.matches.map(e=>V(e)).join(` · `)||`Coincide con su perfil`}</small>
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
              <div class="ficha-tags">${s.slice(0,12).map(e=>`<span class="ficha-tag">${V(e)}</span>`).join(``)}</div>
            </div>
          `:``}
        `:`<p class="ficha-empty">Cuando lo complete, aquí verás sus intereses y carreras sugeridas.</p>`}
      </article>
    </div>
  `}function ai(e,t){let n=[[`Carreras sugeridas`,t.career_suggestions],[`Intereses`,t.interests],[`Aptitudes`,t.aptitudes],[`Fortalezas`,t.strengths],[`Áreas a trabajar`,t.weaknesses]].map(([e,t])=>ri(e,t)).filter(Boolean).join(``);return`
    <div class="ficha-profile-summary">
      <div class="ficha-profile-career">
        <span class="card-label">Meta vocacional</span>
        <h3>${V(t.career_choice||`Aún sin definir`)}</h3>
        <p class="card-sub">${t.career_choice?`Carrera objetivo registrada para orientar su ruta.`:`Define la carrera que quiere estudiar para personalizar el acompañamiento.`}</p>
      </div>
      ${n?`<div class="ficha-tag-groups">${n}</div>`:`<p class="ficha-empty">Todavía no hay intereses ni aptitudes registradas.</p>`}
    </div>

    ${ii(t)}

    <form class="form ficha-profile-form" data-save-profile="${V(e.id)}">
      <div class="ficha-form-grid">
        <label class="field"><span>Carrera que quiere</span><input name="career_choice" value="${V(t.career_choice||``)}" placeholder="ej. Medicina"></label>
        <label class="field"><span>Áreas a trabajar (separadas por coma)</span><input name="weaknesses" value="${V(Gr(t.weaknesses))}" placeholder="organización, ansiedad…"></label>
        <label class="field wide"><span>Notas de orientación vocacional</span><textarea name="vocational_notes" placeholder="Acuerdos, seguimiento y observaciones de orientación…">${V(t.vocational_notes||``)}</textarea></label>
      </div>
      <p class="hint">🔒 Carreras sugeridas, intereses, aptitudes y fortalezas salen de los tests del alumno; no se editan a mano.</p>
      <div class="ficha-form-actions">
        <button class="btn primary" type="submit">Guardar perfil profesional</button>
      </div>
    </form>
  `}function oi(e){return`
    <div class="ficha-observations-layout">
      <article class="ficha-card">
        <div class="ficha-card-head">
          <div><h3>✍️ Nueva observación</h3><p class="card-sub">Registra acuerdos, avances o situaciones a dar seguimiento.</p></div>
        </div>
        <form class="form" data-add-observation="${V(e.id)}">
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
        <div data-observations-list="${V(e.id)}">${Jr(`Cargando observaciones…`)}</div>
      </article>
    </div>
  `}function si(e,t,n=null){let r=e.studentProfiles?.get(t.id)||{},i=an(e,t.student_code),a=on(e,t.student_code),o=(e.overview?.scores?.students||[]).find(e=>e.code===t.student_code)||{},s=n?.stats||{},c=Number(o.score??0),l=Number(s.xp??o.xp??t.stats?.xp_total??0),u=Number(s.streak??t.stats?.current_streak??0),d=Number(s.best??t.stats?.best_streak??0),f=Number(s.units??o.units_done??t.stats?.units_completed??0),p=Number(o.units_total??e.overview?.published_units_total??0),m=s.accuracy??o.accuracy??null,h=Number(o.absences??0),g=s.last||t.stats?.last_activity_date||null,_=(t.full_name||`A`).trim().slice(0,1).toUpperCase(),v=t.status||`active`,y=v===`active`?`Activa`:v===`inactive`?`Inactiva`:v;return`
    <div class="ficha-overlay" data-ficha-overlay>
      <section class="ficha-dialog" role="dialog" aria-modal="true" aria-labelledby="ficha-title" data-ficha-dialog="${V(t.id)}" data-detail-loaded="${n?`1`:`0`}">
        <button type="button" class="ficha-close" data-ficha-close aria-label="Cerrar ficha">✕</button>

        <header class="ficha-hero">
          <div class="ficha-hero-main">
            <div class="ficha-avatar" aria-hidden="true">${V(_)}</div>
            <div class="ficha-identity">
              <span class="ficha-eyebrow">Ficha del alumno</span>
              <h2 id="ficha-title">${V(t.full_name||`Alumno sin nombre`)}</h2>
              <div class="ficha-meta">
                <span class="ficha-chip">🎓 ${V(t.student_code||`—`)}</span>
                <span class="ficha-chip">👥 ${V(t.group_name||`Sin grupo`)}</span>
                <span class="ficha-chip ${v===`active`?`success`:``}">${V(y)}</span>
              </div>
            </div>
          </div>
          <div class="ficha-score">
            ${Xr(c)}
            <span>Score general</span>
            <small data-ficha-last>${g?`Última actividad ${V(Y(g))}`:`Sin actividad registrada`}</small>
          </div>
        </header>

        <div class="ficha-stat-grid">
          ${Yr(`⚡`,l.toLocaleString(`es-MX`),`XP acumulados`,`violet`,`xp`)}
          ${Yr(`🔥`,u,d?`Racha actual · récord ${d}`:`Racha actual`,`amber`,`streak`)}
          ${Yr(`📚`,p?`${f}/${p}`:f,`Unidades completadas`,`blue`,`units`)}
          ${Yr(`🎯`,m==null?`—`:`${Math.round(m)}%`,`Precisión en ejercicios`,`green`,`accuracy`)}
          ${Yr(`🗓️`,h,`Faltas registradas`,h?`red`:`green`,`absences`)}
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
                <div data-ficha-subjects>${Zr(i)}</div>
              </article>

              ${Qr(a)}

              <article class="ficha-card ficha-span-2">
                <div class="ficha-card-head">
                  <div><h3>🧩 Unidades asignadas</h3><p class="card-sub">Estatus, intentos y precisión por unidad.</p></div>
                </div>
                <div data-ficha-units>${n?ti(e,n):Jr(`Cargando unidades…`)}</div>
              </article>

              <article class="ficha-card ficha-span-2">
                <div class="ficha-card-head">
                  <div><h3>🕒 Actividad reciente</h3><p class="card-sub">Últimos ejercicios y quizzes registrados.</p></div>
                </div>
                <div data-ficha-activity>${n?ni(e,t,n):Jr(`Cargando actividad…`)}</div>
              </article>
            </div>
          </section>

          <section class="ficha-panel hidden" data-ficha-panel="perfil" id="ficha-panel-perfil" role="tabpanel">
            <div data-ficha-profile-panel>${ai(t,r)}</div>
          </section>

          <section class="ficha-panel hidden" data-ficha-panel="observaciones" id="ficha-panel-observaciones" role="tabpanel">
            ${oi(t)}
          </section>
        </div>
      </section>
    </div>
  `}function ci(e,t=`ok`){if(!document.querySelector(`.ficha-dialog`)){t===`error`?H(e):U(e);return}let n=document.querySelector(`[data-ficha-toast]`);n||(n=document.createElement(`div`),n.dataset.fichaToast=``,document.body.appendChild(n)),n.className=`ficha-toast ${t}`,n.textContent=e,clearTimeout(n._hideTimer),n._hideTimer=setTimeout(()=>n.remove(),4200)}function li(e,t=document){let n=t.querySelector(`[data-save-profile="${e}"]`);n&&n.addEventListener(`submit`,t=>hi(t,e))}function ui(e){let t=document.querySelector(`[data-ficha-overlay]`);if(!t)return;let n=()=>di();t.querySelectorAll(`[data-ficha-close]`).forEach(e=>{e.addEventListener(`click`,n)}),t.addEventListener(`click`,e=>{e.target===t&&n()}),t.querySelectorAll(`[data-ficha-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.fichaTab;t.querySelectorAll(`[data-ficha-tab]`).forEach(t=>{let n=t===e;t.classList.toggle(`active`,n),t.setAttribute(`aria-selected`,String(n))}),t.querySelectorAll(`[data-ficha-panel]`).forEach(e=>{e.classList.toggle(`hidden`,e.dataset.fichaPanel!==n)})})}),li(e,t);let r=t.querySelector(`[data-add-observation="${e}"]`);r&&r.addEventListener(`submit`,t=>_i(t,e)),z.fichaEscHandler=Ze(t,n),gi(e)}function di({silent:e=!1}={}){let t=document.querySelector(`[data-ficha-overlay]`);t&&t.remove(),document.querySelectorAll(`[data-ficha-toast]`).forEach(e=>e.remove()),document.body.classList.remove(`ficha-open`),z.fichaEscHandler&&=(z.fichaEscHandler(),null);let n=z.fichaTrigger;z.fichaStudentId=null,z.fichaTrigger=null,!e&&n?.isConnected&&n.focus()}function fi(e,t=null){let n=z.dashboard,r=(n?.students||[]).find(t=>t.id===e);r&&(di({silent:!0}),z.fichaStudentId=e,z.fichaTrigger=t,document.body.insertAdjacentHTML(`beforeend`,si(n,r)),document.body.classList.add(`ficha-open`),ui(e),mi(e),requestAnimationFrame(()=>{document.querySelector(`[data-ficha-close]`)?.focus()}))}function pi(e,t,n){let r=[...document.querySelectorAll(`[data-ficha-dialog]`)].find(e=>e.dataset.fichaDialog===t.id);if(!r)return;let i=n?.stats||{},a=(e.overview?.scores?.students||[]).find(e=>e.code===t.student_code)||{},o=Number(a.units_total??e.overview?.published_units_total??0),s=(e,t)=>{let n=r.querySelector(`[data-ficha-stat="${e}"]`);n&&(n.textContent=t)};s(`xp`,Number(i.xp??a.xp??0).toLocaleString(`es-MX`)),s(`streak`,String(i.streak??0)),i.best!=null&&((e,t)=>{let n=r.querySelector(`[data-ficha-stat-label="${e}"]`);n&&(n.textContent=t)})(`streak`,`Racha actual · récord ${i.best}`),s(`units`,o?`${i.units??0}/${o}`:String(i.units??0)),s(`accuracy`,i.accuracy==null?`—`:`${Math.round(i.accuracy)}%`);let c=r.querySelector(`[data-ficha-last]`);c&&(c.textContent=i.last?`Última actividad ${Y(i.last)}`:`Sin actividad registrada`);let l=r.querySelector(`[data-ficha-subjects]`);if(l){let t=ei(e,n);t&&(l.innerHTML=Zr(t))}let u=r.querySelector(`[data-ficha-units]`);u&&(u.innerHTML=ti(e,n));let d=r.querySelector(`[data-ficha-activity]`);d&&(d.innerHTML=ni(e,t,n)),r.dataset.detailLoaded=`1`}async function mi(e){let{data:n,error:r}=await t.rpc(`app_student_detail`,{p_student_id:e}),i=[...document.querySelectorAll(`[data-ficha-dialog]`)].find(t=>t.dataset.fichaDialog===e);if(!i)return;if(r||!n){let e=`No se pudo cargar el detalle: ${r?.message||`error`}`,t=i.querySelector(`[data-ficha-units]`),n=i.querySelector(`[data-ficha-activity]`);t&&(t.innerHTML=`<p class="ficha-empty">${V(e)}</p>`),n&&(n.innerHTML=`<p class="ficha-empty">${V(e)}</p>`);return}let a=(z.dashboard?.students||[]).find(t=>t.id===e);a&&pi(z.dashboard,a,n)}async function hi(e,n){e.preventDefault();let r=e.currentTarget,i=new FormData(r),a=e=>String(e||``).split(`,`).map(e=>e.trim()).filter(Boolean),o=e=>{let t=String(e||``).trim();if(!t)return{};try{let e=JSON.parse(t);return e&&typeof e==`object`?e:{nota:t}}catch{return{nota:t}}},s={student_id:n,career_choice:String(i.get(`career_choice`)||``).trim()||null,weaknesses:a(i.get(`weaknesses`)),vocational_notes:String(i.get(`vocational_notes`)||``).trim()||null,updated_at:new Date().toISOString()};i.has(`career_suggestions`)&&(s.career_suggestions=a(i.get(`career_suggestions`))),i.has(`interests`)&&(s.interests=a(i.get(`interests`))),i.has(`aptitudes`)&&(s.aptitudes=a(i.get(`aptitudes`))),i.has(`strengths`)&&(s.strengths=a(i.get(`strengths`))),i.has(`personality`)&&(s.personality=o(i.get(`personality`))),i.has(`aptitude`)&&(s.aptitude=o(i.get(`aptitude`))),z.error=``,z.notice=``;let c=r.querySelector(`button[type="submit"]`);c&&(c.disabled=!0);let{error:l}=await t.from(`student_profiles`).upsert(s,{onConflict:`student_id`});if(c&&(c.disabled=!1),l){ci(l?.message||`No se pudo guardar el perfil profesional.`,`error`);return}if(z.dashboard?.studentProfiles){let e=z.dashboard.studentProfiles.get(n)||{};z.dashboard.studentProfiles.set(n,{...e,...s})}let u=document.querySelector(`[data-ficha-profile-panel]`),d=(z.dashboard?.students||[]).find(e=>e.id===n);u&&d&&z.dashboard?.studentProfiles&&(u.innerHTML=ai(d,z.dashboard.studentProfiles.get(n)||{}),li(n,u)),ci(`Perfil profesional guardado.`,`ok`)}async function gi(e){let n=document.querySelector(`[data-observations-list="${e}"]`);if(!n)return;let{data:r,error:i}=await t.from(`observations`).select(`id,category,body,visibility,created_at,author_id`).eq(`student_id`,e).is(`deleted_at`,null).order(`created_at`,{ascending:!1});n.innerHTML=i||!r?.length?i?`<p class="ficha-empty">No se pudieron cargar las observaciones: ${V(i.message||`error`)}</p>`:`<p class="ficha-empty">Sin observaciones todavía. La primera que registres aparecerá aquí.</p>`:`
    <div class="ficha-observation-list">
      ${r.map(e=>`
        <article class="ficha-observation">
          <div class="ficha-observation-head">
            <span class="ficha-chip">${V(e.category||`General`)}</span>
            <span class="ficha-chip ${e.visibility===`family`?`success`:``}">${e.visibility===`family`?`👨‍👩‍👧 Tutor`:`🔒 Interno`}</span>
            <small>${V(Y(e.created_at))}</small>
          </div>
          <p>${V(e.body)}</p>
        </article>
      `).join(``)}
    </div>
  `}async function _i(e,n){e.preventDefault();let r=e.currentTarget,i=new FormData(r),a=String(i.get(`category`)||``).trim(),o=String(i.get(`body`)||``).trim(),s=String(i.get(`visibility`)||`internal`);if(!o)return;let c=r.querySelector(`button[type="submit"]`);c&&(c.disabled=!0),z.error=``,z.notice=``;let{error:l}=await t.from(`observations`).insert({student_id:n,author_id:z.profile?.id??null,category:a||null,body:o,visibility:s});l?(ci(l?.message||`No se pudo guardar la observación.`,`error`),c&&(c.disabled=!1)):(r.reset(),c&&(c.disabled=!1),await gi(n),ci(`Observación guardada.`,`ok`))}async function vi(e){let n=e.dataset.saveGrade,r=e.dataset.student,i=e.closest(`.assessment-box`)?.querySelector(`[data-grade-student="${r}"]`);if(!n||!r||!i||e.disabled)return;let a=i.value.trim(),o=a===``?null:Number(a);if(o!==null&&(Number.isNaN(o)||o<0)){H(`El puntaje debe ser un número válido.`);return}z.error=``,z.notice=``,e.disabled=!0,e.textContent=`…`;let{error:s}=await t.from(`grades`).upsert({assessment_id:n,student_id:r,score:o,status:o===null?`pending`:`recorded`,recorded_by:z.profile?.id??null,recorded_at:new Date().toISOString()},{onConflict:`assessment_id,student_id`});s?(H(s?.message||`No se pudo guardar la calificación.`),e.disabled=!1,e.textContent=`Guardar`):(U(`Calificación guardada.`),e.disabled=!1,e.textContent=`Guardar`)}async function yi(e){e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=n.dataset.createAssessment,a=n.dataset.group,o=String(r.get(`name`)||``).trim(),s=String(r.get(`type`)||`other`),c=Number(r.get(`max_score`)||0),l=String(r.get(`assessment_date`)||``).trim()||null,u=String(r.get(`term_id`)||``);if(!o||!c||c<=0||!a){H(`Completa nombre, puntaje máximo y grupo.`);return}if(u||=z.dashboard?.terms?.[0]?.id,!u){H(`No hay un trimestre configurado para esta evaluación.`);return}let d=n.querySelector(`button[type="submit"]`);d&&(d.disabled=!0),z.error=``,z.notice=``;let{error:f}=await t.from(`assessments`).insert({group_id:a,subject_id:i,term_id:u,name:o,type:s,max_score:c,assessment_date:l,created_by:z.profile?.id??null});f?(H(f?.message?.includes(`duplicate`)||f?.code===`23505`?`Ya existe una evaluación con ese nombre en la materia.`:f?.message||`No se pudo crear la evaluación.`),d&&(d.disabled=!1)):(U(`Evaluación creada. Ahora puedes calificar a cada alumno.`),await K(z.profile))}async function bi(e){e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=String(r.get(`group_id`)||``),a=String(r.get(`subject_id`)||``),o=String(r.get(`unit_id`)||``).trim(),s=String(r.get(`title`)||``).trim(),c=String(r.get(`instructions`)||``).trim(),l=String(r.get(`task_type`)||`project`),u=Number(r.get(`max_score`)||0),d=String(r.get(`due_at`)||``).trim();if(!i||!a||!s||!u||u<=0){H(`Completa grupo, materia, título y puntaje máximo.`);return}let f=n.querySelector(`button[type="submit"]`);f&&(f.disabled=!0,f.textContent=`Creando…`),z.error=``,z.notice=``;let{error:p}=await t.from(`tasks`).insert({group_id:i,subject_id:a,unit_id:o||null,title:s,instructions:c||null,task_type:l,due_at:d?new Date(d).toISOString():null,max_score:u,created_by:z.profile?.id??null});p?(H(p?.message||`No se pudo crear la tarea.`),f&&(f.disabled=!1,f.textContent=`Crear tarea`)):(U(`Tarea creada. Ya puedes registrar entregas y calificaciones.`),await xi(),await Si().catch(()=>{}),$())}async function xi(){let{data:e,error:n}=await t.rpc(`app_staff_tasks`);if(n)throw n;z.dashboard&&(z.dashboard.tasks=(e||{}).tasks||[])}async function Si(){let{data:e,error:n}=await t.rpc(`app_activity_log`,{p_limit:80});if(n)throw n;z.dashboard&&(z.dashboard.activity=(e||{}).entries||[])}async function Ci(e){let n=e.closest(`[data-task-row]`);if(!n)return;let r=n.dataset.taskId,i=n.dataset.studentId,a=n.dataset.status||`pending`,o=n.querySelector(`[data-task-score]`),s=String(o?.value||``).trim(),c=s===``?null:Number(s),l=Number(o?.max||0);if(c!==null&&Number.isNaN(c)){H(`El puntaje debe ser un número.`);return}if(c!==null&&l&&c>l){H(`El puntaje no puede superar ${l}.`);return}e.disabled=!0;let u=e.textContent;e.textContent=`…`,z.error=``,z.notice=``;let d=a===`pending`?null:new Date().toISOString(),{error:f}=await t.from(`task_submissions`).upsert({task_id:r,student_id:i,status:a,score:c,submitted_at:d,recorded_by:z.profile?.id??null,updated_at:new Date().toISOString()},{onConflict:`task_id,student_id`});if(f){H(f?.message||`No se pudo guardar la entrega.`),e.disabled=!1,e.textContent=u;return}let p=(z.dashboard?.tasks||[]).find(e=>e.id===r);if(p){let e=(p.submissions||[]).find(e=>e.student_id===i);e&&(e.status=a,e.score=c,e.submitted_at=d,e.updated_at=new Date().toISOString());let t=(p.submissions||[]).filter(e=>e.status===`submitted`||e.status===`late`).length,n=B.querySelector(`[data-task-count="${r}"]`);n&&(n.textContent=`${t}/${(p.submissions||[]).length} entregadas`)}await Si().catch(()=>{}),e.disabled=!1,e.textContent=`✓ Guardado`,window.setTimeout(()=>{e.textContent=u},1600)}function wi(e){let t=z.dashboard;if(!t)return[];let n=(t.groups||[]).find(t=>t.id===e);return Array.isArray(n?.students)&&n.students.length?n.students:(t.students||[]).filter(t=>t.group_id===e)}async function Ti(e,n){let r=B.querySelector(`[data-history-box="${e}"]`);if(!r)return;if(!r.classList.contains(`hidden`)){r.classList.add(`hidden`),n.textContent=`Ver historial`;return}r.classList.remove(`hidden`),n.textContent=`Ocultar historial`,r.innerHTML=`<div class="spinner" aria-hidden="true"></div>`;let i=wi(e),{data:a,error:o}=await t.from(`attendance_sessions`).select(`id,session_date`).eq(`group_id`,e).order(`session_date`,{ascending:!1}).limit(12);if(o||!a?.length){r.innerHTML=`<p class="empty-state">Todavía no hay sesiones de asistencia registradas.</p>`;return}let s=a.map(e=>e.id),{data:c,error:l}=await t.from(`attendance`).select(`session_id,student_id,status`).in(`session_id`,s);if(l){r.innerHTML=`<p class="empty-state">No se pudo cargar el historial.</p>`;return}let u={present:`✅`,late:`⏰`,excused:`✳️`,absent:`❌`},d=new Map;for(let e of i)d.set(e.id,{name:e.full_name,code:e.student_code,cells:new Map,absences:0});for(let e of c||[]){let t=d.get(e.student_id);t&&(t.cells.set(e.session_id,e.status),e.status===`absent`&&(t.absences+=1))}r.innerHTML=`
    <table class="attendance-history-table">
      <thead>
        <tr>
          <th>Alumno</th>
          ${a.map(e=>`<th>${V(J(String(e.session_date).slice(0,10)))}</th>`).join(``)}
          <th>Faltas</th>
        </tr>
      </thead>
      <tbody>
        ${[...d.values()].map(e=>`
          <tr>
            <td><strong>${V(e.name)}</strong><div class="muted"><small>${V(e.code)}</small></div></td>
            ${a.map(t=>`<td>${u[e.cells.get(t.id)]||`·`}</td>`).join(``)}
            <td>${e.absences}</td>
          </tr>
        `).join(``)}
      </tbody>
    </table>
    <p class="muted"><small>✅ presente · ⏰ tarde · ✳️ justificado · ❌ falta · · sin registro</small></p>
  `}function $(){di({silent:!0}),ur({silent:!0}),Br(),An(),B.innerHTML=_r(z.profile),B.querySelector(`#logout-btn`).addEventListener(`click`,na);let e=(e={})=>ie(B,{onClose:()=>{$(),K(z.profile)},...e});B.querySelectorAll(`[data-open-final-exam]`).forEach(t=>{t.addEventListener(`click`,()=>e())}),B.querySelectorAll(`[data-resume-final-exam]`).forEach(t=>{t.addEventListener(`click`,()=>e({resume:!0}))}),B.querySelectorAll(`[data-preview-final-exam]`).forEach(e=>{e.addEventListener(`click`,()=>{ie(B,{preview:!0,onClose:$})})}),B.querySelectorAll(`[data-exam-passing]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.examPassing);Number.isFinite(t)&&(z.examPassingScore=t,$())})}),B.querySelectorAll(`[data-exam-scope]`).forEach(e=>{e.addEventListener(`click`,()=>{z.examScope=e.dataset.examScope===`group`?`group`:`all`,z.examScope===`all`&&(z.examScopeGroup=``),$()})}),B.querySelectorAll(`[data-exam-group-scope]`).forEach(e=>{e.addEventListener(`change`,()=>{z.examScopeGroup=e.value,$()})}),B.querySelectorAll(`[data-exam-cohort]`).forEach(e=>{e.addEventListener(`click`,()=>{z.examTopicCohort=e.dataset.examCohort,$()})}),B.querySelectorAll(`[data-exam-status]`).forEach(e=>{e.addEventListener(`click`,()=>{z.examStatusFilter=e.dataset.examStatus,$()})}),B.querySelectorAll(`[data-exam-student-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.examStudentToggle;z.examExpandedStudent=z.examExpandedStudent===t?``:t,$()})}),B.querySelectorAll(`[data-exam-subject-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{z.examSubjectOpen=z.examSubjectOpen===e.dataset.examSubjectToggle?``:e.dataset.examSubjectToggle,$()})}),B.querySelectorAll(`[data-exam-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.examToggle;z.examOpen=z.examOpen===t?``:t,$()})}),B.querySelectorAll(`[data-exam-rules-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.examRulesToggle;z.examRulesOpen=z.examRulesOpen===t?``:t,$()})}),B.querySelectorAll(`[data-open-unit]`).forEach(e=>{e.addEventListener(`click`,()=>Ar(e.dataset.openUnit))}),B.querySelectorAll(`[data-preview-unit]`).forEach(e=>{e.addEventListener(`click`,()=>{let[t,n]=String(e.dataset.previewUnit).split(`:`);jr(t,n)})}),B.querySelectorAll(`[data-subject-filter]`).forEach(e=>{e.addEventListener(`click`,()=>{z.subjectFilter=e.dataset.subjectFilter||`all`,$()})}),B.querySelectorAll(`[data-consent-ack]`).forEach(e=>{e.addEventListener(`change`,()=>{B.querySelectorAll(`[data-consent-student]`).forEach(t=>{t.disabled=!e.checked})})}),B.querySelectorAll(`[data-consent-student]`).forEach(e=>{e.addEventListener(`click`,()=>ea(e.dataset.consentStudent,e))}),B.querySelectorAll(`[data-revoke-consent]`).forEach(e=>{e.addEventListener(`click`,()=>{ta(e.dataset.revokeConsent,e.dataset.revokeName||``,e)})}),B.querySelectorAll(`[data-invite-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=B.querySelector(`[data-invite-form="${e.dataset.inviteToggle}"]`);t&&t.classList.toggle(`hidden`)})}),B.querySelectorAll(`[data-invite-cancel]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=B.querySelector(`[data-invite-form="${e.dataset.inviteCancel}"]`);t&&t.classList.add(`hidden`)})}),B.querySelectorAll(`[data-invite-form]`).forEach(e=>{e.addEventListener(`submit`,$i)}),B.querySelectorAll(`[data-staff-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{z.staffTab=e.dataset.staffTab,z.error=``,z.notice=``,Dt(Ct[z.staffTab]||z.staffTab),$(),z.staffTab===`examen`&&jt().then(()=>{z.staffTab===`examen`&&$()}),z.staffTab===`dashboard`&&Mt().then(()=>{z.staffTab===`dashboard`&&$()})})}),B.querySelectorAll(`[data-pagination]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.page);!Number.isFinite(t)||t<1||(e.dataset.pagination===`payments`&&(z.paymentsPage=t),$(),B.querySelector(`[data-pagination]`)?.scrollIntoView({block:`nearest`}))})}),B.querySelectorAll(`[data-ficha-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>fi(e.dataset.fichaToggle,e))}),B.querySelectorAll(`[data-toggle-grades]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=B.querySelector(`[data-grades-editor="${e.dataset.toggleGrades}"]`);t&&t.classList.toggle(`hidden`)})}),B.querySelectorAll(`[data-save-grade]`).forEach(e=>{e.addEventListener(`click`,()=>vi(e))}),B.querySelectorAll(`[data-create-assessment]`).forEach(e=>{e.addEventListener(`submit`,yi)}),B.querySelectorAll(`[data-history-open]`).forEach(e=>{e.addEventListener(`click`,()=>Ti(e.dataset.historyOpen,e))});let t=B.querySelector(`#create-teacher-form`);t&&t.addEventListener(`submit`,Pi);let n=B.querySelector(`#create-group-form`);n&&n.addEventListener(`submit`,Ei),B.querySelectorAll(`[data-group-schedule-form]`).forEach(e=>{e.addEventListener(`submit`,t=>Ai(t,e.dataset.groupScheduleForm))}),B.querySelectorAll(`[data-group-data-form]`).forEach(e=>{e.addEventListener(`submit`,t=>ki(t,e.dataset.groupDataForm))}),B.querySelectorAll(`[data-students-filter]`).forEach(e=>{e.addEventListener(`click`,()=>{z.studentsGroupFilter=e.dataset.studentsFilter,$()})}),B.querySelectorAll(`[data-group-add-student-form]`).forEach(e=>{e.addEventListener(`submit`,t=>Di(t,e.dataset.groupAddStudentForm))}),B.querySelectorAll(`[data-group-remove-student]`).forEach(e=>{e.addEventListener(`click`,()=>Oi(e))}),B.querySelectorAll(`[data-toggle-group-exam]`).forEach(e=>{e.addEventListener(`click`,()=>ji(e))}),B.querySelectorAll(`[data-save-group-attempts]`).forEach(e=>{e.addEventListener(`click`,()=>Ni(e))}),B.querySelector(`[data-save-global-attempts]`)?.addEventListener(`click`,e=>{Mi(e.currentTarget)}),B.querySelectorAll(`[data-invite-student-form]`).forEach(e=>{e.addEventListener(`submit`,t=>{Wi(t,e.querySelector(`[data-invite-groups]`)?.value||e.dataset.inviteGroupDefault||``)})}),B.querySelectorAll(`[data-copy-invitation]`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=e.closest(`[data-student-invitation]`)?.querySelector(`[data-invitation-url]`);if(t)try{await navigator.clipboard.writeText(t.value),e.textContent=`Copiado ✓`,setTimeout(()=>{e.textContent=`Copiar enlace`},2e3)}catch{t.select(),e.textContent=`Copia manual`}})}),B.querySelectorAll(`[data-dismiss-invitation]`).forEach(e=>{e.addEventListener(`click`,()=>{z.studentInvitation=null,$()})}),B.querySelectorAll(`[data-reset-student]`).forEach(e=>{e.addEventListener(`click`,()=>Fi(e.dataset.resetStudent,e))}),B.querySelectorAll(`[data-reissue-invite]`).forEach(e=>{e.addEventListener(`click`,()=>Gi(e.dataset.reissueInvite,e))}),B.querySelectorAll(`[data-toggle-user]`).forEach(e=>{e.addEventListener(`click`,()=>Ii(e))}),B.querySelectorAll(`[data-ban-account]`).forEach(e=>{e.addEventListener(`click`,()=>Li(e))}),B.querySelectorAll(`[data-save-setting]`).forEach(e=>{e.addEventListener(`click`,()=>Ri(e.dataset.saveSetting,e))}),B.querySelectorAll(`[data-resolve-request]`).forEach(e=>{e.addEventListener(`click`,()=>Wt(e))}),B.querySelectorAll(`[data-create-student-group]`).forEach(e=>{e.addEventListener(`submit`,t=>Vi(t,e.dataset.createStudentGroup))}),B.querySelectorAll(`[data-password-checklist]`).forEach(e=>{let t=e.closest(`form`)?.querySelector(`input[name="password"]`);if(!t)return;let n=()=>{let n=String(t.value||``),r={length:n.length>=12,upper:/[A-Z]/.test(n),lower:/[a-z]/.test(n),number:/\d/.test(n)};e.querySelectorAll(`[data-req]`).forEach(e=>{e.classList.toggle(`ok`,!!r[e.dataset.req])})};t.addEventListener(`input`,n),n()});let r=B.querySelector(`#admin-create-student-form`);r&&r.addEventListener(`submit`,e=>{Vi(e,r.querySelector(`[data-admin-groups]`)?.value)}),B.querySelectorAll(`[data-advise-student]`).forEach(e=>{e.addEventListener(`click`,()=>Ki(e.dataset.adviseStudent))}),B.querySelectorAll(`[data-attendance-open]`).forEach(e=>{e.addEventListener(`click`,()=>Ji(e.dataset.attendanceOpen))}),B.querySelectorAll(`[data-attendance-close]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=B.querySelector(`[data-attendance-area="${e.dataset.attendanceClose}"]`);t&&t.classList.add(`hidden`),e.style.display=`none`;let n=B.querySelector(`[data-attendance-open="${e.dataset.attendanceClose}"]`);n&&(n.style.display=``)})}),B.querySelectorAll(`[data-student-detail]`).forEach(e=>{e.addEventListener(`click`,()=>fi(e.dataset.studentDetail,e))}),B.querySelectorAll(`[data-start-test]`).forEach(e=>{e.addEventListener(`click`,()=>lr(e.dataset.startTest))}),B.querySelectorAll(`[data-activate-unit]`).forEach(e=>{e.addEventListener(`click`,()=>Hr(e))}),B.querySelectorAll(`[data-manage-assignment]`).forEach(e=>{e.addEventListener(`click`,()=>Ur(e))}),B.querySelectorAll(`[data-open-pay-dialog]`).forEach(e=>{e.addEventListener(`click`,()=>On(e.dataset.openPayDialog,e.dataset.payMode||`payment`))}),B.querySelectorAll(`[data-void-payment]`).forEach(e=>{e.addEventListener(`click`,()=>jn(e))}),B.querySelectorAll(`[data-receipt-payment]`).forEach(e=>{e.addEventListener(`click`,()=>Mn(e.dataset.receiptPayment))});let i=B.querySelector(`[data-subjects-group]`);i&&i.addEventListener(`change`,()=>{z.subjectsGroupId=i.value,$()}),B.querySelectorAll(`[data-close-assignment]`).forEach(e=>{e.addEventListener(`click`,()=>Wr(e,`closed`))}),B.querySelectorAll(`[data-reopen-assignment]`).forEach(e=>{e.addEventListener(`click`,()=>Wr(e,`active`))});let a=B.querySelector(`#sidebar-toggle`);a&&a.addEventListener(`click`,()=>{z.sidebarCollapsed=!z.sidebarCollapsed,localStorage.setItem(`ecoems_sidebar`,z.sidebarCollapsed?`collapsed`:`open`);let e=B.querySelector(`.staff-app`);e&&e.classList.toggle(`collapsed`,z.sidebarCollapsed);let t=!z.sidebarCollapsed;a.setAttribute(`aria-expanded`,String(t)),a.title=t?`Ocultar menú`:`Mostrar menú`;let n=a.querySelector(`.nav-emoji`),r=a.querySelector(`.nav-text`);n&&(n.textContent=t?`«`:`»`),r&&(r.textContent=t?`Ocultar menú`:`Mostrar menú`)}),B.querySelectorAll(`[data-subject-toggle]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.subjectToggle;qe(t);let n=e.closest(`.board-subject`);if(!n)return;let r=z.collapsedSubjects.has(t);n.classList.toggle(`collapsed`,r),e.setAttribute(`aria-expanded`,String(!r))})}),B.querySelectorAll(`[data-activity-filter]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.activityFilter;B.querySelectorAll(`[data-activity-filter]`).forEach(t=>{t.classList.toggle(`active`,t===e)}),B.querySelectorAll(`[data-activity-kind]`).forEach(e=>{e.classList.toggle(`hidden`,t!==`todo`&&e.dataset.activityKind!==t)})})});let o=B.querySelector(`#create-task-form`);o&&o.addEventListener(`submit`,bi);let s=B.querySelector(`#task-generator-form`);s&&s.addEventListener(`submit`,Rn),B.querySelectorAll(`[data-gen-source]`).forEach(e=>{e.addEventListener(`change`,()=>{z.taskGenSource=e.value,z.taskGenTopic=``,$()})}),B.querySelectorAll(`[data-gen-preview]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.closest(`#task-generator-form`);if(!t)return;let n=String(t.querySelector(`[data-gen-source]`)?.value||`mate`),r=String(t.querySelector(`[data-gen-topic]`)?.value||``),i=Math.max(1,Math.min(20,Number(t.querySelector(`[data-gen-count]`)?.value||5)));if(!r){H(`Elige un tema para generar la tarea.`);return}let a=Ln(n,r,i),o=t.querySelector(`[data-gen-title]`),s=t.querySelector(`[data-gen-instructions]`);o&&(o.value=a.title),s&&(s.value=a.instructions),z.error=``,z.notice=``,U(`Vista previa generada. Revisa y edita antes de crear la tarea.`)})}),B.querySelectorAll(`[data-task-status]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.closest(`[data-task-row]`);t&&(t.dataset.status=e.dataset.taskStatus,t.querySelectorAll(`[data-task-status]`).forEach(t=>{t.classList.toggle(`active`,t===e)}))})}),B.querySelectorAll(`[data-save-task-submission]`).forEach(e=>{e.addEventListener(`click`,()=>Ci(e))}),nt(),z.staffTab===`asistencia`&&_n()}async function Ei(e){e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=String(r.get(`name`)||``).trim(),a=String(r.get(`level`)||``).trim(),o=String(r.get(`teacher_id`)||``).trim(),s=z.dashboard?.activeYear?.id||z.dashboard?.year?.id;if(!i||!o||!s){H(`Completa el nombre, el profesor y asegúrate de tener un año escolar activo.`);return}let c=n.querySelector(`button[type="submit"]`);c&&(c.disabled=!0,c.textContent=`Creando…`),z.error=``,z.notice=``;try{let{error:e}=await t.from(`groups`).insert({academic_year_id:s,name:i,level:a||null,teacher_id:o,active:!0});if(e)throw e;U(`Grupo ${i} creado. Ahora puedes configurar su horario.`),n.reset(),await K(z.profile)}catch(e){H(e?.message||`No se pudo crear el grupo.`),c&&(c.disabled=!1,c.textContent=`Crear grupo`)}}async function Di(e,n){e.preventDefault();let r=e.currentTarget,i=String(r.querySelector(`select[name="student_id"]`)?.value||``).trim();if(!i){H(`Selecciona un alumno para asignar al grupo.`);return}let a=r.querySelector(`button[type="submit"]`);a&&(a.disabled=!0,a.textContent=`Asignando…`),z.error=``,z.notice=``;try{let{error:e}=await t.rpc(`app_group_assign_student`,{p_group_id:n,p_student_id:i});if(e)throw e;U(`Alumno asignado al grupo.`),await K(z.profile)}catch(e){H(e?.message||`No se pudo asignar al alumno.`),a&&(a.disabled=!1,a.textContent=`Asignar`)}}async function Oi(e){let n=e.dataset.groupRemoveStudent,r=e.dataset.groupRemoveName||`el alumno`,i=e.dataset.groupRemoveGroup||`este grupo`;if(n&&!e.disabled&&window.confirm(`¿Quitar a ${r} de ${i}? Quedará sin grupo y podrás asignarlo a otro desde aquí.`)){z.error=``,z.notice=``,e.disabled=!0,e.textContent=`Quitando…`;try{let{error:e}=await t.rpc(`app_group_unassign_student`,{p_student_id:n});if(e)throw e;U(`${r} quedó sin grupo.`),await K(z.profile)}catch(t){H(t?.message||`No se pudo quitar al alumno del grupo.`),e.disabled=!1,e.textContent=`Quitar`}}}async function ki(e,n){e.preventDefault();let r=e.currentTarget,i=String(r.querySelector(`input[name="name"]`)?.value||``).trim(),a=String(r.querySelector(`input[name="level"]`)?.value||``).trim();if(!i){H(`El nombre del grupo no puede quedar vacío.`);return}let o=r.querySelector(`button[type="submit"]`);o&&(o.disabled=!0,o.textContent=`Guardando…`),z.error=``,z.notice=``;try{let{error:e}=await t.rpc(`app_update_group`,{p_group_id:n,p_name:i,p_level:a||null});if(e)throw e;U(`Grupo ${i} actualizado.`),await K(z.profile)}catch(e){H(e?.message||`No se pudo actualizar el grupo.`),o&&(o.disabled=!1,o.textContent=`Guardar datos`)}}async function Ai(e,n){e.preventDefault();let r=e.currentTarget,i=[...r.querySelectorAll(`input[name="days"]:checked`)].map(e=>Number(e.value)).sort((e,t)=>e-t),a=r.querySelector(`input[name="start"]`)?.value||null,o=r.querySelector(`input[name="end"]`)?.value||null,s=r.querySelector(`button[type="submit"]`);s&&(s.disabled=!0,s.textContent=`Guardando…`),z.error=``,z.notice=``;try{let{error:e}=await t.rpc(`app_set_group_schedule`,{p_group_id:n,p_schedule_days:i,p_schedule_start:a,p_schedule_end:o});if(e)throw e;U(`Horario del grupo guardado.`),await K(z.profile)}catch(e){H(e?.message||`No se pudo guardar el horario.`),s&&(s.disabled=!1,s.textContent=`Guardar horario`)}}async function ji(e){let n=e.dataset.toggleGroupExam,r=e.dataset.enabled!==`1`;if(n&&!e.disabled){z.error=``,z.notice=``,e.disabled=!0,e.textContent=`Guardando…`;try{let{error:e}=await t.rpc(`app_upsert_group_exam_config`,{p_group_id:n,p_exam_enabled:r});if(e)throw e;U(r?`Examen activado para este grupo.`:`Examen desactivado para este grupo.`),await K(z.profile)}catch(t){H(t?.message||`No se pudo actualizar el examen del grupo.`),e.disabled=!1,e.textContent=r?`Activar para este grupo`:`Desactivar para este grupo`}}}async function Mi(e){let n=B.querySelector(`[data-global-attempts-value]`);if(!n||e.disabled)return;let r=Number(n.value);if(!Number.isInteger(r)||r<0||r>999)H(`Los intentos deben ser un número entero entre 0 (ilimitado) y 999.`);else{z.error=``,z.notice=``,e.disabled=!0,e.textContent=`Guardando…`;try{let{error:e}=await t.rpc(`app_set_final_exam_max_attempts`,{p_max_attempts:r});if(e)throw e;U(r?`Límite global guardado: ${r} intentos.`:`Límite global guardado: ilimitado.`),await K(z.profile)}catch(t){H(t?.message||`No se pudo guardar el límite global de intentos.`),e.disabled=!1,e.textContent=`Guardar límite global`}}}async function Ni(e){let n=e.dataset.saveGroupAttempts,r=B.querySelector(`[data-group-attempts-value="${n}"]`);if(!n||!r||e.disabled)return;let i=Number(r.value);if(!Number.isInteger(i)||i<0||i>999)H(`Los intentos deben ser un número entero entre 0 (ilimitado) y 999.`);else{z.error=``,z.notice=``,e.disabled=!0,e.textContent=`Guardando…`;try{let{error:e}=await t.rpc(`app_set_group_exam_attempts`,{p_group_id:n,p_max_attempts:i});if(e)throw e;U(i?`Intentos del grupo guardados: ${i}.`:`Intentos del grupo guardados: ilimitados.`),await K(z.profile)}catch(t){H(t?.message||`No se pudieron guardar los intentos del grupo.`),e.disabled=!1,e.textContent=`Guardar intentos`}}}async function Pi(e){e.preventDefault();let n=e.currentTarget,r=new FormData(n),i=String(r.get(`full_name`)||``).trim(),a=String(r.get(`email`)||``).trim().toLowerCase(),o=String(r.get(`password`)||``);if(!i||!a||o.length<12||!/[a-z]/.test(o)||!/[A-Z]/.test(o)||!/\d/.test(o)){H(`Completa los datos: nombre, correo y contraseña de al menos 12 caracteres con mayúscula, minúscula y número.`);return}let s=n.querySelector(`button[type="submit"]`);s.disabled=!0,s.textContent=`Creando…`,z.error=``,z.notice=``;try{let{data:e,error:r}=await t.functions.invoke(`admin-create-teacher`,{body:{full_name:i,email:a,password:o}});if(r)throw r;if(!e?.ok)throw Error(e?.error||`No se pudo crear el profesor`);U(`Profesor ${e.profile.full_name} creado. Entrégale el correo y la contraseña.`),n.reset(),await K(z.profile)}catch(e){H(e?.message||`No se pudo crear el profesor.`),s.disabled=!1,s.textContent=`Crear profesor`}}async function Fi(e,n){if(e&&!n.disabled){z.error=``,z.notice=``,n.disabled=!0,n.textContent=`Generando…`;try{let{data:r,error:i}=await t.functions.invoke(`admin-reset-student-password`,{body:{student_id:e}});if(i)throw i;if(!r?.temporary_password)throw Error(r?.error||`No se pudo restablecer la contraseña`);U(`Contraseña temporal de ${n.dataset.studentName||r.username||`el alumno`} (${r.username}): ${r.temporary_password}. Entrégala una sola vez.`),n.disabled=!1,n.textContent=`Nueva contraseña`}catch(e){H(e?.message||`No se pudo restablecer la contraseña.`),n.disabled=!1,n.textContent=`Nueva contraseña`}}}async function Ii(e){let n=e.dataset.toggleUser,r=e.dataset.active===`1`;if(!n||e.disabled)return;let i=e.closest(`li`)?.querySelector(`strong`)?.textContent||`usuario`;if((r||window.confirm(`¿Activar la cuenta de ${i}?`))&&(!r||window.confirm(`¿Desactivar la cuenta de ${i}? Perderá el acceso de inmediato.`))){z.error=``,z.notice=``,e.disabled=!0;try{let{data:e,error:a}=await t.functions.invoke(`deactivate-user`,{body:{user_id:n,active:!r}});if(a)throw a;if(!e?.ok)throw Error(e?.error||`No se pudo actualizar la cuenta`);U(`Cuenta de ${i} ${e.active?`activada`:`desactivada`}.`),await K(z.profile)}catch(t){H(t?.message||`No se pudo actualizar la cuenta.`),e.disabled=!1}}}async function Li(e){let n=e.dataset.banAccount,r=e.dataset.ban===`1`;if(!n||e.disabled)return;let i=e.closest(`li`)?.querySelector(`strong`)?.textContent||`la cuenta`;if(window.confirm(r?`¿Bloquear ${i}? No podrá iniciar sesión con esa cuenta.`:`¿Desbloquear ${i}? Volverá a poder iniciar sesión (seguirá sin ver contenido hasta que se vincule).`)){z.error=``,z.notice=``,e.disabled=!0;try{let{data:e,error:a}=await t.rpc(`app_ban_account`,{p_user_id:n,p_ban:r});if(a)throw a;if(!e?.ok)throw Error(e?.error||`No se pudo actualizar la cuenta`);U(`Cuenta ${i} ${r?`bloqueada`:`desbloqueada`}.`),await K(z.profile)}catch(t){H(t?.message||`No se pudo actualizar la cuenta.`),e.disabled=!1}}}async function Ri(e,n){let r=B.querySelector(`[data-setting-value="${e}"]`);if(!r||n.disabled)return;let i;try{i=JSON.parse(r.value)}catch{H(`El valor de ${e} debe ser JSON válido.`);return}z.error=``,z.notice=``,n.disabled=!0,n.textContent=`Guardando…`;try{let{error:r}=await t.from(`settings`).upsert({key:e,value:i,updated_by:z.profile?.id??null});if(r)throw r;U(`Configuración ${e} guardada.`),n.disabled=!1,n.textContent=`Guardar`}catch(t){H(t?.message||`No se pudo guardar ${e}.`),n.disabled=!1,n.textContent=`Guardar`}}function zi(){return`
    <ul class="password-checklist" data-password-checklist aria-label="Requisitos de la contraseña">
      <li data-req="length">Mínimo 12 caracteres</li>
      <li data-req="upper">Una mayúscula</li>
      <li data-req="lower">Una minúscula</li>
      <li data-req="number">Un número</li>
    </ul>
  `}function Bi(e,t){let n=e.querySelector(`[data-create-result]`);n&&(n.innerHTML=`
      <div class="answer-box incorrect">
        <strong>No se pudo dar de alta</strong>
        <p>${V(t)}</p>
      </div>
    `,n.scrollIntoView({behavior:`smooth`,block:`nearest`}))}async function Vi(e,n){e.preventDefault();let r=e.currentTarget,i=new FormData(r),a=String(i.get(`full_name`)||``).trim(),o=String(i.get(`username`)||``).trim().toLowerCase(),s=String(i.get(`password`)||``),c=String(i.get(`student_code`)||``).trim().toUpperCase(),l=r.querySelector(`[data-create-student-group-select]`)?.value||n;if(!l){let e=`Selecciona un grupo para el alumno. Si no tienes grupos, crea uno primero.`;Bi(r,e),H(e);return}if(!a){let e=`Escribe el nombre completo del alumno.`;Bi(r,e),H(e);return}if(s.length<12||!/[a-z]/.test(s)||!/[A-Z]/.test(s)||!/\d/.test(s)){let e=`La contraseña temporal debe tener 12+ caracteres con mayúscula, minúscula y número. El usuario se genera del nombre si lo dejas vacío.`;Bi(r,e),H(e);return}let u=r.querySelector(`button[type="submit"]`);u&&(u.disabled=!0,u.textContent=`Dando de alta…`),z.error=``,z.notice=``;try{let e=r.querySelector(`[data-create-result]`),{data:n,error:i}=await t.functions.invoke(`admin-create-student`,{body:{full_name:a,username:o||null,password:s,group_id:l,student_code:c||null}});if(i)throw i;if(!n?.ok)throw Error(n?.error||`No se pudo dar de alta al alumno`);e&&(e.innerHTML=`
        <div class="answer-box correct">
          <strong>Alumno dado de alta</strong>
          <p>Usuario: <b>${V(n.access.username)}</b><br>
          Contraseña temporal: <b>${V(s)}</b><br>
          <small>Entrégaselas una vez. En su primer ingreso, el alumno deberá crear su propia contraseña.</small></p>
        </div>
      `),U(`Alumno ${n.student?.student_code||o} dado de alta en el grupo.`),r.reset(),await K(z.profile)}catch(e){let t=e?.message||`No se pudo dar de alta al alumno.`;Bi(r,t),H(t),u&&(u.disabled=!1,u.textContent=`Dar de alta`)}}function Hi(e){let t=new URL(window.location.href);return t.search=``,t.hash=``,t.searchParams.set(`link_token`,e),t.toString()}function Ui(e){let t=new Date(e||``);return Number.isNaN(t.getTime())?``:t.toLocaleString(`es-MX`,{dateStyle:`medium`,timeStyle:`short`})}async function Wi(e,n){e.preventDefault();let r=e.currentTarget,i=new FormData(r),a=String(i.get(`full_name`)||``).trim(),o=String(i.get(`username`)||``).trim().toLowerCase(),s=String(i.get(`student_code`)||``).trim().toUpperCase();if(!n){H(`Selecciona un grupo para el alumno.`);return}if(!a){H(`Escribe el nombre completo del alumno.`);return}let c=r.querySelector(`button[type="submit"]`);c&&(c.disabled=!0,c.textContent=`Generando…`),z.error=``,z.notice=``,z.studentInvitation=null;try{let{data:e,error:r}=await t.functions.invoke(`issue-student-link-token`,{body:{full_name:a,username:o||null,group_id:n,student_code:s||null}});if(r)throw r;if(!e?.ok)throw Error(e?.error||`No se pudo generar la invitación`);let i=e.invitation?.token;if(!i)throw Error(`La invitación llegó sin token.`);let c=Hi(i);z.studentInvitation={fullName:a,username:e.access?.username||``,studentCode:e.student?.student_code||s||``,redeemUrl:c,expiresAtLabel:Ui(e.invitation?.expires_at)},U(`Invitación generada para ${a}. Comparte el enlace; vence en 72 h.`),await K(z.profile)}catch(e){H(await bt(e,`No se pudo generar la invitación.`)),$()}}async function Gi(e,n){if(e&&!n.disabled){z.error=``,z.notice=``,n.disabled=!0,n.textContent=`Generando…`;try{let{data:r,error:i}=await t.functions.invoke(`issue-student-link-token`,{body:{student_id:e}});if(i)throw i;if(!r?.ok)throw Error(r?.error||`No se pudo generar el enlace`);let a=r.invitation?.token;if(!a)throw Error(`La invitación llegó sin token.`);let o=Hi(a),s=r.access?.full_name||n.dataset.studentName||`el alumno`;z.studentInvitation={fullName:s,username:r.access?.username||``,studentCode:r.student?.student_code||``,redeemUrl:o,expiresAtLabel:Ui(r.invitation?.expires_at)},z.staffTab=`alumnos`,U(`Enlace de acceso generado para ${s}. Compártelo; vence en 72 h.`),await K(z.profile)}catch(e){H(await bt(e,`No se pudo generar el enlace de acceso.`)),n.disabled=!1,n.textContent=`Enlace de acceso`}}}function Ki(e){let t=B.querySelector(`[data-advise-form="${e}"]`);if(!t)return;let n=(z.dashboard?.groups||[]).find(t=>t.students.some(t=>t.id===e))?.students.find(t=>t.id===e),r=n?.guardians||[];t.classList.toggle(`hidden`),t.classList.contains(`hidden`)||(r.length?(t.innerHTML=`
    <span class="card-label">Aviso para ${V(n?.full_name||`el alumno`)}</span>
    <select data-advise-guardian>
      ${r.map(e=>`
        <option value="${V(e.id)}" data-phone="${V(e.phone||``)}">
          ${V(e.full_name)}${e.relationship?` (${V(e.relationship)})`:``}
        </option>
      `).join(``)}
    </select>
    <textarea data-advise-body rows="3" placeholder="Escribe el aviso que quieres enviar…"></textarea>
    <div class="row">
      <button class="btn primary" data-advise-send="${V(e)}">Enviar por WhatsApp</button>
      <button class="btn ghost" data-advise-close="${V(e)}">Cerrar</button>
    </div>
  `,t.querySelector(`[data-advise-send]`).addEventListener(`click`,()=>qi(e,n)),t.querySelector(`[data-advise-close]`).addEventListener(`click`,()=>t.classList.add(`hidden`))):t.innerHTML=`<p class="empty-state">Este alumno no tiene tutores vinculados. Usa "Invitar tutor" primero.</p>`)}async function qi(e,n){let r=B.querySelector(`[data-advise-form="${e}"]`);if(!r)return;let i=r.querySelector(`[data-advise-guardian]`),a=r.querySelector(`[data-advise-body]`),o=i?.selectedOptions?.[0],s=i?.value,c=o?.dataset?.phone||``,l=o?.textContent?.trim()||`el tutor`,u=String(a?.value||``).trim();if(!u){H(`Escribe el aviso que quieres enviar.`);return}if(!c){H(`El tutor no tiene teléfono registrado. Edita su ficha o comparte el aviso por otro medio.`);return}let d=`Aviso sobre ${n?.full_name||`el alumno`}`;try{let{error:n}=await t.from(`guardian_messages`).insert({student_id:e,guardian_id:s,channel:`whatsapp`,subject:d,body:u,status:`sent`,sent_at:new Date().toISOString()});if(n)throw n;let i=[`Hola ${l} 👋`,d+`:`,u].join(`
`);window.open(`https://wa.me/${c.replace(/[^\d]/g,``)}?text=${encodeURIComponent(i)}`,`_blank`,`noopener`),U(`Aviso registrado. Se abrió WhatsApp para enviarlo.`),r.classList.add(`hidden`),await K(z.profile)}catch(e){H(e?.message||`No se pudo registrar el aviso.`)}}async function Ji(e,t){let n=B.querySelector(`[data-attendance-area="${e}"]`);if(!n)return;let r=B.querySelector(`[data-attendance-open="${e}"]`);if(!n.classList.contains(`hidden`)&&!t){n.classList.add(`hidden`),n.innerHTML=``,r&&(r.style.display=``);return}let i=wi(e);if(!i.length){H(`El grupo no tiene alumnos.`);return}n.classList.remove(`hidden`),n.innerHTML=`<div class="spinner" aria-hidden="true"></div>`,r&&(r.style.display=`none`),z.error=``,z.notice=``;let a=new Date().toISOString().slice(0,10);await Yi(e,i,n,t||a)}async function Yi(e,n,r,i){try{let{data:a,error:o}=await t.from(`attendance_sessions`).select(`id,session_date`).eq(`group_id`,e).eq(`session_date`,i).order(`created_at`,{ascending:!0}).limit(1).maybeSingle();if(o)throw o;if(!a){let n=await t.from(`attendance_sessions`).insert({group_id:e,session_date:i,created_by:z.profile?.id??null}).select(`id,session_date`).single();if(n.error)throw n.error;a=n.data}let s=await t.from(`attendance`).select(`student_id,status`).eq(`session_id`,a.id);if(s.error)throw s.error;let c=new Map((s.data||[]).map(e=>[e.student_id,e.status])),l=new Date().toISOString().slice(0,10);r.innerHTML=`
      <div class="attendance-toolbar">
        <label class="attendance-date">
          <span>Fecha</span>
          <input type="date" value="${V(i)}" max="${V(l)}" data-attendance-date>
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
            <li class="attendance-row" data-attendance-row data-student-id="${V(e.id)}" data-status="${V(t)}">
              <div class="attendance-who">
                <span class="avatar small">${V((e.full_name||`?`).slice(0,1).toUpperCase())}</span>
                <div>
                  <strong>${V(e.full_name)}</strong>
                  <small>${V(e.student_code)}</small>
                </div>
              </div>
              <div class="status-seg" role="group" aria-label="Estado de ${V(e.full_name)}">
                ${Object.entries(Ie).map(([e,n])=>`
                  <button class="status-btn ${t===e?`active`:``}" type="button" data-att-status="${e}">${V(n)}</button>
                `).join(``)}
              </div>
            </li>
          `}).join(``)}
      </ul>
      <div class="row end attendance-actions">
        <span class="muted" data-attendance-save-note><small>Los cambios se guardan por fecha.</small></span>
        <button class="btn primary" data-attendance-save="${V(a.id)}" data-attendance-group="${V(e)}">Guardar asistencia</button>
      </div>
    `,Xi(r,e,n),Zi(r)}catch(e){r.innerHTML=`<p class="empty-state">No se pudo cargar la asistencia: ${V(e?.message||`error`)}</p>`}}function Xi(e,t,n){let r=e.querySelector(`[data-attendance-date]`);r&&r.addEventListener(`change`,()=>{let i=r.value||new Date().toISOString().slice(0,10);e.innerHTML=`<div class="spinner" aria-hidden="true"></div>`,Yi(t,n,e,i)}),e.querySelectorAll(`[data-att-status]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.closest(`[data-attendance-row]`);n&&(n.dataset.status=t.dataset.attStatus,n.querySelectorAll(`[data-att-status]`).forEach(e=>{e.classList.toggle(`active`,e===t)}),Zi(e))})}),e.querySelectorAll(`[data-attendance-all]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.dataset.attendanceAll;e.querySelectorAll(`[data-attendance-row]`).forEach(e=>{e.dataset.status=n,e.querySelectorAll(`[data-att-status]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.attStatus===n)})}),Zi(e)})});let i=e.querySelector(`[data-attendance-dismiss]`);i&&i.addEventListener(`click`,()=>{e.classList.add(`hidden`),e.innerHTML=``;let n=B.querySelector(`[data-attendance-open="${t}"]`);n&&(n.style.display=``)});let a=e.querySelector(`[data-attendance-save]`);a&&a.addEventListener(`click`,()=>Qi(a.dataset.attendanceSave,t,a,e))}function Zi(e){let t=e.querySelector(`[data-attendance-summary]`);if(!t)return;let n={present:0,late:0,excused:0,absent:0};e.querySelectorAll(`[data-attendance-row]`).forEach(e=>{let t=e.dataset.status||`present`;n[t]!=null&&(n[t]+=1)});let r=Object.values(n).reduce((e,t)=>e+t,0);t.innerHTML=`
    <span class="pill pill-green">${n.present} presentes</span>
    <span class="pill pill-amber">${n.late} tarde</span>
    <span class="pill">${n.excused} justificados</span>
    <span class="pill pill-red">${n.absent} faltas</span>
    <span class="pill pill-blue">${r} alumnos</span>
  `}async function Qi(e,n,r,i){if(i){r.disabled=!0,r.textContent=`Guardando…`,z.error=``,z.notice=``;try{let n=[...i.querySelectorAll(`[data-attendance-row]`)],a=n.map(n=>t.from(`attendance`).upsert({session_id:e,student_id:n.dataset.studentId,status:n.dataset.status||`present`,recorded_by:z.profile?.id??null},{onConflict:`session_id,student_id`})),o=(await Promise.all(a)).find(e=>e.error)?.error;if(o)throw o;let s=i.querySelector(`[data-attendance-save-note]`);s&&(s.innerHTML=`<small>Guardado a las ${V(new Date().toLocaleTimeString(`es-MX`,{hour:`2-digit`,minute:`2-digit`}))} · ${n.length} alumnos.</small>`),r.disabled=!1,r.textContent=`Guardar asistencia`}catch(e){H(e?.message||`No se pudo guardar la asistencia.`),r.disabled=!1,r.textContent=`Guardar asistencia`}}}async function $i(e){e.preventDefault();let n=e.currentTarget,r=n.dataset.inviteForm,i=String(n.dataset.studentCode||`alumno`).toLowerCase(),a=new FormData(n),o=String(a.get(`full_name`)||``).trim(),s=String(a.get(`phone`)||``).trim(),c=String(a.get(`relationship`)||``).trim(),l=String(a.get(`email`)||``).trim().toLowerCase()||`tutor.${i}@tutores.ecoems.mx`;if(!o)return;let u=n.querySelector(`button[type="submit"]`);u&&(u.disabled=!0,u.textContent=`Creando…`),z.error=``,z.notice=``;try{let{data:e,error:i}=await t.functions.invoke(`invite-guardian`,{body:{student_id:r,full_name:o,phone:s||null,relationship:c||null,email:l}});if(i)throw i;if(!e?.ok)throw Error(e?.error||`No se pudo crear la invitación`);n.classList.add(`hidden`);let a=B.querySelector(`[data-invite-result="${r}"]`);a&&(a.classList.remove(`hidden`),a.innerHTML=`
        <span class="card-label">Invitación enviada · ${V(o)}</span>
        <p>${V(e.message||`Correo encolado para ${e.email||`el tutor`}.`)}</p>
        <p class="hint">El enlace de acceso viaja en el correo, no en esta pantalla ni en un chat. Si caduca, vuelve a generarlo con el mismo botón.</p>
      `)}catch(e){H(e?.message||`No se pudo crear la invitación. Revisa la conexión.`),u&&(u.disabled=!1,u.textContent=`Crear invitación`)}}async function ea(e,n){if(!e||n.disabled)return;if(!B.querySelector(`[data-consent-ack]`)?.checked){H(`Marca la casilla “He leído y entiendo” antes de aceptar el aviso de privacidad.`);return}z.error=``,z.notice=``,n.disabled=!0,n.textContent=`Enviando…`;let r=z.dashboard?.privacy?.version||Ae;try{let{data:n,error:i}=await t.functions.invoke(`guardian-consent`,{body:{student_id:e,document_version:r,accepted:!0,acknowledged:!0}});if(i)throw i;if(n?.status!==`accepted`)throw Error(n?.error||`No se pudo registrar el consentimiento`);z.notice=`Consentimiento registrado. Gracias por confiar en nosotros.`,await K(z.profile)}catch(e){H(await bt(e,`No se pudo registrar el consentimiento. Revisa la conexión e intenta de nuevo.`)),n.disabled=!1,n.textContent=`Aceptar y ver datos`}}async function ta(e,n,r){if(!e||r.disabled)return;let i=n?`a ${n}`:`a este alumno`;if(typeof window.confirm==`function`&&window.confirm(`¿Revocar el consentimiento ${i}? Dejarás de ver su información hasta que vuelvas a aceptar el aviso de privacidad.`)){z.error=``,z.notice=``,r.disabled=!0,r.textContent=`Revocando…`;try{let{data:n,error:r}=await t.functions.invoke(`guardian-consent`,{body:{student_id:e,revoke:!0,confirm:!0}});if(r)throw r;if(n?.status!==`revoked`)throw Error(n?.error||`No se pudo revocar el consentimiento`);z.notice=`Consentimiento revocado. La información del alumno ya no se muestra.`,await K(z.profile)}catch(e){H(await bt(e,`No se pudo revocar el consentimiento. Intenta de nuevo.`)),r.disabled=!1,r.textContent=`Revocar consentimiento`}}}async function na(){await t.auth.signOut(),Xe(),et(),z.session=null,z.profile=null,z.dashboard=null,z.dashboardError=``,z.error=``,z.notice=``,z.mode=`student`,He=null,G()}function ra(e){if(!e)return;if(B=e,et(),!n){it();return}let r=new URLSearchParams(window.location.search).get(`link_token`);r?(t.auth.signOut().catch(()=>{}),vt(r)):(rt(),document.addEventListener(`click`,e=>{e.target.closest(`#data-request-btn`)&&ft()}),window.addEventListener(`hashchange`,Et),t.auth.getSession().then(({data:e})=>{e.session?St(e.session):G()}),t.auth.onAuthStateChange((e,t)=>{e===`SIGNED_OUT`?(Xe(),et(),z.session=null,z.profile=null,z.dashboard=null,z.dashboardError=``,z.view=`dashboard`,z.unitView=null,z.unitResults={},He=null,G()):e===`PASSWORD_RECOVERY`&&t?(async()=>{await St(t),z.profile&&(z.passwordRecovery=!0,z.view=`change-password`,ht())})():t&&(e===`SIGNED_IN`||e===`TOKEN_REFRESHED`)&&St(t)}))}ra(document.querySelector(`#app`));