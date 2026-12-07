// Sitedeki tüm içerik burada. Sadece bu dosyayı düzenlemen yeterli.
// Metinler { en: "...", de: "..." } şeklinde iki dilli; tek dil yazarsan her iki dilde de o görünür.
window.SITE = {
  name: "Nil Sıla Ulucan",
  initials: "NSU",
  github: "niloya77",
  email: "nilslauluan@gmail.com",
  cv: "#", // örn: "cv.pdf" ("#" ise buton gizlenir)
  location: "Frankfurt am Main, Germany",

  // Hero'daki yeşil noktalı durum satırı. Boş bırakırsan ("") gizlenir.
  status: {
    en: "Open to full-time roles, working student positions & internships",
    de: "Offen für Vollzeitstellen, Werkstudentenstellen & Praktika",
  },
  // Hakkımda bölümünde görünür.
  languages: [
    { name: { en: "Turkish", de: "Türkisch" }, level: { en: "native", de: "Muttersprache" } },
    { name: { en: "German", de: "Deutsch" }, level: "C1" },
    { name: { en: "English", de: "Englisch" }, level: "C1" },
    { name: { en: "Spanish", de: "Spanisch" }, level: "B1" },
  ],

  roles: {
    en: ["Computer Science Master's Student at TU Darmstadt"],
    de: ["Master Informatik @ TU Darmstadt"],
  },
  tagline: {
    en: "I work on making AI systems reliable and secure.",
    de: "Ich arbeite daran, KI-Systeme zuverlässig und sicher zu machen.",
  },
  about: {
    en: "Hi! I'm a Computer Science master's student at TU Darmstadt. I'm especially interested in AI and AI security. I want to make AI, and the systems around it, more secure and trustworthy: from the model itself, to the tools and data it can access, to the people who rely on its output. I enjoy hardware and understanding how computers work down to the circuit level, because security matters at every layer. I'm also interested in project management, especially in planning and organizing technical projects.",
    de: "Hi! Ich studiere Informatik im Master an der TU Darmstadt. Besonders interessiere ich mich für KI und KI-Sicherheit. Ich möchte KI und die Systeme um sie herum sicherer und vertrauenswürdiger machen: vom Modell selbst über die Tools und Daten, auf die es zugreifen kann, bis zu den Menschen, die sich auf seine Ergebnisse verlassen. Ich mag Hardware und will verstehen, wie Computer bis auf die Schaltungsebene funktionieren, denn Sicherheit zählt auf jeder Ebene. Außerdem interessiere ich mich für Projektmanagement, besonders für die Planung und Organisation technischer Projekte.",
  },
  stats: [
    { value: 7, suffix: "", label: { en: "Projects", de: "Projekte" } },
    { value: 3, suffix: "", label: { en: "Years coding", de: "Jahre Coding" } },
    { value: 20, suffix: "+", label: { en: "Technologies", de: "Technologien" } },
  ],

  // Boş bırakırsan ([]) bu bölüm sitede gizlenir.
  experience: [
    {
      period: { en: "10/2026 — Present", de: "10/2026 — heute" },
      title: { en: "Tutor, Software Engineering and Operating Systems", de: "Tutorin, Software Engineering und Betriebssysteme" },
      place: "TU Darmstadt",
      detail: {
        en: "Creating and grading exercise sheets, leading exercise sessions. Software engineering: requirements analysis, software architecture, UML modelling and testing. Operating systems: processes and threads, scheduling, synchronization and memory management.",
        de: "Erstellung und Bewertung von Übungsblättern, Leitung und Betreuung von Übungsstunden. Software Engineering: Anforderungsanalyse, Softwarearchitektur, UML-Modellierung und Testen. Betriebssysteme: Prozesse und Threads, Scheduling, Synchronisation und Speicherverwaltung.",
      },
    },
    {
      period: "10/2025 — 03/2026",
      title: { en: "Lab Course: Prompt Injection Mitigation in LLMs", de: "Praktikum: Mitigation von Prompt Injection in LLMs" },
      place: "System Security Lab · TU Darmstadt",
      detail: {
        en: "Developed an approach that separates CONTROL and DATA inputs to prevent prompt injection. Fine-tuned an open-source LLM with LoRA (PEFT), built a small dataset of normal and adversarial examples, and evaluated robustness and model quality.",
        de: "Entwicklung eines Ansatzes zur Trennung von CONTROL- und DATA-Eingaben gegen Prompt Injection. Fine-Tuning eines Open-Source-LLMs mit LoRA (PEFT), Erstellung eines Datensatzes mit normalen und adversarialen Beispielen sowie Evaluation von Robustheit und Modellqualität.",
      },
    },
    {
      period: "10/2025 — 03/2026",
      title: { en: "Bachelor Team Project", de: "Bachelorpraktikum" },
      place: "TU Darmstadt",
      detail: {
        en: "Built a web application for managing and organizing the public lecture series “Saturday Morning Physics (SMP)” with HTML, CSS, JavaScript/TypeScript and Python.",
        de: "Entwicklung einer Webapplikation für die Verwaltung und Organisation der Öffentlichkeitsveranstaltung „Saturday Morning Physics (SMP)“ mit HTML, CSS, JavaScript/TypeScript und Python.",
      },
    },
    {
      period: "04/2025 — 09/2025",
      title: { en: "Tutor, Computer Organization", de: "Tutorin, Rechnerorganisation" },
      place: "TU Darmstadt",
      detail: {
        en: "Led exercise sessions, graded assignments and held oral tests. Helped students with computer architecture, assembly language and low-level CPU programming.",
        de: "Leitung von Übungsstunden, Korrektur von Übungsblättern und Durchführung von Testaten. Unterstützung bei Fragen zu Rechnerarchitektur, Assemblersprache und CPU-naher Programmierung.",
      },
    },
    {
      period: "10/2024 — 03/2025",
      title: { en: "Teaching Internship, Compiler Construction", de: "Praktikum in der Lehre, Einführung in den Compilerbau" },
      place: "TU Darmstadt",
      detail: {
        en: "Created and graded exercise sheets, held oral tests and led exercise sessions. Taught the fundamentals of lexers, parsers and code generation.",
        de: "Erstellung und Korrektur von Übungsblättern, Durchführung von Testaten und Leitung von Übungsstunden. Vermittlung von Grundlagen zu Lexern, Parsern und Code-Generierung.",
      },
    },
    {
      period: "06/2024 — 10/2025",
      title: { en: "Student Assistant, Reactive Flows and Measurement Technology", de: "Studentische Hilfskraft, Reaktive Strömungen und Messtechnik" },
      place: "TU Darmstadt",
      detail: {
        en: "Processed payments, invoices and domestic and international business trips. Built Excel sheets to track budgets, income and expenses of the institute's projects.",
        de: "Bearbeitung von unbaren Auszahlungen, Rechnungen sowie In- und Auslandsdienstreisen. Erstellung von Excel-Tabellen zur Berechnung von Budgets, Einnahmen und Ausgaben der Institutsprojekte.",
      },
    },
    {
      period: "05/2024 — 10/2025",
      title: { en: "Student Assistant, Student Services", de: "Studentische Hilfskraft, Studierendenservice" },
      place: "TU Darmstadt",
      detail: {
        en: "Processed de-registration and application requests, prepared documents such as diplomas and enrollment certificates, and answered student questions on the hotline.",
        de: "Durchführung von Exmatrikulations- und Bewerbungsanträgen, Vorbereitung von Unterlagen wie Diplom und Studienbescheinigung sowie Beantwortung von Fragen über die Hotline.",
      },
    },
    {
      period: "10/2020 — 02/2021",
      title: { en: "Student Advisor", de: "Beraterin für Studienangelegenheiten" },
      place: "Bahçeşehir University · Istanbul",
      detail: "",
    },
  ],

  education: [
    {
      period: { en: "10/2026 — Present", de: "10/2026 — heute" },
      title: { en: "M.Sc. Computer Science", de: "Master Informatik" },
      place: "TU Darmstadt · Darmstadt, Germany",
      detail: "",
    },
    {
      period: "09/2022 — 11/2026",
      title: { en: "B.Sc. Computer Science", de: "Bachelor Informatik" },
      place: "TU Darmstadt · Darmstadt, Germany",
      detail: {
        en: "Final grade: 2.36\nBachelor thesis: “Encouraging Reflection Before Accepting AI-Generated Code” (reflective prompts in AI-assisted development and a VS Code extension to track AI-generated code insertions).",
        de: "Abschlussnote: 2,36\nBachelorarbeit: „Encouraging Reflection Before Accepting AI-Generated Code“ (Reflexionsimpulse in der KI-gestützten Entwicklung und eine VS-Code-Erweiterung zur Erfassung eingefügten KI-Codes).",
      },
    },
    {
      period: "01/2022 — 03/2022",
      title: { en: "German Language Course", de: "Sprachkurs Deutsch" },
      place: "TU Clausthal · Clausthal-Zellerfeld, Germany",
      detail: "",
    },
    {
      period: "09/2019 — 06/2021",
      title: { en: "University Studies", de: "Universität" },
      place: "Bahçeşehir University · Beşiktaş, Türkiye",
      detail: "",
    },
    {
      period: "09/2015 — 06/2019",
      title: { en: "High School", de: "Gymnasium" },
      place: "Private Uğur High School · Beşiktaş, Türkiye",
      detail: {
        en: "Final grade: 95/100 (German scale: 1.3)",
        de: "Abschlussnote: 95/100 (deutsche Note: 1,3)",
      },
    },
  ],

  // Boş bırakırsan ([]) bu bölüm sitede gizlenir.
  seminars: [
    {
      period: { en: "Seminar paper", de: "Seminararbeit" },
      title: "Trust as a Dynamic Factor in Accepting AI-Generated Code",
      place: "TU Darmstadt",
      detail: "",
    },
    {
      period: { en: "Seminar paper", de: "Seminararbeit" },
      title: "LGBTQI+ Identity and Communication Challenges in Software Development Workplaces",
      place: "TU Darmstadt",
      detail: "",
    },
    {
      period: "Workshop",
      title: { en: "Soldering Course", de: "Lötkurs" },
      place: "TU Darmstadt",
      detail: "",
    },
    {
      period: "Workshop",
      title: { en: "PCB Design", de: "PCB-Design" },
      place: "TU Darmstadt",
      detail: "",
    },
  ],

  // category: filtrelerde kullanılır → "ai", "web", "data", "pm"
  // role: projede senin yaptığın kısım (boşsa detay ekranında gösterilmez)
  projects: [
    {
      title: "LLM Email Agent",
      wip: true, // "yapım aşamasında" etiketi
      category: ["ai"],
      desc: {
        en: "Independent project: an LLM agent that handles email tasks with external tools, with safeguards against prompt injection.",
        de: "Eigenes Projekt: ein LLM-Agent, der E-Mail-Aufgaben mit externen Tools erledigt, mit Schutzmaßnahmen gegen Prompt Injection.",
      },
      details: {
        en: "I am currently developing an independent AI agent project exploring how large language models can interpret user requests, determine the necessary steps and use external tools to perform practical tasks.\n\nA particular focus is on making the agent robust against prompt injection, for example by requiring user confirmation before risky actions.\n\nThis work has strengthened my interest in autonomous AI systems and the challenges of making them reliable and secure.",
        de: "Derzeit entwickle ich in einem eigenen Projekt einen KI-Agenten und untersuche, wie große Sprachmodelle Anfragen interpretieren, die nötigen Schritte bestimmen und externe Tools nutzen können, um praktische Aufgaben zu erledigen.\n\nEin besonderer Schwerpunkt liegt darauf, den Agenten robust gegen Prompt Injection zu machen, zum Beispiel durch eine Bestätigung durch die Nutzer:innen vor riskanten Aktionen.\n\nDiese Arbeit hat mein Interesse an autonomen KI-Systemen und an der Herausforderung, sie zuverlässig und sicher zu machen, weiter gestärkt.",
      },
      role: "",
      tags: ["Python", "MCP", "LLMs", "Prompt Injection"],
      color: "#9d7bff",
    },
    {
      title: "AI Assistant Rollout Concept",
      wip: true,
      category: ["ai", "pm"],
      desc: {
        en: "Independent project: a concept for introducing an AI assistant such as Microsoft Copilot in a mid-sized company.",
        de: "Eigenes Projekt: ein Konzept zur Einführung eines KI-Assistenten wie Microsoft Copilot in einem mittelständischen Unternehmen.",
      },
      details: {
        en: "I am currently working on a concept for introducing an AI assistant such as Microsoft Copilot in a mid-sized company.\n\nFor this, I am creating a work breakdown structure, a milestone plan, and a stakeholder and risk analysis.",
        de: "Zurzeit arbeite ich an einem Konzept zur Einführung eines KI-Assistenten wie Microsoft Copilot in einem mittelständischen Unternehmen.\n\nDafür erstelle ich einen Projektstrukturplan, einen Meilensteinplan sowie eine Stakeholder- und Risikoanalyse.",
      },
      role: "",
      tags: ["Microsoft Copilot", "Project Management", "Stakeholder Analysis", "Risk Analysis"],
      color: "#8257e6",
    },
    {
      title: "Deutsche Bahn Delay Pipeline",
      category: ["data"],
      desc: {
        en: "Data pipeline exploring Deutsche Bahn train delays: when and where trains run late.",
        de: "Datenpipeline zu Verspätungen bei der Deutschen Bahn: wann und wo Züge unpünktlich sind.",
      },
      details: {
        en: "Analysis of Deutsche Bahn train delays, built on data pipelines with dbt and Dagster, using SQL and databases.",
        de: "Analyse von Zugverspätungen der Deutschen Bahn auf Basis von Datenpipelines mit dbt und Dagster, mit SQL und Datenbanken.",
      },
      role: "",
      tags: ["dbt", "Dagster", "SQL"],
      color: "#6a4cf0",
    },
    {
      title: "AI Code Research Tracker",
      category: ["ai"],
      desc: {
        en: "A VS Code extension for a research study that detects AI-generated code pastes and tracks how developers accept AI-written code.",
        de: "Eine VS-Code-Erweiterung für eine Forschungsstudie, die eingefügten KI-Code erkennt und verfolgt, wie Entwickler:innen KI-generierten Code übernehmen.",
      },
      details: {
        en: "Part of my bachelor thesis, “Encouraging Reflection Before Accepting AI-Generated Code”. Built for a research study on how developers interact with AI coding assistants. The extension runs in the background, detects when larger blocks of code are inserted at once, and tracks whether those blocks are kept, edited or deleted over time.\n\nThe collected events are synced to a Supabase database and analyzed with Python scripts.",
        de: "Teil meiner Bachelorarbeit „Encouraging Reflection Before Accepting AI-Generated Code“. Entwickelt für eine Forschungsstudie darüber, wie Entwickler:innen mit KI-Coding-Assistenten arbeiten. Die Erweiterung läuft im Hintergrund, erkennt, wenn größere Codeblöcke auf einmal eingefügt werden, und verfolgt, ob diese Blöcke behalten, bearbeitet oder gelöscht werden.\n\nDie gesammelten Events werden in einer Supabase-Datenbank gespeichert und mit Python-Skripten ausgewertet.",
      },
      role: "",
      tags: ["TypeScript", "VS Code API", "Supabase", "Python"],
      color: "#7c5cff",
    },
    {
      title: "Prompt Injection Mitigation",
      category: ["ai"],
      desc: {
        en: "Team project on AI system security: fine-tuning FLAN-T5 models with LoRA to resist prompt injection attacks.",
        de: "Teamprojekt zur Sicherheit von KI-Systemen: Fine-Tuning von FLAN-T5-Modellen mit LoRA gegen Prompt-Injection-Angriffe.",
      },
      details: {
        en: "Part of a team project on the security of AI systems. We prepared datasets of benign and malicious prompts and fine-tuned FLAN-T5 models (Large and XL) with LoRA adapters to make them more robust against prompt injection.\n\nThe model variants were compared by attack success rate and further metrics such as entropy and MSE.",
        de: "Teil eines Teamprojekts zur Sicherheit von KI-Systemen. Wir haben Datensätze mit harmlosen und bösartigen Prompts erstellt und FLAN-T5-Modelle (Large und XL) mit LoRA-Adaptern feinabgestimmt, um sie robuster gegen Prompt Injection zu machen.\n\nDie Modellvarianten wurden anhand der Angriffserfolgsrate und weiterer Metriken wie Entropie und MSE verglichen.",
      },
      role: "",
      tags: ["Python", "LLMs", "LoRA", "Jupyter"],
      color: "#a17bff",
    },
    {
      title: "Phone to 3D",
      category: ["ai"],
      desc: {
        en: "Computer vision project that turns ordinary phone photos into 3D models.",
        de: "Computer-Vision-Projekt, das gewöhnliche Handyfotos in 3D-Modelle verwandelt.",
      },
      details: {
        en: "Takes a set of photos from a regular smartphone and reconstructs a 3D model of the scene.\n\nCOLMAP estimates the camera poses and a sparse point cloud (Structure from Motion), OpenMVS densifies it and reconstructs a textured mesh (Multi-View Stereo), and Open3D is used for processing and visualization.",
        de: "Aus einer Reihe gewöhnlicher Smartphone-Fotos wird ein 3D-Modell der Szene rekonstruiert.\n\nCOLMAP schätzt die Kamerapositionen und eine dünne Punktwolke (Structure from Motion), OpenMVS verdichtet sie und rekonstruiert ein texturiertes Mesh (Multi-View Stereo), und Open3D wird für Verarbeitung und Visualisierung genutzt.",
      },
      role: "",
      tags: ["Python", "COLMAP", "OpenMVS", "Open3D"],
      color: "#b39dff",
    },
    {
      title: "SMP Web App",
      category: ["web"],
      desc: {
        en: "Full-stack event management platform built as a team, with QR code attendance and PDF diplomas.",
        de: "Full-Stack-Plattform für Eventmanagement, im Team entwickelt – mit QR-Code-Anwesenheit und PDF-Urkunden.",
      },
      details: {
        en: "A web platform for organizing events together with student assistants. Organizers manage events, participants and announcements; assistants check people in by scanning QR codes, set their availability and see their sessions; participants receive PDF diplomas.\n\nFrontend in React + TypeScript, backend in Express + Prisma on PostgreSQL, with JWT authentication and email notifications.",
        de: "Eine Webplattform, um Events gemeinsam mit studentischen Hilfskräften zu organisieren. Veranstalter:innen verwalten Events, Teilnehmende und Ankündigungen; HiWis checken Personen per QR-Code ein, tragen ihre Verfügbarkeit ein und sehen ihre Schichten; Teilnehmende erhalten PDF-Urkunden.\n\nFrontend mit React + TypeScript, Backend mit Express + Prisma auf PostgreSQL, mit JWT-Authentifizierung und E-Mail-Benachrichtigungen.",
      },
      role: "",
      tags: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL"],
      color: "#8f6cf5",
    },
  ],

  skills: [
    "Python", "Java", "TypeScript / JavaScript", "HTML / CSS", "SQL",
    "PyTorch", "LLMs", "LoRA", "MCP", "Jupyter",
    "React", "Express", "Prisma", "PostgreSQL", "Supabase", "VS Code API",
    "dbt", "Dagster", "COLMAP", "OpenMVS", "Open3D", "MeshLab",
    "Microsoft Office", "Canva", "Adobe", "iMovie", "Final Cut Pro", "Social Media",
  ],

  socials: [
    // { label: "LinkedIn", url: "https://www.linkedin.com/in/..." },
  ],
};
