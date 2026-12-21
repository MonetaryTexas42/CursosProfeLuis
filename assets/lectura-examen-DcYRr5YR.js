import{i as e}from"./supabase-7ZEGS8Ys.js";import{i as t,n,r,t as i}from"./lectura-exam-data-CVpRb_wI.js";var a=document.querySelector(`#app`),o=[`A`,`B`,`C`,`D`],s={answers:new Map,revealed:new Map,graded:!1,mode:`local`,sessionId:null,questionIds:new Map,startedAt:null,official:{loading:!0,available:!1,enabled:!1,inProgress:null,error:``,status:null}};function c(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}async function l(){if(!e)s.official.loading=!1;else try{let{data:t}=await e.auth.getSession();if(!t?.session){s.official.loading=!1;return}let[n,r]=await Promise.all([e.rpc(`app_effective_reading_exam_status`),e.rpc(`app_resume_reading_exam`)]);if(n.error){s.official.loading=!1;return}s.official.status=n.data,s.official.available=!0,s.official.enabled=!!n.data?.enabled,s.official.inProgress=r.error?null:r.data}catch{s.official.loading=!1}finally{s.official.loading=!1}}function u(e){s.mode=`official`,s.sessionId=e.sessionId,s.startedAt=e.startedAt?new Date(e.startedAt).getTime():Date.now(),s.answers=new Map,s.questionIds=new Map;for(let t of e.sections||[])for(let e of t.questions||[])s.questionIds.set(e.key,e.id),e.selectedIndex!=null&&s.answers.set(e.key,Number(e.selectedIndex))}async function d(){if(e){s.official.error=``;try{let{data:t,error:n}=await e.rpc(`app_start_reading_exam`);if(n)throw n;u(t),(async function(){v(),await l(),s.official.inProgress&&u(s.official.inProgress),v()})()}catch(e){s.official.error=e?.message||`No se pudo iniciar el examen.`,v()}}}async function f(){let e=s.official.inProgress;e&&(u(e),v())}async function p(){if(e&&s.sessionId){s.official.error=``,v();try{let{data:t,error:n}=await e.rpc(`app_finish_reading_exam`,{p_session_id:s.sessionId});if(n)throw n;for(let e of t.sections||[])for(let t of e.questions||[]){s.revealed.set(t.key,!0);let e=i.find(e=>e.id===t.key);e&&(e._correctIndex=t.correctIndex),e&&(e._explanation=t.explanation||e.explanation),t.selectedIndex!=null&&s.answers.set(t.key,Number(t.selectedIndex))}s.official.result=t,v(),window.scrollTo({top:0,behavior:`smooth`})}catch(e){s.official.error=e?.message||`No se pudo entregar el examen.`,v()}}}async function m(t,n){if(!e||!s.sessionId)return;let r=s.questionIds.get(t);if(!r)return;let i=Math.max(0,Date.now()-(s.startedAt||Date.now()));try{await e.rpc(`app_answer_reading_exam`,{p_session_id:s.sessionId,p_question_id:r,p_selected_index:n,p_duration_ms:Math.min(i,2147483647)})}catch{}}function h(){return`
    <header class="top">
      <a class="brand" href="./" aria-label="ECOEMS inicio">
        <span class="brand-mark">E</span>
        <span>ECOEMS <small>Plataforma</small></span>
      </a>
      <div class="top-actions">
        <a class="btn ghost" href="./">← Volver al panel</a>
      </div>
    </header>
  `}function g(e){return`
    <article class="card wide lec-reading" id="${c(e.id)}">
      <div class="lec-reading-head">
        <div>
          <span class="card-label">${c(e.tipo)}</span>
          <h2>${c(e.titulo)}</h2>
        </div>
        <span class="pill violet">${c(e.autor)}</span>
      </div>
      <div class="lec-texto">
        ${c(e.texto).replaceAll(`

`,`<br><br>`)}
      </div>
    </article>
  `}function _(e){let n=t[e.lecturaId]||{},r=s.answers.get(e.id),a=r!=null,l=i.indexOf(e)+1,u=s.mode===`official`,d=!!s.official.result,f=u?d:s.graded,p=e._correctIndex==null?e.correctIndex:e._correctIndex,m=e._explanation||e.explanation;return`
    <article class="card wide lec-question" id="q-${c(e.id)}">
      <div class="lec-question-head">
        <span class="lec-question-num mono">P${String(l).padStart(2,`0`)}</span>
        <div>
          <span class="card-label">Lectura: ${c(n.titulo||``)}</span>
          <h3>${c(e.prompt)}</h3>
        </div>
        <span class="pill ${a?`success`:``}">${a?`Respondida`:`Sin responder`}</span>
      </div>
      <div class="lec-options">
        ${e.options.map((t,n)=>{let i=r===n;return`
            <button type="button"
              class="lec-option ${i?`selected`:``} ${f?n===p?`correct`:i&&n!==p?`incorrect`:``:``}"
              data-answer="${e.id}" data-option="${n}"
              ${f?`disabled`:``}>
              <span class="exam-letter">${o[n]}</span>
              <span>${c(t)}</span>
              ${f&&n===p?`<span class="lec-check" aria-label="Correcta">✓</span>`:``}
            </button>
          `}).join(``)}
      </div>
      ${f?`
        <div class="lec-explanation">
          <span class="card-label">Explicación</span>
          <p><strong>Correcta: ${o[p]}</strong> — ${c(m)}</p>
        </div>
      `:u?`<p class="muted" style="margin-top:10px"><small>Tu respuesta se guarda automáticamente. Al entregar verás la calificación y la explicación.</small></p>`:``}
    </article>
  `}function v(){let e=i.filter(e=>s.answers.has(e.id)).length;a.innerHTML=`
    <div class="shell">
      ${h()}
      <main id="main-content" tabindex="-1" class="dashboard lec-page">
        <section class="student-hero lec-hero">
          <div class="student-hero-row">
            <div class="student-hero-copy">
              <span class="kicker">${s.mode===`official`?`Examen oficial · Se guarda tu avance`:`Disponible para alumnos · Práctica de comprensión lectora`}</span>
              <h1>${c(n.titulo)}</h1>
              <p class="muted">${c(n.descripcion)}</p>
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
              <div class="student-hero-stat-value">${n.lecturas}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">❓ <span>Preguntas</span></div>
              <div class="student-hero-stat-value">${n.preguntas}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">✅ <span>Respondidas</span></div>
              <div class="student-hero-stat-value">${e} de ${n.preguntas}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">⏱ <span>Tiempo sugerido</span></div>
              <div class="student-hero-stat-value">${n.minutosSugeridos} min</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">🛡 <span>Modalidad</span></div>
              <div class="student-hero-stat-value">Supervisado</div>
            </div>
          </div>
        </section>

        ${s.official.loading?``:`
          ${s.mode===`official`?`
            <article class="card wide lec-note" style="margin-top:14px">
              <span class="card-label">Modo oficial</span>
              <p><strong>Tus respuestas se están guardando.</strong> ${s.official.result?`Examen entregado. Puntaje: <strong>${Number(s.official.result.score).toFixed(2)}%</strong> (${s.official.result.correctAnswers}/${s.official.result.totalQuestions} aciertos).`:`Cuando termines, presiona “Entregar examen” para ver tu calificación.`}</p>
              ${s.official.error?`<p class="notice" style="margin-top:8px">${c(s.official.error)}</p>`:``}
            </article>
          `:s.official.available&&s.official.enabled?`
            <article class="card wide lec-note" style="margin-top:14px">
              <span class="card-label">Examen oficial</span>
              <p>Este examen ya está aprobado. Si lo inicias con tu cuenta, tus respuestas y tu resultado quedarán registrados para tu profesor.</p>
              <div class="row" style="margin-top:10px;gap:10px;flex-wrap:wrap">
                ${s.official.inProgress?`<button class="btn primary" id="lec-resume-official">Continuar examen →</button>`:`<button class="btn primary" id="lec-start-official">Iniciar examen oficial →</button>`}
                <span class="muted"><small>También puedes practicar abajo sin guardar (modo práctica).</small></span>
              </div>
              ${s.official.error?`<p class="notice" style="margin-top:8px">${c(s.official.error)}</p>`:``}
            </article>
          `:``}
        `}

        ${s.mode!==`official`&&s.graded?(()=>{let e=i.length,t=i.filter(e=>s.answers.get(e.id)===e.correctIndex).length;return`
            <article class="card wide lec-note" style="margin-top:14px">
              <span class="card-label">Resultado</span>
              <p><strong>Tu calificación:</strong> ${(t/e*100).toFixed(2)}% (${t}/${e} aciertos).</p>
            </article>
          `})():``}

        <div class="section-title">
          <div>
            <span class="card-label">Lecturas</span>
            <h2>Cinco textos para leer con calma</h2>
          </div>
          <span class="pill info">Un cuento · Un texto de divulgación · Un artículo de opinión · Una crónica · Un texto cultural</span>
        </div>
        ${r.map(g).join(``)}

        <div class="section-title">
          <div>
            <span class="card-label">Preguntas</span>
            <h2>Treinta reactivos de opción múltiple</h2>
          </div>
          <span class="pill violet">6 por lectura</span>
        </div>
        ${i.map(_).join(``)}

        ${s.mode===`official`&&!s.official.result?`
        <article class="card wide lec-note">
          <span class="card-label">Entregar</span>
          <p>Cuando hayas respondido todas las preguntas, entrega tu examen para ver tu calificación y la explicación de cada respuesta.</p>
          <div class="row" style="margin-top:10px">
            <button class="btn primary" id="lec-finish-official">Entregar examen</button>
          </div>
        </article>
        `:``}

        ${s.mode===`official`?``:`
        <article class="card wide lec-note">
          <span class="card-label">${s.graded?`Resultado`:`Calificar`}</span>
          ${s.graded?(()=>{let e=i.length,t=i.filter(e=>s.answers.get(e.id)===e.correctIndex).length;return`<p><strong>Calificación:</strong> ${(t/e*100).toFixed(2)}% (${t}/${e} aciertos). Revisa abajo la explicación de cada pregunta.</p>
              <div class="row" style="margin-top:10px"><button class="btn ghost" id="lec-reset-all">Reiniciar examen</button></div>`})():`
            <p>Cuando termines, presiona <strong>Calificar</strong> para ver tu puntaje y la explicación de cada respuesta.</p>
            <div class="row" style="margin-top:10px">
              <button class="btn primary" id="lec-grade">Calificar examen</button>
            </div>
          `}
        </article>
        `}

        <article class="card wide lec-note">
          <span class="card-label">Nota</span>
          <p>${s.mode===`official`?`Tus respuestas quedaron registradas en tu cuenta. Tu profesor puede ver tu resultado en el panel.`:`Modo práctica: puedes intentarlo las veces que quieras. Si inicias sesión como alumno, también podrás contestarlo en modo oficial para que tu profesor vea tu resultado.`}</p>
        </article>
      </main>
    </div>
  `,y()}function y(){a.querySelectorAll(`[data-answer]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.answer,n=Number(e.dataset.option),r=s.mode===`official`,i=!!s.official.result;r&&i||(r||!s.graded)&&(s.answers.set(t,n),r&&m(t,n),v())})}),a.querySelector(`#lec-print`)?.addEventListener(`click`,()=>window.print()),a.querySelector(`#lec-start-official`)?.addEventListener(`click`,d),a.querySelector(`#lec-resume-official`)?.addEventListener(`click`,f),a.querySelector(`#lec-finish-official`)?.addEventListener(`click`,()=>{let e=i.filter(e=>s.answers.has(e.id)).length,t=i.length-e,n=t>0?`Te faltan ${t} pregunta(s) por responder. ¿Quieres entregar de todas formas?`:`¿Entregar examen? Podrás ver tu calificación y la explicación de cada respuesta.`;window.confirm(n)&&p()}),a.querySelector(`#lec-grade`)?.addEventListener(`click`,()=>{let e=i.filter(e=>s.answers.has(e.id)).length,t=i.length-e;t>0&&!window.confirm(`Te faltan ${t} pregunta(s). ¿Calificar de todas formas?`)||(s.graded=!0,v(),window.scrollTo({top:0,behavior:`smooth`}))}),a.querySelector(`#lec-reset-all`)?.addEventListener(`click`,()=>{s.answers=new Map,s.graded=!1,v(),window.scrollTo({top:0,behavior:`smooth`})})}v();