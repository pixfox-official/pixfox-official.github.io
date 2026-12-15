(() => {
  // The Vue app is the primary renderer. This lightweight fallback keeps the home
  // page usable when the external Vue CDN cannot be reached.
  if (window.Vue) return;
  const root = document.getElementById("app");
  if (!root) return;
  const langButton = root.querySelector(".language-toggle");
  const themeButton = root.querySelector(".theme-toggle");
  const menuButton = root.querySelector(".menu-toggle");
  const nav = root.querySelector("#primary-nav");
  let lang = localStorage.getItem("pixfox-language") === "en" ? "en" : "ru";
  let theme = localStorage.getItem("pixfox-theme") || document.documentElement.dataset.theme || "dark";
  const copy = {
    ru: {nav:["Главная","Обо мне","Обучение","Проекты","Инструменты","Контакты"],eyebrow:"АНИМАЦИЯ · LINUX · PIXEL ART",hello:"Привет! Я ",intro:"Просто лис с компьютером, кучей пикселей и множеством идей. Оживляю стикменов, исследую Linux и учусь программировать шаг за шагом. 🧡",learn:"Мой учебный путь ↗",about:"Познакомиться",interests:"МОИ НАПРАВЛЕНИЯ",heading:"Идеи превращаются ",heading2:"в проекты.",sub:"Я пока учусь и пробую разные вещи. Вот что мне особенно интересно.",cards:[["🎬","Анимация","Создавать смешные истории и учиться оживлять персонажей.","О проектах →"],["🎨","Pixel Art","Исследовать пиксельную графику и находить собственный стиль.","Мои инструменты →"],["💻","Программирование","Начать с Haxe, а позже перейти к C++ и собственным задумкам.","План обучения →"]],principle:"МОЙ ПРИНЦИП",motto:"Маленькие шаги — ",motto2:"большие идеи.",mottoText:"Не нужно торопиться или уметь всё сразу. Здесь я собираю свои интересы, учебные цели и будущие эксперименты.",progress:"Посмотреть мой прогресс →",ai:"Учусь вместе с ИИ 🤖",aiText:"Сайт создаётся с помощью искусственного интеллекта, а я параллельно разбираюсь, как всё устроено. Это часть моего учебного пути.",footer:"Учусь, пробую и создаю шаг за шагом.",switchTheme:"Включить светлую тему"},
    en: {nav:["Home","About","Learning","Projects","Tools","Contact"],eyebrow:"ANIMATION · LINUX · PIXEL ART",hello:"Hello! I'm ",intro:"Just a fox with a computer, lots of pixels and plenty of ideas. I bring stick figures to life, explore Linux and learn programming step by step. 🧡",learn:"My learning path ↗",about:"Get to know me",interests:"MY INTERESTS",heading:"Ideas become ",heading2:"projects.",sub:"I'm learning and trying different things. Here are some of my favourite directions.",cards:[["🎬","Animation","Creating funny stories and learning to bring characters to life.","Explore projects →"],["🎨","Pixel Art","Exploring pixel graphics and finding my own style.","My tools →"],["💻","Programming","Starting with Haxe, then moving on to C++ and my own ideas.","Learning plan →"]],principle:"MY MOTTO",motto:"Small steps, ",motto2:"big ideas.",mottoText:"There is no need to rush or know everything at once. This is where I collect my interests, learning goals and future experiments.",progress:"See my progress →",ai:"Learning with AI 🤖",aiText:"This website is being created with AI while I learn how everything works. It is part of my learning journey.",footer:"Learning, exploring and creating one step at a time.",switchTheme:"Switch to light theme"}
  };
  function render() {
    const t=copy[lang];
    document.documentElement.lang=lang;
    nav.querySelectorAll("a").forEach((a,i)=>a.textContent=t.nav[i]);
    root.querySelector(".eyebrow").textContent=t.eyebrow;
    const h1=root.querySelector("h1"); h1.innerHTML=t.hello+'<span class="accent">PixFox.</span>';
    root.querySelector(".lead").textContent=t.intro;
    const actions=root.querySelectorAll(".actions a"); actions[0].textContent=t.learn; actions[1].textContent=t.about;
    root.querySelector(".section-head .eyebrow").textContent=t.interests;
    root.querySelector(".section-head h2").innerHTML=t.heading+'<span class="accent">'+t.heading2+'</span>';
    root.querySelector(".section-intro").textContent=t.sub;
    root.querySelectorAll(".grid .card").forEach((card,i)=>{const c=t.cards[i];card.querySelector(".card-icon").textContent=c[0];card.querySelector("h3").textContent=c[1];card.querySelector("p").textContent=c[2];card.querySelector("a").textContent=c[3];});
    const feature=root.querySelector(".feature-panel");feature.querySelector(".eyebrow").textContent=t.principle;feature.querySelector("h2").innerHTML=t.motto+'<span class="accent">'+t.motto2+'</span>';feature.querySelector("p.muted").textContent=t.mottoText;feature.querySelector("a").textContent=t.progress;
    root.querySelector(".notice strong").textContent=t.ai;root.querySelector(".notice").lastChild.textContent=" "+t.aiText;
    root.querySelector(".footer-center span").textContent=t.footer;
    langButton.querySelector("span").textContent=lang.toUpperCase();
    themeButton.textContent=theme==="dark"?"☀":"☾";
    themeButton.setAttribute("aria-label",theme==="dark"?(lang==="ru"?"Включить светлую тему":"Switch to light theme"):(lang==="ru"?"Включить тёмную тему":"Switch to dark theme"));
  }
  langButton.addEventListener("click",()=>{lang=lang==="ru"?"en":"ru";localStorage.setItem("pixfox-language",lang);render();});
  themeButton.addEventListener("click",()=>{theme=theme==="dark"?"light":"dark";localStorage.setItem("pixfox-theme",theme);document.documentElement.dataset.theme=theme;render();});
  menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});
  document.documentElement.dataset.theme=theme;
  render();
})();