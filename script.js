// The Menu button only shows on small screens (see style.css).
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", function () {
  // is-open is the class that shows the links
  const isOpen = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

// After a tap on a link, hide the menu again.
const links = nav.querySelectorAll("a");

links.forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Keep the year in the footer up to date.
document.querySelector("#year").textContent = new Date().getFullYear();

// Dark mode toggle: the button flips data-theme on <html> between
// "light" and "dark", and the choice is saved so it stays after reload.
const themeToggle = document.querySelector("#theme-toggle");

// Languages: English is the default text written in the HTML.
// Spanish and Portuguese live in this list. The page switches to them
// automatically from the visitor's browser language, or when the
// visitor taps EN, ES or PT in the header.
const translations = {
  en: {
    tagline: "Portuguese Bakery & Café",
    menuButton: "Menu",
    navFavourites: "Favourites",
    navVisit: "Visit",
    heroText: "Warm pastries and home-style plates, baked fresh every morning.",
    photoCreditHero: "Photo by David Magalhães on Unsplash",
    favouritesTitle: "Our favourites",
    nataDesc: "A crisp tart shell filled with sweet egg custard and a toasted top.",
    tostaDesc: "Toasted bread with ham and melted cheese.",
    bitoqueDesc: "A small steak with a fried egg, rice, and fries.",
    bacalhauDesc: "Salt cod baked with potatoes in a creamy sauce.",
    rissoisDesc: "Golden fried pastries filled with shrimp.",
    croissantsName: "Portuguese croissants",
    croissantsDesc: "Flaky, lightly sweet croissants — perfect with coffee.",
    photoCreditFood: "Food photos from Unsplash",
    visitTitle: "Visit us",
    visitText: "Come in and order at the counter. We are not taking online orders yet.",
    labelAddress: "Address",
    labelHours: "Hours",
    hoursValue: "Open daily, 6:00 am to 9:00 pm",
    labelPhone: "Phone",
    whatsappButton: "Chat on WhatsApp",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode"
  },
  es: {
    tagline: "Panadería y Café Portugués",
    menuButton: "Menú",
    navFavourites: "Favoritos",
    navVisit: "Visítanos",
    heroText: "Pasteles calientes y platos caseros, horneados frescos cada mañana.",
    photoCreditHero: "Foto de David Magalhães en Unsplash",
    favouritesTitle: "Nuestros favoritos",
    nataDesc: "Una tartaleta crujiente rellena de crema de huevo, con la superficie tostada.",
    tostaDesc: "Pan tostado con jamón y queso fundido.",
    bitoqueDesc: "Un filete pequeño con huevo frito, arroz y patatas fritas.",
    bacalhauDesc: "Bacalao al horno con patatas en una salsa cremosa.",
    rissoisDesc: "Empanadillas doradas y fritas, rellenas de camarón.",
    croissantsName: "Cruasanes portugueses",
    croissantsDesc: "Cruasanes hojaldrados y ligeramente dulces, perfectos con café.",
    photoCreditFood: "Fotos de comida de Unsplash",
    visitTitle: "Visítanos",
    visitText: "Pasa y pide en el mostrador. Todavía no tomamos pedidos por internet.",
    labelAddress: "Dirección",
    labelHours: "Horario",
    hoursValue: "Abierto todos los días, de 6:00 am a 9:00 pm",
    labelPhone: "Teléfono",
    whatsappButton: "Chatea por WhatsApp",
    themeToDark: "Cambiar a modo oscuro",
    themeToLight: "Cambiar a modo claro"
  },
  pt: {
    tagline: "Padaria e Café Português",
    menuButton: "Menu",
    navFavourites: "Favoritos",
    navVisit: "Visite-nos",
    heroText: "Pastéis quentes e pratos caseiros, assados frescos todas as manhãs.",
    photoCreditHero: "Foto de David Magalhães no Unsplash",
    favouritesTitle: "Os nossos favoritos",
    nataDesc: "Uma tartelete estaladiça recheada com creme de ovo, com a superfície tostada.",
    tostaDesc: "Pão torrado com fiambre e queijo fundido.",
    bitoqueDesc: "Um pequeno bife com ovo estrelado, arroz e batatas fritas.",
    bacalhauDesc: "Bacalhau no forno com batatas num molho cremoso.",
    rissoisDesc: "Rissóis dourados e fritos, recheados com camarão.",
    croissantsName: "Croissants portugueses",
    croissantsDesc: "Croissants folhados e ligeiramente doces, perfeitos com café.",
    photoCreditFood: "Fotos de comida do Unsplash",
    visitTitle: "Visite-nos",
    visitText: "Entre e faça o seu pedido ao balcão. Ainda não aceitamos pedidos online.",
    labelAddress: "Morada",
    labelHours: "Horário",
    hoursValue: "Aberto todos os dias, das 6:00 am às 9:00 pm",
    labelPhone: "Telefone",
    whatsappButton: "Fale connosco no WhatsApp",
    themeToDark: "Mudar para o modo escuro",
    themeToLight: "Mudar para o modo claro"
  }
};

let currentLang = "en";

function updateThemeButton() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? translations[currentLang].themeToLight : translations[currentLang].themeToDark
  );
}

themeToggle.addEventListener("click", function () {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", nextTheme);
  localStorage.setItem("arcos-theme", nextTheme);
  updateThemeButton();
});

// Switch every text on the page to the given language ("en", "es" or "pt").
// Each text has a data-i18n key in the HTML, and the translation lives
// in the list above. The choice is saved, like the dark mode choice.
function applyLanguage(lang) {
  const dict = translations[lang] || translations.en;
  currentLang = translations[lang] ? lang : "en";
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
  document.documentElement.lang = currentLang;
  document.querySelectorAll(".lang-switch button").forEach(function (btn) {
    const active = btn.getAttribute("data-lang") === currentLang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  localStorage.setItem("arcos-lang", currentLang);
  updateThemeButton();
}

// Language buttons in the header.
document.querySelectorAll(".lang-switch button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    applyLanguage(btn.getAttribute("data-lang"));
  });
});

// Pick the language: a saved choice first, then the visitor's
// browser/device language (navigator.language), otherwise English.
const savedLang = localStorage.getItem("arcos-lang");
const browserLang = (navigator.language || "en").slice(0, 2);
const startLang = savedLang || (translations[browserLang] ? browserLang : "en");
applyLanguage(startLang);
