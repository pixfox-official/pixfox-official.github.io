(() => {
  const { createApp, ref, computed, onMounted } = Vue;
  const page = document.body.dataset.page || "home";
  const translations = {
    ru: {
      nav: ["Главная","Обо мне","Обучение","Проекты","Инструменты","Контакты"],
      footer: "Учусь, пробую и создаю шаг за шагом.",
      ai: "Этот сайт создан с помощью ИИ. Я постепенно изучаю веб-разработку и разбираюсь в коде.",
      themeDark: "Включить тёмную тему", themeLight: "Включить светлую тему",
      menu: "Открыть меню", language: "Переключить язык",
      pages: {
        home: `<main id="main">
          <section class="hero container"><div><p class="eyebrow">АНИМАЦИЯ · LINUX · PIXEL ART</p><h1>Привет! Я <span class="accent">PixFox.</span></h1><p class="lead">Просто лис с компьютером, кучей пикселей и множеством идей. Оживляю стикменов, исследую Linux и учусь программировать шаг за шагом. 🧡</p><div class="actions"><a class="button" href="learning.html">Мой учебный путь ↗</a><a class="button secondary" href="about.html">Познакомиться</a></div><div class="hero-pills"><span>🦊 Творчество</span><span>🎬 Анимация</span><span>🐧 Open source</span></div></div><div class="hero-art" aria-label="Иллюстрация горной долины и портала"><div class="moon"></div><div class="mountain back"></div><div class="mountain"></div><div class="mountain front"></div><div class="trail"></div><div class="portal"></div><span class="spark s1">✦</span><span class="spark s2">✧</span><span class="spark s3">✦</span><span class="art-label">✦ NEXT STOP: NEW IDEAS</span></div></section>
          <section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">МОИ НАПРАВЛЕНИЯ</p><h2>Идеи превращаются <span class="accent">в проекты.</span></h2></div><p class="section-intro">Я пока учусь и пробую разные вещи. Вот что мне особенно интересно.</p></div><div class="grid"><article class="card"><div class="card-icon">🎬</div><h3>Анимация</h3><p>Создавать смешные истории и учиться оживлять персонажей.</p><a class="small-link" href="projects.html">О проектах →</a></article><article class="card"><div class="card-icon">🎨</div><h3>Pixel Art</h3><p>Исследовать пиксельную графику и находить собственный стиль.</p><a class="small-link" href="toolbox.html">Мои инструменты →</a></article><article class="card"><div class="card-icon">💻</div><h3>Программирование</h3><p>Начать с Haxe, а позже перейти к C++ и собственным задумкам.</p><a class="small-link" href="learning.html">План обучения →</a></article></div></div></section>
          <section class="section"><div class="container"><div class="feature-panel"><div class="feature-icon">🧡</div><div><p class="eyebrow">МОЙ ПРИНЦИП</p><h2>Маленькие шаги — <span class="accent">большие идеи.</span></h2><p class="muted">Не нужно торопиться или уметь всё сразу. Здесь я собираю свои интересы, учебные цели и будущие эксперименты.</p><a class="small-link" href="learning.html">Посмотреть мой прогресс →</a></div></div></div></section>
          <section class="section"><div class="container"><div class="notice"><strong>Учусь вместе с ИИ 🤖</strong><br>Сайт создаётся с помощью искусственного интеллекта, а я параллельно разбираюсь, как всё устроено. Это часть моего учебного пути.</div></div></section></main>`,
        about: `<main id="main" class="container"><section class="page-hero"><p class="eyebrow">НЕМНОГО ОБО МНЕ</p><h1>Любопытство — мой <span class="accent">двигатель.</span></h1><p class="lead">Я PixFox. Мне нравится творчество, компьютеры, открытые технологии и возможность создавать что-то своё.</p></section><section class="content-section"><div class="split"><article class="panel"><h2>Что мне интересно</h2><ul class="list"><li>🎬 Анимация и истории со стикменами.</li><li>🎨 Пиксель-арт.</li><li>🐧 Linux и open-source.</li><li>💻 Изучение программирования.</li><li>🎹 Музыка и создание мелодий.</li></ul></article><article class="panel"><h2>Мой подход</h2><p class="muted">Не обязательно уметь всё сразу. Я хочу двигаться небольшими шагами, разбираться в инструментах и со временем становиться самостоятельнее.</p><p class="muted">Здесь будут появляться мои учебные заметки, эксперименты и готовые работы — когда они будут готовы.</p><div class="tag-row"><span class="tag">Curious mind</span><span class="tag">Open source</span><span class="tag">Creative</span></div></article></div></section></main>`,
        learning: `<main id="main" class="container"><section class="page-hero"><p class="eyebrow">МОЙ ПУТЬ ОБУЧЕНИЯ</p><h1>Шаг за шагом, <span class="accent">без спешки.</span></h1><p class="lead">Это список направлений и целей, а не обещание выполнить всё сразу. Главный фокус — анимация, а программирование изучаю постепенно.</p></section><section class="content-section"><div class="panel"><div class="section-head"><div><h2>Мои учебные квесты</h2><p class="muted">Отмечай пункты по мере продвижения. Отметки сохраняются в этом браузере.</p></div><strong id="quest-count">0 / 8</strong></div><div class="progress-track" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" id="quest-progress"><div class="progress-fill" id="quest-progress-fill" style="width:0%"></div></div><p class="muted" id="quest-progress-label">0% отмечено — свой темп важнее скорости.</p><div class="quest-list">
          <label class="quest"><input type="checkbox" data-quest="0"><span>Создать весёлый Stickman-сериал.</span></label><label class="quest"><input type="checkbox" data-quest="1"><span>Оживить своего оранжевого стикмена.</span></label><label class="quest"><input type="checkbox" data-quest="2"><span>Улучшать навыки пиксель-арта.</span></label><label class="quest"><input type="checkbox" data-quest="3"><span>Изучать основы программирования на Haxe.</span></label><label class="quest"><input type="checkbox" data-quest="4"><span>Продолжать исследовать Linux и open-source.</span></label><label class="quest"><input type="checkbox" data-quest="5"><span>Создавать и публиковать собственные проекты.</span></label><label class="quest"><input type="checkbox" data-quest="6"><span>Перейти к изучению C++ после хорошей основы в программировании.</span></label><label class="quest"><input type="checkbox" data-quest="7"><span>Изучать музыку и учиться создавать мелодии. <span class="tag status-progress">В процессе</span></span></label>
        </div></div><div class="split" style="margin-top:22px"><article class="panel"><h3>Сейчас</h3><p class="muted">Haxe — мой первый язык для знакомства с программированием. Параллельно я развиваюсь в анимации, пиксель-арте, Linux и музыке.</p></article><article class="panel"><h3>Позже</h3><p class="muted">После хорошей основы хочу изучить C++ глубже. В перспективе мне интересно создавать собственные инструменты и 2D-движок.</p></article></div></section></main>`,
        projects: `<main id="main" class="container"><section class="page-hero"><p class="eyebrow">ТВОРЧЕСКАЯ МАСТЕРСКАЯ</p><h1>Проекты и <span class="accent">задумки.</span></h1><p class="lead">Здесь собраны направления, над которыми я хочу работать. Идеи не выдаются за готовые проекты.</p></section><section class="content-section"><div class="grid"><article class="card"><div class="card-icon">🎬</div><h3>Stickman-сериал</h3><p>Весёлый сериал со стикменами.</p><span class="tag">В планах</span></article><article class="card"><div class="card-icon">🟠</div><h3>Оранжевый стикмен</h3><p>Оживить персонажа и развивать его истории.</p><span class="tag">В планах</span></article><article class="card"><div class="card-icon">🛠️</div><h3>Собственные инструменты</h3><p>Создавать оригинальные проекты, изучая программирование.</p><span class="tag">Долгосрочная цель</span></article></div></section></main>`,
        toolbox: `<main id="main" class="container"><section class="page-hero"><p class="eyebrow">МОЯ ЦИФРОВАЯ МАСТЕРСКАЯ</p><h1>Инструменты для <span class="accent">идей.</span></h1><p class="lead">Программы и технологии, которые я использую, исследую или планирую изучать.</p></section><section class="content-section"><div class="split"><article class="panel"><h2>Анимация и графика</h2><div class="tag-row"><span class="tag">Tahoma2D</span><span class="tag">AniCraft</span><span class="tag">Pixel Art</span></div></article><article class="panel"><h2>Система и open-source</h2><div class="tag-row"><span class="tag">Linux</span><span class="tag">GitHub</span><span class="tag">Open Source</span></div></article><article class="panel"><h2>Изучаю сейчас</h2><div class="tag-row"><span class="tag">Haxe</span><span class="tag">English</span><span class="tag">LMMS</span></div></article><article class="panel"><h2>На будущее</h2><div class="tag-row"><span class="tag">C++</span><span class="tag">OpenGL</span></div></article></div></section></main>`,
        contact: `<main id="main" class="container"><section class="page-hero"><p class="eyebrow">БУДЕМ НА СВЯЗИ</p><h1>Есть идея? <span class="accent">Напиши!</span></h1><p class="lead">Можно поделиться творческой задумкой, обсудить open-source или просто поздороваться.</p></section><section class="content-section"><div class="panel"><div class="card-icon">✉️</div><h2>Электронная почта</h2><p class="muted">Для сообщений и предложений:</p><p><a class="button" href="mailto:pixfox.official@proton.me">pixfox.official@proton.me ↗</a></p><a class="button secondary" href="https://github.com/pixfox-official" target="_blank" rel="noopener noreferrer">Открыть GitHub ↗</a></div></section></main>`
      }
    },
    en: {
      nav: ["Home","About","Learning","Projects","Tools","Contact"],
      footer: "Learning, exploring and creating one step at a time.",
      ai: "This website is made with AI. I am gradually learning web development and understanding the code.",
      themeDark: "Switch to dark theme", themeLight: "Switch to light theme",
      menu: "Open menu", language: "Switch language",
      pages: {
        home: `<main id="main"><section class="hero container"><div><p class="eyebrow">ANIMATION · LINUX · PIXEL ART</p><h1>Hello! I'm <span class="accent">PixFox.</span></h1><p class="lead">Just a fox with a computer, lots of pixels and plenty of ideas. I bring stick figures to life, explore Linux and learn programming step by step. 🧡</p><div class="actions"><a class="button" href="learning.html">My learning path ↗</a><a class="button secondary" href="about.html">Get to know me</a></div><div class="hero-pills"><span>🦊 Creativity</span><span>🎬 Animation</span><span>🐧 Open source</span></div></div><div class="hero-art" aria-label="Illustration of a mountain valley and portal"><div class="moon"></div><div class="mountain back"></div><div class="mountain"></div><div class="mountain front"></div><div class="trail"></div><div class="portal"></div><span class="spark s1">✦</span><span class="spark s2">✧</span><span class="spark s3">✦</span><span class="art-label">✦ NEXT STOP: NEW IDEAS</span></div></section><section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">MY INTERESTS</p><h2>Ideas become <span class="accent">projects.</span></h2></div><p class="section-intro">I'm learning and trying different things. Here are some of my favourite directions.</p></div><div class="grid"><article class="card"><div class="card-icon">🎬</div><h3>Animation</h3><p>Creating funny stories and learning to bring characters to life.</p><a class="small-link" href="projects.html">Explore projects →</a></article><article class="card"><div class="card-icon">🎨</div><h3>Pixel Art</h3><p>Exploring pixel graphics and finding my own style.</p><a class="small-link" href="toolbox.html">My tools →</a></article><article class="card"><div class="card-icon">💻</div><h3>Programming</h3><p>Starting with Haxe, then moving on to C++ and my own ideas.</p><a class="small-link" href="learning.html">Learning plan →</a></article></div></div></section><section class="section"><div class="container"><div class="feature-panel"><div class="feature-icon">🧡</div><div><p class="eyebrow">MY MOTTO</p><h2>Small steps, <span class="accent">big ideas.</span></h2><p class="muted">There is no need to rush or know everything at once. This is where I collect my interests, learning goals and future experiments.</p><a class="small-link" href="learning.html">See my progress →</a></div></div></div></section><section class="section"><div class="container"><div class="notice"><strong>Learning with AI 🤖</strong><br>This website is being created with AI while I learn how everything works. It is part of my learning journey.</div></div></section></main>`,
        about: `<main id="main" class="container"><section class="page-hero"><p class="eyebrow">A LITTLE ABOUT ME</p><h1>Curiosity is my <span class="accent">engine.</span></h1><p class="lead">I'm PixFox. I enjoy creativity, computers, open technologies and the chance to make something of my own.</p></section><section class="content-section"><div class="split"><article class="panel"><h2>Things I enjoy</h2><ul class="list"><li>🎬 Animation and stick figure stories.</li><li>🎨 Pixel art.</li><li>🐧 Linux and open source.</li><li>💻 Learning programming.</li><li>🎹 Music and making melodies.</li></ul></article><article class="panel"><h2>My approach</h2><p class="muted">I don't have to know everything right away. I want to take small steps, understand my tools and become more independent over time.</p><p class="muted">I'll share learning notes, experiments and finished work here when they're ready.</p><div class="tag-row"><span class="tag">Curious mind</span><span class="tag">Open source</span><span class="tag">Creative</span></div></article></div></section></main>`,
        learning: `<main id="main" class="container"><section class="page-hero"><p class="eyebrow">MY LEARNING PATH</p><h1>One step at a time, <span class="accent">no rush.</span></h1><p class="lead">These are goals, not promises to do everything at once. My main focus is animation; programming comes gradually.</p></section><section class="content-section"><div class="panel"><div class="section-head"><div><h2>My learning quests</h2><p class="muted">Check things off as you make progress. Your progress is saved in this browser.</p></div><strong id="quest-count">0 / 8</strong></div><div class="progress-track" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" id="quest-progress"><div class="progress-fill" id="quest-progress-fill" style="width:0%"></div></div><p class="muted" id="quest-progress-label">0% complete — your pace matters more than speed.</p><div class="quest-list"><label class="quest"><input type="checkbox" data-quest="0"><span>Create a fun Stickman series.</span></label><label class="quest"><input type="checkbox" data-quest="1"><span>Bring my orange stick figure to life.</span></label><label class="quest"><input type="checkbox" data-quest="2"><span>Improve my pixel art skills.</span></label><label class="quest"><input type="checkbox" data-quest="3"><span>Learn the basics of Haxe programming.</span></label><label class="quest"><input type="checkbox" data-quest="4"><span>Keep exploring Linux and open source.</span></label><label class="quest"><input type="checkbox" data-quest="5"><span>Create and publish my own projects.</span></label><label class="quest"><input type="checkbox" data-quest="6"><span>Move on to C++ after building a good programming foundation.</span></label><label class="quest"><input type="checkbox" data-quest="7"><span>Study music and learn to create melodies. <span class="tag status-progress">In progress</span></span></label></div></div><div class="split" style="margin-top:22px"><article class="panel"><h3>Right now</h3><p class="muted">Haxe is my first language for learning programming. I'm also developing my animation, pixel art, Linux and music skills.</p></article><article class="panel"><h3>Later</h3><p class="muted">After building a solid foundation, I want to learn C++ more deeply and eventually create my own tools and a 2D engine.</p></article></div></section></main>`,
        projects: `<main id="main" class="container"><section class="page-hero"><p class="eyebrow">CREATIVE WORKSHOP</p><h1>Projects and <span class="accent">ideas.</span></h1><p class="lead">Here are the directions I'd like to explore. Ideas are not presented as finished projects.</p></section><section class="content-section"><div class="grid"><article class="card"><div class="card-icon">🎬</div><h3>Stickman series</h3><p>A fun animated series with stick figures.</p><span class="tag">Planned</span></article><article class="card"><div class="card-icon">🟠</div><h3>Orange stick figure</h3><p>Bring the character to life and develop its stories.</p><span class="tag">Planned</span></article><article class="card"><div class="card-icon">🛠️</div><h3>My own tools</h3><p>Create original projects while learning programming.</p><span class="tag">Long-term goal</span></article></div></section></main>`,
        toolbox: `<main id="main" class="container"><section class="page-hero"><p class="eyebrow">MY DIGITAL WORKSHOP</p><h1>Tools for <span class="accent">ideas.</span></h1><p class="lead">Software and technologies I use, explore or plan to learn.</p></section><section class="content-section"><div class="split"><article class="panel"><h2>Animation and graphics</h2><div class="tag-row"><span class="tag">Tahoma2D</span><span class="tag">AniCraft</span><span class="tag">Pixel Art</span></div></article><article class="panel"><h2>System and open source</h2><div class="tag-row"><span class="tag">Linux</span><span class="tag">GitHub</span><span class="tag">Open Source</span></div></article><article class="panel"><h2>Learning now</h2><div class="tag-row"><span class="tag">Haxe</span><span class="tag">English</span><span class="tag">LMMS</span></div></article><article class="panel"><h2>For the future</h2><div class="tag-row"><span class="tag">C++</span><span class="tag">OpenGL</span></div></article></div></section></main>`,
        contact: `<main id="main" class="container"><section class="page-hero"><p class="eyebrow">LET'S KEEP IN TOUCH</p><h1>Have an idea? <span class="accent">Say hello!</span></h1><p class="lead">Feel free to share a creative idea, talk about open source or simply say hello.</p></section><section class="content-section"><div class="panel"><div class="card-icon">✉️</div><h2>Email</h2><p class="muted">For messages and suggestions:</p><p><a class="button" href="mailto:pixfox.official@proton.me">pixfox.official@proton.me ↗</a></p><a class="button secondary" href="https://github.com/pixfox-official" target="_blank" rel="noopener noreferrer">Open GitHub ↗</a></div></section></main>`
      }
    }
  };
  const pageTitle = {home:"PixFox",about:"About — PixFox",learning:"Learning — PixFox",projects:"Projects — PixFox",toolbox:"Tools — PixFox",contact:"Contact — PixFox"};
  const app = {
    setup() {
      const lang = ref(localStorage.getItem("pixfox-language") || "ru");
      const theme = ref(localStorage.getItem("pixfox-theme") || "dark");
      const menuOpen = ref(false);
      const content = computed(() => translations[lang.value].pages[page] || translations[lang.value].pages.home);
      const nav = computed(() => translations[lang.value].nav);
      const labels = computed(() => translations[lang.value]);
      function toggleLanguage() {
        lang.value = lang.value === "ru" ? "en" : "ru";
        localStorage.setItem("pixfox-language", lang.value);
        document.documentElement.lang = lang.value;
      }
      function toggleTheme() {
        theme.value = theme.value === "dark" ? "light" : "dark";
        localStorage.setItem("pixfox-theme", theme.value);
        document.documentElement.dataset.theme = theme.value;
      }
      onMounted(() => {
        document.documentElement.lang = lang.value;
        document.documentElement.dataset.theme = theme.value;
        document.title = (pageTitle[page] || "PixFox") + (lang.value === "ru" ? " — творю и учусь" : " — create and learn");
      });
      return {page,lang,theme,menuOpen,content,nav,labels,toggleLanguage,toggleTheme};
    },
    template: `<div>
      <header class="site-header"><div class="nav-wrap">
        <a class="wordmark" href="index.html" aria-label="PixFox home">🦊 Pix<span>Fox</span></a>
        <nav class="nav-links" :class="{open:menuOpen}" id="primary-nav" :aria-label="lang==='ru'?'Основная навигация':'Main navigation'">
          <a v-for="(item,i) in nav" :key="i" :href="['index.html','about.html','learning.html','projects.html','toolbox.html','contact.html'][i]" :class="{active:page===['home','about','learning','projects','toolbox','contact'][i]}" :aria-current="page===['home','about','learning','projects','toolbox','contact'][i]?'page':null">{{item}}</a>
        </nav>
        <button class="language-toggle" type="button" @click="toggleLanguage" :aria-label="labels.language" title="🌐 Русский / English">🌐 <span>{{lang==='ru'?'RU':'EN'}}</span></button>
        <button class="theme-toggle" type="button" @click="toggleTheme" :aria-label="theme==='dark'?labels.themeLight:labels.themeDark">{{theme==='dark'?'☀':'☾'}}</button>
        <button class="menu-toggle" type="button" @click="menuOpen=!menuOpen" :aria-expanded="menuOpen" aria-controls="primary-nav" :aria-label="labels.menu">☰</button>
      </div></header>
      <div v-html="content"></div>
      <footer class="site-footer"><div class="footer-center"><a class="wordmark" href="index.html">🦊 Pix<span>Fox</span></a><span>{{labels.footer}}</span><span>© {{new Date().getFullYear()}} PixFox</span></div></footer>
      <p class="footer-note">🤖 {{labels.ai}}</p>
    </div>`
  };
  createApp(app).mount("#app");
  const appRoot = document.getElementById("app");
  const total = 8;
  function updateProgress() {
    const checks = [...document.querySelectorAll("[data-quest]")];
    if (!checks.length) return;
    const count = checks.filter(box => box.checked).length;
    const percent = Math.round(count / total * 100);
    const countNode = document.getElementById("quest-count");
    const progress = document.getElementById("quest-progress");
    const fill = document.getElementById("quest-progress-fill");
    const label = document.getElementById("quest-progress-label");
    if (countNode) countNode.textContent = count + " / " + total;
    if (progress) progress.setAttribute("aria-valuenow", String(percent));
    if (fill) fill.style.width = percent + "%";
    if (label) label.textContent = (localStorage.getItem("pixfox-language") === "en" ? percent + "% complete — your pace matters more than speed." : percent + "% отмечено — свой темп важнее скорости.");
  }
  function restoreQuests() {
    const checks = [...document.querySelectorAll("[data-quest]")];
    if (!checks.length) return;
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem("pixfox-quests") || "[]"); } catch (_) {}
    checks.forEach((box,i) => {
      box.checked = Boolean(saved[i]);
      box.closest(".quest").classList.toggle("done",box.checked);
    });
    updateProgress();
  }
  appRoot.addEventListener("change", event => {
    if (!event.target.matches("[data-quest]")) return;
    const checks = [...document.querySelectorAll("[data-quest]")];
    const values = checks.map(box => box.checked);
    localStorage.setItem("pixfox-quests",JSON.stringify(values));
    checks.forEach(box => box.closest(".quest").classList.toggle("done",box.checked));
    updateProgress();
  });
  const observer = new MutationObserver(() => restoreQuests());
  observer.observe(appRoot,{childList:true,subtree:true});
  restoreQuests();
})();