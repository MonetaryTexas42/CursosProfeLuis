import{i as e}from"./supabase-7ZEGS8Ys.js";import{n as t,r as n,t as r}from"./hv-exam-data-CUaojWfp.js";var i=document.querySelector(`#app`),a=[`A`,`B`,`C`,`D`],o={answers:new Map,revealed:new Map,graded:!1,mode:`local`,sessionId:null,questionIds:new Map,startedAt:null,official:{loading:!0,available:!1,enabled:!1,inProgress:null,error:``,status:null}};function s(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}async function c(){if(!e)o.official.loading=!1;else try{let{data:t}=await e.auth.getSession();if(!t?.session){o.official.loading=!1;return}let[n,r]=await Promise.all([e.rpc(`app_effective_hv_exam_status`),e.rpc(`app_resume_hv_exam`)]);if(n.error){o.official.loading=!1;return}o.official.status=n.data,o.official.available=!0,o.official.enabled=!!n.data?.enabled,o.official.inProgress=r.error?null:r.data}catch{o.official.loading=!1}finally{o.official.loading=!1}}function l(e){o.mode=`official`,o.sessionId=e.sessionId,o.startedAt=e.startedAt?new Date(e.startedAt).getTime():Date.now(),o.answers=new Map,o.questionIds=new Map;for(let t of e.sections||[])for(let e of t.questions||[])o.questionIds.set(e.key,e.id),e.selectedIndex!=null&&o.answers.set(e.key,Number(e.selectedIndex))}async function u(){if(e){o.official.error=``;try{let{data:t,error:n}=await e.rpc(`app_start_hv_exam`);if(n)throw n;l(t),_()}catch(e){o.official.error=e?.message||`No se pudo iniciar el examen.`,_()}}}async function d(){let e=o.official.inProgress;e&&(l(e),_())}async function f(){if(e&&o.sessionId){o.official.error=``,_();try{let{data:n,error:r}=await e.rpc(`app_finish_hv_exam`,{p_session_id:o.sessionId});if(r)throw r;for(let e of n.sections||[])for(let n of e.questions||[]){o.revealed.set(n.key,!0);let e=t.find(e=>e.id===n.key);e&&(e._correctIndex=n.correctIndex),e&&(e._explanation=n.explanation||e.explanation),n.selectedIndex!=null&&o.answers.set(n.key,Number(n.selectedIndex))}o.official.result=n,_(),window.scrollTo({top:0,behavior:`smooth`})}catch(e){o.official.error=e?.message||`No se pudo entregar el examen.`,_()}}}async function p(t,n){if(!e||!o.sessionId)return;let r=o.questionIds.get(t);if(!r)return;let i=Math.max(0,Date.now()-(o.startedAt||Date.now()));try{await e.rpc(`app_answer_hv_exam`,{p_session_id:o.sessionId,p_question_id:r,p_selected_index:n,p_duration_ms:Math.min(i,2147483647)})}catch{}}function m(){return`
    <header class="top">
      <a class="brand" href="./" aria-label="ECOEMS inicio">
        <span class="brand-mark">E</span>
        <span>ECOEMS <small>Plataforma</small></span>
      </a>
      <div class="top-actions">
        <a class="btn ghost" href="./">← Volver al panel</a>
      </div>
    </header>
  `}function h(e){return`
    <div class="section-title hv-section-head" id="sec-${s(e.id)}">
      <div>
        <span class="card-label">Sección ${e.num} de ${n.length}</span>
        <h2>${s(e.titulo)}</h2>
      </div>
      <span class="pill info">${e.preguntas} reactivos</span>
    </div>
  `}function g(e){let n=o.answers.get(e.id),r=n!=null,i=o.mode===`official`,c=!!o.official.result,l=i?c:o.graded,u=e._correctIndex==null?e.correctIndex:e._correctIndex,d=e._explanation||e.explanation;return`
    <article class="card wide lec-question" id="q-${s(e.id)}">
      <div class="lec-question-head">
        <span class="lec-question-num mono">P${String(t.indexOf(e)+1).padStart(2,`0`)}</span>
        <div>
          <span class="card-label">${s(e.sectionTitle)}</span>
          <h3>${s(e.prompt)}</h3>
        </div>
        <span class="pill ${r?`success`:``}">${r?`Respondida`:`Sin responder`}</span>
      </div>
      ${e.texto?`
        <div class="hv-texto">
          ${s(e.texto).replaceAll(`

`,`<br><br>`)}
        </div>
      `:``}
      <div class="lec-options">
        ${e.options.map((t,r)=>{let i=n===r;return`
            <button type="button"
              class="lec-option ${i?`selected`:``} ${l?r===u?`correct`:i&&r!==u?`incorrect`:``:``}"
              data-answer="${e.id}" data-option="${r}"
              ${l?`disabled`:``}>
              <span class="exam-letter">${a[r]}</span>
              <span>${s(t)}</span>
              ${l&&r===u?`<span class="lec-check" aria-label="Correcta">✓</span>`:``}
            </button>
          `}).join(``)}
      </div>
      ${l?`
        <div class="lec-explanation">
          <span class="card-label">Explicación</span>
          <p><strong>Correcta: ${a[u]}</strong> — ${s(d)}</p>
        </div>
      `:i?`<p class="muted" style="margin-top:10px"><small>Tu respuesta se guarda automáticamente. Al entregar verás la calificación y la explicación.</small></p>`:``}
    </article>
  `}function _(){let e=t.filter(e=>o.answers.has(e.id)).length;i.innerHTML=`
    <div class="shell">
      ${m()}
      <main id="main-content" tabindex="-1" class="dashboard lec-page">
        <section class="student-hero lec-hero">
          <div class="student-hero-row">
            <div class="student-hero-copy">
              <span class="kicker">${o.mode===`official`?`Examen oficial · Se guarda tu avance`:`Disponible para alumnos · Formato ECOEMS`}</span>
              <h1>${s(r.titulo)}</h1>
              <p class="muted">${s(r.descripcion)}</p>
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
              <div class="student-hero-stat-value">${r.secciones}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">❓ <span>Preguntas</span></div>
              <div class="student-hero-stat-value">${r.preguntas}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">🎯 <span>Tipo examen ECOEMS</span></div>
              <div class="student-hero-stat-value">${r.tipoExamen}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">✅ <span>Respondidas</span></div>
              <div class="student-hero-stat-value">${e} de ${r.preguntas}</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">⏱ <span>Tiempo sugerido</span></div>
              <div class="student-hero-stat-value">${r.minutosSugeridos} min</div>
            </div>
            <div class="student-hero-stat">
              <div class="student-hero-stat-label">🛡 <span>Modalidad</span></div>
              <div class="student-hero-stat-value">Supervisado</div>
            </div>
          </div>
        </section>

        ${o.official.loading?``:`
          ${o.mode===`official`?`
            <article class="card wide lec-note" style="margin-top:14px">
              <span class="card-label">Modo oficial</span>
              <p><strong>Tus respuestas se están guardando.</strong> ${o.official.result?`Examen entregado. Puntaje: <strong>${Number(o.official.result.score).toFixed(2)}%</strong> (${o.official.result.correctAnswers}/${o.official.result.totalQuestions} aciertos).`:`Cuando termines, presiona “Entregar examen” para ver tu calificación.`}</p>
              ${o.official.error?`<p class="notice" style="margin-top:8px">${s(o.official.error)}</p>`:``}
            </article>
          `:o.official.available&&o.official.enabled?`
            <article class="card wide lec-note" style="margin-top:14px">
              <span class="card-label">Examen oficial</span>
              <p>Este examen ya está aprobado. Si lo inicias con tu cuenta, tus respuestas y tu resultado quedarán registrados para tu profesor.</p>
              <div class="row" style="margin-top:10px;gap:10px;flex-wrap:wrap">
                ${o.official.inProgress?`<button class="btn primary" id="hv-resume-official">Continuar examen →</button>`:`<button class="btn primary" id="hv-start-official">Iniciar examen oficial →</button>`}
                <span class="muted"><small>También puedes practicar abajo sin guardar (modo práctica).</small></span>
              </div>
              ${!o.official.inProgress&&o.official.status?.lastScore!=null?`
                <div class="exam-result-banner tone-${Number(o.official.status.lastScore)>=70?`success`:Number(o.official.status.lastScore)>=60?`warning`:`danger`}" style="margin-top:12px">
                  ${Number(o.official.status.lastScore)>=70?`🏅`:`⏱`} Tu último resultado: <strong>${Number(o.official.status.lastScore).toFixed(2)}%</strong> (${o.official.status.lastCorrectAnswers}/${o.official.status.lastTotalQuestions} aciertos).
                </div>
              `:``}
              ${o.official.error?`<p class="notice" style="margin-top:8px">${s(o.official.error)}</p>`:``}
            </article>
          `:``}
        `}

        ${o.mode!==`official`&&o.graded?(()=>{let e=t.length,n=t.filter(e=>o.answers.get(e.id)===e.correctIndex).length;return`
            <article class="card wide lec-note" style="margin-top:14px">
              <span class="card-label">Resultado</span>
              <p><strong>Tu calificación:</strong> ${(n/e*100).toFixed(2)}% (${n}/${e} aciertos).</p>
            </article>
          `})():``}

        ${n.map(e=>`
          ${h(e)}
          ${t.filter(t=>t.sectionKey===e.id).map(g).join(``)}
        `).join(``)}

        ${o.mode===`official`&&!o.official.result?`
        <article class="card wide lec-note">
          <span class="card-label">Entregar</span>
          <p>Cuando hayas respondido todas las preguntas, entrega tu examen para ver tu calificación y la explicación de cada respuesta.</p>
          <div class="row" style="margin-top:10px">
            <button class="btn primary" id="hv-finish-official">Entregar examen</button>
          </div>
        </article>
        `:``}

        ${o.mode===`official`?``:`
        <article class="card wide lec-note">
          <span class="card-label">${o.graded?`Resultado`:`Calificar`}</span>
          ${o.graded?(()=>{let e=t.length,n=t.filter(e=>o.answers.get(e.id)===e.correctIndex).length;return`<p><strong>Calificación:</strong> ${(n/e*100).toFixed(2)}% (${n}/${e} aciertos). Revisa abajo la explicación de cada pregunta.</p>
              <div class="row" style="margin-top:10px"><button class="btn ghost" id="hv-reset-all">Reiniciar examen</button></div>`})():`
            <p>Cuando termines, presiona <strong>Calificar</strong> para ver tu puntaje y la explicación de cada respuesta.</p>
            <div class="row" style="margin-top:10px">
              <button class="btn primary" id="hv-grade">Calificar examen</button>
            </div>
          `}
        </article>
        `}

        <article class="card wide lec-note">
          <span class="card-label">Nota</span>
          <p>${o.mode===`official`?`Tus respuestas quedaron registradas en tu cuenta. Tu profesor puede ver tu resultado en el panel.`:`Modo práctica: puedes intentarlo las veces que quieras. Si inicias sesión como alumno, también podrás contestarlo en modo oficial para que tu profesor vea tu resultado.`}</p>
        </article>
      </main>
    </div>
  `,v()}function v(){i.querySelectorAll(`[data-answer]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.answer,n=Number(e.dataset.option),r=o.mode===`official`,i=!!o.official.result;r&&i||(r||!o.graded)&&(o.answers.set(t,n),r&&p(t,n),_())})}),i.querySelector(`#hv-print`)?.addEventListener(`click`,()=>window.print()),i.querySelector(`#hv-start-official`)?.addEventListener(`click`,u),i.querySelector(`#hv-resume-official`)?.addEventListener(`click`,d),i.querySelector(`#hv-finish-official`)?.addEventListener(`click`,()=>{let e=t.filter(e=>o.answers.has(e.id)).length,n=t.length-e,r=n>0?`Te faltan ${n} pregunta(s) por responder. ¿Quieres entregar de todas formas?`:`¿Entregar examen? Podrás ver tu calificación y la explicación de cada respuesta.`;window.confirm(r)&&f()}),i.querySelector(`#hv-grade`)?.addEventListener(`click`,()=>{let e=t.filter(e=>o.answers.has(e.id)).length,n=t.length-e;n>0&&!window.confirm(`Te faltan ${n} pregunta(s). ¿Calificar de todas formas?`)||(o.graded=!0,_(),window.scrollTo({top:0,behavior:`smooth`}))}),i.querySelector(`#hv-reset-all`)?.addEventListener(`click`,()=>{o.answers=new Map,o.graded=!1,_(),window.scrollTo({top:0,behavior:`smooth`})})}(async function(){_(),await c(),o.official.inProgress&&l(o.official.inProgress),_()})();