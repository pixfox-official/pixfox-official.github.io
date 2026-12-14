(() => {
  const { createApp, ref, computed, onMounted } = Vue;
  const nav = [
    { id: "home", label: "Главная", href: "index.html" },
    { id: "about", label: "Обо мне", href: "about.html" },
    { id: "learning", label: "Обучение", href: "learning.html" },
    { id: "projects", label: "Проекты", href: "projects.html" },
    { id: "toolbox", label: "Инструменты", href: "toolbox.html" },
    { id: "contact", label: "Контакты", href: "contact.html" }
  ];
  const page = document.body.dataset.page || "home";
  const pageTitles = { home:"PixFox — творю и учусь", about:"Обо мне — PixFox", learning:"Мой учебный путь — PixFox", projects:"Проекты — PixFox", toolbox:"Инструменты — PixFox", contact:"Контакты — PixFox" };
  const app = {
    setup() {
      const menuOpen = ref(false);
      const theme = ref(localStorage.getItem("pixfox-theme") || "dark");
      const quests = ref([
        { text:"Создать весёлый Stickman-сериал.", done:false },
        { text:"Оживить своего оранжевого стикмена.", done:false },
        { text:"Улучшать навыки пиксель-арта.", done:false },
        { text:"Изучать основы программирования на Haxe.", done:false },
        { text:"Продолжать исследовать Linux и open-source.", done:false },
        { text:"Создавать и публиковать собственные проекты.", done:false },
        { text:"Перейти к изучению C++ после хорошей основы в программировании.", done:false }
      ]);
      onMounted(() => {
        document.documentElement.dataset.theme = theme.value;
        document.title = pageTitles[page] || pageTitles.home;
        try {
          const saved = JSON.parse(localStorage.getItem("pixfox-quests") || "null");
          if (Array.isArray(saved) && saved.length === quests.value.length) quests.value = saved;
        } catch (_) {}
      });
      const completed = computed(() => quests.value.filter(q => q.done).length);
      const progress = computed(() => Math.round(completed.value / quests.value.length * 100));
      function toggleTheme() {
        theme.value = theme.value === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = theme.value;
        localStorage.setItem("pixfox-theme", theme.value);
      }
      function saveQuests() { localStorage.setItem("pixfox-quests", JSON.stringify(quests.value)); }
      const header = `
        <header class="site-header"><div class="nav-wrap">
          <a class="wordmark" href="index.html" aria-label="PixFox — главная">PIXFOX<span>.</span></a>
          <nav class="nav-links" id="primary-nav" aria-label="Основная навигация">${nav.map(item => `<a href="${item.href}" class="${page===item.id?'active':''}" ${page===item.id?'aria-current="page"':''}>${item.label}</a>`).join("")}</nav>
          <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Переключить тему">☀</button>
          <button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Открыть меню">☰</button>
        </div></header>`;
      const footer = `
        <footer class="site-footer"><div class="footer-center">
          <a class="wordmark" href="index.html">PIXFOX<span>.</span></a>
          <span>Учусь, пробую и создаю шаг за шагом.</span>
          <span>© ${new Date().getFullYear()} PixFox</span>
        </div></footer>
        <p class="footer-note">🤖 Этот сайт создан с помощью ИИ. Я учусь веб-разработке вместе с ИИ: разбираюсь в коде и постепенно стараюсь делать всё больше самостоятельно.</p>`;
      const home = `
        <main id="main">
          <section class="hero container">
            <div><p class="eyebrow">АНИМАЦИЯ · LINUX · PIXEL ART</p>
              <h1>Привет! Я <span class="accent">PixFox.</span></h1>
              <p class="lead">Просто лис с компьютером, кучей пикселей и слишком большим количеством идей. Оживляю стикменов, исследую Linux и учусь программировать шаг за шагом. Компьютер может быть стареньким, зато воображение работает на полной скорости. 🧡</p>
              <div class="actions"><a class="button" href="learning.html">Мой учебный путь ↗</a><a class="button secondary" href="about.html">Познакомиться</a></div>
            </div>
            <div class="hero-art" aria-label="Иллюстрация горной долины и портала"><div class="moon"></div><div class="mountain back"></div><div class="mountain"></div><div class="mountain front"></div><div class="trail"></div><div class="portal"></div><span class="spark s1">✦</span><span class="spark s2">✧</span><span class="spark s3">✦</span><span class="art-label">✦ NEXT STOP: NEW IDEAS</span></div>
          </section>
          <section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">МОИ НАПРАВЛЕНИЯ</p><h2>Идеи превращаются <span class="accent">в проекты.</span></h2></div><p class="section-intro">Я пока учусь и пробую разные вещи. Вот что мне особенно интересно.</p></div>
            <div class="grid">
              <article class="card"><div class="card-icon">🎬</div><h3>Анимация</h3><p>Создавать смешные истории и учиться оживлять персонажей.</p><a class="small-link" href="projects.html">О проектах →</a></article>
              <article class="card"><div class="card-icon">🎨</div><h3>Pixel Art</h3><p>Исследовать пиксельную графику и находить собственный стиль.</p><a class="small-link" href="toolbox.html">Мои инструменты →</a></article>
              <article class="card"><div class="card-icon">💻</div><h3>Программирование</h3><p>Начать с Haxe, а позже перейти к C++ и собственным задумкам.</p><a class="small-link" href="learning.html">План обучения →</a></article>
            </div>
          </div></section>
          <section class="section"><div class="container"><div class="notice"><strong>Учусь вместе с ИИ 🤖</strong><br>Сайт создаётся с помощью искусственного интеллекта, а я параллельно разбираюсь, как всё устроено. Это часть моего учебного пути, а не попытка выдать чужую работу за полностью самостоятельную.</div></div></section>
        </main>`;
      const about = `
        <main id="main" class="container"><section class="page-hero"><p class="eyebrow">НЕМНОГО ОБО МНЕ</p><h1>Любопытство — мой <span class="accent">двигатель.</span></h1><p class="lead">Я PixFox. Мне нравится творчество, компьютеры, открытые технологии и возможность создавать что-то своё.</p></section>
          <section class="content-section"><div class="split"><article class="panel"><h2>Что мне интересно</h2><ul class="list"><li>🎬 Создавать анимацию, особенно истории со стикменами.</li><li>🎨 Рисовать и изучать пиксель-арт.</li><li>🐧 Исследовать Linux и мир open-source.</li><li>💻 Постепенно учиться программированию.</li><li>🚀 Придумывать собственные проекты.</li></ul></article><article class="panel"><h2>Мой подход</h2><p class="muted">Не обязательно уметь всё сразу. Я хочу двигаться небольшими шагами, разбираться в инструментах и со временем становиться самостоятельнее.</p><p class="muted">Здесь будут появляться мои учебные заметки, эксперименты и готовые работы — когда они будут готовы.</p><div class="tag-row"><span class="tag">Curious mind</span><span class="tag">Open source</span><span class="tag">Creative</span></div></article></div></section>
        </main>`;
      const learning = `
        <main id="main" class="container"><section class="page-hero"><p class="eyebrow">МОЙ ПУТЬ ОБУЧЕНИЯ</p><h1>Шаг за шагом, <span class="accent">без спешки.</span></h1><p class="lead">Это список направлений и целей, а не обещание выполнить всё сразу. Главный фокус — анимация, а программирование изучаю постепенно.</p></section>
          <section class="content-section"><div class="panel"><div class="section-head"><div><h2>Мои учебные квесты</h2><p class="muted">Отмечай пункты по мере продвижения. Отметки сохраняются в этом браузере.</p></div><strong id="quest-count">0 / 7</strong></div><div class="progress-track" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" id="quest-progress"><div class="progress-fill" id="quest-progress-fill" style="width:0%"></div></div><p class="muted" id="quest-progress-label">0% отмечено — свой темп важнее скорости.</p><div class="quest-list">
            <label class="quest"><input type="checkbox" data-quest="0"><span>Создать весёлый Stickman-сериал.</span></label>
            <label class="quest"><input type="checkbox" data-quest="1"><span>Оживить своего оранжевого стикмена.</span></label>
            <label class="quest"><input type="checkbox" data-quest="2"><span>Улучшать навыки пиксель-арта.</span></label>
            <label class="quest"><input type="checkbox" data-quest="3"><span>Изучать основы программирования на Haxe.</span></label>
            <label class="quest"><input type="checkbox" data-quest="4"><span>Продолжать исследовать Linux и open-source.</span></label>
            <label class="quest"><input type="checkbox" data-quest="5"><span>Создавать и публиковать собственные проекты.</span></label>
            <label class="quest"><input type="checkbox" data-quest="6"><span>Перейти к изучению C++ после хорошей основы в программировании.</span></label>
          </div></div>
            <div class="split" style="margin-top:22px"><article class="panel"><h3>Сейчас</h3><p class="muted">Haxe — мой первый язык для знакомства с программированием. Параллельно я развиваюсь в анимации, пиксель-арте и Linux.</p></article><article class="panel"><h3>Позже</h3><p class="muted">После хорошей основы хочу изучить C++ глубже. В перспективе мне интересно создавать собственные инструменты и 2D-движок.</p></article></div>
          </section>
        </main>`;
      const projects = `
        <main id="main" class="container"><section class="page-hero"><p class="eyebrow">ТВОРЧЕСКАЯ МАСТЕРСКАЯ</p><h1>Проекты и <span class="accent">задумки.</span></h1><p class="lead">Здесь собраны направления, над которыми я хочу работать. Я не буду называть идею готовым проектом, пока она действительно не будет сделана.</p></section>
          <section class="content-section"><div class="grid">
            <article class="card"><div class="card-icon">🎬</div><h3>Stickman-сериал</h3><p>Мечтаю создать весёлый сериал со стикменами — смешной, понятный и с интересными идеями.</p><span class="tag">В планах</span></article>
            <article class="card"><div class="card-icon">🟠</div><h3>Оранжевый стикмен</h3><p>Хочу оживить своего оранжевого персонажа и постепенно развивать его истории.</p><span class="tag">В планах</span></article>
            <article class="card"><div class="card-icon">🛠️</div><h3>Собственные инструменты</h3><p>В будущем хочу создавать оригинальные проекты, изучая программирование и устройство программ.</p><span class="tag">Долгосрочная цель</span></article>
          </div><p class="muted" style="margin-top:24px">Мои открытые эксперименты и код можно будет найти в <a class="small-link" href="https://github.com/pixfox-official" target="_blank" rel="noopener noreferrer">профиле GitHub ↗</a>.</p></section>
        </main>`;
      const toolbox = `
        <main id="main" class="container"><section class="page-hero"><p class="eyebrow">МОЯ ЦИФРОВАЯ МАСТЕРСКАЯ</p><h1>Инструменты для <span class="accent">идей.</span></h1><p class="lead">Программы и технологии, которые я использую, исследую или планирую изучать.</p></section>
          <section class="content-section"><div class="split"><article class="panel"><h2>Анимация и графика</h2><div class="tag-row"><span class="tag">Tahoma2D</span><span class="tag">AniCraft</span><span class="tag">Pixel Art</span><span class="tag">Stickman Animation</span></div><p class="muted">Для создания анимации, рисунков и экспериментов с визуальным стилем.</p></article><article class="panel"><h2>Система и open-source</h2><div class="tag-row"><span class="tag">Linux</span><span class="tag">GitHub</span><span class="tag">Open Source</span></div><p class="muted">Мне интересно понимать, как устроены открытые программы и операционные системы.</p></article><article class="panel"><h2>Изучаю сейчас</h2><div class="tag-row"><span class="tag">Haxe</span><span class="tag">English</span><span class="tag">Web basics</span></div><p class="muted">Haxe — мой первый шаг в программирование. Английский помогает читать документацию.</p></article><article class="panel"><h2>На будущее</h2><div class="tag-row"><span class="tag">C++</span><span class="tag">OpenGL</span></div><p class="muted">К этим технологиям хочу перейти после того, как укреплю базовые знания.</p></article></div></section>
        </main>`;
      const contact = `
        <main id="main" class="container"><section class="page-hero"><p class="eyebrow">БУДЕМ НА СВЯЗИ</p><h1>Есть идея? <span class="accent">Напиши!</span></h1><p class="lead">Если хочешь поделиться творческой задумкой, обсудить open-source или просто поздороваться — можешь написать мне.</p></section>
          <section class="content-section"><div class="panel"><div class="card-icon">✉️</div><h2>Электронная почта</h2><p class="muted">Для сообщений и предложений:</p><p><a class="button" href="mailto:pixfox.official@proton.me">pixfox.official@proton.me ↗</a></p><p class="muted">Также можно найти меня на GitHub.</p><a class="button secondary" href="https://github.com/pixfox-official" target="_blank" rel="noopener noreferrer">Открыть GitHub ↗</a></div></section>
        </main>`;
      const templates = {home,about,learning,projects,toolbox,contact};
      return { page, nav, menuOpen, theme, toggleTheme, footer, content:templates[page]||home };
    },
    template: `<div>
      <header class="site-header"><div class="nav-wrap">
        <a class="wordmark" href="index.html" aria-label="PixFox — главная">PIXFOX<span>.</span></a>
        <nav class="nav-links" :class="{open:menuOpen}" id="primary-nav" aria-label="Основная навигация">
          <a v-for="item in nav" :key="item.id" :href="item.href" :class="{active:page===item.id}" :aria-current="page===item.id?'page':null">{{item.label}}</a>
        </nav>
        <button class="theme-toggle" type="button" @click="toggleTheme" :aria-label="theme==='dark'?'Включить светлую тему':'Включить тёмную тему'">{{theme==='dark'?'☀':'☾'}}</button>
        <button class="menu-toggle" type="button" @click="menuOpen=!menuOpen" :aria-expanded="menuOpen" aria-controls="primary-nav" aria-label="Открыть меню">☰</button>
      </div></header>
      <div v-html="content"></div>
      <div v-html="footer"></div>
    </div>`
  };
  createApp(app).mount("#app");
  const checks = [...document.querySelectorAll("[data-quest]")];
  if (checks.length) {
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem("pixfox-quests") || "[]"); } catch (_) {}
    checks.forEach((box, i) => {
      box.checked = Boolean(saved[i]);
      box.closest(".quest").classList.toggle("done", box.checked);
      box.addEventListener("change", () => {
        const values = checks.map(item => item.checked);
        localStorage.setItem("pixfox-quests", JSON.stringify(values));
        box.closest(".quest").classList.toggle("done", box.checked);
        const count = values.filter(Boolean).length;
        const percent = Math.round(count / checks.length * 100);
        document.getElementById("quest-count").textContent = count + " / " + checks.length;
        document.getElementById("quest-progress").setAttribute("aria-valuenow", String(percent));
        document.getElementById("quest-progress-fill").style.width = percent + "%";
        document.getElementById("quest-progress-label").textContent = percent + "% отмечено — свой темп важнее скорости.";
      });
    });
    checks[0]?.dispatchEvent(new Event("change"));
  }
})();