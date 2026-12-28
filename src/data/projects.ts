import type { Project } from "./types.ts";

const GH = "https://github.com/Noammazouz";

export const projects: Project[] = [
  {
    slug: "firewall",
    title: "Firewall",
    tagline: "Rules managed through a web API, enforced in the Linux kernel",
    year: "2026",
    context: "Excellenteam bootcamp",
    team: "Solo project",
    stack: [
      "C",
      "Python",
      "TypeScript",
      "Linux kernel",
      "Node.js",
      "Express",
      "RabbitMQ",
      "PostgreSQL",
      "Docker",
    ],
    summary:
      "An end-to-end firewall: a Node.js API accepts rules, a Python service stores them in PostgreSQL, and a C agent on the protected machine loads them into a Linux kernel module that drops matching IPv4 packets.",
    problem:
      "Firewall rules should be easy to manage from an application, but packets are filtered inside the kernel, where there is no HTTP or JSON and an update must never be half-applied.",
    highlights: [
      "Linux kernel module in C that filters incoming and outgoing IPv4 packets through Netfilter hooks, by IP address and direction or by TCP/UDP destination port.",
      "Rulesets are validated as a whole and swapped in under RCU, so the packet path never sees a half-built set.",
      "User-space agent in C, run as a hardened systemd service, that polls the API and sends the full ruleset over Generic Netlink. If a poll fails, the kernel keeps its last ruleset.",
      "Asynchronous writes: Node.js validates each request and publishes a command to RabbitMQ, and a Python service is the only writer to PostgreSQL.",
      "Idempotent processing: each command is recorded in the same transaction as its rule change, so a redelivered message is not applied twice.",
      "More than 1,200 automated tests across the Node.js and Python services.",
    ],
    architecture: [
      { layer: "API", detail: "Node.js + Express gateway, commands published to RabbitMQ" },
      { layer: "Rules", detail: "Python consumer, the single writer to PostgreSQL" },
      { layer: "Agent", detail: "C service: HTTP polling → Generic Netlink" },
      { layer: "Kernel", detail: "Netfilter module with an RCU-protected ruleset" },
    ],
    takeaways: [
      "Keeping HTTP and JSON in user space, with only a small typed message crossing into the kernel.",
      "Designing for asynchronous writes, where accepted does not yet mean saved.",
    ],
    repo: `${GH}/Firewall`,
  },
  {
    slug: "layover-explorer",
    title: "Layover Explorer",
    tagline: "Turn long layovers into city trips",
    year: "2026",
    context: "Degree project",
    team: "With Ofek Cohen",
    stack: [
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "MySQL / MariaDB",
      "Thymeleaf",
      "Caffeine",
    ],
    summary:
      "A Spring Boot web app that finds two-leg flight routes and then surfaces points of interest near each layover airport - museums, food, nightlife, nature - filtered by interest and layover duration.",
    problem:
      "Travellers with long layovers rarely know what is reachable in the time they have. The answer needs real route data, real places and realistic travel times.",
    highlights: [
      "Flight search over real OpenFlights data: 10,000+ airports and 67,000+ routes.",
      "POI discovery via OpenStreetMap (Overpass) with driving times from OSRM.",
      "Prestige-based POI ranking from Wikidata sitelinks and Wikipedia pageviews, enriched asynchronously.",
      "Two-phase search UI: flights render instantly, POIs stream in per airport.",
      "Strict USER / ADMIN role separation with Spring Security, BCrypt and CSRF protection.",
    ],
    architecture: [
      { layer: "Web", detail: "Spring MVC + Thymeleaf server-side rendering" },
      { layer: "Service", detail: "N-tier: Controller -> Service -> Repository -> Entity" },
      { layer: "Data", detail: "Spring Data JPA on MySQL / MariaDB, Caffeine caches" },
      { layer: "Async", detail: "@Async pools for prestige scoring and cache warming" },
    ],
    takeaways: [
      "Integrating four external APIs without blocking the user.",
      "Layered architecture that keeps business logic out of controllers.",
    ],
    repo: `${GH}/Layover_Explorer`,
  },
  {
    slug: "no-one-left",
    title: "No One Left",
    tagline: "Top-down combat survival game in C++",
    year: "2025",
    context: "Degree project",
    team: "Team of four",
    stack: ["C++", "SFML", "OOP", "Design patterns"],
    summary:
      "An end-to-end survival game where a soldier must eliminate every enemy in a hostile, destructible environment while managing health, ammunition and bombs.",
    problem:
      "Games grow messy fast. The goal was an architecture where new enemies, weapons and pickups plug in without touching the core loop.",
    highlights: [
      "Modular OOP architecture built on Strategy, State and Factory patterns.",
      "Three enemy AI types: random movement, smart metrics-driven pathfinding and BFS player tracking.",
      "Weapon systems (rifle, machine gun, bazooka), bombs with area damage and destructible obstacles.",
      "Collision detection across player, enemies, projectiles and the environment.",
      "Full UI, sound effects and music.",
    ],
    architecture: [
      { layer: "Core", detail: "GameObject -> UpdateableObject / StaticObject hierarchy" },
      { layer: "Behavior", detail: "Strategy-based AI and weapons, State-driven game flow" },
      { layer: "Creation", detail: "Factory pattern for creating game objects" },
    ],
    takeaways: [
      "Design patterns as a tool for change, not decoration.",
      "Systematic debugging and testing of AI behavior.",
    ],
    repo: `${GH}/No-one-left`,
    video: "https://www.youtube.com/watch?v=DokEE1DdMGM",
  },
  {
    slug: "nba-data-lake",
    title: "NBA Data Lake",
    tagline: "Big-data pipeline from raw tables to an analytics dashboard",
    year: "2026",
    context: "Big Data Analysis course",
    team: "With Ofek Cohen",
    stack: ["Python", "DuckDB", "DuckLake", "Parquet", "SQLite", "Streamlit", "Neo4j", "SQL"],
    summary:
      "A complete data pipeline over NBA data: a partitioned Parquet data lake, advanced analytical SQL, a graph model, and an interactive Streamlit dashboard served from a SQLite gold layer.",
    problem:
      "Answering real analytical questions - home court advantage, referee upsets, whether draft position predicts career length - requires a pipeline that scales beyond a single database.",
    highlights: [
      "Data lake built with DuckDB + DuckLake on Parquet, partitioned by year and month.",
      "Six complex analytical queries using CTEs, window functions, UNION ALL and CROSS JOIN.",
      "SQLite gold layer for fast dashboard serving.",
      "Streamlit dashboard with 12 visualizations (2 interactive), dark mode and a feedback system.",
      "Graph database modeling of player, team and game relationships.",
    ],
    architecture: [
      { layer: "Bronze", detail: "Raw SQLite source tables" },
      { layer: "Lake", detail: "DuckLake over partitioned Parquet files" },
      { layer: "Gold", detail: "Aggregated SQLite tables for serving" },
      { layer: "Serve", detail: "Streamlit + Matplotlib / Seaborn dashboard" },
    ],
    takeaways: [
      "Lakehouse-style layering and partitioning.",
      "Writing SQL that answers business questions.",
    ],
    repo: `${GH}/Big_Data_Project`,
  },
  {
    slug: "chatroom",
    title: "ChatRoom",
    tagline: "Secure real-time chat web application",
    year: "2026",
    context: "Degree project",
    team: "With Ofek Cohen",
    stack: ["Node.js", "Express", "MariaDB", "EJS", "bcrypt", "Sessions"],
    summary:
      "A web chat app with a two-step registration flow, session-based authentication, message editing and deletion, live updates and debounced search.",
    problem:
      "Build a multi-user app where security and UX both matter: authentication, ownership checks and smooth updates without a heavy real-time stack.",
    highlights: [
      "bcrypt password hashing, server-side sessions and middleware-protected routes.",
      "Server-side ownership verification for edit and delete, with soft-delete for recovery.",
      "Optimized polling that only fetches changed messages and pauses when the tab is hidden.",
      "Debounced search, cross-tab logout detection and connection status indicator.",
    ],
    architecture: [
      { layer: "Web", detail: "Express + EJS templates" },
      { layer: "Auth", detail: "express-session, bcrypt, route guards" },
      { layer: "Data", detail: "MariaDB via ORM with paranoid (soft) deletes" },
    ],
    takeaways: [
      "Security as a default, not an add-on.",
      "Efficient polling as a pragmatic real-time strategy.",
    ],
    repo: `${GH}/ChatRoom`,
  },
  {
    slug: "bomberman",
    title: "Bomberman",
    tagline: "From a terminal prototype to a full SFML game",
    year: "2025",
    context: "Degree project",
    team: "With Ofek Cohen",
    stack: ["C++", "SFML", "OOP"],
    summary:
      "A maze game built twice: first as a turn-based terminal version, then as a graphical SFML game with multiple levels, guards, power-ups and a scoring system.",
    problem:
      "Learning object-oriented design by evolving one game from console output to real-time graphics without rewriting everything.",
    highlights: [
      "Multiple levels loaded from files with increasing difficulty.",
      "Guards that chase the player, bombs that destroy rocks and guards.",
      "Power-ups: freeze guards, remove a guard, extra life, extra time.",
      "Resource manager for textures and sounds, menu and help screens.",
    ],
    architecture: [
      { layer: "Control", detail: "GameController owns the loop and all object interaction" },
      { layer: "Objects", detail: "Polymorphic GameObjects hierarchy" },
      { layer: "Assets", detail: "Central resource manager for textures and sounds" },
    ],
    takeaways: ["Encapsulation and single-responsibility in practice."],
    repo: `${GH}/Bomeberman_Project`,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
