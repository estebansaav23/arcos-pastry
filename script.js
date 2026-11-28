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

// No hay modo oscuro: los colores son fijos (crema, vino y dorado).
// Se borra cualquier elección vieja de modo oscuro, por si alguien
// la tenía guardada en este navegador.
localStorage.removeItem("arcos-theme");

// Languages: English is the default text written in the HTML.
// Spanish and Portuguese live in this list. The page switches to them
// automatically from the visitor's browser language. There are no
// language buttons — if the browser language is not Spanish or
// Portuguese, the page stays in English.
const translations = {
  en: {
    tagline: "Portuguese Bakery & Café",
    menuButton: "Menu",
    navFavourites: "Favourites",
    navVisit: "Visit",
    navOrder: "Order",
    heroEyebrow: "Portuguese Bakery & Café · Est. 1998",
    heroText: "Warm pastries and home-style plates, baked fresh every morning.",
    photoCreditHero: "Photo by David Magalhães on Unsplash",
    favouritesEyebrow: "Our menu",
    favouritesTitle: "Our favourites",
    uberEatsButton: "Order on Uber Eats",
    doorDashButton: "Order on DoorDash",
    omeletteDesc: "A golden omelette with ham, peppers, and onion.",
    bitoqueDesc: "A small steak with a fried egg, rice, and fries.",
    bacalhauDesc: "Salt cod baked with potatoes in a creamy sauce.",
    picanhaDesc: "Grilled picanha with rice, fries, and black beans.",
    fishDesc: "Fried fish filets with lemon and Russian salad.",
    arrozDesc: "Seafood rice with shrimp, squid, and peas in a rich tomato sauce.",
    picadinhoDesc: "Chicken and shrimp with potatoes, parsley, and olives.",
    photoCreditFood: "Photos from Arcos Pastry",
    visitTitle: "Visit us",
    visitText: "Come in and order at the counter, or get delivery on Uber Eats and DoorDash.",
    labelAddress: "Address",
    labelHours: "Hours",
    hoursValue: "Open daily, 6:00 am to 9:00 pm",
    labelPhone: "Phone"
  },
  es: {
    tagline: "Panadería y Café Portugués",
    menuButton: "Menú",
    navFavourites: "Favoritos",
    navVisit: "Visítanos",
    navOrder: "Pedir",
    heroEyebrow: "Panadería y Café Portugués · Est. 1998",
    heroText: "Pasteles calientes y platos caseros, horneados frescos cada mañana.",
    photoCreditHero: "Foto de David Magalhães en Unsplash",
    favouritesEyebrow: "Nuestro menú",
    favouritesTitle: "Nuestros favoritos",
    uberEatsButton: "Pide por Uber Eats",
    doorDashButton: "Pide por DoorDash",
    omeletteDesc: "Una tortilla dorada con jamón, pimientos y cebolla.",
    bitoqueDesc: "Un filete pequeño con huevo frito, arroz y patatas fritas.",
    bacalhauDesc: "Bacalao al horno con patatas en una salsa cremosa.",
    picanhaDesc: "Picanha a la parrilla con arroz, patatas fritas y frijoles negros.",
    fishDesc: "Filetes de pescado fritos con limón y ensalada rusa.",
    arrozDesc: "Arroz de mariscos con camarones, calamares y guisantes en una salsa de tomate.",
    picadinhoDesc: "Pollo y camarones con patatas, perejil y aceitunas.",
    photoCreditFood: "Fotos de Arcos Pastry",
    visitTitle: "Visítanos",
    visitText: "Pasa y pide en el mostrador, o pide a domicilio por Uber Eats y DoorDash.",
    labelAddress: "Dirección",
    labelHours: "Horario",
    hoursValue: "Abierto todos los días, de 6:00 am a 9:00 pm",
    labelPhone: "Teléfono"
  },
  pt: {
    tagline: "Padaria e Café Português",
    menuButton: "Menu",
    navFavourites: "Favoritos",
    navVisit: "Visite-nos",
    navOrder: "Pedir",
    heroEyebrow: "Padaria e Café Português · Est. 1998",
    heroText: "Pastéis quentes e pratos caseiros, assados frescos todas as manhãs.",
    photoCreditHero: "Foto de David Magalhães no Unsplash",
    favouritesEyebrow: "O nosso menu",
    favouritesTitle: "Os nossos favoritos",
    uberEatsButton: "Peça pelo Uber Eats",
    doorDashButton: "Peça pelo DoorDash",
    omeletteDesc: "Uma omelete dourada com fiambre, pimentos e cebola.",
    bitoqueDesc: "Um pequeno bife com ovo estrelado, arroz e batatas fritas.",
    bacalhauDesc: "Bacalhau no forno com batatas num molho cremoso.",
    picanhaDesc: "Picanha grelhada com arroz, batatas fritas e feijão preto.",
    fishDesc: "Filetes de peixe fritos com limão e salada russa.",
    arrozDesc: "Arroz de marisco com camarão, lulas e ervilhas num molho de tomate.",
    picadinhoDesc: "Frango e camarão com batatas, salsa e azeitonas.",
    photoCreditFood: "Fotos do Arcos Pastry",
    visitTitle: "Visite-nos",
    visitText: "Entre e faça o seu pedido ao balcão, ou peça entrega pelo Uber Eats e DoorDash.",
    labelAddress: "Morada",
    labelHours: "Horário",
    hoursValue: "Aberto todos os dias, das 6:00 am às 9:00 pm",
    labelPhone: "Telefone"
  }
};

let currentLang = "en";

// Switch every text on the page to the given language ("en", "es" or "pt").
// Each text has a data-i18n key in the HTML, and the translation lives
// in the list above.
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
}

// Pick the language automatically from the visitor's browser/device
// language (navigator.language). Spanish ("es") or Portuguese ("pt")
// switches the page to that language; anything else stays in English.
// Also clear any old saved choice from when there were EN / ES / PT
// buttons, so the browser language always wins now.
localStorage.removeItem("arcos-lang");
const browserLang = (navigator.language || "en").slice(0, 2);
const startLang = translations[browserLang] ? browserLang : "en";
applyLanguage(startLang);
