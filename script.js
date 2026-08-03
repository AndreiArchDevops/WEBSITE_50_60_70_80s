const eraData = {
  "50s": {
    title: "1950s",
    kicker: "Pastel diner / rock and roll",
    summary: "Jukeboxes, autos cromados, faldas amplias y el nacimiento de una cultura juvenil amplificada por radio, television y rock and roll.",
    track: "Jukebox Twist",
    cards: [
      {
        category: "fashion",
        title: "New Look y silueta reloj",
        description: "La cintura marcada, las faldas amplias y los guantes construyen una imagen elegante y optimista para la posguerra.",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80"
      },
      {
        category: "music",
        title: "Rock and roll en el jukebox",
        description: "Guitarras electricas, radio juvenil y baile social convierten a Elvis, Chuck Berry y Little Richard en simbolos de energia nueva.",
        image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80"
      },
      {
        category: "history",
        title: "Sputnik y carrera espacial",
        description: "El lanzamiento del Sputnik 1 en 1957 acelera la competencia tecnologica y cambia la imaginacion visual del futuro.",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  "60s": {
    title: "1960s",
    kicker: "Pop art / psicodelia / mod",
    summary: "Color extremo, minifaldas, rock psicodelico, television global y movimientos sociales que empujan la cultura hacia la calle.",
    track: "Psychedelic Radio",
    cards: [
      {
        category: "fashion",
        title: "Mod, minifalda y Space Age",
        description: "Mary Quant, Twiggy y los disenadores futuristas llevan PVC, botas altas, geometria y color al centro de la moda joven.",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
      },
      {
        category: "music",
        title: "British Invasion y psicodelia",
        description: "The Beatles, Hendrix, Motown y Woodstock condensan una decada donde la musica se vuelve identidad politica y visual.",
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80"
      },
      {
        category: "history",
        title: "La Luna en television",
        description: "Apolo 11, derechos civiles, Vietnam y Mayo del 68 convierten a los sesenta en una decada de cambio mundial televisado.",
        image: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  "70s": {
    title: "1970s",
    kicker: "Tonos tierra / vinilo / disco",
    summary: "Pana, denim, glamour nocturno, vinilos, crisis energetica, punk, funk y una cultura que alterna intimidad domestica con pista de baile.",
    track: "Disco Vinyl Loop",
    cards: [
      {
        category: "fashion",
        title: "Bell-bottoms y wrap dress",
        description: "Pantalones acampanados, plataformas, tonos tierra y prendas fluidas mezclan comodidad, expresion personal y vida nocturna.",
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80"
      },
      {
        category: "music",
        title: "Disco, funk, punk y estadio",
        description: "Donna Summer, Bee Gees, Queen, Ramones y Stevie Wonder muestran una decada musical amplia, fisica y masiva.",
        image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80"
      },
      {
        category: "history",
        title: "Crisis, ambiente y cambio",
        description: "El Dia de la Tierra, Watergate, el embargo petrolero y el fin de Vietnam marcan una etapa de desconfianza y reinvencion.",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  "80s": {
    title: "1980s",
    kicker: "Neon / synthwave / MTV",
    summary: "Videoclips, arcade, computadoras personales, sintetizadores, hombreras y una estetica electrica donde la imagen se vuelve protagonista.",
    track: "Neon Arcade Beat",
    cards: [
      {
        category: "fashion",
        title: "Maximalismo y power dressing",
        description: "Madonna, Prince, Grace Jones y Michael Jackson popularizan capas, brillo, volumen, sastreria fuerte y teatralidad pop.",
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"
      },
      {
        category: "music",
        title: "MTV, synthpop y hip hop",
        description: "El videoclip convierte el sonido en imagen, mientras synthpop, new wave, pop global y hip hop expanden el mapa musical.",
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80"
      },
      {
        category: "history",
        title: "Computadoras y fin de una era",
        description: "CNN, Macintosh, Windows, Chernobil, crisis del SIDA y la caida del Muro de Berlin reordenan tecnologia, politica y cultura.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  }
};

const categoryLabels = {
  all: "Todo",
  fashion: "Moda",
  music: "Musica",
  history: "Historia"
};

const body = document.body;
const eraButtons = document.querySelectorAll(".era-btn");
const categoryButtons = document.querySelectorAll(".category-btn");
const gallery = document.querySelector("#gallery");
const heroTitle = document.querySelector("#hero-title");
const eraKicker = document.querySelector("#era-kicker");
const eraSummary = document.querySelector("#era-summary");
const trackTitle = document.querySelector("#track-title");
const playButton = document.querySelector("#play-btn");
const player = document.querySelector(".player");
const modal = document.querySelector("#modal");
const modalClose = document.querySelector("#modal-close");
const modalImage = document.querySelector("#modal-image");
const modalCategory = document.querySelector("#modal-category");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");

let currentEra = "50s";
let currentCategory = "all";
let lastFocusedCard = null;

function renderEra() {
  const era = eraData[currentEra];
  body.dataset.era = currentEra;
  heroTitle.textContent = era.title;
  eraKicker.textContent = era.kicker;
  eraSummary.textContent = era.summary;
  trackTitle.textContent = era.track;

  eraButtons.forEach((button) => {
    const isActive = button.dataset.era === currentEra;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  renderGallery();
}

function renderGallery() {
  const cards = eraData[currentEra].cards.filter((card) => {
    return currentCategory === "all" || card.category === currentCategory;
  });

  gallery.innerHTML = "";

  cards.forEach((card, index) => {
    const article = document.createElement("article");
    article.className = "card";
    article.style.animationDelay = `${index * 70}ms`;

    article.innerHTML = `
      <img src="${card.image}" alt="${card.title}" loading="lazy">
      <div class="card-content">
        <span class="card-tag">${categoryLabels[card.category]}</span>
        <h3>${card.title}</h3>
        <p>${card.description}</p>
      </div>
      <button type="button" aria-label="Abrir detalle: ${card.title}"></button>
    `;

    const button = article.querySelector("button");
    button.addEventListener("click", () => openModal(card, button));
    gallery.appendChild(article);
  });
}

function setCategory(category) {
  currentCategory = category;

  categoryButtons.forEach((button) => {
    const isActive = button.dataset.category === category;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  renderGallery();
}

function openModal(card, trigger) {
  lastFocusedCard = trigger;
  modalImage.src = card.image;
  modalImage.alt = card.title;
  modalCategory.textContent = `${eraData[currentEra].title} / ${categoryLabels[card.category]}`;
  modalTitle.textContent = card.title;
  modalDescription.textContent = card.description;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  modalClose.focus();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modalImage.src = "";

  if (lastFocusedCard) {
    lastFocusedCard.focus();
  }
}

eraButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentEra = button.dataset.era;
    renderEra();
  });
});

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => setCategory(button.dataset.category));
});

playButton.addEventListener("click", () => {
  const isPlaying = playButton.getAttribute("aria-pressed") === "true";
  playButton.setAttribute("aria-pressed", String(!isPlaying));
  player.classList.toggle("is-playing", !isPlaying);
});

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

renderEra();
