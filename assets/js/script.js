const PROJECTS = [
  {
    no: "01",
    id: "regatta",
    title: "Regatta & Co.",
    category: "alta-costura",
    tagLabel: "Alta costura",
    nivel: "medio",
    nivelLabel: "Medio",
    page: "projects/regatta.html",
    heroImage: "assets/images/regatta/hero.jpg",
    heroAlt: "Vela de un barco en un puerto, tono marino",
    blurb: "Homenaje al estilo de una casa de moda preppy: serif ancha, fotografía de retrato y una paleta marina que deja respirar al producto.",
    specs: {
      "Nivel": "Medio",
      "Rol": "Diseño y maquetación",
      "Stack": "HTML / CSS a medida",
      "Enfoque": "Homenaje editorial a marca de lujo",
      "Paleta": "Marino · Crudo · Latón"
    }
  },
  {
    no: "02",
    id: "kiln",
    title: "Kiln Supply Co.",
    category: "ecommerce",
    tagLabel: "E-commerce",
    nivel: "medio",
    nivelLabel: "Medio",
    page: "projects/kiln.html",
    heroImage: "assets/images/kiln/hero.jpg",
    heroAlt: "Piezas de cerámica artesanal sobre una mesa",
    blurb: "Tienda online de cerámica de autor. Catálogo por textura y cocción, con una paleta de arcilla que es fiel al producto, no una moda de diseño.",
    specs: {
      "Nivel": "Medio",
      "Rol": "Diseño de tienda y UX de catálogo",
      "Stack": "HTML / CSS / JS",
      "Enfoque": "Conversión en catálogo visual",
      "Paleta": "Terracota · Arena · Ladrillo"
    }
  },
  {
    no: "03",
    id: "marlowe",
    title: "Marlowe & Vance",
    category: "corporativo",
    tagLabel: "Corporativo",
    nivel: "basico",
    nivelLabel: "Básico",
    page: "projects/marlowe.html",
    heroImage: "assets/images/marlowe/hero.jpg",
    heroAlt: "Edificio de oficinas moderno de fachada de vidrio",
    blurb: "Sitio institucional para una consultora legal. Una sola página, jerarquía clara y nada que no transmita confianza.",
    specs: {
      "Nivel": "Básico",
      "Rol": "Diseño y desarrollo front-end",
      "Stack": "HTML / CSS / JS",
      "Enfoque": "Credibilidad en una sola página",
      "Paleta": "Pizarra · Niebla · Blanco hueso"
    }
  },
  {
    no: "04",
    id: "ferro",
    title: "Ferro Bistró",
    category: "hosteleria",
    tagLabel: "Hostelería",
    nivel: "medio",
    nivelLabel: "Medio",
    page: "projects/ferro.html",
    heroImage: "assets/images/ferro/hero.jpg",
    heroAlt: "Interior cálido de un restaurante de brasa",
    blurb: "Landing de restaurante de brasa. Ambientación oscura y cálida, menú como protagonista, reserva a un toque de distancia.",
    specs: {
      "Nivel": "Medio",
      "Rol": "Diseño de marca digital",
      "Stack": "HTML / CSS / JS",
      "Enfoque": "Atmósfera y reservas",
      "Paleta": "Carbón · Ámbar · Vino"
    }
  },
  {
    no: "05",
    id: "cuaderno",
    title: "Cuaderno Sur",
    category: "editorial",
    tagLabel: "Editorial",
    nivel: "medio",
    nivelLabel: "Medio",
    page: "projects/cuaderno.html",
    heroImage: "assets/images/cuaderno/hero.jpg",
    heroAlt: "Pila de revistas impresas sobre una mesa de madera",
    blurb: "Revista digital independiente. Maquetación a columnas al estilo de prensa impresa, pensada para lectura larga.",
    specs: {
      "Nivel": "Medio",
      "Rol": "Diseño editorial web",
      "Stack": "HTML / CSS",
      "Enfoque": "Legibilidad y ritmo de lectura",
      "Paleta": "Crudo · Tinta · Oliva"
    }
  },
  {
    no: "06",
    id: "almacen",
    title: "Almacén Nº4",
    category: "ecommerce",
    tagLabel: "E-commerce",
    nivel: "medio",
    nivelLabel: "Medio",
    page: "projects/almacen.html",
    heroImage: "assets/images/almacen/hero.jpg",
    heroAlt: "Estantería de almacén con productos ordenados",
    blurb: "Marketplace multi-marca. Grid de producto denso y navegación rápida por categoría para catálogos grandes.",
    specs: {
      "Nivel": "Medio",
      "Rol": "Diseño de tienda y arquitectura de catálogo",
      "Stack": "HTML / CSS / JS",
      "Enfoque": "Escalar catálogo sin perder orden",
      "Paleta": "Bosque · Musgo · Hueso"
    }
  },
  {
    no: "07",
    id: "thornbury",
    title: "Thornbury House",
    category: "alta-costura",
    tagLabel: "Alta costura",
    nivel: "premium",
    nivelLabel: "Premium",
    page: "thornbury-house/index.html",
    heroImage: "thornbury-house/assets/images/manor.jpg",
    heroAlt: "Casa de campo inglesa de piedra, sede de un atelier de sastrería",
    blurb: "Homenaje a una casa de moda heredada, con video de fondo en loop y animaciones dirigidas por scroll (CSS puro) en cada sección.",
    specs: {
      "Nivel": "Premium",
      "Rol": "Diseño y desarrollo front-end",
      "Stack": "HTML / CSS / video en loop / scroll-driven animation",
      "Enfoque": "Storytelling de marca de lujo con motion nativo",
      "Paleta": "Carbón · Coñac · Hueso"
    }
  },
  {
    no: "08",
    id: "meridian",
    title: "Meridian Watch",
    category: "tecnologia",
    tagLabel: "Tecnología",
    nivel: "premium",
    nivelLabel: "Premium",
    page: "meridian/index.html",
    heroImage: "meridian/assets/images/hero.jpg",
    heroAlt: "Reloj inteligente Meridian sobre un fondo texturado gris",
    blurb: "Landing de producto al estilo de las grandes marcas de tecnología: barra de progreso y zoom ligados al scroll, sección con imagen fija mientras el texto se desplaza, y animaciones nativas en CSS de punta a punta.",
    specs: {
      "Nivel": "Premium",
      "Rol": "Diseño y desarrollo front-end",
      "Stack": "HTML / CSS / scroll-linked animation",
      "Enfoque": "Storytelling de producto tech con motion nativo",
      "Paleta": "Grafito · Hueso · Hielo"
    }
  },
  {
    no: "09",
    id: "bravo",
    title: "Bravo Electricidad",
    category: "servicios",
    tagLabel: "Servicios",
    nivel: "basico",
    nivelLabel: "Básico",
    page: "bravo-electricidad/index.html",
    heroImage: "bravo-electricidad/assets/images/hero.jpg",
    heroAlt: "Electricista revisando un tablero eléctrico con herramientas",
    blurb: "Sitio de una página para un electricista matriculado. Rápido, sin animaciones de más, pensado para que llamen o pidan presupuesto.",
    specs: {
      "Nivel": "Básico",
      "Rol": "Diseño y desarrollo front-end",
      "Stack": "HTML / CSS",
      "Enfoque": "Conversión directa a llamada o formulario",
      "Paleta": "Tinta · Azul eléctrico · Blanco"
    }
  }
];

const TIERS = [
  {
    key: "basico",
    label: "Básico",
    desc: "Una sola página, directo al grano. Para negocios que necesitan estar online ya."
  },
  {
    key: "medio",
    label: "Medio",
    desc: "Más piezas en juego: catálogo, secciones múltiples, algo de interacción."
  },
  {
    key: "premium",
    label: "Premium",
    desc: "El despliegue completo: video de fondo, motion nativo y storytelling de marca."
  }
];

const grid = document.getElementById("grid");

function render(){
  grid.innerHTML = TIERS.map(tier => {
    const items = PROJECTS.filter(p => p.nivel === tier.key);
    if (!items.length) return "";
    return `
      <div class="tier-group tier-${tier.key}">
        <div class="tier-head reveal">
          <span class="tier-count">${items.length} ${items.length === 1 ? "muestra" : "muestras"}</span>
          <h2>${tier.label}</h2>
          <p>${tier.desc}</p>
        </div>
        <div class="tier-rows">
          ${items.map(p => `
            <a class="work-row reveal" href="${p.page}" data-image="${p.heroImage}" data-alt="${p.heroAlt}">
              <span class="work-row-no">${p.no}</span>
              <span class="work-row-title">${p.title}</span>
              <span class="work-row-tag">
                <span class="work-row-dot tag-${p.category}"></span>${p.tagLabel}
              </span>
              <span class="work-row-arrow" aria-hidden="true">&rarr;</span>
            </a>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");

  initReveal();
  initHoverPreview();
}

/* ---- scroll reveal, shared by work rows, tier heads and other sections ---- */
function initReveal(){
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)){
    els.forEach(el => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting){
        setTimeout(() => entry.target.classList.add("is-visible"), (i % 8) * 45);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => io.observe(el));
}

/* ---- floating hover preview: follows the cursor over the work list ---- */
function initHoverPreview(){
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canHover) return;

  const preview = document.getElementById("hoverPreview");
  const previewImg = document.getElementById("hoverPreviewImg");
  const rows = document.querySelectorAll(".work-row");
  if (!rows.length) return;

  let targetX = 0, targetY = 0, curX = 0, curY = 0;
  let active = false, raf = null;

  function loop(){
    curX += (targetX - curX) * 0.16;
    curY += (targetY - curY) * 0.16;
    preview.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -60%) scale(${active ? 1 : 0.92})`;
    if (active || Math.abs(targetX - curX) > 0.5 || Math.abs(targetY - curY) > 0.5){
      raf = requestAnimationFrame(loop);
    } else {
      raf = null;
    }
  }

  function startLoop(){
    if (!raf) raf = requestAnimationFrame(loop);
  }

  document.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    startLoop();
  });

  rows.forEach(row => {
    row.addEventListener("mouseenter", () => {
      previewImg.src = row.dataset.image;
      previewImg.alt = row.dataset.alt || "";
      preview.classList.add("is-active");
      active = true;
      startLoop();
    });
    row.addEventListener("mouseleave", () => {
      preview.classList.remove("is-active");
      active = false;
      startLoop();
    });
  });
}

/* ---- subtle tilt on the hero photo stack ---- */
function initHeroTilt(){
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const visual = document.getElementById("heroVisual");
  if (!canHover || !visual) return;

  visual.addEventListener("mousemove", (e) => {
    const r = visual.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    visual.style.setProperty("--tilt-x", `${(-py * 8).toFixed(2)}deg`);
    visual.style.setProperty("--tilt-y", `${(px * 10).toFixed(2)}deg`);
  });
  visual.addEventListener("mouseleave", () => {
    visual.style.setProperty("--tilt-x", "0deg");
    visual.style.setProperty("--tilt-y", "0deg");
  });
}

render();
initHeroTilt();
