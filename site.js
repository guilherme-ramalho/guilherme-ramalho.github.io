(function () {
  var TEXTS = {
    en: {
      "page.shots": "A closer look",
      "page.support": "Support",
      "page.privacy": "Privacy",
      "wordash.g1": "4 ways to play",
      "wordash.g2": "190+ topics in 16 categories",
      "wordash.g3": "Too slow? You're out!",
      "wordash.g4": "Last one standing wins",
      "purio.g1": "Just your apps on the TV, no ads",
      "purio.g2": "Eight looks, one tap",
      "purio.g3": "One tap: TV on, Netflix open",
      "purio.g4": "Your photos and videos on the big screen",
      "nav.apps": "Apps",
      "nav.about": "About",
      "hero.title": "Simple apps, made with care.",
      "hero.text": "I'm Guilherme. I build small, private apps for everyday life at home.",
      "btn.learn": "Learn more",
      "nido.text": "Turn a spare phone into a private baby monitor.",
      "nido.facts": "Free · No account · No ads",
      "wordash.text": "The fast, loud, pass-the-phone word game.",
      "wordash.facts": "Free · 2 to 8 players · One device",
      "purio.text": "A fast remote for Android\u00a0TV and Google\u00a0TV, and a home screen without ads.",
      "purio.facts": "Free · No ads · No account",
      "about.title": "About",
      "about.text": "I'm a software engineer from Brazil, living in Spain. Outside my day job, I build apps that solve small problems at home. I keep them simple and private: no accounts, no ads and no tracking."
    },
    pt: {
      "page.shots": "Por dentro",
      "page.support": "Suporte",
      "page.privacy": "Privacidade",
      "wordash.g1": "4 jeitos de jogar",
      "wordash.g2": "Mais de 190 temas em 16 categorias",
      "wordash.g3": "Demorou? Tá fora!",
      "wordash.g4": "Quem ficar por último vence",
      "purio.g1": "Só os seus apps na TV, sem anúncios",
      "purio.g2": "Oito estilos, um toque",
      "purio.g3": "Um toque: TV ligada, Netflix aberta",
      "purio.g4": "Suas fotos e vídeos na tela grande",
      "nav.apps": "Apps",
      "nav.about": "Sobre",
      "hero.title": "Apps simples, feitos com cuidado.",
      "hero.text": "Sou o Guilherme. Crio apps pequenos e privados para o dia a dia em casa.",
      "btn.learn": "Saiba mais",
      "nido.text": "Transforme um celular parado em babá eletrônica privada.",
      "nido.facts": "Grátis · Sem conta · Sem anúncios",
      "wordash.text": "O jogo de palavras rápido e barulhento de passar o celular.",
      "wordash.facts": "Grátis · De 2 a 8 jogadores · Um aparelho",
      "purio.text": "Um controle rápido para Android\u00a0TV e Google\u00a0TV, e uma tela inicial sem anúncios.",
      "purio.facts": "Grátis · Sem anúncios · Sem conta",
      "about.title": "Sobre",
      "about.text": "Sou engenheiro de software, brasileiro, e moro na Espanha. Fora do trabalho, crio apps que resolvem pequenos problemas de casa. Faço todos simples e privados: sem conta, sem anúncios e sem rastreamento."
    },
    es: {
      "page.shots": "Un vistazo",
      "page.support": "Soporte",
      "page.privacy": "Privacidad",
      "wordash.g1": "4 formas de jugar",
      "wordash.g2": "Más de 190 temas en 16 categorías",
      "wordash.g3": "¿Muy lento? ¡Quedas fuera!",
      "wordash.g4": "Gana el último en pie",
      "purio.g1": "Solo tus apps en la tele, sin anuncios",
      "purio.g2": "Ocho estilos, un toque",
      "purio.g3": "Un toque: tele encendida, Netflix abierto",
      "purio.g4": "Tus fotos y vídeos en la pantalla grande",
      "nav.apps": "Apps",
      "nav.about": "Sobre mí",
      "hero.title": "Apps sencillas, hechas con cuidado.",
      "hero.text": "Soy Guilherme. Creo apps pequeñas y privadas para el día a día en casa.",
      "btn.learn": "Más información",
      "nido.text": "Convierte un móvil que no usas en un vigilabebés privado.",
      "nido.facts": "Gratis · Sin cuenta · Sin anuncios",
      "wordash.text": "El juego de palabras rápido y ruidoso de pasarse el móvil.",
      "wordash.facts": "Gratis · De 2 a 8 jugadores · Un dispositivo",
      "purio.text": "Un mando rápido para Android\u00a0TV y Google\u00a0TV, y una pantalla de inicio sin anuncios.",
      "purio.facts": "Gratis · Sin anuncios · Sin cuenta",
      "about.title": "Sobre mí",
      "about.text": "Soy ingeniero de software, brasileño, y vivo en España. Fuera de mi trabajo, creo apps que resuelven pequeños problemas de casa. Las hago sencillas y privadas: sin cuentas, sin anuncios y sin rastreo."
    }
  };
  var KEY = "lang";
  // Pages in subfolders load ../site.js: images live next to this script
  var BASE = document.currentScript.src.replace(/site\.js[^/]*$/, "");

  function pick() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved && TEXTS[saved]) return saved;
    var list = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).slice(0, 2).toLowerCase();
      if (TEXTS[code]) return code;
    }
    return "en";
  }

  function apply(lang) {
    var t = TEXTS[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var v = t[el.getAttribute("data-t")];
      if (v) el.textContent = v;
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    document.querySelectorAll("[data-screen]").forEach(function (img) {
      img.src = BASE + "img/" + img.getAttribute("data-screen") + "-screen-" + lang + ".webp";
    });
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-lang");
      try { localStorage.setItem(KEY, lang); } catch (e) {}
      apply(lang);
    });
  });

  var start = pick();
  if (start !== "en") apply(start);
})();

/* The metal edge of each phone: four straight sides plus rounded corners made of
   thin strips. Sizes come from the CSS variables on .phone, so it follows the
   breakpoints by itself. Light comes from the top left. */
(function () {
  var STEPS = 8;
  var far = { x: "calc(var(--w) - var(--r))", y: "calc(var(--h) - var(--r))" };
  var near = "var(--r)";

  function strip(phone, angle, x, y, length) {
    var el = document.createElement("i");
    var light = 0.5 + 0.5 * Math.cos((angle - 215) * Math.PI / 180);
    el.className = "phone-edge";
    el.style.setProperty("--a", angle + "deg");
    el.style.setProperty("--x", x);
    el.style.setProperty("--y", y);
    el.style.setProperty("--len", length);
    el.style.setProperty("--l", (34 + 34 * light).toFixed(1) + "%");
    phone.appendChild(el);
  }

  document.querySelectorAll(".phone:not(.flat)").forEach(function (phone) {
    var tall = "calc(var(--h) - 2 * var(--r) + 1px)";
    var wide = "calc(var(--w) - 2 * var(--r) + 1px)";
    strip(phone, 0, far.x, "calc(var(--h) / 2)", tall);
    strip(phone, 90, "calc(var(--w) / 2)", far.y, wide);
    strip(phone, 180, near, "calc(var(--h) / 2)", tall);
    strip(phone, 270, "calc(var(--w) / 2)", near, wide);

    var arc = 90 / STEPS;
    var piece = "calc(var(--r) * " + (2 * Math.tan(arc * Math.PI / 360)).toFixed(4) + " + 1px)";
    [[0, far.x, far.y], [90, near, far.y], [180, near, near], [270, far.x, near]].forEach(function (c) {
      for (var i = 0; i < STEPS; i++) strip(phone, c[0] + (i + 0.5) * arc, c[1], c[2], piece);
    });
  });
})();
