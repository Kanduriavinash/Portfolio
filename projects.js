(() => {
  const CATEGORY_META = {
    "AI & Vision": { icon: "bx-brain" },
    "Full-Stack": { icon: "bx-layer" },
    "Web & Tools": { icon: "bx-globe" },
    "Desktop": { icon: "bx-desktop" },
    "Mini-Apps": { icon: "bx-grid-alt" },
    "DSA & Practice": { icon: "bx-code-curly" },
    "Hackathons": { icon: "bx-trophy" }
  };

  const TIERS = [
    {
      id: "featured",
      title: "Featured Builds",
      icon: "bx-rocket",
      subtitle: "Flagship AI, full-stack, browser-local, and desktop engineering projects."
    },
    {
      id: "apps",
      title: "Web & Full-Stack Apps",
      icon: "bx-window-alt",
      subtitle: "Interactive web applications, storefronts, trackers, and OOP builds."
    },
    {
      id: "practice",
      title: "Mini-Apps, Internships & Learning",
      icon: "bx-book-open",
      subtitle: "SaiKet Systems & ShadowFox internship work, API demos, DSA practice, and early milestones."
    }
  ];

  // Grounded strictly in public repositories under github.com/Kanduriavinash
  const PROJECTS = [
    // --- Tier 1: Featured Builds (12) ---
    {
      title: "anything2anything (A2A)",
      subtitle: "Zero-Upload Browser Tool Suite",
      tier: "featured",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2026",
      description:
        "551 free, browser-local tools across 12 categories (images, PDF, data, dev, audio/video, security, business & more) inside a Cyber Terminal Workbench UI — zero server uploads.",
      tech: ["TypeScript", "React 19", "Vite 8", "Tailwind CSS"],
      repo: "https://github.com/Kanduriavinash/anything2anything",
      live: "https://anything2anything-eight.vercel.app/",
      liveLabel: "Live Workbench"
    },
    {
      title: "DevMind",
      subtitle: "Agentic AI Self-Healing Engine",
      tier: "featured",
      category: "AI & Vision",
      categories: ["AI & Vision"],
      year: "2026",
      description:
        "Autonomous software debugging and patch engine combining text analytics, Hybrid RAG (BM25 + dense cosine + RRF), ReAct loops, non-root Docker sandboxes, and a human review gate.",
      tech: ["Python 3.12", "Hybrid RAG", "ReAct", "Docker", "Streamlit"],
      repo: "https://github.com/Kanduriavinash/Devmind",
      note: "Local / Docker"
    },
    {
      title: "SmartPrint",
      subtitle: "QR-to-Print Xerox Shop Automation",
      tier: "featured",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      description:
        "Self-hosted print-shop workflow with zero customer login, multi-machine support, real Windows printer dispatch, UPI QR checkout, WebSocket owner dashboard, and auto-cleanup.",
      tech: ["Python 3.12", "FastAPI", "React 18", "WebSockets", "SQLite"],
      repo: "https://github.com/Kanduriavinash/SmartPrint",
      note: "Self-hosted LAN"
    },
    {
      title: "UNWRITTEN",
      subtitle: "Campus Connection Sanctuary PWA",
      tier: "featured",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      description:
        "Installable zero-app-store PWA for college students built with privacy-first campus gating, verified badges, real-time notifications, 9-set analytics dashboard, and a celestial UI.",
      tech: ["React 19", "TypeScript", "Vite 6", "Supabase", "PWA"],
      repo: "https://github.com/Kanduriavinash/UNWRITTEN",
      live: "https://unwritten-campus.vercel.app",
      liveLabel: "Live App"
    },
    {
      title: "Assistive Vision Platform (AVP)",
      subtitle: "Multimodal Edge-AI Navigator",
      tier: "featured",
      category: "AI & Vision",
      categories: ["AI & Vision"],
      year: "2026",
      description:
        "Local-first navigation assistant for visually impaired users fusing YOLOv8 object detection, Depth Anything V2 monocular depth, OCR, BLIP VQA, and spoken alerts with mobile camera streaming.",
      tech: ["Python", "YOLOv8", "Depth Anything V2", "OCR", "BLIP"],
      repo: "https://github.com/Kanduriavinash/Assistive-vision-model",
      note: "Local Edge-AI"
    },
    {
      title: "WorkHive",
      subtitle: "Job Portal & Recruitment System",
      tier: "featured",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      description:
        "Role-based full-stack recruitment platform connecting job seekers and recruiters with candidate profiles, resume uploads, job applications, Docker deployment, and an Android app wrapper.",
      tech: ["Java 21", "Spring Boot", "Spring Security", "JPA", "Thymeleaf", "MySQL"],
      repo: "https://github.com/Kanduriavinash/workhive",
      live: "https://workhive1.onrender.com/",
      liveLabel: "Live Demo",
      extraUrl: "https://median.co/share/pwmaarr#apk",
      extraLabel: "Android APK"
    },
    {
      title: "NyayaOS",
      subtitle: "Agentic LegalTech MCP Platform",
      tier: "featured",
      category: "AI & Vision",
      categories: ["AI & Vision", "Hackathons"],
      year: "2026",
      description:
        "Hackathon build orchestrating citizens, lawyers, judges, registries, and admins through 5 role portals and 8 specialized NitroStack Model Context Protocol (MCP) servers.",
      tech: ["Next.js 15", "TypeScript", "MCP / NitroStack", "Prisma", "SQLite"],
      repo: "https://github.com/Kanduriavinash/NyayaOS",
      note: "Hackathon"
    },
    {
      title: "PeerShare (Peer2Peer)",
      subtitle: "Browser-to-Browser File Transfer",
      tier: "featured",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2026",
      description:
        "Direct WebRTC mesh file sharing for up to 5 members using temporary room codes, lightweight signaling, and SHA-256 integrity checks — no central file storage.",
      tech: ["React", "TypeScript", "WebRTC", "Node.js", "Vite"],
      repo: "https://github.com/Kanduriavinash/Peer2Peer",
      live: "https://kanduriavinash.github.io/Peer2Peer/",
      liveLabel: "Live Demo"
    },
    {
      title: "PhantomAI",
      subtitle: "Gesture-Controlled AI Camouflage",
      tier: "featured",
      category: "AI & Vision",
      categories: ["AI & Vision"],
      year: "2026",
      stars: 1,
      description:
        "Real-time webcam computer vision app using body segmentation and hand landmark tracking to switch between Normal, Camouflage, Ghost, and Freeze effects with PiP comparison.",
      tech: ["Python 3.12", "OpenCV", "MediaPipe"],
      repo: "https://github.com/Kanduriavinash/PhantomAI",
      note: "Webcam app"
    },
    {
      title: "MyBrowser",
      subtitle: "Custom Desktop Browser (v1.1.0)",
      tier: "featured",
      category: "Desktop",
      categories: ["Desktop"],
      year: "2026",
      stars: 1,
      description:
        "Fast, privacy-focused Windows desktop browser built with Electron featuring an ad blocker, Dark/Sepia/Light Reader Mode, Find in Page, downloads handling, and custom New Tab.",
      tech: ["Electron", "JavaScript", "HTML", "CSS"],
      repo: "https://github.com/Kanduriavinash/mybrowser",
      live: "https://github.com/Kanduriavinash/mybrowser/releases/latest",
      liveLabel: "Download v1.1.0"
    },
    {
      title: "Retail Inventory System (RIMS)",
      subtitle: "Warehouse & Order DBMS Project",
      tier: "featured",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      description:
        "Flask + SQLAlchemy retail and inventory management platform covering products, categories, multi-warehouse stock allocation, carts, orders, deliveries, auth, and CSRF protection.",
      tech: ["Python", "Flask", "SQLAlchemy", "PostgreSQL", "SQLite"],
      repo: "https://github.com/Kanduriavinash/dbms-project-",
      note: "Self-hosted"
    },
    {
      title: "Cricket Scorer Pro",
      subtitle: "Live Ball-by-Ball Scorebook",
      tier: "featured",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2026",
      stars: 1,
      description:
        "Digital cricket scoring app for local matches and tournaments with toss simulation, wicket tracking, full scorecards, timelines, auto-save resume, match history, and print/PDF export.",
      tech: ["JavaScript", "HTML5", "CSS3", "LocalStorage"],
      repo: "https://github.com/Kanduriavinash/cricket-scorer-pro",
      live: "https://kanduriavinash.github.io/cricket-scorer-pro/",
      liveLabel: "Live Demo"
    },

    // --- Tier 2: Web & Full-Stack Apps (4) ---
    {
      title: "Chronicle",
      subtitle: "Personal Story-Writing Platform",
      tier: "apps",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      stars: 1,
      description:
        "Distraction-free writing studio with rich-text editing, searchable story library, writing analytics & heatmaps, streaks, goals, prompts, ambient soundscapes, themes, and export.",
      tech: ["Node.js", "Express", "JavaScript", "HTML5", "CSS3"],
      repo: "https://github.com/Kanduriavinash/chronicle",
      note: "Local server"
    },
    {
      title: "Grinding Till We Get a Job",
      subtitle: "Group Upskilling Dashboard",
      tier: "apps",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2026",
      description:
        "Static collaborative dashboard for a 5-member study group tracking 228 DSA problems, weekly projects, and parallel upskilling tracks with Light/Dark mode and GitHub sync.",
      tech: ["TypeScript", "React", "Vite", "CSS"],
      repo: "https://github.com/Kanduriavinash/griding-till-we-get-a-job",
      live: "https://kanduriavinash.github.io/griding-till-we-get-a-job/",
      liveLabel: "Live Demo"
    },
    {
      title: "QuickCart",
      subtitle: "E-Commerce Storefront",
      tier: "apps",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2025",
      stars: 1,
      description:
        "Responsive frontend e-commerce site featuring an animated landing experience, multi-category product catalog (smartphones, TVs, watches, footwear, laptops), search, cart, and checkout.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/QuickCart",
      live: "https://kanduriavinash.github.io/QuickCart/",
      liveLabel: "Live Demo"
    },
    {
      title: "Java Job Search Platform",
      subtitle: "OOP Domain Architecture",
      tier: "apps",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2025",
      description:
        "Console-oriented recruitment platform modeling core entities — authentication, job seekers, employers, job postings, skills, and applications — using Java object-oriented design.",
      tech: ["Java", "OOP"],
      repo: "https://github.com/Kanduriavinash/JAVA-Project"
    },

    // --- Tier 3: Mini-Apps, Internships & Learning (13) ---
    {
      title: "SaiKet Internship Projects",
      subtitle: "Software Dev Internship Index",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Index repository showcasing all 5 web-development projects completed during my SaiKet Systems software development internship.",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/Saiket-Internship-Projects"
    },
    {
      title: "Loan EMI Calculator",
      subtitle: "Financial Utility",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2025",
      description:
        "Lightweight calculator estimating monthly EMI from loan principal (INR), annual interest rate, and tenure with validation and theme switching.",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/LOAN-EMI-Calculator",
      live: "https://kanduriavinash.github.io/LOAN-EMI-Calculator/",
      liveLabel: "Live Demo"
    },
    {
      title: "Weather App",
      subtitle: "OpenWeatherMap Integration",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "City-based weather lookup app fetching current temperature in Celsius and weather descriptions from the OpenWeatherMap API.",
      tech: ["JavaScript", "REST API", "HTML", "CSS"],
      repo: "https://github.com/Kanduriavinash/Weather_api",
      live: "https://kanduriavinash.github.io/Weather_api/",
      liveLabel: "Live Demo"
    },
    {
      title: "Simple Blog App",
      subtitle: "LocalStorage Publishing Tool",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Browser-only blog tool for creating, reading, and deleting posts persisted automatically in localStorage.",
      tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
      repo: "https://github.com/Kanduriavinash/blog_app",
      live: "https://kanduriavinash.github.io/blog_app/",
      liveLabel: "Live Demo"
    },
    {
      title: "Simple Contact Book",
      subtitle: "Client-Side Contact Manager",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Web contact manager supporting validated entries (name, phone, email), instant filtering by name, and entry removal.",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/Contact-book",
      live: "https://kanduriavinash.github.io/Contact-book/",
      liveLabel: "Live Demo"
    },
    {
      title: "Joke Generator",
      subtitle: "JokeAPI Web App",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Fetches single-line and two-part random jokes from JokeAPI with dark-mode toggle and fallback error handling.",
      tech: ["JavaScript", "JokeAPI", "HTML", "CSS"],
      repo: "https://github.com/Kanduriavinash/joke_api",
      live: "https://kanduriavinash.github.io/joke_api/",
      liveLabel: "Live Demo"
    },
    {
      title: "Number Guessing Game",
      subtitle: "Interactive Browser Game",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Guess a random number between 1 and 100 with Too High / Too Low hints, attempt tracking, and quick game restart.",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/Number-guessing-game",
      live: "https://kanduriavinash.github.io/Number-guessing-game/",
      liveLabel: "Live Demo"
    },
    {
      title: "LeetCode & CodeChef Solutions",
      subtitle: "Ongoing DSA Archive",
      tier: "practice",
      category: "DSA & Practice",
      categories: ["DSA & Practice"],
      year: "2026",
      description:
        "Growing collection of solved LeetCode and CodeChef challenges written in Python and Java to sharpen algorithms and complexity analysis.",
      tech: ["Python", "Java", "DSA"],
      repo: "https://github.com/Kanduriavinash/Leetcode-solutions"
    },
    {
      title: "ShadowFox ML Internship",
      subtitle: "AIML Internship Notebooks",
      tier: "practice",
      category: "AI & Vision",
      categories: ["AI & Vision"],
      year: "2025",
      description:
        "Machine learning internship tasks including Boston House Price Prediction covering EDA, preprocessing, model training, and evaluation.",
      tech: ["Python", "Jupyter", "scikit-learn", "pandas"],
      repo: "https://github.com/Kanduriavinash/ShadowFox"
    },
    {
      title: "ACM 30-Day Challenge",
      subtitle: "Data & ML Learning Journal",
      tier: "practice",
      category: "DSA & Practice",
      categories: ["DSA & Practice"],
      year: "2025",
      description:
        "Cycle-wise Jupyter notebooks documenting hands-on practice across data cleaning (Clean Data Champions) and ML model evaluation.",
      tech: ["Python", "Jupyter Notebook", "ML"],
      repo: "https://github.com/Kanduriavinash/ACM-30day-Challenge-Avinash"
    },
    {
      title: "Linux Bandit Practice",
      subtitle: "OverTheWire Shell Notes",
      tier: "practice",
      category: "DSA & Practice",
      categories: ["DSA & Practice"],
      year: "2026",
      description:
        "DreamTeam Phase II notes covering Linux shell navigation, file permissions, grep/sort/uniq, Base64/ROT13 decoding, and networking basics.",
      tech: ["Linux", "CLI", "Bandit"],
      repo: "https://github.com/Kanduriavinash/dreamteam-phase-II"
    },
    {
      title: "DreamTeam Tasks",
      subtitle: "Team Progress Repository",
      tier: "practice",
      category: "DSA & Practice",
      categories: ["DSA & Practice"],
      year: "2025",
      description:
        "Structured task-update log recording objectives, implementation notes, and status across DreamTeam milestones.",
      tech: ["Documentation", "Git"],
      repo: "https://github.com/Kanduriavinash/dreamteam-tasks"
    },
    {
      title: "Varanasi — 1st Hackathon",
      subtitle: "First Hackathon Milestone",
      tier: "practice",
      category: "Hackathons",
      categories: ["Hackathons"],
      year: "2026",
      description:
        "Repository marking my very first hackathon participation — an early milestone on the path to building larger hackathon platforms like NyayaOS.",
      tech: ["Hackathon"],
      repo: "https://github.com/Kanduriavinash/Varanasi"
    }
  ];

  const categories = ["All", ...Object.keys(CATEGORY_META)];
  let activeCategory = "All";
  let searchQuery = "";

  const rootEl = document.getElementById("projects-root");
  const filterPillsEl = document.getElementById("filter-pills");
  const searchInputEl = document.getElementById("project-search");
  const resultsCountEl = document.getElementById("results-count");
  const resetBtnEl = document.getElementById("reset-filters");
  const emptyStateEl = document.getElementById("empty-state");
  const emptyResetBtnEl = document.getElementById("empty-reset-btn");

  // Populate accurate top stats
  document.getElementById("stat-total").textContent = PROJECTS.length;
  document.getElementById("stat-featured").textContent = PROJECTS.filter(p => p.tier === "featured").length;
  document.getElementById("stat-live").textContent = PROJECTS.filter(p => Boolean(p.live)).length;
  document.getElementById("stat-domains").textContent = Object.keys(CATEGORY_META).length;

  function countForCategory(cat) {
    if (cat === "All") return PROJECTS.length;
    return PROJECTS.filter(p => p.categories.includes(cat)).length;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]);
  }

  function matchesProject(project) {
    if (activeCategory !== "All" && !project.categories.includes(activeCategory)) {
      return false;
    }
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const haystack = [
      project.title,
      project.subtitle,
      project.description,
      project.category,
      project.categories.join(" "),
      project.tech.join(" "),
      project.year,
      project.repo,
      project.note || ""
    ].join(" ").toLowerCase();
    return haystack.includes(q);
  }

  function renderPills() {
    filterPillsEl.innerHTML = "";
    categories.forEach(cat => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill" + (cat === activeCategory ? " is-active" : "");
      btn.setAttribute("aria-pressed", String(cat === activeCategory));

      const iconHtml = cat === "All"
        ? "<i class='bx bx-layers'></i>"
        : `<i class='bx ${CATEGORY_META[cat].icon}'></i>`;

      btn.innerHTML = `${iconHtml}<span>${escapeHtml(cat)}</span><span class="pill-count">${countForCategory(cat)}</span>`;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        renderPills();
        renderProjects();
      });
      filterPillsEl.appendChild(btn);
    });
  }

  function buildCard(project) {
    const isCompact = project.tier === "practice";
    const card = document.createElement("article");
    card.className = "project-card"
      + (project.tier === "featured" ? " is-featured" : "")
      + (isCompact ? " is-compact" : "");

    const metaIcon = CATEGORY_META[project.category]?.icon || "bx-code-alt";
    const starHtml = project.stars
      ? `<span class="star-badge" title="${project.stars} GitHub star"><i class='bx bxs-star'></i>${project.stars}</span>`
      : "";

    const techHtml = project.tech
      .map(tag => `<span class="tech-tag">${escapeHtml(tag)}</span>`)
      .join("");

    const actions = [];
    if (project.live) {
      const liveIcon = project.liveLabel && project.liveLabel.toLowerCase().includes("download")
        ? "bx-download"
        : "bx-link-external";
      actions.push(
        `<a href="${escapeHtml(project.live)}" target="_blank" rel="noopener noreferrer" class="action-btn btn-primary">` +
        `<i class='bx ${liveIcon}'></i>${escapeHtml(project.liveLabel || "Live Demo")}</a>`
      );
    }
    if (project.extraUrl) {
      actions.push(
        `<a href="${escapeHtml(project.extraUrl)}" target="_blank" rel="noopener noreferrer" class="action-btn btn-ghost">` +
        `<i class='bx bxl-android'></i>${escapeHtml(project.extraLabel || "Extra")}</a>`
      );
    }
    actions.push(
      `<a href="${escapeHtml(project.repo)}" target="_blank" rel="noopener noreferrer" class="action-btn btn-secondary">` +
      `<i class='bx bxl-github'></i>GitHub</a>`
    );

    const noteHtml = !project.live && project.note
      ? `<span class="card-note"><i class='bx bx-info-circle'></i>${escapeHtml(project.note)}</span>`
      : "";

    card.innerHTML = `
      <div class="card-top">
        <span class="category-badge"><i class='bx ${metaIcon}'></i>${escapeHtml(project.category)}</span>
        <span class="card-meta">${starHtml}<span>${escapeHtml(project.year)}</span></span>
      </div>
      <div class="card-title-row">
        <div>
          <h4>${escapeHtml(project.title)}</h4>
          <div class="card-subtitle">${escapeHtml(project.subtitle)}</div>
        </div>
      </div>
      <p class="card-desc">${escapeHtml(project.description)}</p>
      <div class="tech-tags">${techHtml}</div>
      <div class="card-actions">${actions.join("")}${noteHtml}</div>
    `;
    return card;
  }

  function renderProjects() {
    const filtered = PROJECTS.filter(matchesProject);
    const isFiltered = activeCategory !== "All" || searchQuery.length > 0;

    resetBtnEl.hidden = !isFiltered;
    resultsCountEl.textContent = isFiltered
      ? `Showing ${filtered.length} of ${PROJECTS.length} projects`
      : `Showing all ${PROJECTS.length} public GitHub projects`;

    rootEl.innerHTML = "";
    emptyStateEl.hidden = filtered.length > 0;

    if (filtered.length === 0) return;

    TIERS.forEach(tier => {
      const items = filtered.filter(p => p.tier === tier.id);
      if (items.length === 0) return;

      const section = document.createElement("section");
      section.className = "tier-section";
      section.innerHTML = `
        <div class="tier-header">
          <div>
            <h3><i class='bx ${tier.icon}'></i>${escapeHtml(tier.title)}</h3>
            <p>${escapeHtml(tier.subtitle)}</p>
          </div>
          <span class="tier-count">${items.length} ${items.length === 1 ? "project" : "projects"}</span>
        </div>
      `;

      const grid = document.createElement("div");
      grid.className = "projects-grid" + (tier.id === "practice" ? " is-compact" : "");
      items.forEach(item => grid.appendChild(buildCard(item)));

      section.appendChild(grid);
      rootEl.appendChild(section);
    });
  }

  function resetFilters() {
    activeCategory = "All";
    searchQuery = "";
    searchInputEl.value = "";
    renderPills();
    renderProjects();
  }

  searchInputEl.addEventListener("input", event => {
    searchQuery = event.target.value.trim();
    renderProjects();
  });

  resetBtnEl.addEventListener("click", resetFilters);
  emptyResetBtnEl.addEventListener("click", resetFilters);

  renderPills();
  renderProjects();
})();
