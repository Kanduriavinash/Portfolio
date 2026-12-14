(() => {
  const CATEGORIES = [
    "All",
    "AI & Vision",
    "Full-Stack",
    "Web & Tools",
    "Desktop",
    "Mini-Apps",
    "DSA & Practice",
    "Hackathons"
  ];

  const TIERS = [
    {
      id: "featured",
      title: "Main Builds",
      subtitle: "Projects where I built out full workflows, backends, or AI pipelines."
    },
    {
      id: "apps",
      title: "Web & OOP Projects",
      subtitle: "Writing tools, group trackers, storefront UI work, and early Java projects."
    },
    {
      id: "practice",
      title: "Mini-Apps, Internships & Practice",
      subtitle: "SaiKet Systems and ShadowFox internship work, JS utilities, DSA practice, and my first hackathon."
    }
  ];

  // Grounded in public repositories under github.com/Kanduriavinash
  const PROJECTS = [
    // --- Tier 1: Main Builds (12) ---
    {
      title: "anything2anything (A2A)",
      tier: "featured",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2026",
      description:
        "551 free browser tools across 12 categories (images, PDFs, JSON/CSV, audio/video, dev utilities, and more) in a terminal-style UI. Everything runs in your tab with zero file uploads.",
      tech: ["TypeScript", "React 19", "Vite 8", "Tailwind CSS"],
      repo: "https://github.com/Kanduriavinash/anything2anything",
      live: "https://anything2anything-eight.vercel.app/",
      liveLabel: "Open App"
    },
    {
      title: "DevMind",
      tier: "featured",
      category: "AI & Vision",
      categories: ["AI & Vision"],
      year: "2026",
      description:
        "A self-healing Python debugger that locates bugs with BM25 + semantic search, writes patches in a ReAct loop, tests them in isolated non-root Docker containers, and waits for human approval.",
      tech: ["Python 3.12", "Hybrid RAG", "ReAct", "Docker", "Streamlit"],
      repo: "https://github.com/Kanduriavinash/Devmind",
      note: "Local / Docker"
    },
    {
      title: "SmartPrint",
      tier: "featured",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      description:
        "Built for local Xerox shops so customers don't need to log in or send files on WhatsApp. Scan a shop QR, send PDFs/photos/docs, pick print settings, and dispatch straight to Windows printers with UPI QR.",
      tech: ["Python 3.12", "FastAPI", "React 18", "WebSockets", "SQLite"],
      repo: "https://github.com/Kanduriavinash/SmartPrint",
      note: "Runs on shop LAN"
    },
    {
      title: "UNWRITTEN",
      tier: "featured",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      description:
        "A privacy-first college community web app that installs directly from the browser as a mobile PWA. Includes campus gating, verified badges, notifications, and a campus insights dashboard.",
      tech: ["React 19", "TypeScript", "Vite 6", "Supabase", "PWA"],
      repo: "https://github.com/Kanduriavinash/UNWRITTEN",
      live: "https://unwritten-campus.vercel.app",
      liveLabel: "Live Demo"
    },
    {
      title: "Assistive Vision Platform (AVP)",
      tier: "featured",
      category: "AI & Vision",
      categories: ["AI & Vision"],
      year: "2026",
      description:
        "An offline navigation helper for visually impaired users. Runs YOLOv8 object detection, Depth Anything V2 distance estimation, scene OCR, and BLIP Q&A locally with spoken guidance and mobile camera support.",
      tech: ["Python", "YOLOv8", "Depth Anything V2", "OCR", "BLIP"],
      repo: "https://github.com/Kanduriavinash/Assistive-vision-model",
      note: "Local Edge-AI"
    },
    {
      title: "WorkHive",
      tier: "featured",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      description:
        "A full-stack job portal built with Spring Boot and Thymeleaf, with separate flows for job seekers and recruiters: profiles, resume uploads, job applications, Docker setup, and an Android APK build.",
      tech: ["Java 21", "Spring Boot", "Spring Security", "JPA", "Thymeleaf", "MySQL"],
      repo: "https://github.com/Kanduriavinash/workhive",
      live: "https://workhive1.onrender.com/",
      liveLabel: "Live Demo",
      extraUrl: "https://median.co/share/pwmaarr#apk",
      extraLabel: "Android APK"
    },
    {
      title: "NyayaOS",
      tier: "featured",
      category: "AI & Vision",
      categories: ["AI & Vision", "Hackathons"],
      year: "2026",
      description:
        "Hackathon project connecting citizens, lawyers, judges, court registries, and admins across 5 Next.js portals backed by 8 NitroStack MCP servers to coordinate case workflows.",
      tech: ["Next.js 15", "TypeScript", "MCP / NitroStack", "Prisma", "SQLite"],
      repo: "https://github.com/Kanduriavinash/NyayaOS",
      note: "Hackathon"
    },
    {
      title: "PeerShare (Peer2Peer)",
      tier: "featured",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2026",
      description:
        "Share files directly between up to 5 browsers using a room code, WebRTC data channels, and SHA-256 verification. The server only pairs peers; files move browser-to-browser.",
      tech: ["React", "TypeScript", "WebRTC", "Node.js", "Vite"],
      repo: "https://github.com/Kanduriavinash/Peer2Peer",
      live: "https://kanduriavinash.github.io/Peer2Peer/",
      liveLabel: "Live Demo"
    },
    {
      title: "PhantomAI",
      tier: "featured",
      category: "AI & Vision",
      categories: ["AI & Vision"],
      year: "2026",
      stars: 1,
      description:
        "Webcam computer vision app where hand gestures trigger Normal, Camouflage, Ghost, and Freeze effects using MediaPipe hand tracking and human segmentation.",
      tech: ["Python 3.12", "OpenCV", "MediaPipe"],
      repo: "https://github.com/Kanduriavinash/PhantomAI",
      note: "Webcam app"
    },
    {
      title: "MyBrowser",
      tier: "featured",
      category: "Desktop",
      categories: ["Desktop"],
      year: "2026",
      stars: 1,
      description:
        "Built my own Windows desktop browser with Electron just to see how browsers work under the hood. Includes an ad blocker, Dark/Sepia/Light reader mode, find-in-page, and custom new tab.",
      tech: ["Electron", "JavaScript", "HTML", "CSS"],
      repo: "https://github.com/Kanduriavinash/mybrowser",
      live: "https://github.com/Kanduriavinash/mybrowser/releases/latest",
      liveLabel: "Download v1.1.0"
    },
    {
      title: "Retail Inventory System (RIMS)",
      tier: "featured",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      description:
        "My Flask + SQLAlchemy DBMS project for managing products, categories, multi-warehouse stock, carts, orders, and delivery transfers with role-based auth and CSRF protection.",
      tech: ["Python", "Flask", "SQLAlchemy", "PostgreSQL", "SQLite"],
      repo: "https://github.com/Kanduriavinash/dbms-project-",
      note: "Self-hosted"
    },
    {
      title: "Cricket Scorer Pro",
      tier: "featured",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2026",
      stars: 1,
      description:
        "Made for scoring gully, school, and local matches ball-by-ball without paper. Covers toss, wickets, full scorecards, localStorage auto-save, match history, and printable reports.",
      tech: ["JavaScript", "HTML5", "CSS3", "LocalStorage"],
      repo: "https://github.com/Kanduriavinash/cricket-scorer-pro",
      live: "https://kanduriavinash.github.io/cricket-scorer-pro/",
      liveLabel: "Live Demo"
    },

    // --- Tier 2: Web & OOP Projects (4) ---
    {
      title: "Chronicle",
      tier: "apps",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2026",
      stars: 1,
      description:
        "A personal story-writing web app with a rich-text editor, searchable story library, writing streaks and heatmaps, prompts, ambient sounds, themes, and export.",
      tech: ["Node.js", "Express", "JavaScript", "HTML5", "CSS3"],
      repo: "https://github.com/Kanduriavinash/chronicle",
      note: "Runs locally"
    },
    {
      title: "Grinding Till We Get a Job",
      tier: "apps",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2026",
      description:
        "Shared static dashboard for my 5-member study group to track 228 DSA problems, weekly project builds, and upskilling progress with Light/Dark mode and GitHub sync.",
      tech: ["TypeScript", "React", "Vite", "CSS"],
      repo: "https://github.com/Kanduriavinash/griding-till-we-get-a-job",
      live: "https://kanduriavinash.github.io/griding-till-we-get-a-job/",
      liveLabel: "Live Demo"
    },
    {
      title: "QuickCart",
      tier: "apps",
      category: "Web & Tools",
      categories: ["Web & Tools"],
      year: "2025",
      stars: 1,
      description:
        "One of my earlier web projects: a responsive e-commerce storefront with an animated landing screen, multi-category product catalog, search, cart, and checkout flow.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/QuickCart",
      live: "https://kanduriavinash.github.io/QuickCart/",
      liveLabel: "Live Demo"
    },
    {
      title: "Java Job Search Platform",
      tier: "apps",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      year: "2025",
      description:
        "Early Java OOP console project modeling auth, job seekers, employers, job postings, skills, and applications before I rebuilt the idea on the web as WorkHive.",
      tech: ["Java", "OOP"],
      repo: "https://github.com/Kanduriavinash/JAVA-Project"
    },

    // --- Tier 3: Mini-Apps, Internships & Practice (13) ---
    {
      title: "SaiKet Internship Projects",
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
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2025",
      description:
        "Calculates monthly EMI from loan amount (INR), interest rate, and tenure with validation and theme switching.",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/LOAN-EMI-Calculator",
      live: "https://kanduriavinash.github.io/LOAN-EMI-Calculator/",
      liveLabel: "Live Demo"
    },
    {
      title: "Weather App",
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
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Add contacts with name, phone, and email validation, search by name, and delete entries on the spot.",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/Contact-book",
      live: "https://kanduriavinash.github.io/Contact-book/",
      liveLabel: "Live Demo"
    },
    {
      title: "Joke Generator",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Fetches single-line and two-part random jokes from JokeAPI with a dark-mode switch and fallback handling.",
      tech: ["JavaScript", "JokeAPI", "HTML", "CSS"],
      repo: "https://github.com/Kanduriavinash/joke_api",
      live: "https://kanduriavinash.github.io/joke_api/",
      liveLabel: "Live Demo"
    },
    {
      title: "Number Guessing Game",
      tier: "practice",
      category: "Mini-Apps",
      categories: ["Mini-Apps"],
      year: "2026",
      description:
        "Guess a random number from 1 to 100 with Too High / Too Low hints, attempt counter, and quick reset.",
      tech: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Kanduriavinash/Number-guessing-game",
      live: "https://kanduriavinash.github.io/Number-guessing-game/",
      liveLabel: "Live Demo"
    },
    {
      title: "LeetCode & CodeChef Solutions",
      tier: "practice",
      category: "DSA & Practice",
      categories: ["DSA & Practice"],
      year: "2026",
      description:
        "My running collection of LeetCode and CodeChef solutions in Python and Java while practicing DSA.",
      tech: ["Python", "Java", "DSA"],
      repo: "https://github.com/Kanduriavinash/Leetcode-solutions"
    },
    {
      title: "ShadowFox ML Internship",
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
      title: "Varanasi (1st Hackathon)",
      tier: "practice",
      category: "Hackathons",
      categories: ["Hackathons"],
      year: "2026",
      description:
        "My very first hackathon repository, kept as the starting point before building larger hackathon apps like NyayaOS.",
      tech: ["Hackathon"],
      repo: "https://github.com/Kanduriavinash/Varanasi"
    }
  ];

  let activeCategory = "All";
  let searchQuery = "";

  const rootEl = document.getElementById("projects-root");
  const filterPillsEl = document.getElementById("filter-pills");
  const searchInputEl = document.getElementById("project-search");
  const resultsCountEl = document.getElementById("results-count");
  const resetBtnEl = document.getElementById("reset-filters");
  const emptyStateEl = document.getElementById("empty-state");
  const emptyResetBtnEl = document.getElementById("empty-reset-btn");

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
    CATEGORIES.forEach(cat => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill" + (cat === activeCategory ? " is-active" : "");
      btn.setAttribute("aria-pressed", String(cat === activeCategory));
      btn.textContent = `${cat} (${countForCategory(cat)})`;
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
    card.className = "project-card" + (isCompact ? " is-compact" : "");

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
      ? `<span class="card-note">${escapeHtml(project.note)}</span>`
      : "";

    card.innerHTML = `
      <div class="card-meta-line">
        <span>${escapeHtml(project.category)} &middot; ${escapeHtml(project.year)}</span>
        ${starHtml}
      </div>
      <h3>${escapeHtml(project.title)}</h3>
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
      : `Showing all ${PROJECTS.length} projects`;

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
            <h2>${escapeHtml(tier.title)}</h2>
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
