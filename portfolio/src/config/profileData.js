/**
 * Fuente centralizada de datos verificados del portafolio de Luis Toscano-Palomino.
 * Evita duplicar correos, enlaces, publicaciones y metadatos de proyectos en múltiples componentes.
 */

export const PROFILE_INFO = {
  fullName: "Luis Toscano-Palomino",
  terminalPrompt: "luism@portfolio",
  personalEmail: "luismariotoscanopalomino@gmail.com",
  academicEmail: "luis2269543@correo.uis.edu.co",
  phoneDisplay: "+57 315 0571959",
  phoneHref: "tel:+573150571959",
  cvFiles: {
    es: "CV_Luis_Toscano_ES.pdf",
    en: "CV_Luis_Toscano_EN.pdf",
  },
  siteUrl: "https://justbeingluis.github.io/portfolio/",
  socials: {
    github: {
      id: "github",
      label: "GitHub",
      handle: "JustBeingLuis",
      url: "https://github.com/JustBeingLuis",
    },
    linkedin: {
      id: "linkedin",
      label: "LinkedIn",
      handle: "luistoscanop",
      url: "https://www.linkedin.com/in/luistoscanop",
    },
    scholar: {
      id: "scholar",
      label: "Google Scholar",
      handle: "Luis Toscano-Palomino",
      url: "https://scholar.google.com/citations?user=AQ_grM8AAAAJ",
    },
  },
};

export const PUBLICATIONS_DATA = [
  {
    id: "icip-2026-thermal-traces",
    title:
      "See The Past: Time-Reversed Scene Reconstruction from Thermal Traces Using Visual Language Models",
    authors: [
      "K. Contreras",
      "L. Toscano-Palomino",
      "M. Dalla Mura",
      "J. Bacca",
    ],
    highlightAuthor: "L. Toscano-Palomino",
    venue: "2026 IEEE International Conference on Image Processing (ICIP)",
    shortVenue: "IEEE ICIP 2026",
    year: 2026,
    type: "conference",
    doi: "10.1109/ICIP61757.2026.11629893",
    doiUrl: "https://doi.org/10.1109/ICIP61757.2026.11629893",
    arxivUrl: null,
    codeUrl: null,
    tags: [
      "Time-Reversed Imaging",
      "Thermal Traces",
      "Visual Language Models",
      "Scene Reconstruction",
    ],
  },
  {
    id: "arxiv-2026-myopic-vision",
    title:
      "A Gradient-Regularized Deep Learning Method for Restoring Image in Myopic Vision",
    authors: [
      "K. Contreras",
      "L. Toscano-Palomino",
      "R. Torres",
      "J. Bacca",
    ],
    highlightAuthor: "L. Toscano-Palomino",
    venue: "arXiv Preprint (arXiv:2610.19218)",
    shortVenue: "arXiv 2026",
    year: 2026,
    type: "preprint",
    doi: null,
    doiUrl: null,
    arxivUrl: "https://arxiv.org/abs/2610.19218",
    codeUrl: null,
    tags: [
      "Computational Imaging",
      "Deep Learning",
      "Image Restoration",
      "Myopic Vision",
    ],
  },
  {
    id: "arxiv-2026-time-reversed-hei",
    title:
      "Time-Reversed Imaging: A Multimodal Benchmark and Framework for Reconstructing Past Human-Environment Interactions",
    authors: [
      "J. Bacca",
      "K. Contreras",
      "L. Toscano-Palomino",
      "M. Dalla Mura",
    ],
    highlightAuthor: "L. Toscano-Palomino",
    venue: "arXiv Preprint (arXiv:2607.22352)",
    shortVenue: "arXiv 2026",
    year: 2026,
    type: "preprint",
    doi: null,
    doiUrl: null,
    arxivUrl: "https://arxiv.org/abs/2607.22352",
    codeUrl: null,
    tags: [
      "Time-Reversed Imaging",
      "Multimodal Benchmark",
      "Diffusion Models",
      "VLMs",
    ],
  },
  {
    id: "stsiva-2025-modulo-drones",
    title:
      "Deep Robust Object Detection Under High Illumination Conditions Using Modulo Images",
    authors: [
      "L. Toscano-Palomino",
      "K. Contreras",
      "B. Monroy",
      "J. Bacca",
    ],
    highlightAuthor: "L. Toscano-Palomino",
    venue:
      "2025 XXV Symposium of Image, Signal Processing, and Artificial Vision (STSIVA)",
    shortVenue: "IEEE STSIVA 2025",
    year: 2025,
    type: "conference",
    doi: "10.1109/STSIVA66383.2025.11156687",
    doiUrl: "https://doi.org/10.1109/STSIVA66383.2025.11156687",
    arxivUrl: null,
    codeUrl:
      "https://github.com/JustBeingLuis/Robust-Illuminance-Drone-Detection-Using-Modulo-Images",
    tags: [
      "Modulo Imaging",
      "Object Detection",
      "HDR Vision",
      "Deep Learning",
    ],
  },
];

export const PROJECTS_METADATA = {
  DifussionModelPokemon: {
    i18nKey: "diffusionPokemon",
    displayName: "Diffusion Model Pokémon (DDPM)",
    featured: true,
    order: 1,
    demoUrl: null,
    apiRepoUrl: null,
    paperUrl: null,
    extraStack: ["PyTorch"],
  },
  "Robust-Illuminance-Drone-Detection-Using-Modulo-Images": {
    i18nKey: "moduloDroneDetection",
    displayName: "Robust Drone Detection with Modulo Images",
    featured: true,
    order: 2,
    demoUrl: null,
    apiRepoUrl: null,
    paperUrl: "https://doi.org/10.1109/STSIVA66383.2025.11156687",
    extraStack: [],
  },
  TaskFlow: {
    i18nKey: "taskFlow",
    displayName: "TaskFlow + TaskFlow API",
    featured: true,
    order: 3,
    demoUrl: null,
    apiRepoUrl: "https://github.com/JustBeingLuis/TaskflowApi",
    paperUrl: null,
    extraStack: ["React", "TypeScript", "Gemini API", "Supabase", "Docker"],
  },
  CoworkingHub: {
    i18nKey: "coworkingHub",
    displayName: "CoworkingHub",
    featured: true,
    order: 4,
    demoUrl: null,
    apiRepoUrl: null,
    paperUrl: null,
    extraStack: [],
  },
  "RabbitMQ-Service": {
    i18nKey: "rabbitMqService",
    displayName: "RabbitMQ Event-Driven Microservices",
    featured: true,
    order: 5,
    demoUrl: null,
    apiRepoUrl: null,
    paperUrl: null,
    extraStack: ["Python", "Java", "Node.js", "RabbitMQ", "Docker Compose"],
  },
  BiblioMatch: {
    i18nKey: "biblioMatch",
    displayName: "BiblioMatch UIS",
    featured: false,
    order: 6,
    demoUrl: null,
    apiRepoUrl: null,
    paperUrl: null,
    extraStack: ["Django"],
  },
  DeepWine: {
    i18nKey: "deepWine",
    displayName: "DeepWine",
    featured: false,
    order: 7,
    demoUrl: null,
    apiRepoUrl: null,
    paperUrl: null,
    extraStack: [],
  },
  "EscapeFromHADES-Wiki-Web": {
    i18nKey: "escapeFromHades",
    displayName: "Escape From HADES Wiki",
    featured: false,
    order: 8,
    demoUrl: "https://justbeingluis.github.io/EscapeFromHADES-Wiki-Web/",
    apiRepoUrl: null,
    paperUrl: null,
    extraStack: [],
  },
};

/**
 * Resuelve la URL pública y el nombre de archivo del CV según el idioma activo.
 * - Si el idioma comienza por "es", entrega el CV en español.
 * - Si el idioma es "en", "fr" o cualquier otro, entrega el CV en inglés.
 */
export const getCvAsset = (language) => {
  const normalizedLang = (language || "en").substring(0, 2).toLowerCase();
  const fileName =
    normalizedLang === "es"
      ? PROFILE_INFO.cvFiles.es
      : PROFILE_INFO.cvFiles.en;
  const baseUrl = import.meta.env.BASE_URL || "/";
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;

  return {
    fileName,
    url: `${normalizedBase}${fileName}`,
  };
};

export const SECTION_ROUTES = {
  hero: "/",
  about: "/about",
  publications: "/publications",
  skills: "/skills",
  projects: "/projects",
  contact: "/contact",
};

export const getRouteForSection = (sectionId) => {
  return SECTION_ROUTES[sectionId] || "/";
};

export const getSectionFromPath = (pathname) => {
  const cleanPath = (pathname || "/").replace(/\/+$/, "") || "/";
  const matchedEntry = Object.entries(SECTION_ROUTES).find(
    ([, routePath]) => routePath === cleanPath
  );
  return matchedEntry ? matchedEntry[0] : "hero";
};

export const getCanonicalUrl = (sectionId) => {
  const baseSite = PROFILE_INFO.siteUrl.replace(/\/+$/, "");
  const routePath = getRouteForSection(sectionId);
  return routePath === "/" ? `${baseSite}/` : `${baseSite}${routePath}`;
};
