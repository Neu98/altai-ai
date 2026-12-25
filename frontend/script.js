const classColors = {
  5: "#D7F044",
  6: "#FF6257",
  7: "#F13CB6",
  8: "#7048E8",
};

const classes = {
  5: {
    title: "5 класс",
    hours: 17,
    status: "Открыть курс",
    description:
      "Первый год курса: знакомство с ИИ, данными, проверкой результата и учебным исследованием в естественно-научных задачах.",
    topics: ["ИИ в жизни", "данные", "проверка", "проект"],
  },
  6: {
    title: "6 класс",
    hours: 17,
    status: "Открыть курс",
    description:
      "Исследовательские занятия с опорой на данные, наблюдения, источники и самостоятельную проверку цифровых подсказок.",
    topics: ["данные", "источники", "вывод"],
  },
  7: {
    title: "7 класс",
    hours: 34,
    status: "Открыть курс",
    description:
      "Физика вокруг нас. Измеряем скорость, сравниваем материалы, исследуем движение и проверяем расчёты ИИ.",
    topics: ["движение", "измерения", "проверка модели"],
  },
  8: {
    title: "8 класс",
    hours: 34,
    status: "Открыть курс",
    description:
      "Естественные науки в повседневной жизни. Проверяем обещания из роликов, показания приборов и объяснения ИИ.",
    topics: ["наблюдение", "эксперимент", "проверка вывода"],
  },
};

const grade5Lessons = [
  {
    number: 1,
    name: "Искусственный интеллект в повседневной жизни и естествознании",
    theme: "Данные, результат и проверка ответа ИИ",
    status: "available",
    summary:
      "Ученики разбирают, где встречается ИИ, какие данные получает система и почему результат нужно проверять человеком.",
    materials: {
      teacher: [
        {
          name: "Сценарий урока",
          description: "подробный ход занятия для педагога",
          href: "assets/lessons/5/01/scenario.pdf",
          type: "PDF",
          preview: true,
        },
      ],
      display: [
        {
          name: "Презентация",
          description: "Слайды к занятию",
          href: "assets/lessons/5/01/presentation.pptx",
          type: "PPTX",
        },
      ],
      children: [],
      interactive: [
        {
          name: "Исследовательский практикум",
          description: "Диагностика, разбор ситуаций и итоговая проверка",
          href: "research-practice.html?lesson=1",
          interactive: true,
          type: "ПРАКТИКУМ",
        },
      ],
    },
  },
  {
    number: 2,
    presentation: "assets/lessons/5/02/presentation.pptx",
    scenario: "assets/lessons/5/02/scenario.pdf",
    about: 'Ученики исследуют возможности и ограничения искусственного интеллекта: сравнивают ответ помощника с источником, различают подтверждённые сведения, противоречия и недостаток данных.',
    skills: ['Проверить утверждение по источнику.', 'Найти сведения, которые подтверждают или опровергают ответ.', 'Признать, когда данных для вывода недостаточно.', 'Исправить ошибку, опираясь на источник.'],
    game: {name: "Исследовательский практикум", description: "Задания по ходу занятия и итоговая проверка", href: "research-practice.html?lesson=2", interactive: true, type: "ПРАКТИКУМ"},
    name: "Возможности и ограничения искусственного интеллекта. Достоверность информации",
    theme: "Факт, предположение и проверка по источнику",
    summary:
      "Ученики сравнивают ответы, проверяют утверждения по справочному тексту и исправляют неподтверждённые формулировки.",
  },
  {
    number: 3,
    game: {name: "Исследовательский практикум", description: "Задания по ходу занятия и итоговая проверка", href: "research-practice.html?lesson=3", interactive: true, type: "ПРАКТИКУМ"},
    scenario: "assets/lessons/5/03/scenario.pdf",
    presentation: "assets/lessons/5/03/presentation.pptx",
    about: 'Ученики выполняют готовый алгоритм, подбирают правило по размеченным примерам, сохраняют первоначальный прогноз и уточняют правило после проверки.',
    skills: ['Выполнить действия в заданном порядке.', 'Подобрать правило по признакам и меткам.', 'Сравнить сохранённый прогноз с результатом.', 'Уточнить правило и проверить его на новых примерах.'],
    name: "Алгоритмы и машинное обучение. Основные этапы развития искусственного интеллекта",
    theme: "Правило, примеры, прогноз и ошибка",
    summary:
      "Ученики выполняют алгоритм, подбирают правило по примерам и проверяют прогноз на новых объектах.",
  },
  {
    number: 4,
    scenario: "assets/lessons/5/04/scenario.pdf",
    presentation: "assets/lessons/5/04/presentation.pptx",
    game: {name: "Исследовательский практикум", description: "Рассуждение по таблице, проверка образца и уточнение своего текста", href: "research-practice.html?lesson=4", interactive: true, type: "ПРАКТИКУМ"},
    about: "Ученики составляют рассуждение по учебной таблице о растворении сахара, проверяют образец и уточняют собственный текст с сохранением первой версии.",
    skills: ["Подтвердить вывод числами и единицами.", "Сохранить условия сравнения.", "Найти ошибку по таблице.", "Указать границы вывода и обосновать исправление."],
    name: "Подготовка рассуждения на основе данных",
    theme: "Практическая работа с таблицей и выводом",
    summary:
      "Ученики составляют краткое рассуждение по учебной таблице, проверяют числа, условия и границы вывода.",
  },
  {
    number: 5,
    game: {name: "Исследовательский практикум", description: "Измерение листа по шкале и проверка работы с данными", href: "research-practice.html?lesson=5", interactive: true, type: "ПРАКТИКУМ"},
    scenario: "assets/lessons/5/05/scenario.pdf",
    presentation: "assets/lessons/5/05/presentation.pptx",
    name: "Человек и компьютер. Получение и обработка информации",
    theme: "Описание, измерение и представление данных",
    summary:
      "Ученики различают описание и измерение, работают со шкалой цифровой модели и обсуждают обработку информации.",
  },
  {
    number: 6,
    scenario: "assets/lessons/5/06/scenario.pdf",
    presentation: "assets/lessons/5/06/presentation.pptx",
    game: {name: "Исследовательский практикум", description: "План опыта, четыре наблюдения и проверка вывода", href: "research-practice.html?lesson=6", interactive: true, type: "ПРАКТИКУМ"},
    about: 'Ученики планируют сравнение двух условий в цифровой модели, фиксируют результаты повторных наблюдений и обосновывают вывод по данным.',
    skills: ['Изменить одно условие, сохранив остальные одинаковыми.', 'Прочитать время контрольного кадра и записать результат с единицей.', 'Различить «180 с» и «более 180 с».', 'Сохранить все результаты и сформулировать вывод в границах наблюдений.'],
    name: "Планирование и проведение наблюдений и опытов",
    theme: "План опыта, наблюдение и фиксация результата",
    summary:
      "Ученики составляют план модельного опыта, наблюдают последовательности кадров и формулируют вывод.",
  },
  {
    number: 7,
    scenario: "assets/lessons/5/07/scenario.pdf",
    presentation: "assets/lessons/5/07/presentation.pptx",
    game: {name: "Исследовательский практикум", description: "Правило по примерам, проверка прогнозов и исправление метки", href: "research-practice.html?lesson=7", interactive: true, type: "ПРАКТИКУМ"},
    about: 'Ученики различают признаки и метки, проверяют подписи учебных примеров, дополняют набор разными сочетаниями признаков и отделяют обучение от проверки.',
    skills: ['Различить описание признака и метку класса.', 'Исправить неверную метку по описанию и учебному критерию.', 'Подобрать примеры с недостающими сочетаниями признаков.', 'Выбрать новые данные для проверки и сравнить сохранённый ответ с меткой.'],
    name: "Данные для обучения и проверки искусственного интеллекта",
    theme: "Признаки, метки, обучающие примеры и ошибки",
    summary:
      "Ученики подбирают правило по обучающим примерам, сохраняют прогнозы и проверяют ошибки на новых данных.",
  },
  {
    number: 8,
    game: {name: "Исследовательский практикум", description: "Таблица наблюдений, связь и причина, проверка прогноза", href: "research-practice.html?lesson=8", interactive: true, type: "ПРАКТИКУМ"},
    scenario: "assets/lessons/5/08/scenario.pdf",
    presentation: "assets/lessons/5/08/presentation.pptx",
    name: "Анализ данных наблюдений. Связь и причина",
    theme: "Таблица, причинное объяснение и границы прогноза",
    summary:
      "Ученики читают таблицу, проверяют основание причинного объяснения и различают прогноз и измерение.",
  },
  {
    number: 9,
    game: {name: "Исследовательский практикум", description: "Проверка правок по таблице и итоговый текст", href: "research-practice.html?lesson=9", interactive: true, type: "ПРАКТИКУМ"},
    scenario: "assets/lessons/5/09/scenario.pdf",
    presentation: "assets/lessons/5/09/presentation.pptx",
    name: "Подготовка и уточнение текста по результатам исследования",
    theme: "Редактирование вывода по исходным данным",
    summary:
      "Ученики сопоставляют варианты редактирования с результатами цифровой модели и уточняют итоговый текст.",
  },
  {
    number: 10,
    game: {name: "Исследовательский практикум", description: "Подписи рисунков, сверка прогнозов и план проверки", href: "research-practice.html?lesson=10", interactive: true, type: "ПРАКТИКУМ"},
    scenario: "assets/lessons/5/10/scenario.pdf",
    presentation: "assets/lessons/5/10/presentation.pptx",
    about: "В архиве шесть изображений. Разберись, сколько за ними объектов, где ошибся условный распознаватель и как проверить причину.",
    skills: ['Проверить решение по исходным данным.', 'Обосновать исправление и границы вывода.'],
    name: "Компьютерное зрение и распознавание природных объектов",
    theme: "Признаки изображения, прогноз и проверка ошибки",
    summary:
      "Ученики сравнивают схемы листьев, проверяют условные прогнозы и предлагают способ проверить влияние изменения изображения.",
  },
  {
    number: 11,
    game: {name: "Исследовательский практикум", description: "Запрос, гипотеза и проверка ответа", href: "research-practice.html?lesson=11", interactive: true, type: "ПРАКТИКУМ"},
    scenario: "assets/lessons/5/11/scenario.pdf",
    presentation: "assets/lessons/5/11/presentation.pptx",
    name: "Языковая модель. Составление запроса и проверка ответа",
    theme: "Точный запрос, гипотеза и независимая проверка",
    summary:
      "Ученики превращают общий вопрос в точный запрос, сравнивают ответы и составляют гипотезу с планом проверки.",
  },
  {
    number: 12,
    game: {name: "Исследовательский практикум", description: "Расшифровка, озвучивание и проверка источника", href: "research-practice.html?lesson=12", interactive: true, type: "ПРАКТИКУМ"},
    scenario: "assets/lessons/5/12/scenario.pdf",
    presentation: "assets/lessons/5/12/presentation.pptx",
    about: "В учебной расшифровке потерялся смысл. Проверь источник, подготовь точное озвучивание и разберись с просьбой из сообщения.",
    skills: ['Проверить решение по исходным данным.', 'Обосновать исправление и границы вывода.'],
    name: "Распознавание и синтез речи",
    theme: "Звук, текст, голосовое сообщение и безопасное действие",
    summary:
      "Ученики сравнивают фразу с учебными расшифровками, проверяют числа и выбирают безопасное действие.",
  },
  {
    number: 13,
    game: {name: "Исследовательский практикум", description: "Показания датчиков и проверка цифровой модели", href: "research-practice.html?lesson=13", interactive: true, type: "ПРАКТИКУМ"},
    scenario: "assets/lessons/5/13/scenario.pdf",
    presentation: "assets/lessons/5/13/presentation.pptx",
    about: "Помоги обновить цифровую модель растения. Проверь приборы, обработай записи и реши, когда показанию нельзя доверять.",
    skills: ['Проверить решение по исходным данным.', 'Обосновать исправление и границы вывода.'],
    name: "Датчики и цифровая модель природного объекта",
    theme: "Величины, приборы и границы автоматического сигнала",
    summary:
      "Ученики обновляют цифровую модель растения, выбирают величины и приборы и планируют следующее наблюдение.",
  },
  {
    number: 14,
    game: {name: "Исследовательский практикум", description: "Выбор проекта, гипотеза и план", href: "research-practice.html?lesson=14", interactive: true, type: "ПРАКТИКУМ"},
    scenario: "assets/lessons/5/14/scenario.pdf",
    presentation: "assets/lessons/5/14/presentation.pptx",
    name: "Искусственный интеллект в науке и образовании. Планирование проекта",
    theme: "Исследовательский вопрос, гипотеза и роль цифрового инструмента",
    summary:
      "Ученики выбирают учебный проект, составляют проверяемый план получения данных и определяют помощь ИИ.",
  },
  {
    number: 15,
    game: {name: "Исследовательский практикум", description: "Сбор данных по одному из двух проектов", href: "research-practice.html?lesson=15", interactive: true, type: "ПРАКТИКУМ"},
    scenario: "assets/lessons/5/15/scenario.pdf",
    presentation: "assets/lessons/5/15/presentation.pptx",
    name: "Учебно-исследовательский проект. Получение данных",
    theme: "Первичная таблица, источник и собственный вклад",
    summary:
      "Ученики выполняют утверждённый план, сохраняют первичные данные и фиксируют источник и вклад.",
  },
  {
    number: 16,
    game: {name: "Исследовательский практикум", description: "Проверка результата и итоговый лист", href: "research-practice.html?lesson=16", interactive: true, type: "ПРАКТИКУМ"},
    scenario: "assets/lessons/5/16/scenario.pdf",
    presentation: "assets/lessons/5/16/presentation.pptx",
    name: "Учебно-исследовательский проект. Проверка результата и подготовка вывода",
    theme: "Проверка текста по данным и итоговый лист",
    summary:
      "Ученики проверяют первичные записи, исправляют необоснованные утверждения и готовят итоговый лист.",
  },
  {
    number: 17,
    game: {name: "Исследовательский практикум", description: "Выступление, самостоятельная проверка и самооценка", href: "research-practice.html?lesson=17", interactive: true, type: "ПРАКТИКУМ"},
    scenario: "assets/lessons/5/17/scenario.pdf",
    presentation: "assets/lessons/5/17/presentation.pptx",
    name: "Представление результатов учебного исследования",
    theme: "Обоснование результата и итог курса",
    summary:
      "Ученики представляют итоговый лист, объясняют связь вопроса, данных, проверки и вывода и выполняют самостоятельное задание.",
  },
].map((lesson) => ({ status: "development", ...lesson, grade: 5 }));

// Проверенный комплект материалов 5 класса.
const checkedHandouts = {"1": [{"name": "Раздаточный материал к Занятию 1 — Памятка + Рабочий лист ученика", "description": "Материал для печати", "href": "assets/lessons/5/01/handout-1.pdf", "type": "PDF", "preview": true}], "2": [{"name": "Раздаточный материал к Занятию 2 — Памятка, Справка и Итоговое задание", "description": "Материал для печати", "href": "assets/lessons/5/02/handout-1.pdf", "type": "PDF", "preview": true}], "3": [{"name": "Раздаточный материал к Занятию 3 — Памятка + Альтернативный безэкранный вариант выполнения заданий из сервиса", "description": "Материал для печати", "href": "assets/lessons/5/03/handout-1.pdf", "type": "PDF", "preview": true}], "4": [{"name": "Раздаточный материал к Занятию 4 — Памятка, Таблица и Бескомпьютерный трекер рассуждения", "description": "Материал для печати", "href": "assets/lessons/5/04/handout-1.pdf", "type": "PDF", "preview": true}], "5": [{"name": "Занятие 5 · Памятка для учеников (Схемы, устройства и шкала)", "description": "Материал для печати", "href": "assets/lessons/5/05/handout-1.pdf", "type": "PDF", "preview": true}, {"name": "Занятие 5 · Рабочий лист ученика (Безэкранный трекер)", "description": "Материал для печати", "href": "assets/lessons/5/05/handout-2.pdf", "type": "PDF", "preview": true}], "6": [{"name": "Занятие 6 · Таблица наблюдений ученика (Практическая работа № 2)", "description": "Материал для печати", "href": "assets/lessons/5/06/handout-1.pdf", "type": "PDF", "preview": true}], "7": [{"name": "Занятие 7 · Рабочий лист ученика (Безэкранный трекер)", "description": "Материал для печати", "href": "assets/lessons/5/07/handout-1.pdf", "type": "PDF", "preview": true}], "8": [{"name": "Занятие 8 · Таблица наблюдений и погодные карточки А и Б", "description": "Материал для печати", "href": "assets/lessons/5/08/handout-1.pdf", "type": "PDF", "preview": true}], "9": [{"name": "Занятие 9 · Практическая работа № 4 ", "description": "Материал для печати", "href": "assets/lessons/5/09/handout-1.pdf", "type": "PDF", "preview": true}], "10": [{"name": "Занятие 10 · Таблица для заполнения (Практическая работа № 5)", "description": "Материал для печати", "href": "assets/lessons/5/10/handout-1.pdf", "type": "PDF", "preview": true}], "11": [{"name": "Мой запрос и план проверки", "description": "Рабочий лист ученика · 2 страницы", "href": "assets/lessons/5/11/handout-1.pdf", "type": "PDF", "preview": true}, {"name": "Памятка: точный запрос и проверка ответа", "description": "Две памятки на листе А4", "href": "assets/lessons/5/11/handout-2.pdf", "type": "PDF", "preview": true}], "12": [{"name": "Практическая работа № 7 (Занятие 12)", "description": "Материал для печати", "href": "assets/lessons/5/12/handout-1.pdf", "type": "PDF", "preview": true}], "13": [{"name": "Практическая работа № 8 — Таблица состояния модели (Занятие 13)-1", "description": "Материал для печати", "href": "assets/lessons/5/13/handout-1.pdf", "type": "PDF", "preview": true}], "14": [{"name": "Раздаточный материал к Занятию 14 — Карточки проектов А и Б + Бланк плана", "description": "Материал для печати", "href": "assets/lessons/5/14/handout-1.pdf", "type": "PDF", "preview": true}], "15": [{"name": "Раздаточный материал к Занятию 15 — Первичные таблицы А и Б + Предварительное сравнение", "description": "Материал для печати", "href": "assets/lessons/5/15/handout-1.pdf", "type": "PDF", "preview": true}], "16": [{"name": "Раздаточный материал к Занятию 16 — Проверка вывода и Итоговый лист проекта", "description": "Материал для печати", "href": "assets/lessons/5/16/handout-1.pdf", "type": "PDF", "preview": true}], "17": [{"name": "Раздаточный материал к Занятию 17 — Карточка слушателя + Итоговая самостоятельная работа", "description": "Материал для печати", "href": "assets/lessons/5/17/handout-1.pdf", "type": "PDF", "preview": true}]};
for (const lesson of grade5Lessons) {
  lesson.materials = {...(lesson.materials || {}), children: checkedHandouts[lesson.number] || []};
}

function lessonsFor(grade) {
  const lessons = Number(grade) === 5 ? grade5Lessons : Number(grade) === 6 ? grade6Lessons
    : seniorLessons.filter(item => item.grade === Number(grade));
  return lessons.map(item => ({
    ...item, cover: `assets/lessons/${item.grade}/${String(item.number).padStart(2, "0")}/banner.webp`
  }));
}

function appRoot() {
  return document.querySelector("#app");
}

const gradeInfo = {
  5: ["Различать исходные данные и ответ ИИ, замечать ошибки и выбирать способ проверки.",
      "Программа определила растение по фотографии. Какие признаки листа стоит сверить с определителем, прежде чем записать название?"],
  6: ["Сравнивать наблюдения из разных источников и объяснять, какие данные подтверждают вывод.",
      "Телефон показывает точку на карте парка. Выбери два ориентира на плане и проверь, совпадает ли точка с местом наблюдателя."],
  7: ["Проверять гипотезы с помощью измерений, выбирать сопоставимые опыты и находить ошибки в выводах ИИ.",
      "На мокрой дорожке тормозной путь самоката оказался длиннее. Выбери из журнала два заезда, по которым можно проверить влияние покрытия. Какие условия должны совпасть?"],
  8: ["Проверять обещания из рекламы и роликов, оценивать показания приборов и объяснять, для каких условий справедлив вывод.",
      "В ролике обещают зарядить телефон от лимона и показывают вольтметр. Что доказывает его показание? Каких измерений ещё не хватает?"]
};

window.addEventListener("click", event => {
  const button = event.target.closest("[data-grade-info]");
  const dialog = document.getElementById("grade-info");
  if (!dialog) return;
  if (button) {
    const grade = button.dataset.gradeInfo;
    const [skills, example] = gradeInfo[grade];
    dialog.querySelector("h2").textContent = classes[grade].title + " · " + (classes[grade].hours === 17 ? "17 часов" : "34 часа");
    dialog.querySelector("[data-skills]").textContent = skills;
    dialog.querySelector("[data-example]").textContent = example;
    dialog.style.setProperty("--grade-accent", classColors[grade]);
    dialog.querySelector(".grade-link").href = "#class-" + grade;
    dialog.showModal();
    dialog.scrollTop = 0;
  } else if (event.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  }
});

function renderHome() {
  appRoot().innerHTML = `
    <div class="page">
      <section class="hero">
        <div class="hero-main">
          <span class="eyebrow">курс для 5–8 классов · 2026–27</span>
          <h1>Естественные науки и ИИ</h1>
          <p class="lead">На занятиях школьники исследуют явления природы, сравнивают данные и проверяют ответы ИИ. Для каждого урока есть сценарий, презентация, материалы для детей и практикум.</p>
          <div class="hero-actions">
            <a class="btn primary" href="#classes">Выбрать класс</a>
            <a class="btn ghost" href="#documents">Документы курса</a>
          </div>
        </div>
        <aside class="hero-aside" aria-label="Справки о курсе по классам">
          <h2 class="guide-label">О программе каждого класса</h2>
          <button type="button" class="quick-card" data-grade-info="5" aria-haspopup="dialog" aria-controls="grade-info">
            <span class="icon" aria-hidden="true">5</span>
            <span><strong>5 класс: 17 часов</strong><span>ИИ в повседневной жизни, данные и проверка результата</span></span>
          </button>
          <button type="button" class="quick-card" data-grade-info="6" aria-haspopup="dialog" aria-controls="grade-info">
            <span class="icon" aria-hidden="true">6</span>
            <span><strong>6 класс: 17 часов</strong><span>наблюдения, источники, сравнение и самостоятельный вывод</span></span>
          </button>
          <button type="button" class="quick-card" data-grade-info="7" aria-haspopup="dialog" aria-controls="grade-info">
            <span class="icon" aria-hidden="true">7</span>
            <span><strong>7 класс: 34 часа</strong><span>гипотезы, качество данных и проверка результата</span></span>
          </button>
          <button type="button" class="quick-card" data-grade-info="8" aria-haspopup="dialog" aria-controls="grade-info">
            <span class="icon" aria-hidden="true">8</span>
            <span><strong>8 класс: 34 часа</strong><span>доказательства, решения и критическая оценка</span></span>
          </button>
        </aside>
        <dialog id="grade-info" aria-labelledby="grade-info-title">
          <header>
            <h2 id="grade-info-title"></h2>
            <form method="dialog"><button autofocus aria-label="Закрыть справку" type="submit">×</button></form>
          </header>
          <div class="info-body">
            <h3>Чему научатся школьники</h3>
            <p data-skills></p>
            <section><h3>Пример задания</h3><p data-example></p></section>
            <a class="btn primary grade-link" href="#classes">Перейти к занятиям</a>
          </div>
        </dialog>
      </section>

      <section class="section class-picker" id="classes">
        <div class="section-head">
          <div>
            <h2>Выберите класс</h2>
          </div>
        </div>
        <div class="classes-grid">
          ${Object.keys(classes).map(renderClassCard).join("")}
        </div>
      </section>

      <section class="section" id="about">
        <div class="section-head">
          <div>
            <h2>О проекте</h2>
            <p>Курс помогает учителю провести исследовательское занятие без разработки материалов с нуля, а ученику - научиться задавать вопросы, проверять источники и объяснять собственное решение.</p>
          </div>
        </div>
        <div class="task-grid">
          ${taskCard("01", "Функциональная грамотность", "Работа с жизненными задачами, таблицами, графиками и обоснованием ответа.")}
          ${taskCard("02", "ИИ как инструмент", "ИИ помогает сравнить версии и найти слабые места, но решение объясняет ученик.")}
          ${taskCard("03", "Исследование", "Наблюдение, гипотеза, данные, проверка и вывод вместо готового ответа.")}
          ${taskCard("04", "Критическое мышление", "Проверяем достоверность, ограничения вывода и предметную корректность.")}
        </div>
      </section>

      <section class="section" id="about-course">
        <div class="section-head"><h2>О федеральной программе</h2></div>
        <div class="course-overview">
          <div>
            <h3>Федеральная программа «Искусственный интеллект»</h3>
            <p>Федеральная программа охватывает 5–9 классы. Курс «Естественные науки и ИИ» включает занятия для 5–8 классов. Апробацию федеральной программы в Алтайском крае курирует АИЦТиОКО им. О. Р. Львова.</p>
          </div>
          <ul><li><b>5–9</b> классы</li><li><b>136</b> часов</li><li><b>27</b> модулей</li></ul>
        </div>
        <div class="course-stages">
          ${taskCard("5–6 классы · 9 модулей", "Основы ИИ", "Чем компьютер отличается от мозга человека? Как люди используют ИИ в науке и творчестве и какие этические вопросы при этом возникают?")}
          ${taskCard("7–8 классы · 10 модулей", "Углубление", "Как нейросети учатся на данных? Где их применяют в образовании, экологии и промышленности?")}
          ${taskCard("9 класс · 8 модулей", "Практика и профессии", "Как создать текст, изображение, аудио или видео с помощью ИИ? В каких профессиях нужны программирование и машинное обучение?")}
        </div>
      </section>
      <section class="section" id="documents">
        <div class="section-head"><h2>Документы курса</h2></div>
        <div class="materials-grid">
          ${materialGroup("Федеральная рабочая программа", [{name:"Искусственный интеллект",description:"Внеурочная деятельность для 5–9 классов",type:"PDF",href:"assets/course/program.pdf"}])}
          ${materialGroup("Методические рекомендации", [{name:"Основы искусственного интеллекта",description:"Для уроков информатики и внеурочных занятий",type:"PDF",href:"assets/course/method.pdf"}])}
        </div>
      </section>
    </div>
  `;
}

function taskCard(label, title, text) {
  return `<article class="task-card"><span>${label}</span><h3>${title}</h3><p>${text}</p></article>`;
}

function renderClassCard(grade) {
  const data = classes[grade];
  return `
    <a class="class-card class-choice-card" style="--class-color:${classColors[grade]}" href="#class-${grade}">
      <div class="grade">${grade}<span>класс</span></div>
      <h3>${data.hours} ${data.hours === 17 ? "часов" : "часа"}</h3>
      <p>${data.description}</p>
      <ul class="topic-list">${data.topics.map((topic) => `<li>${topic}</li>`).join("")}</ul>
      <span class="class-open">${data.status}</span>
    </a>
  `;
}

function renderClassPage(grade) {
  const data = classes[grade] || classes[5];
  const lessons = lessonsFor(Number(grade));
  const isGradeReady = lessons.some(hasLessonMaterials);
  appRoot().innerHTML = `
    <div class="page" style="--class-color:${classColors[grade]}">
      <nav class="breadcrumbs" aria-label="Хлебные крошки">
        <a href="#home">К началу курса</a><span>›</span><a href="#classes">Занятия по классам</a><span>›</span><span>${grade} класс</span>
      </nav>
      <section class="class-hero">
        <div>
          <span class="eyebrow">${grade} класс</span>
          <h1>${isGradeReady ? `Материалы для ${grade} класса` : `${grade} класс: в разработке`}</h1>
          <p class="lead">${data.description}</p>
          <div class="hero-meta">
            <span>${data.hours} ${data.hours === 17 ? "часов" : "часа"}</span>
            
            ${data.topics.map((topic) => `<span>${topic}</span>`).join("")}
          </div>
        </div>
        ${isGradeReady ? `<a class="btn primary grade-action grade-action-${grade}" href="#lesson-${grade}-1">Перейти к занятиям</a>` : `<span class="btn ghost is-disabled">Материалы в разработке</span>`}
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2>Все занятия класса</h2>
            <p>Введите номер или часть названия занятия.</p>
            <div class="lesson-search">
              <input id="find-lesson" type="search" placeholder="Номер или название занятия" aria-label="Номер или название занятия" autocomplete="off">
              <button type="button" class="btn ghost" id="clear-search" hidden>Сбросить</button>
              <span role="status" id="found-count"></span>
            </div>
          </div>
        </div>
        <div class="lessons-grid">
          ${lessons.map(renderLessonCard).join("")}
        </div>
      </section>
    </div>
  `;
}

function hasLessonMaterials(lesson) {
  if (!lesson) return false;
  if (lesson.scenario || lesson.presentation || lesson.game?.href) return true;
  return Object.values(lesson.materials || {}).some(items =>
    Array.isArray(items) && items.some(item =>
      item.status !== "В разработке" && item.href
    )
  );
}

function renderLessonCard(lesson, index) {
  const available = hasLessonMaterials(lesson);
  const numberLabel = `Занятие ${String(lesson.number).padStart(2, "0")}`;
  const title = lesson.name.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
  return `
    <a class="lesson-card ${available ? "is-available" : "is-development"}" href="#lesson-${lesson.grade}-${lesson.number}">
      <img class="lesson-cover-art has-image" ${index < eagerCount() ? "src" : "data-cover"}="${lesson.cover}" width="1600" height="900" decoding="async" loading="${index < eagerCount() ? "eager" : "lazy"}" alt="" />
      <span class="lesson-card-body">
        <span class="lesson-num">${numberLabel}</span>
        <strong class="lesson-title">${title}</strong>
        <p>${lesson.theme}</p>
        <span class="lesson-status ${available ? "lesson-start" : ""}">${available ? "Начать урок" : "В разработке"}</span>
      </span>
    </a>
  `;
}

// Keep the header layout and its markup in the same asset. Older local copies of
// brand.css otherwise put both sets of stripes and the illustration in an auto-sized column.
if (document.head) {
  const style = document.createElement("style");
  style.id = "lesson-intro-styles";
  style.textContent = `
.lesson-hero.lesson-intro {
  --gutter: clamp(24px, 3.2vw, 48px);
  display: grid;
  grid-template-columns: minmax(0, 62fr) minmax(0, 38fr);
  grid-template-rows: auto 1fr;
  gap: 0;
  align-items: start;
  padding: 0;
  overflow: hidden;
  border-top: 1px solid var(--line);
}
.lesson-intro .eyebrow {
  margin: var(--gutter) 0 0 var(--gutter);
  justify-self: start;
  width: fit-content;
}
.lesson-intro-text {
  min-width: 0;
  padding: 0 0 var(--gutter) var(--gutter);
  overflow-wrap: anywhere;
}
.lesson-intro h1 {
  margin: 20px 0 14px;
  max-width: none;
  text-wrap: balance;
  hyphens: manual;
}
.lesson-intro .lead { margin-bottom: 0; text-wrap: pretty; }
.lesson-intro .btn { margin-top: 26px; }
.lesson-intro-art {
  position: relative;
  grid-area: 1 / 2 / 3 / 3;
  align-self: stretch;
  color: var(--class-color);
  pointer-events: none;
}
.lesson-intro-art svg,
.lesson-intro-art img {
  display: block;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.lesson-intro-art .lesson-rays-compact { display: none; }
.lesson-intro-art img {
  width: 85%;
  height: 88%;
  max-height: 360px;
  margin: auto;
  object-fit: contain;
}
@media (max-width: 760px) {
  .lesson-hero.lesson-intro {
    --gutter: clamp(16px, 5vw, 28px);
    grid-template-columns: auto 1fr;
    grid-template-rows: clamp(104px, 29vw, 152px) auto;
  }
  .lesson-intro-art {
    grid-area: 1 / 2;
    width: min(100%, 47vw);
    justify-self: end;
  }
  .lesson-intro-art .lesson-rays { display: none; }
  .lesson-intro-art .lesson-rays-compact { display: block; }
  .lesson-intro .eyebrow {
    margin-top: 0;
    align-self: center;
    font-size: clamp(10px, 3vw, 12px);
    padding: 7px 10px;
  }
  .lesson-intro-text { grid-column: 1 / -1; padding-inline: var(--gutter); }
  .lesson-intro h1 { margin-top: 10px; font-size: clamp(19px, 6vw, 30px); }
  .lesson-intro .lead { font-size: 16px; line-height: 1.5; }
  .lesson-intro .btn { margin-top: 20px; }
}
`;
  document.head.appendChild(style);
}

function lessonHero(lesson, meta = "") {
  const number = String(lesson.number).padStart(2, "0");
  const href = lesson.game?.href || lesson.materials?.interactive?.find(item => item.interactive)?.href;
  return `
    <section class="lesson-hero lesson-intro">
      <span class="eyebrow">${lesson.grade} класс · занятие ${number}</span>
      <div class="lesson-intro-art" aria-hidden="true">
        <svg class="lesson-rays" viewBox="932 0 668 900" preserveAspectRatio="none" focusable="false">
          <path fill="currentColor" d="M932 900Q1350 572 1260 0H1472Q1460 605 978 900Z
            M1010 900Q1530 700 1600 -300V478Q1450 800 1068 900Z
            M1110 900Q1450 814 1600 570V745Q1480 865 1190 900Z
            M1270 900Q1480 874 1600 795V900Z"/>
        </svg>
        <svg class="lesson-rays-compact" viewBox="0 0 200 128" preserveAspectRatio="none" focusable="false">
          <path fill="currentColor" d="M0 0H18Q82 90 200 88V124Q76 113 0 0Z
            M30 0H57Q105 57 200 52V77Q93 78 30 0Z
            M73 0H110Q144 23 200 15V41Q122 43 73 0Z
            M139 0H200V7Q168 11 139 0Z"/>
        </svg>
        <img src="assets/lessons/${lesson.grade}/${number}/motif.svg" alt="">
      </div>
      <div class="lesson-intro-text">
        <h1>${lesson.name}</h1>
        <p class="lead">${lesson.summary}</p>
        ${meta}
        ${href ? `<a class="btn primary" href="${href}">Открыть практикум</a>` : ""}
      </div>
    </section>
  `;
}

function renderLessonPage(grade, number) {
  const lesson = lessonsFor(Number(grade)).find((item) => item.number === Number(number));
  if (Number(grade) === 6 && lesson) return renderPartialLesson(grade, number, lesson);
  if (!lesson || lesson.status !== "available") {
    renderDevelopmentLesson(grade, number, lesson);
    return;
  }

  appRoot().innerHTML = `
    <div class="page" style="--class-color:${classColors[grade]}">
      <nav class="breadcrumbs" aria-label="Хлебные крошки">
        <a href="#home">К началу курса</a><span>›</span><a href="#class-${grade}">${grade} класс</a><span>›</span><span>Занятие ${lesson.number}</span>
      </nav>
      ${lessonHero(lesson, `<div class="hero-meta">
            <span>40 минут</span>
            <span>учебный сервис</span>
            <span>ИИ: после самостоятельной попытки</span>
          </div>`)}

      <section class="section two-col">
        <article class="panel">
          <h2>О занятии</h2>
          <p>Первое занятие знакомит учеников с тем, где искусственный интеллект встречается в повседневной жизни и естествознании. Главный акцент - различить исходные данные, результат работы системы и способ проверки этого результата.</p>
        </article>
        <article class="panel">
          <h2>Что должен уметь ученик</h2>
          <ul class="check-list">
            <li>Объяснить на примере, какие данные получает система.</li>
            <li>Отличить результат ИИ от способа его проверки.</li>
            <li>Назвать безопасное действие, если результат вызывает сомнение.</li>
            <li>Сохранить собственный ответ и сравнить его с цифровой подсказкой.</li>
          </ul>
        </article>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2>Материалы занятия</h2>
          </div>
        </div>
        <div class="materials-grid">
          ${materialGroup("Для педагога", lesson.materials.teacher)}
          ${materialGroup("Для показа на уроке", lesson.materials.display)}
          ${materialGroup("Для детей", lesson.materials.children)}
          ${materialGroup("Исследовательский практикум", lesson.materials.interactive)}
        </div>
      </section>

      <section class="section pager">
        <a class="btn ghost" href="#class-${grade}">К списку занятий</a>
        <a class="btn primary grade-action grade-action-${grade}" href="#lesson-${grade}-2">Следующее занятие</a>
      </section>

    </div>
  `;
}

function renderDevelopmentLesson(grade, number, lesson) {
  if (hasLessonMaterials(lesson)) { renderPartialLesson(grade, number, lesson); return; }
  const displayNumber = String(number).padStart(2, "0");
  appRoot().innerHTML = `
    <div class="page" style="--class-color:${classColors[grade] || classColors[5]}">
      <nav class="breadcrumbs" aria-label="Хлебные крошки">
        <a href="#home">К началу курса</a><span>›</span><a href="#class-${grade}">${grade} класс</a><span>›</span><span>Занятие ${displayNumber}</span>
      </nav>
      <section class="lesson-hero">
        <div>
          <span class="eyebrow">${grade} класс · занятие ${displayNumber}</span>
          <h1>${lesson?.name || `Урок ${displayNumber}`}</h1>
          <p class="lead">${lesson?.summary || "Материалы занятия готовятся."}</p>
          <div class="hero-meta">
            <span>${lesson?.game ? "Интерактив к занятию" : "В разработке"}</span>
          </div>
        </div>
        ${lesson?.game ? `<a class="btn primary" href="${lesson.game.href}">Открыть практикум</a>` : `<span class="btn ghost is-disabled">Материалы в разработке</span>`}
      </section>
      <section class="section">
        <article class="panel development-panel">
          ${lesson?.game ? `<h2>Интерактив к занятию</h2>${materialCard(lesson.game)}<p>Сценарий, презентация и остальные материалы — в разработке.</p>` : `<h2>Материалы пока не загружены</h2><p>После согласования и загрузки файлов в рабочую папку здесь появятся сценарий, презентация, материалы для детей и интерактивы.</p>`}
        </article>
      </section>
    </div>
  `;
}

function renderPartialLesson(grade, number, lesson) {
  const pending = (name, description) => ({ name, description, status: "В разработке" });
  appRoot().innerHTML = `
    <div class="page" style="--class-color:${classColors[grade]}">
      <nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="#home">К началу курса</a><span>›</span><a href="#class-${grade}">${grade} класс</a><span>›</span><span>Занятие ${number}</span></nav>
      ${lessonHero(lesson)}
      ${lesson.skills?.length ? `<section class="section two-col">
        <article class="panel"><h2>О занятии</h2><p>${lesson.about || lesson.summary}</p></article>
        <article class="panel"><h2>Что должен уметь ученик</h2><ul class="check-list">${lesson.skills.map(skill => `<li>${skill}</li>`).join('')}</ul></article>
      </section>` : ""}
      <section class="section"><div class="section-head"><h2>Материалы занятия</h2></div><div class="materials-grid">
        ${materialGroup("Для педагога", lesson.materials?.teacher || [lesson.scenario ? {name:"Сценарий урока",description:"Подробный ход занятия для педагога",type:lesson.scenario.endsWith(".pdf") ? "PDF" : "DOCX",href:lesson.scenario} : pending("Сценарий урока", "Подробный ход занятия")])}
        ${materialGroup("Для показа на уроке", lesson.materials?.display || [lesson.presentation ? {name:"Презентация",description:"Слайды к занятию",type:"PPTX",href:lesson.presentation} : pending("Презентация", "Слайды к занятию")])}
        ${materialGroup("Для детей", lesson.materials?.children || [pending("Рабочие материалы", "Задания для самостоятельной работы")])}
        ${materialGroup("Исследовательский практикум", lesson.materials?.interactive || [lesson.game || pending("Исследовательский практикум", "Задания к занятию")])}
      </div></section>
      <section class="section pager">${Number(number) > 1 ? `<a class="btn ghost" href="#lesson-${grade}-${Number(number)-1}">← Предыдущее занятие</a>` : ''}<a class="btn ghost" href="#class-${grade}">К списку занятий</a>${Number(number) < lessonsFor(grade).length ? `<a class="btn primary" href="#lesson-${grade}-${Number(number)+1}">Следующее занятие →</a>` : ""}</section>
    </div>`;
}

function materialGroup(title, items) {
  return `
    <article class="material-group">
      <h3>${title}</h3>
      ${items.map((item) => materialCard(item)).join("")}
    </article>
  `;
}

function materialCard(item) {
  const disabled = item.status === "В разработке" || !item.href;
  if (item.interactive) {
    return `<div class="material-card material-card--interactive"><span><strong>${item.name === "Исследовательский практикум" ? "Задания к занятию" : item.name}</strong><p>${item.description}</p></span><a class="btn primary" href="${item.href}">Открыть практикум</a></div>`;
  }
  const icon = item.type || (disabled ? "..." : item.name[0]);
  const preview = item.href?.replace(/\.(?:docx|pptx)$/i, ".pdf");
  const name = item.name.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
  const openPdf = preview?.endsWith(".pdf") && !preview.endsWith("/presentation.pdf");
  const download = item.href?.split("assets/course/").pop().replace(/^assets\/lessons\/(\d+)\/(\d+)\//, "$1-класс-$2-");
  return `
    <div class="material-card ${disabled ? "is-disabled-card" : "material-file"}">
      <span class="file-icon">${icon}</span>
      <span><strong>${name}</strong><p>${item.description}</p></span>
      ${disabled
        ? `<span class="btn ghost is-disabled">${item.status || "В разработке"}</span>`
        : `<div class="material-actions">
            <a class="btn ghost material-open" href="${preview}" target="_blank" rel="noopener" ${openPdf ? 'title="Открыть PDF в новой вкладке"' : 'aria-haspopup="dialog"'} aria-label="Смотреть PDF — ${name}">Смотреть PDF</a>
            <a class="material-download" href="${item.href}" download="${download}" title="Скачать ${icon}" aria-label="Скачать ${icon} — ${name}">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>
              </svg><span>Скачать ${icon}</span>
            </a>
          </div>`}
    </div>
  `;
}

let coverObserver;
function eagerCount() { return window.innerWidth < 681 ? 1 : window.innerWidth < 1100 ? 2 : 4; }
function setupCatalog() {
  const input = document.getElementById("find-lesson");
  if (!input) return;
  const clear = document.getElementById("clear-search");
  const count = document.getElementById("found-count");
  const cards = [...document.querySelectorAll(".lesson-card")];
  const clean = s => s.toLowerCase().replaceAll("ё","е").trim();
  function load(img) {
    if (!img.dataset.cover) return;
    img.loading = "eager";
    img.src = img.dataset.cover;
    delete img.dataset.cover;
  }
  if (window.IntersectionObserver) {
    coverObserver = new IntersectionObserver((entries, observer) => {
      for (const e of entries) if(e.isIntersecting) {
        observer.unobserve(e.target);
        load(e.target);
      }
    }, {rootMargin:"260px 0px"});
  }
  for(const img of document.querySelectorAll("img[data-cover]")) {
    if (coverObserver) coverObserver.observe(img);
    else load(img);
  }
  function filter() {
    const term = clean(input.value);
    const number = term.match(/^(?:занятие *|урок *|№ *)?([0-9]+)$/);
    let shown = 0;
    for(const card of cards) {
      card.hidden = number ? Number(card.hash.split("-").pop()) !== Number(number[1])
        : !clean(card.querySelector(".lesson-title").textContent+" "+card.querySelector("p").textContent).includes(term);
      if(!card.hidden) shown++;
    }
    clear.hidden = !input.value;
    count.textContent = !term ? "" : shown ? "Найдено " + shown + " из " + cards.length : "Ничего не найдено. Попробуйте другое слово или номер.";
  }
  input.oninput = filter;
  clear.onclick = () => { input.value = ""; filter(); input.focus(); };
  input.onkeydown = e => {
    if(e.key === "Enter") {
      const match = cards.filter(c=>!c.hidden);
      if(match.length===1) match[0].click();
    }
  };
}
async function setupPortal() {
  const link = document.getElementById("portal-link");
  if (!link) return;
  try {
    const res = await fetch("portal.json",{cache:"no-cache"});
    if (!res.ok) return;
    const {home} = await res.json();
    if (typeof home !== "string" || !home.trim()) return;
    const url = new URL(home,location.href);
    const here = new URL(".",location.href);
    if (!["https:","http:"].includes(url.protocol) || url.href===here.href ||
        url.href===new URL("index.html",here).href) return;
    link.href=url.href;
    link.hidden=false;
  } catch { /* The course also works without the parent link. */ }
}
setupPortal();
function route() {
  coverObserver?.disconnect();
  document.title = "Естественные науки и ИИ · Траектория 2030";
  const hash = window.location.hash.replace("#", "") || "home";
  const classMatch = hash.match(/^class-(5|6|7|8)$/);
  const lessonMatch = hash.match(/^lesson-(5|6|7|8)-(\d+)$/);
  if (classMatch) {
    renderClassPage(classMatch[1]);
    setupCatalog();
    document.title = classMatch[1] + " класс · Естественные науки и ИИ";
    window.scrollTo({ top: 0, behavior: "instant" });
  } else if (lessonMatch) {
    renderLessonPage(lessonMatch[1], Number(lessonMatch[2]));
    document.title = lessonMatch[1] + " класс · Занятие " + Number(lessonMatch[2]) + " · Естественные науки и ИИ";
    window.scrollTo({ top: 0, behavior: "instant" });
  } else {
    renderHome();
    if (hash && hash !== "home") {
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }
}

// Keep the title accessible, and display it if the illustrated banner fails.
window.addEventListener("error", event => {
  const img = event.target;
  if (img.matches?.("img.lesson-cover-art")) img.closest(".lesson-card")?.classList.add("cover-missing");
}, true);
window.addEventListener("hashchange", route);
route();
