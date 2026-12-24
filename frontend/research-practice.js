'use strict';

const root = document.querySelector('#practice');
const params = new URLSearchParams(location.search);
const number = Number(params.get('lesson'));
const grade = Number(params.get('grade') || 5);
const isGrade5 = grade === 5;
if (Number.isInteger(grade) && Number.isInteger(number)) {
  document.title = grade + " класс · Занятие " + number + " · Практикум";
}
function enableZoom() {
  if (!window.HTMLDialogElement) return;
  for (const img of root.querySelectorAll(".practice-content img")) {
    const original = img.closest("a");
    if (original && original.href === img.src && original.childElementCount === 1) original.replaceWith(img);
    if (img.closest("a,button,label,[role=button]")) continue;
    img.setAttribute("role","button");
    img.tabIndex = 0;
    img.title = "Увеличить изображение";
    img.setAttribute('aria-label', 'Увеличить изображение. ' + (img.alt || img.closest('figure')?.querySelector('figcaption')?.textContent || ''));
    img.onkeydown = e => {
      if(e.key==="Enter" || e.key===" ") { e.preventDefault(); img.click(); }
    };
    const zoom = document.createElement('button');
    zoom.type='button';
    zoom.className='zoom-hint';
    const grid=img.closest('.frame-examples,.seed-cards');
    if (grid) {
      if (!grid.previousElementSibling?.classList.contains('zoom-guide')) {
        grid.insertAdjacentHTML('beforebegin','<p class="zoom-guide">Нажми на картинку или на плюс, чтобы рассмотреть детали.</p>');
      }
      zoom.setAttribute('aria-label','Увеличить изображение '+(img.closest('figure')?.querySelector('figcaption')?.textContent || img.alt));
      zoom.classList.add('zoom-small');
    } else zoom.textContent='Увеличить изображение';
    zoom.setAttribute('aria-haspopup','dialog');
    const caption = img.closest('figure')?.querySelector('figcaption a');
    if (caption && caption.href===img.src) caption.replaceWith(zoom);
    else if (img.closest('.illustrated-source')) {
      const wrapper=document.createElement('div');
      img.replaceWith(wrapper);
      wrapper.append(img,zoom);
    } else img.after(zoom);
    zoom.onclick = () => img.click();
    img.onclick = () => {
      const returnFocus = document.activeElement === zoom ? zoom : img;
      const dialog = document.createElement("dialog");
      dialog.className = "picture-view";
      dialog.setAttribute("aria-label", "Просмотр изображения");
      dialog.innerHTML = `<header><button aria-label="Уменьшить">−</button><output></output><button aria-label="Увеличить">+</button><button autofocus>Закрыть</button></header><div><img></div>`;
      const picture = dialog.querySelector("img");
      picture.alt = img.alt;
      picture.src = img.currentSrc || img.src;
      const area = picture.parentElement;
      const [minus,plus,close] = dialog.querySelectorAll("button");
      let scale = 1;
      function resize(value) {
        const x = (area.scrollLeft+area.clientWidth/2)/scale;
        const y = (area.scrollTop+area.clientHeight/2)/scale;
        scale = Math.min(5,Math.max(1,value));
        picture.style.width = scale*100+"%";
        minus.disabled = scale===1;
        plus.disabled = scale===5;
        dialog.querySelector("output").textContent = scale*100+"%";
        area.scrollLeft=x*scale-area.clientWidth/2;
        area.scrollTop=y*scale-area.clientHeight/2;
      }
      minus.onclick = () => resize(scale-.5);
      plus.onclick = () => resize(scale+.5);
      close.onclick = () => dialog.close();
      dialog.onclick = e => { if(e.target===dialog) dialog.close(); };
      dialog.onclose = () => { dialog.remove(); returnFocus.focus({preventScroll:true}); };
      const help=document.createElement('p');
      help.textContent='Меняй масштаб кнопками − и +. Чтобы увидеть края, прокрути изображение.';
      dialog.append(help);
      document.body.append(dialog);
      dialog.showModal();
      resize(innerWidth<680 ? 2 : 1);
      area.scrollLeft=area.scrollTop=0;
    };
  }
}
const escapeText = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

async function start() {
  if (![5, 6, 7, 8].includes(grade) || !Number.isInteger(number) || number < 1 || number > (grade >= 7 ? 34 : 17)) throw new Error('Урок не найден.');
  document.querySelector('#lesson-link').href = `index.html#lesson-${grade}-${number}`;
  const base = `assets/lessons/${grade}/${String(number).padStart(2, '0')}/`;
  const response = await fetch(base + 'practice.json?v=review-9');
  if (!response.ok) throw new Error('Не удалось загрузить задания. Обнови страницу.');
  const course = await response.json();
  if (course.lesson !== number || (course.grade || 5) !== grade) throw new Error('Материалы относятся к другому занятию. Обнови страницу.');
  const storageKey = lesson => `trajectory-local-practice-${grade}-${lesson}`;
  function readSaved(lesson) {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey(lesson)) || 'null');
      return saved && saved.version === course.version && Array.isArray(saved.state?.records) ? saved : null;
    } catch { return null; }
  }
  function newAttempt() { return { index: 0, records: [], drafts: {}, frameViews: {}, reveals: {}, timers: {} }; }
  let state = readSaved(number)?.state || newAttempt();
  if (!Number.isInteger(state.index) || state.index < 0 || state.index > course.steps.length) state = newAttempt();
  let storageAvailable = true;
  let timerInterval;

  function persist() {
    const snapshot = activeSteps().slice(0, state.records.length).map((step, i) => ({
      title: step.title,
      items: step.questions.filter(q => isAnsweredQuestion(q)).map(q => ({ title: q.title, value: label(q.id, state.records[i]?.answers?.[q.id] || '') }))
    }));
    try { localStorage.setItem(storageKey(number), JSON.stringify({ version: course.version, state, snapshot, updatedAt: new Date().toISOString() })); }
    catch { storageAvailable = false; }
  }

  function restart() {
    // A new project invalidates conclusions built from its older plan/data.
    if (isGrade5 && number >= 14) {
      try { for (let lesson = number + 1; lesson <= 17; lesson++) localStorage.removeItem(storageKey(lesson)); } catch {}
    }
    state = newAttempt();
    persist();
    render();
  }

  function projectContextHtml(lessons = []) {
    return lessons.map(lesson => {
      const saved = readSaved(lesson);
      const currentRoute = recorded('project-route') || state.drafts[0]?.['project-route'];
      const savedRoute = saved?.state.records.map(r => r.answers?.['project-route']).find(value => value !== undefined);
      if (currentRoute && savedRoute !== undefined && currentRoute !== savedRoute) return `<p class="practice-info">Запись урока ${lesson} относится к другому варианту проекта. Для выбранного варианта подготовь отдельный план и первичную запись.</p>`;
      const content = saved?.snapshot?.filter(stage => stage.items.length).map(stage =>
        `<h3>${escapeText(stage.title)}</h3>${stage.items.map(item => `<p><strong>${escapeText(item.title)}</strong><br>${escapeText(item.value)}</p>`).join('')}`
      ).join('');
      return content ? `<details class="project-context"><summary>Твои сохранённые записи · урок ${lesson}</summary>${content}</details>`
        : `<p class="practice-info">Сохранённой записи урока ${lesson} в этом браузере нет. Если используешь учебный набор вместо своей таблицы, отметь восстановление записи.</p>`;
    }).join('');
  }

  function recorded(id) {
    for (const record of state.records) {
      if (record?.answers && id in record.answers) return record.answers[id];
    }
    return '';
  }

  function activeSteps() {
    const previousRoute = isGrade5 && number > 14 ? (readSaved(number - 1)?.state.records || []).map(r => r.answers?.['project-route']).find(v => v !== undefined) : undefined;
    const route = recorded('project-route') || state.drafts[0]?.['project-route'] || previousRoute || '0';
    return course.steps.map(step => step.variants?.[route] || step);
  }

  function pickLabel(q, value) {
    const i = q?.picks?.indexOf(String(value)) ?? -1;
    if (i < 0) return value;
    return q.pickLabels?.[i] ?? (q.pickPrefix || '') + value + (q.pickSuffix || '');
  }

  function picksHtml(q, saved = '') {
    const multi = Boolean(q.pickCount);
    const values = multi ? (saved.match(/\d+/g) || []) : [saved];
    const legacy = saved && saved !== 'Устное обсуждение' && !multi && !q.picks.includes(saved);
    const items = legacy ? [...q.picks, saved] : q.picks;
    return `<div class="value-picks${multi ? ' multi-picks' : ''}">
      ${multi ? `<input type="hidden" name="${q.id}" value="${escapeText(saved)}">` : ''}
      ${items.map(v => `<label><input ${multi ? 'type="checkbox"' : `type="radio" name="${q.id}" required`} value="${escapeText(v)}" ${values.includes(v) ? 'checked' : ''}><span>${escapeText(pickLabel(q,v))}</span></label>`).join('')}
    </div>`;
  }

  function label(id, value) {
    const question = activeSteps().flatMap(step => step.questions).find(item => item.id === id);
    return question?.options ? question.options[Number(value)] ?? value : pickLabel(question, value);
  }

  function recordsHtml(ids) {
    return ids.map(id => {
      const question = activeSteps().flatMap(step => step.questions).find(item => item.id === id);
      const value = recorded(id);
      return `<p><strong>${escapeText(question?.title || id)}</strong><br>${escapeText(value === '' ? 'Записи нет' : label(id, value))}</p>`;
    }).join('');
  }

  function isAnsweredQuestion(question) {
    return Boolean(question.options || ['short', 'write', 'date'].includes(question.mode));
  }

  const { isCorrect, isMissing } = PracticeAnswers;

  function correctLabel(question, expected) {
    if (grade === 6 && question.acceptedOptions) return question.acceptedOptions.map(i => question.options[i]).join(' или ');
    return question.options ? question.options[Number(expected)] : pickLabel(question, expected);
  }

  function expectedAnswer(question) {
    const saved = recorded(question.id);
    if (question.previouslyWritten && !question.picks.includes(saved)) return null;
    if (isMissing(question, saved)) return null;
    if (question.mode === 'short' && saved === 'Устное обсуждение') return null;
    if (question.options && saved !== '' && !/^\d+$/.test(saved)) return null;
    if (question.answer === 'dynamic' && isGrade5 && number === 3 && question.id === 'errors') {
      return String(Number(recorded('p5') !== '0') + Number(recorded('p6') !== '1'));
    }
    if (['write', 'date'].includes(question.mode)) return null;
    if (question.answerCountOf) {
      const ids = question.answerCountOf;
      const questions = activeSteps().flatMap(step => step.questions);
      return String(questions.filter(item => ids.includes(item.id) && !isCorrect(item, recorded(item.id), item.answer)).length);
    }
    if (question.answerBy) return question.answerBy.values[recorded(question.answerBy.id)] ?? null;
    if (question.answer !== null) return question.answer;
    if (isGrade5 && number === 3) {
      if (question.id === 'p5') return '0';
      if (question.id === 'p6') return '1';
      if (question.id === 'revised') return '0';
      if (question.id === 'errors') return String(Number(recorded('p5') !== '0') + Number(recorded('p6') !== '1'));
    }
    return null;
  }

  function reviewedAnswersHtml(ids, title = 'Твои измерения') {
    if (!ids?.length) return '';
    const questions = activeSteps().flatMap(step => step.questions);
    return `<div class="practice-record practice-record--review"><strong>${escapeText(title)}</strong>${ids.map((id, i) => {
      const question = questions.find(item => item.id === id);
      const answer = recorded(id);
      const expected = expectedAnswer(question);
      const matches = expected !== null && isCorrect(question, answer, expected);
      const revised = state.secondAnswers?.[id];
      const originalLabel = revised !== undefined && revised !== answer ? 'Первая попытка · ' : '';
      if (isMissing(question, answer)) return `<p class="practice-info">${escapeText(question.reviewLabel || question.title)}: ${escapeText(answer)}. Пропуск сохранён; для вывода нужно получить показание.</p>`;
      if (expected === null) return `<p>${escapeText(question.title)}: ${escapeText(label(id, answer))}</p>`;
      return `<p class="reviewed-answer ${matches ? 'answer-correct' : 'answer-incorrect'}">${originalLabel}${escapeText(question.reviewLabel || question.title || `Ответ ${i + 1}`)}: ${escapeText(label(id, answer))}</p>
        ${originalLabel ? '<p>Вторая попытка · '+escapeText(label(id,revised))+(isCorrect(question,revised,expected) ? ' · верно' : ' · есть ошибка')+'</p>' : ''}
        ${matches ? '' : `<p class="answer-error">${escapeText(question.explanation)} Правильный ответ: ${escapeText(correctLabel(question, expected))}.</p>`}`;
    }).join('')}</div>`;
  }

  // Preserve the original predictions for subsequent tasks that count mismatches.
  function latestValue(q) {
    return state.secondAnswers?.[q.id] ?? recorded(q.id);
  }

  function questionHint(q) {
    return q.retryHint || 'Вернись к условию и проверь свой ответ.';
  }

  function reminders(steps) {
    const groups = steps.map((step,i) => {
      const tasks = step.questions.filter(q => {
        if (!isAnsweredQuestion(q) || !recorded(q.id).trim() || recorded(q.id)==='Устное обсуждение') return false;
        const key = expectedAnswer(q);
        return key != null && !isCorrect(q,latestValue(q),key);
      });
      if (!tasks.length) return '';
      return '<h3>Этап '+(i+1)+' · '+escapeText(step.title)+'</h3><ul>'+
        tasks.map(q=>'<li><strong>'+escapeText(q.title)+'</strong><br>'+escapeText(questionHint(q))+'</li>').join('')+'</ul>';
    }).join('');
    return groups ? '<section class="practice-record"><h2>Что стоит повторить</h2>'+groups+'</section>' : '';
  }

  function errorsFor(s, r) {
    return s.questions.filter(q => {
      const v = r.answers[q.id];
      if (!isAnsweredQuestion(q) || !v?.trim() || v === 'Устное обсуждение' || isMissing(q,v)) return false;
      const key = expectedAnswer(q);
      return key != null && !isCorrect(q,v,key);
    });
  }

  // Hold a fixed queue for each checkpoint, including when a child reloads mid-review.
  function enterDelayedReview(steps) {
    if (state.returnTo != null && state.reviewQueue) return;
    const resume = state.returnTo ?? state.index;
    const current = steps[resume];
    const ids = current?.reviewPrevious;
    if (current && !ids && state.returnTo == null) return;
    const queue = [];
    if (state.returnTo != null) queue.push(state.index);
    steps.forEach((s,j) => {
      const r = state.records[j];
      if (j < resume && !queue.includes(j) && s.deferFeedback && r?.attempt === 1 &&
          (!current || s.questions.some(q => ids?.includes(q.id))) && errorsFor(s,r).length) queue.push(j);
    });
    if (queue.length) {
      state.reviewQueue = queue;
      state.returnTo = resume;
      state.index = queue[0];
      persist();
    }
  }

  function resultsHtml() {
    return activeSteps().map(stage => {
      const choices = stage.questions.filter(q => isAnsweredQuestion(q) && recorded(q.id).trim() && (!q.optional || recorded(q.id).trim()));
      if (!choices.length) return '';
      const heading = stage.diagnostic ? 'С чего я начал · входная диагностика' : stage.title;
      return `<section class="result-section"><h2>${escapeText(heading)}</h2>
        <div class="result-table-wrap"><table class="result-table">
          <thead><tr><th scope="col">Вопрос</th><th scope="col">Мой ответ</th><th scope="col">Проверка</th></tr></thead>
          <tbody>${choices.map(question => {
            const expected = expectedAnswer(question);
            const value = latestValue(question);
            const first = state.firstAnswers?.[question.id];
            const matches = isCorrect(question, value, expected);
            const status = expected === null ? (isMissing(question, value) ? 'Пропуск сохранён' : ['write', 'date'].includes(question.mode) ? 'Запись сохранена' : 'Сохранённый выбор') :
              !matches ? 'Сверь с разбором' : state.secondAnswers?.[question.id] !== undefined ? '✓ Получилось после подсказки' : '✓ Верно';
            return `<tr><th scope="row">${escapeText(question.title)}</th>
              <td class="${question.mode === 'write' ? 'result-written' : ''}">${escapeText(label(question.id, value))}${first !== undefined && first !== value ? `<small class="initial-answer">Первая попытка — ${escapeText(label(question.id, first))}</small>` : ''}</td>
              <td class="${expected === null ? '' : matches ? 'result-right' : 'result-review'}">
                <strong>${status}</strong>
                ${expected !== null && !matches ? `<p>По условию: ${escapeText(correctLabel(question, expected))}</p>` : ''}</td></tr>`;
          }).join('')}</tbody></table></div></section>`;
    }).join('');
  }

  function framesHtml(visual, view, recorded) {
    const frame = visual.items[view.index];
    return `<section class="practice-frames" aria-label="Кадры наблюдения">
      <figure class="practice-frame"><figcaption>Модельное время · ${frame.time} с</figcaption>
        <img src="${escapeText(frame.src)}" alt="${escapeText(frame.alt)}"></figure>
      ${recorded ? '' : view.recording
        ? '<button class="secondary" id="frames-resume" type="button">Вернуться к кадрам</button>'
        : `<div class="practice-actions">
          <button class="secondary" id="frame-previous" type="button" ${view.index === 0 ? 'disabled' : ''}>Предыдущий кадр</button>
          ${view.index < visual.items.length - 1 ? '<button class="primary" id="frame-next" type="button">Следующий кадр</button>' : ''}
          <button class="${view.index < visual.items.length - 1 ? 'secondary' : 'primary'}" id="frame-record" type="button">Записать результат</button>
        </div>`}
    </section>`;
  }

  function visualHtml(visual) {
    if (!visual) return '';
    if (visual.kind === 'fruits') {
      const colors = { red: '#ff6257', green: '#a6ce34', yellow: '#f0d63c', blue: '#499ce2' };
      const names = { red: 'красный', green: 'зелёный', yellow: 'жёлтый', blue: 'синий' };
      return `<div class="specimen-grid">${visual.items.map(item => `
        <figure class="specimen">
          <span class="specimen-number">${visual.prefix || ''}${item.number}</span>
          <span class="fruit ${item.shape === 'long' ? 'long' : ''}" style="--fruit:${colors[item.color]}" aria-hidden="true"></span>
          <figcaption>${item.shape === 'long' ? 'Вытянутый' : 'Круглый'}<br>${names[item.color]}
          ${item.mark ? `<strong class="specimen-mark">Метка ${item.mark}</strong>` : ''}</figcaption>
        </figure>`).join('')}</div>`;
    }
    if (visual.kind === 'times') {
      return `<div class="experiment-grid">${visual.groups.map((group, index) => `
        <section class="experiment-card"><h2>${escapeText(group.title)}</h2>
          <div class="experiment-vessel" aria-hidden="true">${index === 0 ? '<i class="experiment-spoon"></i>' : ''}</div>
          <dl>${group.times.map((time, repeat) => `<div><dt>${repeat + 1}-е повторение</dt><dd>${time} с</dd></div>`).join('')}</dl>
        </section>`).join('')}</div><p class="visual-note">Учебные данные. Объём и температура воды, порция сахара и ёмкости одинаковы. Время — до исчезновения видимых кристаллов.</p>`;
    }
    return '';
  }

  function reviewPanel(steps, final) {
    const items = [];
    steps.forEach((s,i) => {
      const r = state.records[i];
      if (!r) return;
      const notes = [];
      const draft = state.conclusions?.[i]?.trim();
      if (draft && s.revealContent) notes.push(['До сверки с ИИ',draft]);
      for (const q of s.questions) {
        const value = r.answers[q.id];
        if (!isAnsweredQuestion(q) || !value?.trim() || value === 'Устное обсуждение') continue;
        if (q.mode === 'write') notes.push([q.title || 'Моя запись',value]);
      }
      if (notes.length && s.reviewPoints?.length === 3) {
        const points = s.reviewPoints;
        const entry = state.reviews?.[i];
        // Never attribute checks from a previous rubric to newly worded statements.
        if (entry?.marks && entry.rubric !== points.join('|')) {
          entry.previousMarks = entry.marks;
          delete entry.marks;
        }
        items.push({i,notes,points,s});
      }
    });
    const panel = document.createElement('section');
    panel.className = 'review-score';
    const completed = Math.min(state.records.length,steps.length);
    const percent = Math.round(100*completed/steps.length)+'%';
    panel.dataset.result = percent;
    panel.innerHTML = '<div role="status"><strong>Пройдено '+percent+'</strong>'+
      '<progress aria-label="Пройденные этапы" max="'+steps.length+'" value="'+completed+'" style="max-width:100%;accent-color:#7048e8"></progress></div>';
    root.querySelector('h1').insertAdjacentElement('afterend',panel);
    if (!final && (root.querySelector('#retry-stage') || state.records[state.index]?.revising)) return;
    const target = final ? root.querySelector('.practice-actions') : root.querySelector('#next').parentElement;
    if (final) {
      const print = document.createElement('button');
      print.type='button'; print.className='secondary'; print.textContent='Распечатать лист исследователя';
      print.onclick=()=>window.print(); target.prepend(print);
      if (items.length) target.insertAdjacentHTML('beforebegin','<h2>Мои выводы и самопроверка</h2>');
    }
    for (const {i,notes,points,s} of items) {
      if (!final && (i!==state.index || s.deferFeedback)) continue;
      state.reviews ||= {};
      const entry=state.reviews[i] ||= {};
      const box=document.createElement('section');
      box.className='review-box';
      box.innerHTML='<h3>'+ (final ? 'Этап '+(i+1)+' · '+escapeText(s.title) : 'Сверь свою мысль')+'</h3>'+
        notes.map(([label,value])=>'<p><b>'+escapeText(label)+'</b><br>'+escapeText(value)+'</p>').join('')+
        '<p>Отметь только то, что есть в твоём ответе. Можно дополнить его и изменить отметки.</p>'+
        '<div class="theses">'+points.concat('Пока ничего').map(t=>'<button type="button" aria-pressed="false">'+escapeText(t)+'</button>').join('')+'</div>'+
        '<p role="status"></p><label>Мой уточнённый ответ (по желанию)<textarea maxlength="1200" rows="2" class="written-answer"></textarea></label><p class="revision-print"></p>';
      target.before(box);
      const buttons=[...box.querySelectorAll('button')], text=box.querySelector('textarea');
      function show() {
        const m=entry.marks;
        buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===3 ? m?.length===0 : !!m?.includes(j))));
        const missing=points.find((_,j)=>!m?.includes(j));
        box.querySelector('[role=status]').textContent = !m ? (entry.previousMarks ? 'Пункты изменились. Проверь свой ответ ещё раз.' : 'Самопроверку можно пропустить.') :
          (missing ? 'Подумай, как дополнить ответ. Обрати внимание на пункт «'+missing+'»' : 'Покажи, какие слова в твоём ответе подтверждают каждый пункт.');
      }
      buttons.forEach((b,j)=>b.onclick=()=>{
        entry.rubric=points.join('|');
        delete entry.previousMarks;
        const m=entry.marks || [];
        entry.marks=j===3 ? (entry.marks?.length===0 ? undefined : []) :
          m.includes(j) ? (m.length===1 ? undefined : m.filter(k=>k!==j)) : [...m,j];
        persist();show();
      });
      text.value=entry.text || '';
      const copy=()=>box.lastElementChild.textContent=text.value.trim() ? 'После уточнения — '+text.value : '';
      text.oninput=()=>{entry.text=text.value;copy();persist();};
      show();copy();
    }
  }

  // Each redraw has one destination. Focusing it must not start another scroll.
  function positionView(action, frameControl) {
    const find = selector => root.querySelector(selector);
    const heading = find('h1');
    const stage = find('.practice-content');
    let target = heading, area = stage, align = action === 'stage';
    if (action === 'feedback') {
      const note = find('#answers .answer-error');
      const field = note?.closest('fieldset');
      target = note || find('#feedback');
      area = target;
      // Include the question when short. Keep the actual hint in view for long lists.
      if (field && note.getBoundingClientRect().bottom-field.getBoundingClientRect().top < innerHeight-80) area=field;
      if (!note) area = find('.review-box h3') || find('#feedback');
    } else if (action === 'retry') {
      const field = find('#answers fieldset:not(:disabled)');
      target = field?.querySelector('.answer-error') || field;
      area = field;
    } else if (action === 'reveal') {
      target = area = find('#comparison, .model-reveal');
    } else if (action === 'frame') {
      if (frameControl!=='.short-answer' && frameControl.top != null) {
        const control=find(frameControl.selector) || find('#frame-record');
        if (control) {
          control.focus({preventScroll:true});
          const offset=control.getBoundingClientRect().top-frameControl.top;
          if (Math.abs(offset)>1) window.scrollBy({top:offset,behavior:'instant'});
          return;
        }
        frameControl=frameControl.selector;
      }
      target = find(frameControl) || find('#frame-record') || find('#answers legend');
      area = frameControl === '.short-answer' ? find('#answers fieldset') : find('.practice-frames');
    } else if (action === 'restore' || action === 'initial') {
      if (action === 'initial') heading.focus({preventScroll:true});
      return;
    }
    if (!target || !area) return;
    if (target.tabIndex < 0) target.tabIndex = -1;
    target.focus({preventScroll:true});
    const rect = area.getBoundingClientRect();
    let top = rect.top;
    if (action === 'feedback' && area.matches('fieldset')) {
      if (top >= 12 && target.getBoundingClientRect().bottom <= innerHeight-20) return;
    } else if (action === 'feedback' && area.matches('h3')) {
      top = find('#feedback').getBoundingClientRect().top;
      if (top >= 12 && rect.bottom+180 <= innerHeight) return;
    } else if (!align && top >= 12 && rect.bottom <= innerHeight-20) return;
    const inset = align ? 8 : action === 'feedback' && area.id==='feedback' ? Math.min(innerHeight*.45,120) : 24;
    window.scrollTo({top:Math.max(0,scrollY+top-inset),behavior:'instant'});
  }

  function oralTag(title) {
    return `<span class="oral-tag"><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10l-6 5v-5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M6 8h12M6 12h8"/></svg>${title}</span>`;
  }

  // Keep the original diagram for feedback. The first view omits conclusion labels.
  async function showStudyDiagram(img, labels) {
    try {
      const response = await fetch(img.dataset.studySrc);
      if (!response.ok) throw Error();
      const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
      if (svg.documentElement.localName !== 'svg') throw Error();
      for (const t of svg.querySelectorAll('text')) {
        if (labels.includes(t.textContent.trim())) t.remove();
      }
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
      await img.decode();
      img.closest('figure')?.classList.remove('study-loading');
    } catch {
      const note = document.createElement('p');
      note.textContent = img.alt + ' Схема не загрузилась. Обнови страницу, чтобы повторить.';
      img.closest('figure')?.replaceWith(note);
    }
  }

  function render(action='stage', frameControl) {
    const frameRatio = root.querySelector('.practice-frame img');
    const imageSizes = new Map([...root.querySelectorAll('img')].filter(img=>img.naturalWidth).map(img=>[img.src,img.naturalWidth+' / '+img.naturalHeight]));

    clearInterval(timerInterval);
    const steps = activeSteps();
    enterDelayedReview(steps);
    const step = steps[state.index];
    root.innerHTML = `<p class="kicker">${grade} класс · урок ${number}</p>
      <div class="practice-top"><strong>Исследовательский практикум</strong>
      ${step ? '<button class="secondary" id="restart" type="button">Начать заново</button>' : ''}</div>
      <p class="practice-status">${storageAvailable ? 'Ответы сохраняются в этом браузере на устройстве.' : 'Браузер не разрешает сохранение. Не закрывай страницу до завершения работы.'}</p>`;
    if (!step) {
      root.innerHTML += `<section class="panel practice-content"><h1 tabindex="-1">Мои результаты</h1>
        ${reminders(steps) || '<p>Ты разобрался со всеми заданиями. Вспомни, что помогло тебе найти решение.</p>'}
        <details class="result-details"><summary>Мои ответы и разбор по этапам</summary>${resultsHtml()}</details>
        <p class="practice-info">Давайте обсудим вместе с классом, что получилось и какие вопросы остались.</p>
        <div class="practice-actions"><a class="primary" href="index.html#lesson-${grade}-${number}">К уроку</a>
        <button class="secondary" id="restart" type="button">Пройти ещё раз</button></div>
        </section>`;
    } else {
      if ((step.reviewPrevious || step.revealsKey) && !state.keyOpenedAt?.[state.index]) {
        state.keyOpenedAt ||= {}; state.keyOpenedAt[state.index] = new Date().toISOString(); persist();
      }
      const record = state.records[state.index];
      const frames = step.visual?.kind === 'frames' ? step.visual : null;
      const frameView = state.frameViews?.[state.index] || { index: 0, recording: false };
      const reveal = step.visual?.kind === 'reveal' ? step.visual : null;
      const revealed = state.reveals?.[state.index] || record;
      const beforeAI = step.revealContent && !revealed;
      const observing = beforeAI || (frames && !frameView.recording && (!record || record.revising)) || (reveal && !revealed);
      const pendingInput = record && step.questions.some(q => q.mode === 'short' && record.answers[q.id] === 'Устное обсуждение');
      const delayed = state.returnTo != null;
      const reviewIndex = delayed ? state.reviewQueue.indexOf(state.index) : -1;
      const moreReviews = delayed && reviewIndex+1 < state.reviewQueue.length;
      const checking = !step.deferFeedback || delayed;
      const wrong = record && checking && record.attempt === 1 && !pendingInput ? errorsFor(step,record) : [];
      const offer = wrong.length > 0;
      const retrying = offer && !!record.revising;
      const editable = q => retrying && wrong.includes(q);
      const answers = record ? {...record.answers,...record.second,...(retrying ? record.retryDraft : {})} : state.drafts[state.index] || {};
      if (isGrade5 && number > 14 && step.questions.some(q => q.id === 'project-route') && !('project-route' in answers)) {
        answers['project-route'] = (readSaved(number - 1)?.state.records || []).map(r => r.answers?.['project-route']).find(v => v !== undefined) || '0';
      }
      const previous = step.showPrevious ? `<aside class="practice-record"><strong>Твои сохранённые ответы</strong>${recordsHtml(step.showPrevious)}</aside>` : '';
      const diagnostic = step.showDiagnostic ? `<aside class="practice-record"><strong>Первая диагностика</strong>${recordsHtml(['d1', 'd2', 'd3', 'd4'])}</aside>
        <details><summary>Открыть ключ диагностики для сравнения</summary><p>1 — распознавать объекты или речь; 2 — да; 3 — сравнить признаки со справочником; 4 — изображение листа.</p></details>` : '';
      root.innerHTML += `<section class="panel practice-content">
        ${delayed ? `<p class="review-step">Сверка ${reviewIndex+1} из ${state.reviewQueue.length}</p>
          <h1 tabindex="-1">Вернёмся к первым предположениям</h1>
          <p>Пройденные этапы сохранены. ${state.returnTo >= steps.length ? 'После сверки откроются итоги.' : 'После всей сверки продолжим с этапа '+(state.returnTo+1)+'.'}</p>
          <h2>Этап ${state.index+1} · ${escapeText(step.title)}</h2>` :
          `<p>Этап ${state.index + 1} из ${course.steps.length}${grade >= 6 && step.slide ? `${String(step.slide).includes("–") ? " · слайды" : " · слайд"} ${step.slide}` : step.screen ? ` · экран ${step.screen} сценария` : step.slide ? ` · страница ${step.slide} презентации` : ''}</p>
          <h1 tabindex="-1">${escapeText(step.title)}</h1>`}
        ${projectContextHtml(step.projectContext)}${previous}${diagnostic}${beforeAI ? '' : reviewedAnswersHtml(step.reviewPrevious, step.reviewTitle)}${frames ? '' : visualHtml(step.visual)}
        ${step.image ? `<div class="illustrated-source"><img src="${step.image.src}" alt="${escapeText(step.image.alt)}"><div>${step.body}</div></div>` : `<div>${step.body}</div>`}
        ${(beforeAI ? step.firstTable : step.fullTable) || ''}
        ${step.reference ? `<details class="case-reference"><summary>Данные предыдущих этапов</summary>${step.reference}</details>` : ''}
        ${step.pause ? '<p class="practice-info">Для обсуждения отложите устройство. Продолжайте по сигналу учителя.</p>' : ''}
        ${beforeAI ? `<div class="practice-question"><label for="draft-conclusion">Мой вывод до сверки</label><textarea class="written-answer" id="draft-conclusion" maxlength="800" placeholder="Можно объяснить устно и перейти к сверке">${escapeText(state.conclusions?.[state.index] || '')}</textarea></div>
          <button type="button" class="primary" id="reveal-model">Сравнить с ответом ИИ</button>` :
          step.revealContent ? `<div id="comparison">${state.conclusions?.[state.index] ? `<p class="practice-record"><strong>Мой вывод</strong><br>${escapeText(state.conclusions[state.index])}</p>` : ''}${step.revealContent}</div>` : ''}
        ${step.deferFeedback && !delayed && !(grade === 6 && record) ? `<p class="practice-info">${grade === 6 ? 'Сначала сохрани ответ. Сверим его позже.' : 'Сначала сохрани своё решение. Сверка будет на следующем этапе разбора.'}</p>` : ''}
        ${retrying ? '<p class="practice-info retry-active">Вторая попытка. Проверь только отмеченные вопросы.</p>' : ''}
        ${step.afterAttempt && record && !offer && checking ? step.afterAttempt : ''}
        ${frames ? framesHtml(frames, frameView, record && !retrying) : ''}
        ${reveal ? `<section class="model-reveal"><figure class="practice-figure"><img src="${revealed ? reveal.after : reveal.before}" alt="${escapeText(revealed ? reveal.alt : 'Учебная модель до открытия показаний')}"></figure>${revealed ? '<p>Модельное время · 5 минут</p>' : `<button class="primary" id="reveal-model" type="button">${escapeText(reveal.label)}</button>`}</section>` : ''}
        ${step.oralPrompt ? oralTag('Ответь устно') : ''}
        ${step.roundSeconds && (!record || retrying) ? `<section class="round-timer">
          <strong>${escapeText(step.timerLabel || 'Время раунда')}</strong>
          <output role="timer" id="round-clock" aria-label="Осталось времени"></output>
          <button class="secondary" id="round-toggle" type="button"></button>
          <button class="secondary" id="round-reset" type="button">Сбросить</button>
          <p role="status" id="round-message"></p></section>` : ''}

        <form id="answers" autocomplete="off" ${observing ? 'hidden' : ''}>${step.questions.map(question => `
          <fieldset class="practice-question" data-question="${question.id}" ${record && !editable(question) && !(pendingInput && question.mode === 'short') ? 'disabled' : ''}>
            <legend>${!isAnsweredQuestion(question) ? oralTag('Ответь устно') : question.optional && question.mode === 'write' && !question.hint ? oralTag('Устно или письменно') : ''}${question.id === 'reflection' || question.title === 'Обсуждение в классе' && !isAnsweredQuestion(question) ? '' : escapeText(question.title)}</legend>
            ${question.id === 'reflection' ? `<div class="reflection-prompts">${(question.prompts || ['Теперь я могу объяснить…', 'Мне ещё нужно разобраться…']).map(text => `<p>${escapeText(text)}</p>`).join('')}</div>` : ''}
            ${question.options ? question.options.map((option, i) => `<label><input type="radio" name="${question.id}" value="${i}" required ${String(answers[question.id]) === String(i) ? 'checked' : ''}><span>${escapeText(option)}</span></label>`).join('')
              : question.picks ? picksHtml(question, answers[question.id])
              : question.frameNumbers ? `<div class="frame-picks">${question.frameNumbers.map(num => `<label><input type="radio" name="${question.id}" value="${num}" required ${String(answers[question.id]).trim() === num ? 'checked' : ''}><span>Кадр ${num}</span></label>`).join('')}</div>`
              : question.mode === 'date' ? `<input class="short-answer" type="date" name="${question.id}" aria-label="${escapeText(question.title)}" value="${escapeText(answers[question.id] || '')}" required>`
              : question.mode === 'short' ? `<input class="short-answer" type="text" name="${question.id}" aria-label="${escapeText(question.title)}" value="${escapeText(answers[question.id] === 'Устное обсуждение' ? '' : answers[question.id] || '')}" placeholder="${escapeText(question.inputHint || (question.match === 'quantity' ? 'Введите число' : ''))}" autocomplete="off" required maxlength="100">`
              : question.mode === 'write' ? `${question.hint ? `<p class="write-hint" id="hint-${question.id}">${escapeText(question.hint)}</p>` : ''}
                <textarea class="written-answer" name="${question.id}" aria-label="${escapeText(question.title)}" ${question.hint ? `aria-describedby="hint-${question.id}"` : ''} ${question.optional ? '' : 'required'} maxlength="1200">${escapeText(answers[question.id] || '')}</textarea>`
              : ''}
          </fieldset>`).join('')}
          ${retrying ? '<button class="primary" type="submit">Проверить ещё раз</button>' : record && !pendingInput ? '' : `<button class="primary" type="submit">${step.questions.every(q => !isAnsweredQuestion(q) || q.optional) ? (state.index === steps.length - 1 ? 'Показать результаты' : 'Продолжить') : 'Сохранить ответ'}</button>`}</form>
        <div id="feedback" role="status"></div>
        <div class="practice-actions"><button class="primary" id="next" type="button" ${record && !pendingInput ? '' : 'hidden'}>Продолжить</button></div>
        ${state.records.slice(0, state.index).some((r,i) => steps[i].questions.some(q => isAnsweredQuestion(q) && recorded(q.id).trim())) && !step.hideHistory ? `<details><summary>Посмотреть ответы этого практикума</summary>${state.records.slice(0, state.index).map((r, i) => {const ids = steps[i].questions.filter(q => isAnsweredQuestion(q) && recorded(q.id).trim()).map(q => q.id); return ids.length ? `<h3>${escapeText(steps[i].title)}</h3><div class="practice-record">${recordsHtml(ids)}</div>` : '';}).join('')}</details>` : ''}
        </section>`;
      function feedback() {
        const record = state.records[state.index];
        if (!record) return;
        const status = root.querySelector('#feedback');
        status.textContent = 'Ответ сохранён.';
        if (!checking) return;
        if (offer) status.textContent = retrying ? 'Измени ответы и нажми «Проверить ещё раз».' : 'Для второй попытки нажми кнопку под подсказкой. Если хочешь увидеть решение, открой разбор.';
        else if (record.attempt === 'shown') status.textContent = 'Разбор открыт. Сравни свой ответ с объяснением.';
        else if (record.attempt === 2) status.textContent = 'Вторая попытка проверена.';
        for (const question of step.questions) {
          if (!isAnsweredQuestion(question)) continue;
          // A forecast's author label remains hidden until the later verification stage.
          const expected = expectedAnswer(question);
          if (editable(question)) {
            const field=root.querySelector('[data-question="'+question.id+'"]');
            const hint=document.createElement('p');
            hint.className='answer-error';
            hint.textContent=questionHint(question);
            field.querySelector('legend')?.after(hint);
            continue;
          }
          if (expected === null || record.answers[question.id] === 'Устное обсуждение') continue;
          const value = answers[question.id];
          if (isMissing(question, value)) continue;
          const correct = isCorrect(question, value, expected);
          const field = root.querySelector('[data-question="' + question.id + '"]');
          const selected = question.pickCount ? field.querySelector('.multi-picks')
            : question.mode === 'short' && !question.frameNumbers && !question.picks
            ? field.querySelector('.short-answer')
            : field.querySelector('input:checked')?.closest('label');
          if (!selected) continue;
          selected.classList.add(correct ? 'answer-correct' : 'answer-incorrect');
          selected.setAttribute('aria-label', (selected.textContent || question.title).trim() + (correct ? '. Верно' : '. Есть ошибка'));
          if (correct) {
            if (record.second?.[question.id] !== undefined) {
              const success = document.createElement('p');
              success.className='practice-info';
              success.textContent='Верно со второй попытки';
              field.append(success);
            }
            continue;
          }
          const note = document.createElement('p');
          note.className = 'answer-error';
          note.textContent = offer ? questionHint(question) : (question.explanation || 'Этот ответ не соответствует условию задания.') +
            (question.pickCount ? ' Один из верных вариантов — ' : ' Правильный ответ: ') + correctLabel(question, expected) + '.';
          (question.picks ? field.querySelector('.value-picks') : question.frameNumbers ? field.querySelector('.frame-picks') : selected).insertAdjacentElement('afterend', note);
        }
      }
      root.querySelector('#draft-conclusion')?.addEventListener('input', event => {
        state.conclusions ||= {};
        state.conclusions[state.index] = event.target.value;
        persist();
      });
      if (frames && (!record || retrying)) {
        const updateFrame = (index, recording, focus) => {
          state.frameViews ||= {};
          state.frameViews[state.index] = { index, recording };
          persist();
          const control = root.querySelector('#frame-next, #frame-record');
          render('frame',!recording && control ? {selector:focus,top:control.getBoundingClientRect().top} : focus);
        };
        root.querySelector('#frame-next')?.addEventListener('click', () => updateFrame(frameView.index + 1, false, '#frame-next'));
        root.querySelector('#frame-previous')?.addEventListener('click', () => updateFrame(frameView.index - 1, false, '#frame-next'));
        root.querySelector('#frame-record')?.addEventListener('click', () => updateFrame(frameView.index, true, '.short-answer'));
        root.querySelector('#frames-resume')?.addEventListener('click', () => updateFrame(frameView.index, false, '#frame-next'));
      }
      const form = root.querySelector('#answers');
      form.addEventListener('input', event => {
        const group = event?.target?.closest?.('.multi-picks');
        if (group) {
          const checked = [...group.querySelectorAll('input:checked')];
          group.querySelector('input[type=hidden]').value = checked.map(el => el.value).join(', ');
          root.querySelector('#feedback').textContent = '';
        }
        if (retrying) {
          record.retryDraft = Object.fromEntries(new FormData(form));
          persist(); return;
        }
        if (state.records[state.index] && !pendingInput) return;
        state.drafts[state.index] = Object.fromEntries(new FormData(form));
        persist();
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (state.records[state.index] && !pendingInput && !retrying) return;
        if (observing) return;
        const answers = { ...(record?.answers || {}), ...Object.fromEntries(new FormData(form)) };
        for (const q of step.questions) {
          if (q.pickCount && form.elements && answers[q.id]?.split(', ').length !== q.pickCount) {
            root.querySelector('#feedback').textContent = `Выбери ровно ${q.pickCount} примера.`;
            return;
          }
        }
        if (step.questions.some(q => isAnsweredQuestion(q) && !q.optional && !answers[q.id]?.trim())) {
          root.querySelector('#feedback').textContent = 'Заполни ответ перед проверкой.';
          return;
        }
        if (step.forecastRule && !retrying) {
          const expected = step.forecastRule.values[recorded(step.forecastRule.id)];
          if (expected && Object.entries(expected).some(([id, value]) => answers[id] !== value)) {
            root.querySelector('#feedback').textContent = 'Применяй сохранённое правило одинаково ко всем карточкам. Проверь выбранный признак. Метки пока закрыты.';
            return;
          }
        }
        for (const question of step.questions) {
          if (!retrying && question.requiredIf && answers[question.requiredIf.id] === question.requiredIf.value && !answers[question.id]?.trim()) {
            root.querySelector('#feedback').textContent = 'Ты выбрал уточнение. Запиши исправленную фразу, чтобы сохранить решение.';
            root.querySelector(`[name="${question.id}"]`)?.focus();
            return;
          }
        }
        for (const question of step.questions) {
          if (!isAnsweredQuestion(question) && !(question.id in answers)) answers[question.id] = 'Устное обсуждение';
        }
        if (retrying) {
          if (wrong.some(q => isMissing(q, answers[q.id]))) {
            root.querySelector('#feedback').textContent = 'Укажи результат измерения или открой разбор.'; return;
          }
          record.second = {};
          state.firstAnswers ||= {};
          state.secondAnswers ||= {};
          for (const q of wrong) {
            state.firstAnswers[q.id] = record.answers[q.id];
            state.secondAnswers[q.id] = record.second[q.id] = answers[q.id];
            const keepOriginal = step.diagnostic || step.forecastRule || q.id.startsWith('prediction') ||
              (grade === 5 && number === 3 && ['p9','p10'].includes(q.id));
            if (!keepOriginal) record.answers[q.id] = answers[q.id];
          }
          delete record.retryDraft;
          delete record.revising;
          record.attempt = 2;
          persist(); render('feedback'); return;
        }
        const savedIndex = state.index;
        state.records[state.index] = { answers, attempt:1, savedAt: new Date().toISOString() };
        if (step.reviewPrevious) state.records[state.index].keyOpenedAt = new Date().toISOString();
        if (step.questions.every(q => !isAnsweredQuestion(q) || q.optional) && !state.conclusions?.[state.index]?.trim() && !step.questions.some(q=>q.mode==="write" && answers[q.id]?.trim())) state.index++;
        persist();
        render(state.index === savedIndex ? 'feedback' : 'stage');
      });
      root.querySelector('#next').onclick = () => {
        if (!record || pendingInput) return;
        if (offer) {
          record.attempt = 'shown';
          delete record.revising; delete record.retryDraft;
        } else if (delayed) {
          if (moreReviews) state.index = state.reviewQueue[reviewIndex+1];
          else {
            state.index = state.returnTo;
            delete state.returnTo;
            delete state.reviewQueue;
          }
        } else state.index++;
        persist(); render(offer ? 'feedback' : 'stage');
      };
      root.querySelector('#reveal-model')?.addEventListener('click', () => {
        state.reveals ||= {}; state.reveals[state.index] = true; persist(); render('reveal');
      });
      const diagram = root.querySelector('img[data-study-src]');
      if (diagram) {
        if (record && !offer && checking && !pendingInput) diagram.src = diagram.dataset.studySrc;
        else {
          diagram.closest('figure').classList.add('study-loading');
          showStudyDiagram(diagram, step.studyLabels);
        }
      }
      const toggle = root.querySelector('#round-toggle');
      if (toggle) {
        state.timers ||= {};
        const timer = state.timers[state.index] ||= { remaining: step.roundSeconds, until: null };
        const clock = root.querySelector('#round-clock');
        const message = root.querySelector('#round-message');
        const left = () => timer.until ? Math.max(0, Math.ceil((timer.until - Date.now()) / 1000)) : timer.remaining;
        function updateTimer() {
          const seconds = left();
          if (!seconds && timer.until) {
            timer.remaining = 0;
            timer.until = null;
            clearInterval(timerInterval);
            persist();
          }
          clock.textContent = Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0');
          toggle.textContent = timer.until ? 'Пауза' : !seconds ? 'Начать заново' : seconds < step.roundSeconds ? 'Продолжить отсчёт' : step.timerLabel ? 'Запустить таймер' : 'Начать раунд';
          const note = seconds ? 'Таймер по желанию. Когда время закончится, можно продолжать отвечать.' : 'Время вышло. Можно закончить мысль или повторить.';
          if (message.textContent !== note) message.textContent = note;
        }
        function refreshTimer() {
          clearInterval(timerInterval);
          updateTimer();
          if (timer.until) timerInterval = setInterval(updateTimer, 250);
        }
        toggle.onclick = () => {
          if (timer.until) { timer.remaining = left(); timer.until = null; }
          else timer.until = Date.now() + (timer.remaining || step.roundSeconds) * 1000;
          persist(); refreshTimer();
        };
        root.querySelector('#round-reset').onclick = () => {
          timer.until = null; timer.remaining = step.roundSeconds;
          persist(); refreshTimer();
        };
        refreshTimer();
      }
      feedback();
      if (!offer && !delayed && record && step.deferFeedback) root.querySelector('#feedback').textContent = 'Ответ сохранён. К нему вернёмся позже.';
      if (delayed && !offer) root.querySelector('#next').textContent = moreReviews ? 'Следующий ответ' : state.returnTo >= steps.length ? 'К итогам' : 'Продолжить с этапа '+(state.returnTo+1);
      if (offer) {
        const next=root.querySelector('#next');
        next.textContent = 'Показать разбор';
        next.className = 'secondary';
        if (!retrying) {
          const retry = () => {
            record.revising=true;
            record.retryDraft=Object.fromEntries(wrong.map(q=>[q.id,'']));
            persist(); render('retry');
          };
          const notes = form.querySelectorAll('.answer-error');
          notes.forEach((note,i) => {
            // A disabled fieldset would also block the hint button.
            const field = note.closest('fieldset');
            field.querySelectorAll('input,textarea,select,button').forEach(el => el.disabled = true);
            field.disabled = false;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'primary retry-here';
            if (!i) button.id = 'retry-stage';
            button.textContent = notes.length > 1 ? 'Исправить ответы' : 'Попробовать ещё раз';
            button.onclick = retry;
            note.append(button);
          });
          if (!notes.length) {
            next.insertAdjacentHTML('beforebegin','<button class="primary" id="retry-stage" type="button">Попробовать ещё раз</button>');
            root.querySelector('#retry-stage').onclick=retry;
          }
        }
      }
    }
    const restartLabel = step ? 'Начать заново' : 'Пройти ещё раз';
    root.insertAdjacentHTML('beforeend', `
      <dialog id="restart-dialog" class="restart-dialog" aria-labelledby="restart-title" aria-describedby="restart-description">
        <h2 id="restart-title">${restartLabel}?</h2>
        <p id="restart-description">Ответы текущей попытки будут очищены.${isGrade5 && number >= 14 && number < 17 ? ' Сохранённые записи следующих проектных уроков тоже будут очищены, чтобы не смешивать разные работы.' : ''}</p>
        <form method="dialog" class="practice-actions">
          <button class="secondary" value="cancel" autofocus>Отмена</button>
          <button class="primary" value="restart">${restartLabel}</button>
        </form>
      </dialog>`);
    const dialog = root.querySelector('#restart-dialog');
    const restartButton = root.querySelector('#restart');
    restartButton.onclick = () => dialog.showModal();
    dialog.addEventListener('close', () => {
      if (dialog.returnValue === 'restart') restart();
      else restartButton.focus();
    });
    reviewPanel(steps,!step);
    enableZoom();
    for (const img of root.querySelectorAll('img')) {
      const ratio = imageSizes.get(img.src) || (action==='frame' && img.closest('.practice-frame') && imageSizes.get(frameRatio?.src));
      if (ratio) img.style.aspectRatio = 'auto '+ratio;
    }
    positionView(action, frameControl);
  }
  window.addEventListener('beforeprint', () => {
    const details=root.querySelector('.result-details:not([open])');
    if (details) { details.dataset.printOnly='true'; details.open=true; }
  });
  window.addEventListener('afterprint', () => {
    const details=root.querySelector('.result-details[data-print-only]');
    if (details) { details.open=false; delete details.dataset.printOnly; }
  });
  window.addEventListener('pagehide', persist);
  window.addEventListener('pageshow', event => { if (event.persisted) render('restore'); });
  render('initial');
}
start().catch(error => {
  const valid = [5, 6, 7, 8].includes(grade) && Number.isInteger(number) && number >= 1 && number <= (grade >= 7 ? 34 : 17);
  const back = valid ? `index.html#lesson-${grade}-${number}` : 'index.html#classes';
  root.innerHTML = `<p role="alert">${escapeText(error.message)}</p><div class="practice-actions"><a href="${back}">К материалам</a> <button type="button" class="secondary" id="retry-practice">Попробовать снова</button></div>`;
  root.querySelector('#retry-practice').onclick = () => location.reload();
});
