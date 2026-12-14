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
      title: "Main Builds",
      icon: "bx-rocket",
      subtitle: "The projects I spent the most time designing, debugging, and shipping."
    },
    {
      id: "apps",
      title: "Web & OOP Projects",
      icon: "bx-window-alt",
      subtitle: "Writing apps, team study trackers, storefront UI work, and early Java projects."
    },
    {
      id: "practice",
      title: "Mini-Apps, Internships & Practice",
      icon: "bx-book-open",
      subtitle: "SaiKet Systems & ShadowFox internship work, small JS utilities, DSA notes, and my first hackathon."
    }
  ];

  // Grounded strictly in public repositories under github.com/Kanduriavinash
  const PROJECTS = [
    // --- Tier 1: Main Builds (12) ---
    {
      title: "anything2anything (A2A)",
      subtitle: "Browser-Local Tool Suite",
      tier: "featured",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2026",
      description:
        "551 free utilities across 12 categories (images, PDFs, JSON/CSV, audio/video, dev tools, and more) in a terminal-style UI. Everything runs right inside your tab so nothing gets uploaded to any server.",
      tech: ["TypeScript", "React 19", "Vite 8", "Tailwind CSS"],
      repo: "https://github.com/Kanduriavinash/anything2anything",
      live: "https://anything2anything-eight.vercel.app/",
      liveLabel: "Open Workbench"
    },
    {
      title: "DevMind",
      subtitle: "Self-Healing AI Debugger",
      tier: "featured",
      category: "AI & Vision",
      categories: ["AI & Vision"],
      year: "2026",
      description:
        "A Python debugging engine that tracks down bugs using BM25 + semantic search, writes candidate patches in a ReAct loop, tests them inside isolated non-root Docker containers, and waits for human approval before applying changes.",
      tech: ["Python 3.12", "Hybrid RAG", "ReAct", "Docker", "Streamlit"],
      repo: "https://github.com/Kanduriavinash/Devmind",
      note: "Local / Docker"
    },
    {
      title: "SmartPrint",
      subtitle: "QR-to-Print Xerox Shop App",
      tier: "featured",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      description:
        "Made for local print shops so customers don't have to log in or send files on WhatsApp. They scan a shop QR, upload PDFs/photos/docs, pick print settings, and the owner gets a live chime with one-click Windows printer dispatch and UPI QR.",
      tech: ["Python 3.12", "FastAPI", "React 18", "WebSockets", "SQLite"],
      repo: "https://github.com/Kanduriavinash/SmartPrint",
      note: "Runs on shop LAN"
    },
    {
      title: "UNWRITTEN",
      subtitle: "College Community PWA",
      tier: "featured",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      description:
        "A quiet, privacy-first college connection web app that installs straight from the browser like a mobile app. Features campus gating, verified badges, real-time notifications, and a 9-part campus insights dashboard.",
      tech: ["React 19", "TypeScript", "Vite 6", "Supabase", "PWA"],
      repo: "https://github.com/Kanduriavinash/UNWRITTEN",
      live: "https://unwritten-campus.vercel.app",
      liveLabel: "Live App"
    },
    {
      title: "Assistive Vision Platform (AVP)",
      subtitle: "Offline Navigation Aid",
      tier: "featured",
      category: "AI & Vision",
      categories: ["AI & Vision"],
      year: "2026",
      description:
        "An offline-first navigation helper for visually impaired users. Combines YOLOv8 obstacle detection, Depth Anything V2 distance estimation, scene OCR, and BLIP Q&A locally with spoken audio cues and mobile camera streaming.",
      tech: ["Python", "YOLOv8", "Depth Anything V2", "OCR", "BLIP"],
      repo: "https://github.com/Kanduriavinash/Assistive-vision-model",
      note: "Local Edge-AI"
    },
    {
      title: "WorkHive",
      subtitle: "Full-Stack Job Portal",
      tier: "featured",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      description:
        "A job portal built with Spring Boot and Thymeleaf with separate flows for job seekers and recruiters: profiles, resume uploads, job search, applicant review, Docker setup, and an Android APK wrapper.",
      tech: ["Java 21", "Spring Boot", "Spring Security", "JPA", "Thymeleaf", "MySQL"],
      repo: "https://github.com/Kanduriavinash/workhive",
      live: "https://workhive1.onrender.com/",
      liveLabel: "Live Demo",
      extraUrl: "https://median.co/share/pwmaarr#apk",
      extraLabel: "Android APK"
    },
    {
      title: "NyayaOS",
      subtitle: "Hackathon LegalTech MCP Build",
      tier: "featured",
      category: "AI & Vision",
      categories: ["AI & Vision", "Hackathons"],
      year: "2026",
      description:
        "Hackathon build connecting citizens, lawyers, judges, court registries, and admins across 5 portals powered by 8 NitroStack MCP servers to coordinate case files and hearings.",
      tech: ["Next.js 15", "TypeScript", "MCP / NitroStack", "Prisma", "SQLite"],
      repo: "https://github.com/Kanduriavinash/NyayaOS",
      note: "Hackathon build"
    },
    {
      title: "PeerShare (Peer2Peer)",
      subtitle: "Direct Browser File Sharing",
      tier: "featured",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2026",
      description:
        "Share files directly between up to 5 browsers using a temporary room code, WebRTC data channels, and SHA-256 verification. The server only introduces peers; files never touch central storage.",
      tech: ["React", "TypeScript", "WebRTC", "Node.js", "Vite"],
      repo: "https://github.com/Kanduriavinash/Peer2Peer",
      live: "https://kanduriavinash.github.io/Peer2Peer/",
      liveLabel: "Live Demo"
    },
    {
      title: "PhantomAI",
      subtitle: "Gesture-Controlled Camouflage",
      tier: "featured",
      category: "AI & Vision",
      categories: ["AI & Vision"],
      year: "2026",
      stars: 1,
      description:
        "A real-time webcam computer vision project where hand gestures switch between Normal, Camouflage, Ghost, and Freeze invisibility effects using MediaPipe hand tracking and human segmentation.",
      tech: ["Python 3.12", "OpenCV", "MediaPipe"],
      repo: "https://github.com/Kanduriavinash/PhantomAI",
      note: "Webcam app"
    },
    {
      title: "MyBrowser",
      subtitle: "Custom Electron Browser (v1.1.0)",
      tier: "featured",
      category: "Desktop",
      categories: ["Desktop"],
      year: "2026",
      stars: 1,
      description:
        "Built my own Windows desktop browser with Electron just to see how browsers work under the hood. Comes with an ad blocker, Dark/Sepia/Light reader mode, find-in-page, downloads manager, and custom new tab.",
      tech: ["Electron", "JavaScript", "HTML", "CSS"],
      repo: "https://github.com/Kanduriavinash/mybrowser",
      live: "https://github.com/Kanduriavinash/mybrowser/releases/latest",
      liveLabel: "Download v1.1.0"
    },
    {
      title: "Retail Inventory System (RIMS)",
      subtitle: "DBMS Warehouse & Store App",
      tier: "featured",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      description:
        "My Flask + SQLAlchemy DBMS project for managing products, categories, multi-warehouse stock levels, carts, orders, and delivery transfers with role-based logins and CSRF protection.",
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
        "Built for scoring gully, school, and local matches ball-by-ball without paper. Includes toss simulation, wicket prompts, full scorecards, auto-save in browser storage, match history, and printable reports.",
      tech: ["JavaScript", "HTML5", "CSS3", "LocalStorage"],
      repo: "https://github.com/Kanduriavinash/cricket-scorer-pro",
      live: "https://kanduriavinash.github.io/cricket-scorer-pro/",
      liveLabel: "Live Demo"
    },

    // --- Tier 2: Web & OOP Projects (4) ---
    {
      title: "Chronicle",
      subtitle: "Distraction-Free Writing Studio",
      tier: "apps",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      stars: 1,
      description:
        "A personal story-writing web app with a rich-text editor, searchable library, writing streaks and heatmaps, prompts, ambient sounds, theme toggle, and data export.",
      tech: ["Node.js", "Express", "JavaScript", "HTML5", "CSS3"],
      repo: "https://github.com/Kanduriavinash/chronicle",
      note: "Runs locally"
    },
    {
      title: "Grinding Till We Get a Job",
      subtitle: "5-Friend Study & DSA Tracker",
      tier: "apps",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2026",
      description:
        "Shared static dashboard built for my 5-member study group to track 228 DSA problems, weekly project builds, and upskilling progress together with Light/Dark mode and GitHub sync.",
      tech: ["TypeScript", "React", "Vite", "CSS"],
      repo: "https://github.com/Kanduriavinash/griding-till-we-get-a-job",
      live: "https://kanduriavinash.github.io/griding-till-we-get-a-job/",
      liveLabel: "Live Demo"
    },
    {
      title: "QuickCart",
      subtitle: "E-Commerce Frontend Store",
      tier: "apps",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2025",
      stars: 1,
      description:
        "One of my earlier big web projects: a responsive storefront with an animated landing screen, large product catalog (phones, TVs, watches, shoes, laptops), search, cart, and checkout pages.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/QuickCart",
      live: "https://kanduriavinash.github.io/QuickCart/",
      liveLabel: "Live Demo"
    },
    {
      title: "Java Job Search Platform",
      subtitle: "Console Java OOP Project",
      tier: "apps",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2025",
      description:
        "My early Java OOP console project modeling user auth, job seekers, employers, job postings, skills, and applications before I later rebuilt the idea as WorkHive.",
      tech: ["Java", "OOP"],
      repo: "https://github.com/Kanduriavinash/JAVA-Project"
    },

    // --- Tier 3: Mini-Apps, Internships & Practice (13) ---
    {
      title: "SaiKet Internship Projects",
      subtitle: "Internship Project Index",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Index repo linking all 5 frontend web apps I built during my software development internship at SaiKet Systems.",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/Saiket-Internship-Projects"
    },
    {
      title: "Loan EMI Calculator",
      subtitle: "Monthly EMI Estimator",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2025",
      description:
        "Calculates monthly EMI from loan amount (INR), interest rate, and tenure with input checks and theme switching.",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/LOAN-EMI-Calculator",
      live: "https://kanduriavinash.github.io/LOAN-EMI-Calculator/",
      liveLabel: "Live Demo"
    },
    {
      title: "Weather App",
      subtitle: "City Weather Lookup",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Search any city to pull current Celsius temperature and weather conditions live from the OpenWeatherMap API.",
      tech: ["JavaScript", "REST API", "HTML", "CSS"],
      repo: "https://github.com/Kanduriavinash/Weather_api",
      live: "https://kanduriavinash.github.io/Weather_api/",
      liveLabel: "Live Demo"
    },
    {
      title: "Simple Blog App",
      subtitle: "Browser-Stored Notes & Posts",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Minimal client-side blog app to write, read, and delete posts saved automatically in localStorage.",
      tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
      repo: "https://github.com/Kanduriavinash/blog_app",
      live: "https://kanduriavinash.github.io/blog_app/",
      liveLabel: "Live Demo"
    },
    {
      title: "Simple Contact Book",
      subtitle: "Browser Contact Manager",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Add contacts with name, phone, and email validation, search/filter by name, and delete entries on the spot.",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/Contact-book",
      live: "https://kanduriavinash.github.io/Contact-book/",
      liveLabel: "Live Demo"
    },
    {
      title: "Joke Generator",
      subtitle: "JokeAPI Mini-App",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Pulls random single-line and two-part jokes from JokeAPI with a dark-mode switch and fallback error handling.",
      tech: ["JavaScript", "JokeAPI", "HTML", "CSS"],
      repo: "https://github.com/Kanduriavinash/joke_api",
      live: "https://kanduriavinash.github.io/joke_api/",
      liveLabel: "Live Demo"
    },
    {
      title: "Number Guessing Game",
      subtitle: "1-100 Browser Game",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Guess a random number from 1 to 100 with Too High / Too Low hints, attempt counter, and instant reset.",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/Number-guessing-game",
      live: "https://kanduriavinash.github.io/Number-guessing-game/",
      liveLabel: "Live Demo"
    },
    {
      title: "LeetCode & CodeChef Solutions",
      subtitle: "DSA Practice Repo",
      tier: "practice",
      category: "DSA & Practice",
      categories: ["DSA & Practice"],
      year: "2026",
      description:
        "My running collection of LeetCode and CodeChef problem solutions in Python and Java while practicing algorithms.",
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
        "Notebooks from my 4-week ShadowFox AIML internship, including Boston House Price Prediction with EDA and regression evaluation.",
      tech: ["Python", "Jupyter", "scikit-learn", "pandas"],
      repo: "https://github.com/Kanduriavinash/ShadowFox"
    },
    {
      title: "ACM 30-Day Challenge",
      subtitle: "Data & ML Practice Journal",
      tier: "practice",
      category: "DSA & Practice",
      categories: ["DSA & Practice"],
      year: "2025",
      description:
        "Cycle-wise Jupyter notebooks from the ACM 30-day challenge covering data cleaning and ML model evaluation.",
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
        "Notes from solving OverTheWire Bandit levels: Linux permissions, hidden files, grep/sort/uniq, Base64/ROT13, and basic networking.",
      tech: ["Linux", "CLI", "Bandit"],
      repo: "https://github.com/Kanduriavinash/dreamteam-phase-II"
    },
    {
      title: "DreamTeam Tasks",
      subtitle: "Team Progress Log",
      tier: "practice",
      category: "DSA & Practice",
      categories: ["DSA & Practice"],
      year: "2025",
      description:
        "Lightweight log where we recorded task updates and progress notes across DreamTeam phases.",
      tech: ["Documentation", "Git"],
      repo: "https://github.com/Kanduriavinash/dreamteam-tasks"
    },
    {
      title: "Varanasi — 1st Hackathon",
      subtitle: "Where Hackathons Started",
      tier: "practice",
      category: "Hackathons",
      categories: ["Hackathons"],
      year: "2026",
      description:
        "My very first hackathon repository — kept as a milestone marking where I started before building bigger hackathon apps like NyayaOS.",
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
