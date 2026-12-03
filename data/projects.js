// ──────────────────────────────────────────────
//  Project Data Store
//  Single source of truth for portfolio projects.
//  Accurately documented from project READMEs.
//  Features full English & French (fr) localization.
// ──────────────────────────────────────────────

const PROJECTS = [
  {
    id: "lily-point-lines",
    title: "Lily Point-Lines",
    subtitle: "Procedural 3D WebGL Botanical Artwork",
    eyebrow: "Creative Coding & WebGL · 2026",
    category: "interactive",
    featured: true,
    tags: ["WebGL", "GLSL", "JavaScript", "HTML5", "Procedural 3D"],
    thumbnail: "assets/screenshots/Lily-Point-Lines.webp",
    hero: "assets/screenshots/Lily-Point-Lines.webp",
    image: "assets/screenshots/Lily-Point-Lines.webp",
    imageAlt: "Lily Point-Lines procedural 3D WebGL bouquet of lilies rendered with point clouds and lines",
    background: "#12080d",
    foreground: "#fff5f8",
    description:
      "A self-contained WebGL procedural 3D artwork rendering an animated bouquet of lilies using deterministic point clouds and line primitives, with zero external libraries or build tools.",
    problem:
      "Generating organic botanical forms—ruffled petals, stamens, stems, and fine edge hairs—entirely in code without 3D model assets or external engines requires parametric surface math and custom GLSL shading.",
    solution:
      "A single-file HTML5/WebGL experience combining a deterministic PRNG geometry generator with a three-pass GLSL render pipeline (opaque point cloud, semi-transparent connection lines, and depth-biased edge hairs) animated by multi-layered trigonometric flow fields.",
    highlights: [
      "Three blooming 6-petal lilies (inner & outer whorls) with ruffled parametric surfaces, nectar gradients, spots, sparkle grains, 6 stamens, and central pistil",
      "One drooping wilted lily, one ribbed flower bud, five leaves, and five quadratic Bézier stems converging at a shared root",
      "Multi-layered GLSL vertex animation driving breathing wobble, fine surface ripples, grain shimmer, and delicate edge-hair sway",
      "Three-pass WebGL draw pipeline: opaque point cloud (gl.POINTS), background connection lines (gl.LINES), and depth-biased edge hairs",
      "Interactive pointer-controlled camera tilt/rotation, Spacebar pause/resume, and PNG export",
    ],
    challenges: [
      "Balancing depth testing and alpha blending across three distinct WebGL draw passes so background connection lines and edge hairs never occlude or z-fight with the opaque point cloud",
      "Crafting parametric petal, stamen, and quadratic Bézier stem equations that feel organic while remaining 100% deterministic via seeded PRNG",
    ],
    result:
      "Delivered as a zero-dependency single-file WebGL artwork (`lily.html`) running smoothly in any modern browser and published live on GitHub Pages.",
    gallery: [
      {
        src: "assets/screenshots/Lily-Point-Lines.webp",
        title: "Bouquet Hero View",
        caption: "Front View — Three blooming lilies, wilted lily, bud, connection lines & Pause/PNG controls",
        alt: "Lily Point-Lines front hero view",
      },
      {
        src: "assets/screenshots/Lily-Point-Lines-Angled.webp",
        title: "Angled Camera Perspective",
        caption: "Pointer-Tilted View — 3D depth of parametric petals, stamens, and quadratic Bézier stems",
        alt: "Lily Point-Lines angled 3D perspective",
      },
      {
        src: "assets/screenshots/Lily-Point-Lines-Seed777.webp",
        title: "Deterministic Seed #777",
        caption: "Seeded Variation — Alternate PRNG arrangement showcasing deterministic procedural generation",
        alt: "Lily Point-Lines seeded procedural variation 777",
      },
    ],
    liveUrl: "https://mohamedaminebenmasseoud.github.io/The-Wiggly-Bouquet/",
    repoUrl: "https://github.com/MohamedAmineBenMasseoud/The-Wiggly-Bouquet",
    date: "2026-12",
    accent: "#12080d",
    avatar: "LP",
    statCategory: "WebGL · 3D",
    miniDesc: "Zero-dependency procedural 3D WebGL lily bouquet using point clouds & GLSL flow fields.",
    cardTag: "WebGL · GLSL · Procedural",
    fr: {
      subtitle: "Œuvre 3D Procédurale WebGL par Nuages de Points & Lignes",
      eyebrow: "Creative Coding & WebGL · 2026",
      description:
        "Une œuvre 3D générative autonome en WebGL affichant un bouquet animé de lys à l'aide de nuages de points déterministes et de primitives linéaires, sans aucune bibliothèque externe ni outil de build.",
      problem:
        "Générer des formes botaniques organiques — pétales ondulés, étamines, tiges et cils délicats — entièrement par le code sans modèles 3D ni moteur externe exige des surfaces paramétriques et des shaders GLSL sur mesure.",
      solution:
        "Une expérience HTML5/WebGL monofichier combinant un générateur géométrique déterministe (PRNG) et un pipeline de rendu GLSL en trois passes (nuage de points opaque, lignes de connexion semi-transparentes et poils de bordure) animé par des champs de flux trigonométriques.",
      highlights: [
        "Trois lys épanouis à 6 pétales (verticilles interne et externe) avec surfaces paramétriques ondulées, dégradés de nectar, taches, grains scintillants, 6 étamines et pistil central",
        "Un lys fané retombant, un bouton floral côtelé, cinq feuilles et cinq tiges en courbes de Bézier quadratiques convergeant vers une racine commune",
        "Animation de sommets GLSL multicouche produisant une respiration lente, des ondulations de surface, un scintillement et le balancement des cils",
        "Pipeline WebGL en 3 passes : nuage de points opaque (gl.POINTS), lignes de connexion en arrière-plan (gl.LINES) et cils de bordure avec biais de profondeur",
        "Inclinaison et rotation de la caméra au pointeur, pause/reprise via Espace et export PNG intégré",
      ],
      challenges: [
        "Équilibrer le test de profondeur et le mélange alpha sur trois passes WebGL distinctes pour éviter tout artefact d'occlusion ou de z-fighting",
        "Formuler des équations paramétriques de pétales, d'étamines et de tiges de Bézier quadratiques à la fois organiques et 100 % déterministes par graine PRNG",
      ],
      result:
        "Réalisé sous forme d'œuvre WebGL autonome monofichier (`lily.html`) fluide dans tout navigateur moderne et déployé sur GitHub Pages.",
      gallery: [
        {
          src: "assets/screenshots/Lily-Point-Lines.webp",
          title: "Vue Principale du Bouquet",
          caption: "Vue de Face — Trois lys épanouis, lys fané, bouton, lignes de connexion & contrôles Pause/PNG",
          alt: "Vue principale de Lily Point-Lines",
        },
        {
          src: "assets/screenshots/Lily-Point-Lines-Angled.webp",
          title: "Perspective Inclinée 3D",
          caption: "Rotation au Pointeur — Profondeur 3D des pétales paramétriques, étamines et tiges de Bézier",
          alt: "Perspective 3D inclinée de Lily Point-Lines",
        },
        {
          src: "assets/screenshots/Lily-Point-Lines-Seed777.webp",
          title: "Graine Déterministe #777",
          caption: "Variation par Graine — Agencement alternatif illustrant la génération procédurale déterministe",
          alt: "Variation procédurale graine 777 de Lily Point-Lines",
        },
      ],
      miniDesc: "Bouquet de lys 3D procédural en WebGL pur par nuages de points & shaders GLSL.",
      statCategory: "WebGL · 3D",
    },
  },
  {
    id: "ecocampus",
    title: "EcoCampus – FolkValley",
    subtitle: "Campus Resource Monitoring — C99 Engine & 7-Page Web Dashboard",
    eyebrow: "C99 Data Engine & Web Analytics · 2026",
    category: "web",
    featured: true,
    tags: ["C99", "JSON", "HTML5", "CSS3", "ES Modules", "Chart.js"],
    thumbnail: "assets/screenshots/EcoCampus.webp",
    hero: "assets/screenshots/EcoCampus.webp",
    image: "assets/screenshots/EcoCampus.webp",
    imageAlt: "EcoCampus dark starry live mode dashboard showing campus electricity, water, and heating KPIs",
    background: "#0d1f16",
    foreground: "#eef6f0",
    description:
      "An academic energy and resource monitoring system for campus buildings combining a zero-warning C99 CLI processing engine (`module_c`) with a framework-free 7-page ES-module web dashboard (`web`) powered by Chart.js.",
    problem:
      "Tracking electricity, water, and heating consumption across multiple campus buildings requires strict CSV validation, anomaly detection against configurable thresholds, and clear visual analytics for both daily monitoring and period-over-period comparisons.",
    solution:
      "A two-module architecture: a C99 console program parses raw CSV measurements (140 readings across 5 buildings), computes building statistics, moving averages, and 48 threshold anomalies, and exports `data.json` and `tendances.json` directly for a 7-page SPA-like vanilla JS dashboard with Light, Dark, and starry Live glassmorphism themes.",
    highlights: [
      "C99 data engine (`main.c`, `gestion.c`) compiled cleanly with `-Wall -Wextra -Wpedantic` featuring CSV parsing, CRUD, sorting, threshold anomaly detection, and JSON exports",
      "7-page framework-free web interface loaded dynamically via ES Modules without page reloads: Dashboard, Consumption, Alerts, Buildings, Measurements, Analytics, and PDF Report",
      "Resource-by-resource KPIs, eco-score cards, moving-average trends, and interactive Chart.js threshold & building distribution charts",
      "Buildings & Heatmap matrix displaying per-building load ratios across dates for electricity, water, and heating",
      "Period comparison & linear regression projection view, full measurement table with CSV export, and printable PDF situation reports",
      "Three visual themes (Light, Dark, and starry Live glassmorphism) plus responsive mobile layout tested at 390×844",
    ],
    challenges: [
      "Aligning moving-average and trend calculations strictly between the C99 backend (`gestion.c`) and the client-side JavaScript analytics module (`calculs.js`)",
      "Enforcing strict input validation in C99 (dates, resource types, positive thresholds, finite numbers) and safe JSON serialization without external C libraries",
      "Delivering seamless multi-page navigation, custom dropdowns/calendars, and live theme switching in pure ES Modules with zero frameworks or build tools",
    ],
    result:
      "Built by team DSI21 Folk Valley as an ISET workshop mini-project with 41 documented test cases (`CAHIER_DE_RECETTE.md`), multi-resolution responsive verification, and live GitHub Pages deployment.",
    gallery: [
      {
        src: "assets/screenshots/EcoCampus.webp",
        title: "Dashboard (Dark + Live Mode)",
        caption: "Dashboard Dark Live — Starry glassmorphism theme, eco-KPIs & Chart.js charts",
        alt: "EcoCampus dashboard in dark starry live mode",
      },
      {
        src: "assets/screenshots/EcoCampus-Light.webp",
        title: "Dashboard (Light Theme)",
        caption: "Dashboard Light — Eco-green identity, resource KPIs & threshold trend chart",
        alt: "EcoCampus dashboard in default light theme",
      },
      {
        src: "assets/screenshots/EcoCampus-Dark.webp",
        title: "Dashboard (Dark Theme)",
        caption: "Dashboard Dark — High-contrast dark theme without live backdrop",
        alt: "EcoCampus dashboard in standard dark mode",
      },
      {
        src: "assets/screenshots/EcoCampus-Consommation.webp",
        title: "Consumption Breakdown",
        caption: "Consumption View — Per-resource summary, split & daily usage trends",
        alt: "EcoCampus consumption breakdown page",
      },
      {
        src: "assets/screenshots/EcoCampus-Batiments.webp",
        title: "Buildings Overview",
        caption: "Buildings Cards — Latest electricity, water & heating status per building",
        alt: "EcoCampus buildings overview cards",
      },
      {
        src: "assets/screenshots/EcoCampus-Heatmap-Full.webp",
        title: "Buildings & Heatmap Matrix",
        caption: "Buildings Heatmap — Color-coded daily load ratios across campus buildings",
        alt: "EcoCampus buildings and daily load heatmap full page",
        contain: true,
      },
      {
        src: "assets/screenshots/EcoCampus-Analyses.webp",
        title: "Period Comparison",
        caption: "Analyses — Month-over-month & year-over-year consumption comparison",
        alt: "EcoCampus period comparison charts",
      },
      {
        src: "assets/screenshots/EcoCampus-Analyses-Full.webp",
        title: "Analyses & Projection",
        caption: "Analyses & Projection — Series evolution and linear projection view",
        alt: "EcoCampus full analyses and projection view",
        contain: true,
      },
      {
        src: "assets/screenshots/EcoCampus-Alertes.webp",
        title: "Alerts & Recommendations",
        caption: "Alerts Center — 48 detected threshold anomalies & actionable eco-tips",
        alt: "EcoCampus alerts and recommendations view",
      },
      {
        src: "assets/screenshots/EcoCampus-Mesures.webp",
        title: "Measurements Table & CSV",
        caption: "Measurements — Filterable readings with moving average, trend & CSV export",
        alt: "EcoCampus measurements table with CSV export",
      },
      {
        src: "assets/screenshots/EcoCampus-Rapport.webp",
        title: "Situation Report (PDF)",
        caption: "PDF Report — Printable executive summary with alerts & priority actions",
        alt: "EcoCampus PDF situation report page",
      },
      {
        src: "assets/screenshots/EcoCampus-Dashboard-Full.webp",
        title: "Dashboard (Full Page)",
        caption: "Full-Page Dashboard — Complete KPIs, charts & sidebar overview",
        alt: "EcoCampus full-page light dashboard screenshot",
        contain: true,
      },
      {
        src: "assets/screenshots/EcoCampus-Consommation-Full.webp",
        title: "Consumption (Full Page)",
        caption: "Full-Page Consumption — Complete multi-chart resource breakdown",
        alt: "EcoCampus full-page consumption screenshot",
        contain: true,
      },
      {
        src: "assets/screenshots/EcoCampus-Mobile.webp",
        title: "Mobile Dashboard (390×844)",
        caption: "Mobile View — Responsive campus KPIs and stacked layout at 390×844",
        alt: "EcoCampus mobile responsive dashboard screenshot",
        mobile: true,
      },
    ],
    liveUrl: "https://mohamedaminebenmasseoud.github.io/EcoCampus/",
    repoUrl: "https://github.com/MohamedAmineBenMasseoud/EcoCampus",
    date: "2026-11",
    role: "Developer · DSI21 Folk Valley",
    accent: "#0d1f16",
    avatar: "EC",
    statCategory: "C99 · Web",
    miniDesc: "C99 CSV-to-JSON engine & 7-page ES-module campus energy dashboard.",
    cardTag: "C99 · JSON · Chart.js",
    fr: {
      subtitle: "Suivi Énergétique de Campus — Moteur C99 & Tableau de Bord 7 Pages",
      eyebrow: "Moteur de Données C99 & Analytique Web · 2026",
      description:
        "Un système académique de suivi de la consommation (électricité, eau, chauffage) des bâtiments d'un campus associant un module de traitement en C99 sans avertissement (`module_c`) et un tableau de bord web natif de 7 pages en modules ES (`web`) avec Chart.js.",
      problem:
        "Suivre les consommations d'électricité, d'eau et de chauffage sur plusieurs bâtiments exige une validation stricte des CSV, une détection fiable des dépassements de seuils et des visualisations claires pour le pilotage quotidien et comparatif.",
      solution:
        "Une architecture en deux modules : un programme console C99 analyse 140 mesures réparties sur 5 bâtiments, calcule statistiques, moyennes mobiles et 48 anomalies, puis exporte `data.json` et `tendances.json` vers une interface web vanilla de 7 pages dotée des thèmes Clair, Sombre et Live étoilé.",
      highlights: [
        "Moteur C99 (`main.c`, `gestion.c`) compilé sans erreur ni avertissement (`-Wall -Wextra -Wpedantic`) : parsing CSV, CRUD, tris, détection d'anomalies et exports JSON",
        "Site web de 7 pages sans framework ni outil de build chargé dynamiquement en modules ES : Tableau de bord, Consommation, Alertes, Bâtiments, Mesures, Analyses et Rapport PDF",
        "Indicateurs par ressource, score éco, tendances par moyenne mobile et graphiques interactifs Chart.js de charge par rapport au seuil",
        "Vue Bâtiments & Carte de chaleur affichant le taux de charge quotidien par bâtiment pour l'électricité, l'eau et le chauffage",
        "Comparaison de périodes avec projection par régression linéaire, tableau complet des mesures avec export CSV et rapport PDF téléchargeable",
        "Trois thèmes visuels (Clair, Sombre et Live glassmorphism étoilé) ainsi qu'une mise en page responsive vérifiée sur mobile (390×844)",
      ],
      challenges: [
        "Garantir l'exacte cohérence des moyennes mobiles et tendances entre le module C99 (`gestion.c`) et les calculs JavaScript (`calculs.js`)",
        "Mettre en œuvre une validation stricte des entrées en C99 (dates, ressources, seuils positifs, nombres finis) et une sérialisation JSON sûre sans bibliothèque externe",
        "Offrir une navigation fluide sans rechargement, des sélecteurs personnalisés et un basculement de thème instantané en pur ES Modules",
      ],
      result:
        "Réalisé par l'équipe DSI21 Folk Valley dans le cadre du mini-projet Atelier ISET avec un cahier de recette de 41 tests, des tests multi-résolutions et un déploiement sur GitHub Pages.",
      role: "Développeur · DSI21 Folk Valley",
      gallery: [
        {
          src: "assets/screenshots/EcoCampus.webp",
          title: "Tableau de bord (Sombre + Live)",
          caption: "Tableau de bord Sombre Live — Glassmorphism étoilé, KPIs éco & graphiques Chart.js",
          alt: "Tableau de bord EcoCampus en mode sombre live",
        },
        {
          src: "assets/screenshots/EcoCampus-Light.webp",
          title: "Tableau de bord (Clair)",
          caption: "Tableau de bord Clair — Identité verte éco, indicateurs & courbe des seuils",
          alt: "Tableau de bord EcoCampus en thème clair",
        },
        {
          src: "assets/screenshots/EcoCampus-Dark.webp",
          title: "Tableau de bord (Sombre)",
          caption: "Tableau de bord Sombre — Thème sombre contrasté sans fond animé",
          alt: "Tableau de bord EcoCampus en thème sombre",
        },
        {
          src: "assets/screenshots/EcoCampus-Consommation.webp",
          title: "Consommation",
          caption: "Consommation — Synthèse par ressource, répartition & évolution journalière",
          alt: "Page de consommation EcoCampus",
        },
        {
          src: "assets/screenshots/EcoCampus-Batiments.webp",
          title: "Bâtiments",
          caption: "Cartes Bâtiments — Dernier état électricité, eau et chauffage par bâtiment",
          alt: "Cartes des bâtiments EcoCampus",
        },
        {
          src: "assets/screenshots/EcoCampus-Heatmap-Full.webp",
          title: "Bâtiments & Carte de chaleur",
          caption: "Carte de chaleur — Charge quotidienne par bâtiment et par ressource",
          alt: "Carte de chaleur des bâtiments EcoCampus",
          contain: true,
        },
        {
          src: "assets/screenshots/EcoCampus-Analyses.webp",
          title: "Comparaison de périodes",
          caption: "Analyses — Comparaison mensuelle et annuelle des consommations",
          alt: "Comparaison de périodes sur EcoCampus",
        },
        {
          src: "assets/screenshots/EcoCampus-Analyses-Full.webp",
          title: "Analyses & Projection",
          caption: "Analyses & Projection — Évolution d'une série et projection linéaire",
          alt: "Page complète analyses et projection EcoCampus",
          contain: true,
        },
        {
          src: "assets/screenshots/EcoCampus-Alertes.webp",
          title: "Alertes & Recommandations",
          caption: "Centre d'Alertes — 48 dépassements de seuils détectés & actions recommandées",
          alt: "Page des alertes et recommandations EcoCampus",
        },
        {
          src: "assets/screenshots/EcoCampus-Mesures.webp",
          title: "Mesures & Export CSV",
          caption: "Mesures — Tableau filtrable avec moyenne mobile, tendance & export CSV",
          alt: "Tableau des mesures EcoCampus",
        },
        {
          src: "assets/screenshots/EcoCampus-Rapport.webp",
          title: "Rapport de situation (PDF)",
          caption: "Rapport PDF — Synthèse imprimable avec alertes et actions prioritaires",
          alt: "Page rapport PDF EcoCampus",
        },
        {
          src: "assets/screenshots/EcoCampus-Dashboard-Full.webp",
          title: "Tableau de bord (Page complète)",
          caption: "Vue Complète Tableau de bord — KPIs, graphiques & menu latéral",
          alt: "Capture pleine page du tableau de bord EcoCampus",
          contain: true,
        },
        {
          src: "assets/screenshots/EcoCampus-Consommation-Full.webp",
          title: "Consommation (Page complète)",
          caption: "Vue Complète Consommation — Synthèse détaillée par ressource",
          alt: "Capture pleine page consommation EcoCampus",
          contain: true,
        },
        {
          src: "assets/screenshots/EcoCampus-Mobile.webp",
          title: "Vue Mobile (390×844)",
          caption: "Mobile — Tableau de bord responsive adapté à un écran 390×844",
          alt: "Capture mobile du tableau de bord EcoCampus",
          mobile: true,
        },
      ],
      miniDesc: "Moteur C99 CSV→JSON & tableau de bord énergétique campus de 7 pages en modules ES.",
      statCategory: "C99 · Web",
    },
  },
  {
    id: "lqitha",
    title: "Lqitha (لقيتها)",
    subtitle: "Bizerte Community Lost & Found Platform",
    eyebrow: "Full-Stack PHP & MySQL Web App · 2026",
    category: "web",
    featured: true,
    tags: ["PHP 8", "MySQL", "PDO", "JavaScript", "Leaflet", "Chart.js", "Bootstrap 5"],
    thumbnail: "assets/screenshots/Lqitha.webp",
    hero: "assets/screenshots/Lqitha.webp",
    image: "assets/screenshots/Lqitha.webp",
    imageAlt: "Lqitha Bizerte lost and found platform hero and smart match interface",
    background: "#14213d",
    foreground: "#faf7f0",
    description:
      "A community lost-and-found web platform for Bizerte built with PHP 8 (PDO & PHTML MVC-style separation), MySQL, Leaflet, and Chart.js, featuring automated Haversine geolocation matching, secret-question ownership verification, live AJAX private chat, and an admin analytics dashboard.",
    problem:
      "Finding lost items or returning found belongings across Bizerte relied on scattered social media posts without structured geolocation, ownership proof, or safe private coordination.",
    solution:
      "A full-stack PHP/MySQL platform pairing PDO prepared statements and transactional locking with SQL Haversine spatial-temporal matching, secret-question claims, live AJAX messaging with private photo sharing and meetup proposals, printable QR posters, and Chart.js administration.",
    highlights: [
      "Automated smart matching engine calculating spatial proximity in SQL via the Haversine formula and date coherence (0–100% match score)",
      "Ownership verification workflow using mandatory found-item photos and secret questions before unlocking contact details",
      "Real-time AJAX private chat (3s polling) with read receipts, private photo serving (chat/photo.php), meetup scheduling, and transactional item-returned confirmation",
      "Interactive Leaflet / OpenStreetMap view of Bizerte with clustered markers, Lost/Found filters, geolocation picker, and printable A4 QR code posters",
      "Live AJAX search & filtering API, cross-tab notification polling, dark mode, hero leaderboard podium, and Chart.js admin analytics & moderation dashboard",
      "Hardened security: CSRF tokens, HttpOnly + SameSite remember-me SHA-256 tokens, IP brute-force rate limiting, MIME fInfo checks, GD EXIF-aware resizing, and .htaccess upload protection",
    ],
    challenges: [
      "Preventing race conditions and double resolution when multiple claims exist on a single post using PDO transactions with SELECT ... FOR UPDATE row locking",
      "Serving private chat photos strictly to the two conversation participants via a gated PHP endpoint while blocking direct access to uploads/chat/",
      "Synchronizing live notification polling across multiple open browser tabs without duplicate alerts using a shared localStorage cursor",
    ],
    result:
      "Built as a DSI2 Web Development Workshop project at ISET Bizerte (2026/2027) and deployed live on InfinityFree with full Docker and GitHub Codespaces support.",
    gallery: [
      {
        src: "assets/screenshots/Lqitha.webp",
        title: "Home Hero & Alerts",
        caption: "Home Hero — Bizerte stats, quick Lost/Found actions & smart match banner",
        alt: "Lqitha home hero and smart match notification banner",
      },
      {
        src: "assets/screenshots/Lqitha-Feed.webp",
        title: "Announcements Feed",
        caption: "Listings Grid — Live AJAX search, Lost/Found toggle & category filters",
        alt: "Lqitha lost and found announcements grid",
      },
      {
        src: "assets/screenshots/Lqitha-Post-Details.webp",
        title: "Post Details",
        caption: "Post Details — Item photos, location map, status & printable QR poster link",
        alt: "Lqitha post details page",
      },
      {
        src: "assets/screenshots/Lqitha-Smart-Match.webp",
        title: "Smart Match & Claim",
        caption: "Smart Match & Claim — Haversine proximity score & secret-question claim review",
        alt: "Lqitha smart matching score and ownership claim interface",
      },
      {
        src: "assets/screenshots/Lqitha-Map.webp",
        title: "Interactive Bizerte Map",
        caption: "Interactive Map — Leaflet OpenStreetMap with clustered markers & Near Me filter",
        alt: "Lqitha interactive Leaflet map of Bizerte",
      },
      {
        src: "assets/screenshots/Lqitha-Chat.webp",
        title: "Private Chat & Meetup",
        caption: "Private Chat — Live messaging, private photos & pinned meetup proposals",
        alt: "Lqitha private chat and meetup scheduling interface",
      },
      {
        src: "assets/screenshots/Lqitha-Leaderboard.webp",
        title: "Heroes Leaderboard",
        caption: "Heroes Podium — Community points, badges & top contributors ranking",
        alt: "Lqitha heroes leaderboard podium",
      },
      {
        src: "assets/screenshots/Lqitha-Login.webp",
        title: "Authentication",
        caption: "Login — Session auth, brute-force protection & 7-day rolling remember-me",
        alt: "Lqitha login page",
      },
      {
        src: "assets/screenshots/Lqitha-Admin-Dashboard.webp",
        title: "Admin Dashboard",
        caption: "Admin Dashboard — KPIs, 6-month activity trends & resolution rate charts",
        alt: "Lqitha admin dashboard with Chart.js KPIs",
      },
      {
        src: "assets/screenshots/Lqitha-Admin-Analytics.webp",
        title: "Admin Analytics & Moderation",
        caption: "Admin Analytics — Category breakdown, active zones & moderation tools",
        alt: "Lqitha admin analytics and category moderation",
      },
      {
        src: "assets/screenshots/Lqitha-Fullpage.webp",
        title: "Full-Page Overview",
        caption: "Full-Page Home — Complete hero, match alerts, search bar & feed layout",
        alt: "Lqitha full-page desktop overview",
        contain: true,
      },
    ],
    liveUrl: "http://lqithabizerte.infinityfreeapp.com/",
    repoUrl: "https://github.com/MohamedAmineBenMasseoud/Lqitha",
    date: "2026-12",
    role: "Full-Stack Developer",
    accent: "#14213d",
    avatar: "LQ",
    statCategory: "PHP · MySQL",
    miniDesc: "PHP 8 / MySQL lost & found network for Bizerte with Haversine matching & live chat.",
    cardTag: "PHP · MySQL · Leaflet",
    fr: {
      subtitle: "Réseau Communautaire d'Objets Perdus & Trouvés de Bizerte",
      eyebrow: "Application Web Full-Stack PHP & MySQL · 2026",
      description:
        "Un réseau communautaire d'objets perdus et trouvés pour les habitants de Bizerte conçu en PHP 8 (PDO & vues PHTML), MySQL, Leaflet et Chart.js, avec rapprochement automatique par formule de Haversine, preuve par question secrète, discussion privée AJAX et tableau de bord administrateur.",
      problem:
        "Retrouver un objet perdu ou restituer un objet trouvé à Bizerte reposait sur des publications dispersées sans géolocalisation structurée, sans vérification de propriété ni messagerie privée sécurisée.",
      solution:
        "Une plateforme PHP/MySQL complète combinant requêtes préparées PDO et verrous transactionnels avec un moteur de correspondance spatio-temporelle (Haversine), des réclamations par question secrète, une messagerie AJAX avec photos privées et rendez-vous, des affiches QR imprimables et des statistiques Chart.js.",
      highlights: [
        "Moteur de correspondance intelligente calculant la distance en SQL via la formule de Haversine et la cohérence des dates (score de 0 à 100 %)",
        "Preuve de propriété par photo obligatoire pour les objets trouvés et question secrète avant partage des coordonnées",
        "Discussion privée en direct (rafraîchissement AJAX 3 s) avec accusés de lecture, photos privées (chat/photo.php), propositions de rendez-vous et confirmation transactionnelle de remise",
        "Carte interactive Leaflet / OpenStreetMap de Bizerte avec marqueurs regroupés, filtres Perdus/Trouvés, « Autour de moi » et affiche A4 imprimable avec QR code",
        "API JSON de recherche et filtrage en direct, notifications temps réel multi-onglets, mode sombre, classement des héros avec podium et tableau de bord admin Chart.js",
        "Sécurité renforcée : jetons CSRF, cookies Remember-Me SHA-256 HttpOnly + SameSite, protection anti force brute par IP, vérification MIME finfo, redimensionnement GD et protection .htaccess",
      ],
      challenges: [
        "Éviter les conflits et doubles résolutions lors de réclamations concurrentes grâce aux transactions PDO et verrous SQL SELECT ... FOR UPDATE",
        "Servir les photos privées des discussions uniquement aux deux participants via un point d'entrée PHP contrôlé tout en bloquant l'accès direct au dossier uploads/chat/",
        "Synchroniser les notifications en direct entre plusieurs onglets ouverts sans doublons grâce à un curseur partagé dans localStorage",
      ],
      result:
        "Réalisé dans le cadre du mini-projet Atelier Développement Web (DSI2 — ISET Bizerte, 2026/2027) et déployé en ligne sur InfinityFree avec prise en charge Docker et GitHub Codespaces.",
      role: "Développeur Full-Stack",
      gallery: [
        {
          src: "assets/screenshots/Lqitha.webp",
          title: "Accueil & Correspondances",
          caption: "Accueil — Compteurs de Bizerte, actions rapides & bandeau de correspondance",
          alt: "Page d'accueil Lqitha avec bandeau de correspondance",
        },
        {
          src: "assets/screenshots/Lqitha-Feed.webp",
          title: "Fil des Annonces",
          caption: "Fil des Annonces — Recherche AJAX en direct, filtres Perdus/Trouvés & catégories",
          alt: "Grille des annonces Lqitha",
        },
        {
          src: "assets/screenshots/Lqitha-Post-Details.webp",
          title: "Détails d'une Annonce",
          caption: "Détails — Photos de l'objet, carte du lieu, statut & affiche QR imprimable",
          alt: "Page de détails d'une annonce Lqitha",
        },
        {
          src: "assets/screenshots/Lqitha-Smart-Match.webp",
          title: "Correspondance & Réclamation",
          caption: "Correspondance Intelligente — Distance Haversine, score en % & question secrète",
          alt: "Interface de correspondance intelligente et réclamation Lqitha",
        },
        {
          src: "assets/screenshots/Lqitha-Map.webp",
          title: "Carte Interactive de Bizerte",
          caption: "Carte Interactive — Leaflet OpenStreetMap avec clusters & filtre Autour de moi",
          alt: "Carte interactive de Bizerte sur Lqitha",
        },
        {
          src: "assets/screenshots/Lqitha-Chat.webp",
          title: "Discussion Privée & Rendez-vous",
          caption: "Discussion Privée — Messagerie en direct, photos privées & rendez-vous épinglé",
          alt: "Messagerie privée et rendez-vous sur Lqitha",
        },
        {
          src: "assets/screenshots/Lqitha-Leaderboard.webp",
          title: "Classement des Héros",
          caption: "Podium des Héros — Points communautaires, badges & classement",
          alt: "Classement des héros sur Lqitha",
        },
        {
          src: "assets/screenshots/Lqitha-Login.webp",
          title: "Connexion",
          caption: "Connexion — Authentification par session, anti force brute & Se souvenir de moi",
          alt: "Page de connexion Lqitha",
        },
        {
          src: "assets/screenshots/Lqitha-Admin-Dashboard.webp",
          title: "Tableau de Bord Admin",
          caption: "Administration — Indicateurs clés, activité sur 6 mois & taux de résolution Chart.js",
          alt: "Tableau de bord administrateur Lqitha",
        },
        {
          src: "assets/screenshots/Lqitha-Admin-Analytics.webp",
          title: "Analytique & Modération",
          caption: "Statistiques Admin — Répartition par catégorie, zones actives & modération",
          alt: "Analytique et modération administrateur Lqitha",
        },
        {
          src: "assets/screenshots/Lqitha-Fullpage.webp",
          title: "Vue Complète de l'Accueil",
          caption: "Vue Complète — Hero, alertes de correspondance, barre de recherche & grille",
          alt: "Capture pleine page de l'accueil Lqitha",
          contain: true,
        },
      ],
      miniDesc: "Réseau PHP 8 / MySQL d'objets perdus à Bizerte avec matching Haversine & chat en direct.",
      statCategory: "PHP · MySQL",
    },
  },
  {
    id: "capaventure-tunisie",
    title: "CapAventure Tunisie",
    subtitle: "Outdoor Equipment & Expedition Pack Rental Platform",
    eyebrow: "Vue 3 E-Commerce SPA · 2026",
    category: "web",
    featured: true,
    tags: ["Vue 3", "Vue Router", "Vite", "CSS3", "LocalStorage"],
    thumbnail: "assets/screenshots/CapAventure-Tunisie.webp",
    hero: "assets/screenshots/CapAventure-Tunisie.webp",
    image: "assets/screenshots/CapAventure-Tunisie.webp",
    imageAlt: "CapAventure Tunisie outdoor equipment and expedition pack rental platform interface",
    background: "#10241b",
    foreground: "#f7f5ef",
    description:
      "A front-end single-page web application for renting outdoor gear and expedition packs across Tunisia (mountain, sea, and Sahara), built with Vue 3 (Options API), Vue Router, and Vite.",
    problem:
      "Outdoor enthusiasts in Tunisia often struggle to browse curated expedition packs, check live equipment stock, and calculate transparent multi-day rental quotes with deposits and club discounts in one place.",
    solution:
      "A responsive dual-mode SPA pairing a tailored desktop storefront with a mobile app-like interface, combining multi-criteria catalog filtering, pack variant selection, live stock tracking, dynamic TND quote calculation, printable booking receipts, and localStorage persistence.",
    highlights: [
      "Adaptive desktop & mobile-first interface with quick search, activity tiles, favorites, and floating mobile navigation dock",
      "Expedition packs catalog (Mountain, Sea, Desert) with keyword search, category & max daily rate filters, promo filter, and multi-criteria sorting",
      "Interactive pack detail view with variant color/thumbnail selector, mandatory size selection, member vs. standard deposit calculation, and tabbed specs",
      "Individual gear catalog featuring live stock badges (In Stock, Low Stock, Temporarily Out of Stock) and quantity controls",
      "Dynamic cart & itemized quote builder in Tunisian Dinars (TND) calculating rental duration, member discount (-10% + waived deposit), damage insurance (+15%), and 19% VAT",
      "Verified customer reviews dashboard with star distribution bars, rating filters, interactive review submission, and print-ready reservation receipts",
    ],
    gallery: [
      {
        src: "assets/screenshots/CapAventure-Tunisie.webp",
        title: "Desktop Home",
        caption: "Desktop Home — Hero banner, trust pillars & popular packs",
        alt: "CapAventure Tunisie desktop homepage showing hero banner and value propositions",
      },
      {
        src: "assets/screenshots/CapAventure-Packs.webp",
        title: "Packs Catalog",
        caption: "Adventure Packs — Search, category chips, price cap & promo filter",
        alt: "CapAventure Tunisie packs catalog with filtering and sorting controls",
      },
      {
        src: "assets/screenshots/CapAventure-Pack-Detail.webp",
        title: "Pack Detail",
        caption: "Pack Detail — Variant swatches, mandatory size & deposit breakdown",
        alt: "CapAventure Tunisie pack detail page with variant selector and tabs",
      },
      {
        src: "assets/screenshots/CapAventure-Equipment.webp",
        title: "Equipment Catalog",
        caption: "Equipment Inventory — Live stock badges & inline quantity controls",
        alt: "CapAventure Tunisie equipment catalog with live stock indicators",
      },
      {
        src: "assets/screenshots/CapAventure-Cart.webp",
        title: "Cart & Quote",
        caption: "Cart & Detailed Quote — Date duration, club -10% & 19% VAT summary",
        alt: "CapAventure Tunisie shopping cart and itemized TND quote builder",
      },
      {
        src: "assets/screenshots/CapAventure-Reviews.webp",
        title: "Customer Reviews",
        caption: "Customer Reviews — Star breakdown, rating filters & review form",
        alt: "CapAventure Tunisie customer reviews page with rating distribution",
      },
      {
        src: "assets/screenshots/CapAventure-Mobile.webp",
        title: "Mobile Home",
        caption: "Mobile Experience — App-style home, activity icons & bottom dock",
        alt: "CapAventure Tunisie mobile home interface with bottom navigation dock",
        mobile: true,
      },
    ],
    liveUrl: "https://mohamedaminebenmasseoud.github.io/capaventure-tunisie/#/",
    repoUrl: "https://github.com/MohamedAmineBenMasseoud/capaventure-tunisie",
    date: "2026-12",
    accent: "#10241b",
    avatar: "CA",
    statCategory: "Vue 3 SPA",
    miniDesc: "Vue 3 outdoor rental platform with packs, live gear stock & TND quote builder.",
    cardTag: "Vue 3 · Router · Vite",
    fr: {
      subtitle: "Plateforme de Location de Matériel & Packs d'Expédition",
      eyebrow: "SPA E-Commerce Vue 3 · 2026",
      description:
        "Une application web front-end monopage de location de matériel de plein air et de packs d'expédition en Tunisie (montagne, mer et Sahara), développée avec Vue 3 (Options API), Vue Router et Vite.",
      problem:
        "Les passionnés de plein air en Tunisie manquent souvent d'une plateforme unifiée pour explorer des packs d'expédition adaptés, vérifier la disponibilité du matériel en direct et estimer leurs devis multi-jours avec caution et réduction club.",
      solution:
        "Une SPA responsive combinant une vitrine desktop soignée et une expérience mobile façon application, intégrant filtrage multicritères, sélection de variantes, suivi des stocks en direct, devis dynamique en dinars tunisiens (DT), reçu imprimable et persistance localStorage.",
      highlights: [
        "Accueil adaptatif desktop & mobile avec recherche rapide, tuiles d'activités, favoris locaux et barre de navigation flottante",
        "Catalogue de packs d'aventure (Montagne, Mer, Désert) filtrable par mot-clé, catégorie, tarif max/jour, promotions et tri multicritères",
        "Fiche pack détaillée avec sélection de variante (miniatures & pastilles couleur), taille obligatoire, calcul de caution membre/standard et onglets",
        "Catalogue d'équipement individuel avec indicateurs de stock en direct (En stock, Stock faible, Rupture temporaire) et ajustement des quantités",
        "Panier & devis détaillé en DT calculant la durée selon les dates, la réduction carte membre (-10 % + caution offerte), l'assurance casse (+15 %) et la TVA (19 %)",
        "Espace avis clients avec moyenne globale, répartition par étoiles, filtrage par note, formulaire d'ajout et reçu de réservation imprimable",
      ],
      gallery: [
        {
          src: "assets/screenshots/CapAventure-Tunisie.webp",
          title: "Accueil Desktop",
          caption: "Accueil Desktop — Bannière hero, piliers de confiance & packs populaires",
          alt: "Page d'accueil desktop CapAventure Tunisie",
        },
        {
          src: "assets/screenshots/CapAventure-Packs.webp",
          title: "Catalogue Packs",
          caption: "Packs d'aventure — Recherche, catégories, plafond tarifaire & promos",
          alt: "Catalogue des packs CapAventure Tunisie avec filtres et tri",
        },
        {
          src: "assets/screenshots/CapAventure-Pack-Detail.webp",
          title: "Détail d'un Pack",
          caption: "Détail Pack — Pastilles variantes, taille obligatoire & caution membre",
          alt: "Page détail d'un pack CapAventure Tunisie",
        },
        {
          src: "assets/screenshots/CapAventure-Equipment.webp",
          title: "Catalogue Matériel",
          caption: "Catalogue Matériel — Suivi de stock en direct & sélecteurs de quantité",
          alt: "Catalogue d'équipement CapAventure Tunisie avec statuts de stock",
        },
        {
          src: "assets/screenshots/CapAventure-Cart.webp",
          title: "Panier & Devis",
          caption: "Panier & Devis — Durée par dates, remise club -10 % & TVA 19 %",
          alt: "Panier et devis détaillé en dinars tunisiens CapAventure Tunisie",
        },
        {
          src: "assets/screenshots/CapAventure-Reviews.webp",
          title: "Avis Clients",
          caption: "Avis Clients — Répartition par étoiles, filtres & formulaire d'avis",
          alt: "Page des avis clients CapAventure Tunisie",
        },
        {
          src: "assets/screenshots/CapAventure-Mobile.webp",
          title: "Accueil Mobile",
          caption: "Vue Mobile — Interface façon app, icônes d'activités & dock flottant",
          alt: "Interface mobile CapAventure Tunisie avec barre de navigation flottante",
          mobile: true,
        },
      ],
      miniDesc: "Plateforme Vue 3 de location outdoor avec packs, stock en direct & devis DT.",
      statCategory: "SPA Vue 3",
    },
  },
  {
    id: "stageconnect",
    title: "StageConnect ISET",
    subtitle: "Internship Management Platform Prototype",
    eyebrow: "Web Application Prototype · 2026",
    category: "web",
    featured: true,
    tags: ["HTML5", "CSS3", "JavaScript", "LocalStorage", "Chart.js", "Google Apps Script"],
    thumbnail: "assets/screenshots/StageConnect-ISET.webp",
    hero: "assets/screenshots/StageConnect-ISET.webp",
    image: "assets/screenshots/StageConnect-ISET.webp",
    imageAlt: "StageConnect ISET internship management prototype interface",
    background: "#121316",
    foreground: "#fbfbfa",
    description:
      "A static internship management platform prototype for ISET Djerba students and partner companies, featuring internship search, simulated dashboards, and Google Sheets integration.",
    problem:
      "Students frequently face fragmented channels when seeking internships, while companies and academic coordinators need a centralized prototype to review applications, student opinions, and department statistics.",
    solution:
      "A lightweight, fully client-side platform built with vanilla web technologies, combining localStorage state persistence, Google Sheets reviews via Google Apps Script, and Chart.js analytics.",
    highlights: [
      "Internship search with live multi-criteria filtering by department, level, duration, and keyword",
      "Interactive student and company dashboard simulations with application tracking",
      "Public student review system connected to Google Sheets via Google Apps Script Web App",
      "Analytics dashboards featuring interactive statistical charts powered by Chart.js",
      "Simulated messaging interface and print-ready PDF internship report templates",
    ],
    liveUrl: "https://mohamedaminebenmasseoud.github.io/StageConnect-ISET/",
    repoUrl: "https://github.com/mohamedaminebenmasseoud/StageConnect-ISET",
    date: "2026-05",
    accent: "#0e0e0e",
    avatar: "SC",
    statCategory: "Web App",
    miniDesc: "Static prototype with simulated dashboards and Google Sheets API.",
    cardTag: "JS · Sheets · Chart.js",
    fr: {
      subtitle: "Prototype de Plateforme de Gestion des Stages",
      eyebrow: "Prototype d'Application Web · 2026",
      description:
        "Un prototype statique de plateforme de gestion des stages pour les étudiants et entreprises partenaires de l'ISET Djerba, avec recherche d'offres, tableaux de bord simulés et intégration Google Sheets.",
      problem:
        "Les étudiants font souvent face à des canaux dispersés pour trouver un stage, tandis que les entreprises et coordinateurs pédagogiques ont besoin d'un prototype centralisé pour consulter les candidatures, avis et statistiques de département.",
      solution:
        "Une plateforme légère 100% côté client conçue avec les technologies web standards, combinant persistance localStorage, avis étudiants reliés à Google Sheets via Google Apps Script et tableaux de bord analytiques Chart.js.",
      highlights: [
        "Recherche de stages avec filtrage multicritères en direct par département, niveau, durée et mot-clé",
        "Simulations interactives d'espaces étudiant et entreprise avec suivi des candidatures",
        "Système d'avis étudiants public connecté à Google Sheets via une Web App Google Apps Script",
        "Tableaux de bord analytiques avec visualisations statistiques interactives propulsées par Chart.js",
        "Interface de messagerie simulée et modèles d'attestations et rapports de stage prêts à l'impression",
      ],
      miniDesc: "Prototype statique avec tableaux de bord simulés et API Google Sheets.",
      statCategory: "App Web",
    },
  },
  {
    id: "enactus-iset",
    title: "Enactus ISET Djerba",
    subtitle: "Future Makers — Chapter Showcase Platform",
    eyebrow: "Social Impact Platform · 2026",
    category: "web",
    featured: true,
    tags: ["HTML5", "CSS3", "JavaScript", "UI/UX", "Social Impact"],
    thumbnail: "assets/screenshots/enactusIsetDjerba.webp",
    hero: "assets/screenshots/enactusIsetDjerba.webp",
    image: "assets/screenshots/enactusIsetDjerba.webp",
    imageAlt: "Enactus ISET Djerba chapter showcase website",
    background: "#0d0e10",
    foreground: "#eceae4",
    description:
      "The official one-page showcase website for the Enactus ISET Djerba chapter, highlighting student-led social entrepreneurship projects, team members, and community initiatives.",
    problem:
      "Enactus ISET Djerba required an engaging, accessible web showcase to present social impact projects, introduce team members, and share workshop announcements.",
    solution:
      "A high-performance single-page website built with vanilla HTML5, CSS3, and JavaScript, featuring interactive before/after project sliders and animated team cards.",
    highlights: [
      "Hero section with background video integration and responsive call-to-actions",
      "Interactive before-and-after comparison sliders showcasing sustainable community projects",
      "Custom two-face team member cards with animated CSS clip-path reveal effects",
      "Accessible zero-dependency single-page architecture built with vanilla web technologies",
    ],
    gallery: [
      {
        src: "assets/screenshots/enactusIsetDjerba.webp",
        title: "Desktop Hero",
        caption: "Hero Section — 'We Build Digital' headline, Djerba origami graphic & global Enactus impact stats",
        alt: "Enactus ISET Djerba hero section on desktop",
      },
      {
        src: "assets/screenshots/Enactus-About.webp",
        title: "Who We Are",
        caption: "About Section — Chapter mission & three core pillars (Student-Led, Global Network, Measurable Impact)",
        alt: "Enactus ISET Djerba Who We Are section",
      },
      {
        src: "assets/screenshots/Enactus-Mission.webp",
        title: "Our Mission",
        caption: "Mission Pillars — Innovation, Entrepreneurship & Social Impact cards",
        alt: "Enactus ISET Djerba Our Mission section",
      },
      {
        src: "assets/screenshots/Enactus-Team.webp",
        title: "Team Flip Cards",
        caption: "Our Team — Interactive two-face chapter leadership cards with hover bio reveal",
        alt: "Enactus ISET Djerba team cards with interactive bio reveal",
      },
      {
        src: "assets/screenshots/Enactus-Projects-Slider.webp",
        title: "Projects & Comparison Slider",
        caption: "Our Projects — Hydrobloom bio water filter with interactive before/after comparison slider",
        alt: "Enactus ISET Djerba Hydrobloom project and before/after slider",
      },
      {
        src: "assets/screenshots/Enactus-Educare.webp",
        title: "Educare+ & Join Us",
        caption: "Educare+ Showcase — Sustainable digital education project transitioning to recruitment CTA",
        alt: "Enactus ISET Djerba Educare+ project section",
      },
      {
        src: "assets/screenshots/Enactus-Contact-Footer.webp",
        title: "Recruitment & Footer",
        caption: "Join Us & Footer — Chapter recruitment banner, Apply CTA & social channels",
        alt: "Enactus ISET Djerba recruitment card and footer",
      },
      {
        src: "assets/screenshots/Enactus-Mobile.webp",
        title: "Mobile Home (390×844)",
        caption: "Mobile Experience — Responsive hero, hamburger navigation & stacked CTAs",
        alt: "Enactus ISET Djerba mobile homepage screenshot",
        mobile: true,
      },
    ],
    liveUrl: "https://enactus-alt.github.io/Enactus-ISET-JB-/#home",
    repoUrl: "https://github.com/enactus-alt/Enactus-ISET-JB-",
    date: "2026-03",
    accent: "#0e0e0e",
    avatar: "EI",
    statCategory: "Community",
    miniDesc: "Showcase platform with video hero, comparison sliders, and team cards.",
    cardTag: "Vanilla JS · Video · UI",
    fr: {
      subtitle: "Future Makers — Vitrine Officielle du Chapter",
      eyebrow: "Plateforme d'Impact Social · 2026",
      description:
        "Le site vitrine officiel d'une page du chapter Enactus ISET Djerba, mettant en valeur les projets d'entrepreneuriat social menés par les étudiants, les membres de l'équipe et les initiatives communautaires.",
      problem:
        "Enactus ISET Djerba avait besoin d'une vitrine web engageante et accessible pour présenter ses projets à impact social, présenter les membres de l'équipe et diffuser les annonces d'ateliers.",
      solution:
        "Un site web one-page haute performance conçu en HTML5, CSS3 et JavaScript vanilla, avec des curseurs interactifs avant/après et des cartes d'équipe animées.",
      highlights: [
        "Section hero avec intégration vidéo en arrière-plan et boutons d'action responsives",
        "Curseurs de comparaison avant/après interactifs présentant les projets durables",
        "Cartes de membres d'équipe recto-verso personnalisées avec effets de révélation CSS clip-path",
        "Architecture one-page accessible et sans dépendance externe conçue en technologies web natives",
      ],
      gallery: [
        {
          src: "assets/screenshots/enactusIsetDjerba.webp",
          title: "Hero Desktop",
          caption: "Section Hero — Titre « We Build Digital », palmier origami de Djerba & chiffres clés Enactus",
          alt: "Section hero du site Enactus ISET Djerba",
        },
        {
          src: "assets/screenshots/Enactus-About.webp",
          title: "À Propos (Who We Are)",
          caption: "Qui Sommes-Nous — Présentation du chapter et des trois piliers d'engagement",
          alt: "Section Qui Sommes-Nous d'Enactus ISET Djerba",
        },
        {
          src: "assets/screenshots/Enactus-Mission.webp",
          title: "Notre Mission",
          caption: "Notre Mission — Cartes Innovation, Entrepreneuriat & Impact Social",
          alt: "Section Notre Mission d'Enactus ISET Djerba",
        },
        {
          src: "assets/screenshots/Enactus-Team.webp",
          title: "Cartes Équipe Interactives",
          caption: "Notre Équipe — Cartes recto-verso avec révélation animée de la biographie au survol",
          alt: "Cartes d'équipe interactives Enactus ISET Djerba",
        },
        {
          src: "assets/screenshots/Enactus-Projects-Slider.webp",
          title: "Projets & Slider Avant/Après",
          caption: "Nos Projets — Hydrobloom et son curseur comparatif interactif avant/après",
          alt: "Projet Hydrobloom et curseur comparatif avant/après",
        },
        {
          src: "assets/screenshots/Enactus-Educare.webp",
          title: "Educare+ & Recrutement",
          caption: "Projet Educare+ — Éducation numérique durable et appel à candidatures",
          alt: "Section projet Educare+ d'Enactus ISET Djerba",
        },
        {
          src: "assets/screenshots/Enactus-Contact-Footer.webp",
          title: "Recrutement & Pied de Page",
          caption: "Rejoignez-nous & Footer — Carte de recrutement, bouton Apply Now & réseaux sociaux",
          alt: "Section recrutement et pied de page Enactus ISET Djerba",
        },
        {
          src: "assets/screenshots/Enactus-Mobile.webp",
          title: "Accueil Mobile (390×844)",
          caption: "Vue Mobile — Hero responsive, menu hamburger & boutons empilés",
          alt: "Capture mobile du site Enactus ISET Djerba",
          mobile: true,
        },
      ],
      miniDesc: "Vitrine associative avec hero vidéo, sliders comparatifs et cartes d'équipe.",
      statCategory: "Communauté",
    },
  },
  {
    id: "particle-heart",
    title: "Hand Tracking + 3D Particle System (Pro)",
    subtitle: "Hand Tracking & 3D Particle System",
    eyebrow: "Vision & 3D WebGL · 2026",
    category: "interactive",
    featured: true,
    tags: ["Three.js", "MediaPipe", "WebGL", "JavaScript"],
    thumbnail: "assets/screenshots/Particle-Heart.webp",
    hero: "assets/screenshots/Particle-Heart.webp",
    image: "assets/screenshots/Particle-Heart.webp",
    imageAlt: "MediaPipe Hands 3D particle simulation in Three.js",
    background: "#190b10",
    foreground: "#fff0f3",
    description:
      "A single-file browser experience that uses MediaPipe Hands for real-time webcam hand tracking and Three.js for an interactive 3D particle simulation.",
    problem:
      "Creating touchless, real-time 3D interaction in standard web browsers requires coordinating webcam computer vision with GPU-accelerated graphics without external hardware.",
    solution:
      "A single-file web application combining MediaPipe Hands 21-point tracking with Three.js to render ~18,000 particles that morph and react dynamically to finger gestures.",
    highlights: [
      "Real-time 21-point hand tracking with MediaPipe Hands via webcam",
      "3D particle system of ~18,000 points rendered with Three.js and additive blending",
      "Finger gesture recognition driving shape morphing between heart, 3D star, and smooth sphere",
      "Touchless swirl, rotation, and particle scaling influenced by fingertip position and depth",
    ],
    cameraNotice:
      "A camera permission is requested in your browser for real-time local hand tracking. No video stream, photos, or biometric data are ever recorded or transmitted outside your device.",
    liveUrl: "https://mohamedaminebenmasseoud.github.io/Particle-Heart/",
    repoUrl: "https://github.com/mohamedaminebenmasseoud/Particle-Heart",
    date: "2026-07",
    accent: "#0e0e0e",
    avatar: "PH",
    statCategory: "Vision · 3D",
    miniDesc: "18,000 WebGL particles morphing via MediaPipe hand tracking.",
    cardTag: "MediaPipe · Three.js",
    fr: {
      subtitle: "Suivi Gestuel & Système de Particules 3D",
      eyebrow: "Vision & 3D WebGL · 2026",
      description:
        "Une expérience de navigation autonome utilisant MediaPipe Hands pour le suivi des mains par webcam en temps réel et Three.js pour une simulation de particules 3D interactive.",
      problem:
        "Créer une interaction 3D fluide et sans contact dans un navigateur web standard exige de synchroniser la vision par ordinateur et les graphismes accélérés par le GPU sans matériel externe.",
      solution:
        "Une application web monofichier combinant le suivi à 21 points MediaPipe Hands avec Three.js pour animer ~18 000 particules qui se métamorphosent et réagissent dynamiquement aux mouvements des doigts.",
      highlights: [
        "Suivi des mains à 21 points de repère en temps réel avec MediaPipe Hands via webcam",
        "Système de ~18 000 particules 3D rendu avec Three.js et mélange additif de couleurs",
        "Reconnaissance gestuelle des doigts déclenchant la métamorphose en cœur, étoile 3D et sphère",
        "Tourbillon, rotation et mise à l'échelle des particules sans contact selon la position et la profondeur de l'index",
      ],
      miniDesc: "18 000 particules WebGL métamorphosées par suivi gestuel MediaPipe.",
      statCategory: "Vision · 3D",
    },
  },
  {
    id: "gesture-puzzle",
    title: "Gesture Puzzle: Studio Edition Premium",
    subtitle: "Webcam Motion-Controlled Jigsaw Puzzle",
    eyebrow: "Vision Motion Game · 2026",
    category: "interactive",
    featured: false,
    tags: ["JavaScript", "HTML5 Canvas", "MediaPipe", "Web Audio API"],
    thumbnail: "assets/screenshots/Gesture-Puzzle.webp",
    hero: "assets/screenshots/Gesture-Puzzle.webp",
    image: "assets/screenshots/Gesture-Puzzle.webp",
    imageAlt: "Motion-controlled webcam jigsaw puzzle interface",
    background: "#0c131d",
    foreground: "#f0f6fc",
    description:
      "A browser-based motion game that captures a photo from your webcam using a dual-hand frame, slices it into a 3×3 jigsaw puzzle, and lets you solve it via pinch-and-drag gestures.",
    problem:
      "Translating camera-based hand tracking into precise puzzle-piece manipulation in a web browser requires reliable gesture recognition, custom jigsaw path generation, and real-time canvas rendering.",
    solution:
      "A single-file HTML5 Canvas game utilizing MediaPipe Hands for two-handed frame capture and single-hand pinch detection to pick up, move, and snap jigsaw pieces into place.",
    highlights: [
      "Two-handed frame detection mode to capture and slice live webcam photos into 3×3 puzzles",
      "Custom bezier-curve jigsaw piece generation rendered directly onto HTML5 Canvas",
      "Real-time pinch-and-drag gesture detection calculated from thumb-to-index distance",
      "Integrated sound effects using the Web Audio API and client-side win detection",
    ],
    cameraNotice:
      "A camera permission is requested in your browser for real-time local hand tracking. No video stream, photos, or biometric data are ever recorded or transmitted outside your device.",
    liveUrl: "https://mohamedaminebenmasseoud.github.io/Gesture-Puzzle/",
    repoUrl: "https://github.com/mohamedaminebenmasseoud/Gesture-Puzzle",
    date: "2026-09",
    accent: "#0e0e0e",
    avatar: "GP",
    statCategory: "Vision Game",
    miniDesc: "Webcam snapshot sliced into interactive canvas jigsaw puzzle.",
    cardTag: "Canvas · MediaPipe · Audio",
    fr: {
      subtitle: "Puzzle Contrôlé par Mouvements Webcam",
      eyebrow: "Jeu de Vision par Mouvements · 2026",
      description:
        "Un jeu par capture de mouvements dans le navigateur qui prend une photo via votre webcam avec un cadre à deux mains, la découpe en puzzle 3×3 et vous permet de le résoudre par pincement et glissement.",
      problem:
        "Transformer le suivi des mains par caméra en manipulation précise de pièces de puzzle dans un navigateur requiert une reconnaissance gestuelle fiable, la génération de courbes de découpe et un rendu canvas temps réel.",
      solution:
        "Un jeu HTML5 Canvas autonome utilisant MediaPipe Hands pour la capture photo à deux mains et la détection du pincement pour saisir, déplacer et enclencher les pièces.",
      highlights: [
        "Mode de détection de cadre à deux mains pour capturer et découper des photos webcam en puzzles 3×3",
        "Génération personnalisée de pièces de puzzle à courbes de Bézier rendues sur HTML5 Canvas",
        "Détection en temps réel du geste de pincement-glisser calculée d'après l'écart pouce-index",
        "Effets sonores intégrés avec l'API Web Audio et détection de victoire côté client",
      ],
      miniDesc: "Instantané webcam découpé en puzzle interactif sur HTML5 Canvas.",
      statCategory: "Jeu Vision",
    },
  },
  {
    id: "my-plot-twist",
    title: "SYZ — My Plot Twist",
    subtitle: "Interactive Branching Narrative Experience",
    eyebrow: "Interactive Storytelling · 2026",
    category: "web",
    featured: false,
    tags: ["JavaScript", "HTML5", "CSS3", "Audio", "UI/UX"],
    thumbnail: "assets/screenshots/My-Plot-Twist-by-SYZ.webp",
    hero: "assets/screenshots/My-Plot-Twist-by-SYZ.webp",
    image: "assets/screenshots/My-Plot-Twist-by-SYZ.webp",
    imageAlt: "SYZ My Plot Twist branching narrative interface",
    background: "#160f14",
    foreground: "#fff5f7",
    description:
      "An interactive choose-your-own-adventure storytelling experience with dynamic branching narrative trees and browser state saving.",
    problem:
      "Creating interactive digital literature requires maintaining reader choices, chapter progress, and ambient atmosphere across reading sessions.",
    solution:
      "A web-based storytelling platform featuring multiple narrative branching paths, choice-driven progression, atmospheric background audio, and localStorage state persistence.",
    highlights: [
      "Branching decision tree engine with multiple narrative arcs and endings",
      "Local storage state preservation for seamless reading resumption",
      "Ambient background audio and tactile typographic feedback",
      "Responsive layout optimized for both desktop and mobile reading",
    ],
    liveUrl: "https://mohamedaminebenmasseoud.github.io/My-Plot-Twist-by-SYZ/",
    repoUrl: "https://github.com/mohamedaminebenmasseoud/My-Plot-Twist-by-SYZ",
    date: "2026-08",
    accent: "#0e0e0e",
    avatar: "PT",
    statCategory: "Interactive",
    miniDesc: "Branching narrative engine with local state preservation.",
    cardTag: "Interactive Fiction",
    fr: {
      subtitle: "Expérience Narrative Interactive à Choix Multiples",
      eyebrow: "Récit Interactif · 2026",
      description:
        "Une expérience littéraire interactive où vous êtes le héros, dotée d'arbres narratifs à embranchements dynamiques et d'une sauvegarde automatique dans le navigateur.",
      problem:
        "Créer une fiction interactive moderne nécessite de préserver les choix du lecteur, sa progression dans les chapitres et une atmosphère immersive au fil des sessions de lecture.",
      solution:
        "Une plateforme narrative web proposant plusieurs embranchements, une progression guidée par les choix du lecteur, une ambiance sonore immersive et la persistance de l'état via localStorage.",
      highlights: [
        "Moteur d'arbre décisionnel à embranchements avec plusieurs arcs narratifs et fins alternatives",
        "Sauvegarde locale de la progression pour reprendre sa lecture à tout moment",
        "Ambiance sonore immersive et retours typographiques soignés",
        "Mise en page responsive optimisée pour la lecture sur grand écran et smartphone",
      ],
      miniDesc: "Moteur de récit interactif à embranchements avec sauvegarde locale.",
      statCategory: "Interactif",
    },
  },
];

// ──────────────────────────────────────────────
//  Additional Projects (Text-only showcase)
// ──────────────────────────────────────────────
const MORE_PROJECTS = [
  {
    id: "djerba-budget",
    title: "Djerba Budget",
    category: "personal",
    badge: "Personal Project",
    description:
      "Personal web app for budget management (expenses, history, savings goals), responsive design, and local data saving.",
    tags: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    fr: {
      badge: "Projet Personnel",
      description:
        "Application web personnelle de gestion budgétaire (dépenses, historique, objectifs d'épargne), design responsive et sauvegarde locale des données.",
    },
  },
];

/**
 * Returns a project object with localized fields merged in based on the active language.
 * @param {Object} project - The project definition from PROJECTS or MORE_PROJECTS
 * @param {string} [lang] - Language code ('en' or 'fr'); defaults to current document or storage language
 * @returns {Object} Localized project shallow copy
 */
function getLocalizedProject(project, lang) {
  if (!project) return project;
  const currentLang =
    lang ||
    (typeof window !== "undefined" && typeof window.bmsGetLanguage === "function"
      ? window.bmsGetLanguage()
      : (typeof document !== "undefined" && document.documentElement.lang) || "en");

  if (currentLang === "fr" && project.fr) {
    return {
      ...project,
      ...project.fr,
    };
  }
  return project;
}

// Make available to both ES-module and classic script contexts
if (typeof window !== "undefined") {
  window.bmsLocalizeProject = getLocalizedProject;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { PROJECTS, MORE_PROJECTS, getLocalizedProject };
}
