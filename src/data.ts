export interface Skill {
  name: string;
}

export interface SkillGroup {
  label: string;
  color: string;
  promise: string;
  skills: Skill[];
}

export interface ProjectStack {
  label: string;
  items: string[];
}

export interface ProjectImage {
  src: string;
  webp: string;
  width: number;
  height: number;
}

export interface CaseStudy {
  problem: string;
  built: string[];
  decisions: { title: string; issue: string; choice: string }[];
  next?: string;
}

export interface Project {
  name: string;
  outcome?: string;
  desc: string;
  problem: string;
  fullDesc: string;
  color: string;
  status: 'live' | 'beta' | 'wip';
  metrics?: { value: string; label: string }[];
  capabilities?: string[];
  caseStudy: CaseStudy;
  stack: ProjectStack[];
  github?: string;
  date?: string;
  image?: ProjectImage;
  video?: { src: string; poster: string };
  demo?: string;
  featured?: boolean;
  highlightTag?: string;
}

export interface UiChallenge {
  title: string;
  issue: string;
  solution: string;
}

export interface UiSample {
  name: string;
  desc: string;
  problem: string;
  fullDesc: string;
  color: string;
  status: 'live' | 'beta' | 'wip';
  stack: ProjectStack[];
  github: string;
  date?: string;
  image?: string;
  demo: string;
  features: string[];
  challenges?: UiChallenge[];
  featured?: boolean;
  highlightTag?: string;
}

export interface Education {
  level: string;
  school: string;
  desc: string;
  score: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  points: string[];
  stack: string[];
}

export interface PortfolioData {
  profile: {
    name: string;
    username: string;
    title: string;
    status: string;
    location: string;
    available: boolean;
    timezone: string;
    responseTime: string;
    roles: string[];
    summary: string;
  };
  education: Education[];
  skills: SkillGroup[];
  otherSkills: { name: string; emoji: string }[];
  exploring: string[];
  projects: Project[];
  uiSamples: UiSample[];
  experience: Experience[];
  certifications: { issuer: string; name: string; year: string; href?: string }[];
  achievements: string[];
  achievementStats: { value: string; label: string; detail: string }[];
  socials: {
    id: 'website' | 'linkedin' | 'github' | 'email' | 'leetcode' | 'resume';
    label: string;
    value: string;
    href: string;
    color: string;
    path?: string;
  }[];
}

export const PROJECTS_TO_DISPLAY: ReadonlySet<string> = new Set(['BraceRCE', 'VidSync AI', 'EGCA']);
export const PIPELINE_PROJECT = 'n8n News Aggregator';

export const HERO = {
  pitch: ['Full-stack engineer building secure backends and ', 'auditable AI', ', end to end.'],
  headline: ['Full-stack engineer. I build secure backends, ', 'auditable AI', ', and automation that runs itself.'],
  summary: 'Final-year CSE student at BTKIT Dwarahat. React, Node, FastAPI and Docker, with research in evidence-governed AI screening.',
  now: [
    { label: 'Researching', value: 'EGCA, evidence-governed AI screening' },
    { label: 'Exploring', value: 'MCP and research workflows' },
    { label: 'Studying', value: 'Final year, BTKIT Dwarahat' },
  ],
  forte: [
    { title: 'Sandboxed backends', project: 'BraceRCE', detail: 'Docker isolation and real-time rooms' },
    { title: 'Auditable AI', project: 'EGCA', detail: 'Visual checks and audit trails' },
    { title: 'Automation pipelines', project: 'n8n News Aggregator', detail: 'Scheduled news digests' },
    { title: 'Product interfaces', project: 'VidSync AI', detail: 'RAG answers with timestamped links' },
  ],
} as const;

export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: "Dev Sharma",
    username: "Devsharma08",
    title: "Full-Stack Developer",
    status: "Open to internships & full-time roles · 2027",
    location: "Almora, India",
    available: true,
    timezone: "IST (UTC+5:30)",
    responseTime: "< 12 hours",
    roles: [
      "Full-Stack Developer",
      "MERN / MEAN Stack",
      "AI & Real-Time Applications"
    ],
    summary: "Full-stack developer experienced with React, Node.js, TypeScript, cloud infrastructure, and building web applications, APIs, and AI-powered projects."
  },
  
  education: [
    {
      level: "B.Tech, Computer Science & Engineering",
      school: "BTKIT Dwarahat, Almora, Uttarakhand",
      desc: "2023 – 2027",
      score: "7.7 / 10 CGPA"
    },
  ],
  
  skills: [
    {
      label: "Backend & APIs",
      color: "#98c379",
      promise: "Services that stay up and stay secure",
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "FastAPI" },
        { name: "GraphQL" },
        { name: "WebSockets" },
        { name: "JWT + RBAC" }
      ]
    },
    {
      label: "Data & queues",
      color: "#e5c07b",
      promise: "State that survives restarts",
      skills: [
        { name: "PostgreSQL" },
        { name: "MongoDB" },
        { name: "Prisma" },
        { name: "Redis" },
        { name: "BullMQ" }
      ]
    },
    {
      label: "AI & LLMs",
      color: "#e06c75",
      promise: "Models with guardrails and evidence",
      skills: [
        { name: "Gemini API" },
        { name: "RAG" },
        { name: "Ollama" },
        { name: "PaddleOCR" }
      ]
    },
    {
      label: "Frontend",
      color: "#61afef",
      promise: "Interfaces that load fast and read clearly",
      skills: [
        { name: "React" },
        { name: "Next.js" },
        { name: "Angular" },
        { name: "Tailwind CSS" }
      ]
    },
    {
      label: "Infra & automation",
      color: "#56b6c2",
      promise: "Shipping it, scheduling it, running it",
      skills: [
        { name: "Docker" },
        { name: "AWS EC2" },
        { name: "GitHub Actions" },
        { name: "n8n" }
      ]
    },
    {
      label: "Languages",
      color: "#c678dd",
      promise: "The tools beneath the tools",
      skills: [
        { name: "TypeScript" },
        { name: "JavaScript" },
        { name: "Python" },
        { name: "Java" },
        { name: "SQL" }
      ]
    }
  ],
  
  otherSkills: [
    { name: "Git Version Control", emoji: "🐙" },
    { name: "Jest Testing", emoji: "🧪" },
    { name: "Postman API Testing", emoji: "🚀" },
    { name: "Oracle Cloud Certifications", emoji: "☁️" }
  ],
  exploring: ["MCP", "Research"],
  
  experience: [
    {
      company: "Evidence-Governed Candidate Assessment",
      role: "Undergraduate Research Collaborator",
      duration: "2026 – Present",
      location: "B.Tech Minor Project",
      points: ["Built an evidence-governed resume-screening research pipeline with visual PDF verification and auditable outputs."],
      stack: ["Python", "FastAPI", "PaddleOCR"]
    },
    {
      company: "Eascode",
      role: "Full-Stack Developer Intern",
      duration: "Jan 2026 – Mar 2026",
      location: "Internship",
      points: [
        "Improved React and Node.js performance through API request batching and render-path cleanup.",
        "Automated PDF generation with validation checks to standardize output and reduce manual QA.",
        "Wrote 30+ Jest tests for regression coverage and documented 15+ team-adopted process improvements."
      ],
      stack: ["React", "Node.js", "Jest"]
    },
    {
      company: "MobileCoderz",
      role: "MERN / MEAN Stack Intern",
      duration: "Jul 2025 – Aug 2025",
      location: "Internship",
      points: [
        "Delivered sprint features across the MERN/MEAN stack with reusable UI components and REST APIs.",
        "Enforced access control with JWT authentication and RBAC middleware across application flows.",
        "Increased team execution speed by 15% through reusable components, documentation, and structured handoffs."
      ],
      stack: ["React", "Angular", "Node.js", "Express.js", "MongoDB"]
    }
  ],
  
  projects: [
    {
      name: "VidSync AI",
      video: { src: "/project-previews/vidsync-loop.mp4", poster: "/project-previews/vidsync-loop-poster.webp" },
      outcome: "Ask about a YouTube stream and get timestamped answers grounded in its transcript and live chat.",
      desc: "A stream-focused RAG pipeline combines transcript and live-chat context, then streams answers with deep links.",
      problem: "Finding useful context in a YouTube stream means connecting the video transcript with its live chat.",
      fullDesc: "Built a RAG pipeline that syncs YouTube transcripts with live chat and streams answers with deep links. Moved embedding generation to the Gemini API to reduce low-memory crashes while keeping Ollama lightweight, and added fallback handling for YouTube cloud-IP authentication restrictions.",
      color: "#e5c07b",
      status: "live",
      capabilities: ["Transcript + live chat", "Timestamped deep links", "SSE answer streaming"],
      date: "May – Jun 2026",
      image: { src: "/project-previews/vidsync.png", webp: "/project-previews/vidsync.webp", width: 1024, height: 1024 },
      caseStudy: {
        problem: "Finding a useful moment in a stream means connecting a question to both its transcript and live chat.",
        built: [
          "A RAG pipeline that combines transcript and chat context.",
          "Timestamped deep links and streamed answers over SSE.",
          "Gemini-based embeddings to reduce low-memory crashes while keeping Ollama lightweight."
        ],
        decisions: [
          { title: "Keep local inference lightweight", issue: "Embedding generation contributed to low-RAM crashes.", choice: "Moved embedding generation to the Gemini API so Ollama could focus on inference." },
          { title: "Make ingestion more resilient", issue: "YouTube cloud-IP authentication restrictions interrupted ingestion.", choice: "Added fallback strategies to improve ingestion reliability." },
          { title: "Keep answers tied to the source", issue: "Stream context is hard to verify without a way back to the moment.", choice: "Return timestamped deep links and stream answers over SSE." }
        ]
      },
      stack: [
        { label: "app", items: ["Next.js", "React", "TypeScript", "Node.js", "Express.js"] },
        { label: "AI & data", items: ["Redis", "Gemini API", "Ollama", "YouTube Data API", "RAG"] },
        { label: "delivery", items: ["Server-Sent Events (SSE)", "Docker"] }
      ],
      github: "https://github.com/Devsharma08/VidSync_Backend",
      demo: "https://vidsync.devsharma.dev",
    },
    {
      name: "BraceRCE",
      video: { src: "/project-previews/bracerce-loop.mp4", poster: "/project-previews/bracerce-loop-poster.webp" },
      outcome: "Runs untrusted code in hardened Docker sandboxes across five languages, then turns it into live 1v1 coding battles.",
      desc: "An async code-execution platform with hardened Docker isolation, queued execution, and real-time 1v1 coding rooms.",
      problem: "Developers need a way to run code in multiple languages and compete in live coding rooms.",
      fullDesc: "Built an async code-execution backend on AWS EC2 with BullMQ and Redis, running five languages in hardened Docker sandboxes with no Linux capabilities, a read-only filesystem, and CPU, memory, and time limits. Added WebSocket 1v1 rooms with live progress, matchmaking, Elo scoring, and replay.",
      capabilities: ["Docker sandboxes in 5 languages", "Queued runs with BullMQ and Redis", "Live 1v1 rooms over WebSockets"],
      color: "#61afef",
      status: "live",
      date: "Apr – Aug 2026",
      image: { src: "/project-previews/bracerce.png", webp: "/project-previews/bracerce.webp", width: 1918, height: 882 },
      caseStudy: {
        problem: "Executing untrusted submissions needs strict isolation without blocking the request path; live coding battles also need responsive progress updates.",
        built: [
          "Five language runtimes in Docker sandboxes with no Linux capabilities, a read-only filesystem, and CPU, memory, and time limits.",
          "BullMQ and Redis on AWS EC2 keep code execution off the request path.",
          "WebSocket 1v1 rooms with live progress, matchmaking, Elo scoring, and replay.",
          "214 visible, hidden, and edge-case tests; 98.4% database pre-flight pass rate."
        ],
        decisions: [
          { title: "Restrict the execution environment", issue: "User-submitted code must not inherit host permissions or write freely.", choice: "Run each workload in a hardened Docker sandbox with dropped capabilities, read-only filesystem, and resource limits." },
          { title: "Move execution off the request path", issue: "Code execution can outlast a normal API request.", choice: "Use BullMQ and Redis to queue work and return progress asynchronously." },
          { title: "Make battles observable", issue: "A coding room needs synchronized feedback and a replayable result.", choice: "Use WebSocket rooms for live progress, matchmaking, Elo scoring, and battle replay." }
        ]
      },
      stack: [
        { label: "core stack", items: ["React", "TypeScript", "Node.js", "GraphQL", "WebSockets", "BullMQ", "Redis", "Docker", "AWS EC2", "PostgreSQL", "Prisma", "Monaco Editor"] }
      ],
      github: "https://github.com/Devsharma08/BRACE_RCE",
      demo: "https://bracerce.devsharma.dev",
    },
    {
      name: "EGCA",
      outcome: "Auditable resume screening with five stages, signed outputs, and visual checks for hidden PDF text.",
      desc: "A five-stage resume-screening research project built as a two-person B.Tech minor project.",
      problem: "Resume screening needs verifiable evidence and defenses against hidden PDF text and prompt injection.",
      fullDesc: "A five-stage screening pipeline with signed outputs and a tamper-evident audit trail. Visual verification cross-checks extracted PDF text against rendered pages to detect hidden text and prompt injection.",
      color: "#65a30d",
      status: "wip",
      date: "2026 – Present",
      capabilities: ["Visual PDF verification", "Signed outputs", "Tamper-evident audit trail"],
      caseStudy: {
        problem: "Resume screening must be evidence-based and robust to hidden PDF text or prompt injection.",
        built: [
          "A five-stage screening pipeline with signed outputs and a tamper-evident audit log.",
          "A visual-verification stage that checks extracted PDF text against the rendered page.",
          "Governance and normalization measured under 0.02 seconds per document."
        ],
        decisions: [
          { title: "Cross-check the PDF representation", issue: "A text layer can contain content that is not visible on the rendered page.", choice: "Compare extracted text with rendered-page evidence and flag mismatches." },
          { title: "Preserve an audit trail", issue: "Screening decisions need traceable, tamper-evident evidence.", choice: "Record outputs in an audit log and sign generated results." },
          { title: "Measure agreement against a corpus", issue: "Text extraction and OCR can disagree on real documents.", choice: "Evaluate OCR-to-text-layer line agreement on a 66-PDF corpus." }
        ]
      },
      stack: [
        { label: "research stack", items: ["Python", "FastAPI", "PaddleOCR"] }
      ],
    },
    {
      name: "n8n News Aggregator",
      outcome: "One deduplicated, categorized tech digest from Hacker News, GitHub trending and RSS, collected by scheduled n8n workflows.",
      desc: "Four n8n workflows collect tech news from three source types, then merge, deduplicate and categorize it.",
      problem: "Following Hacker News, GitHub and RSS feeds means checking several places and seeing the same story more than once.",
      fullDesc: "Built four n8n workflows: a scheduled Hacker News collector (Algolia API, last 24 hours), a GitHub trending search, an RSS and Atom reader, and an orchestrator that runs the sources and consolidates their results. Items are merged, deduplicated and categorized.",
      color: "#a3e635",
      status: "beta",
      date: "Dec 2026",
      metrics: [
        { value: "3", label: "source types" },
        { value: "4", label: "n8n workflows" },
        { value: "8:00", label: "daily schedule" }
      ],
      capabilities: ["Scheduled Hacker News digest", "GitHub trending search", "RSS and Atom feeds"],
      caseStudy: {
        problem: "Keeping up with Hacker News, GitHub trending and several RSS feeds means checking multiple places and seeing the same story more than once.",
        built: [
          "A scheduled workflow that queries Hacker News through the Algolia API for stories from the last 24 hours across topics such as Python, AI, web, frontend, TypeScript, cloud and Kubernetes.",
          "A GitHub workflow that searches trending repositories for AI/ML, Python, JavaScript/TypeScript and DevOps over the last 48 hours.",
          "An RSS and Atom workflow that reads feeds by category and emits one item per entry.",
          "An orchestrator that runs the source workflows and consolidates their results into merged, deduplicated, categorized items."
        ],
        decisions: [
          { title: "Keep each source its own workflow", issue: "Hacker News, GitHub and RSS each have different parameters and failure modes.", choice: "Run the GitHub and RSS sources as separate workflows that an orchestrator calls, so each one can change on its own." },
          { title: "Work within GitHub's unauthenticated limit", issue: "GitHub search without a token is rate-limited.", choice: "Limit the search to four topic queries over a 48-hour window." },
          { title: "Digest only what is new", issue: "A daily digest is noisy if it repeats old stories.", choice: "Query Hacker News for the last 24 hours on an 8:00 AM schedule, then deduplicate across sources." }
        ],
        next: "Publish each run as a JSON digest that this page can show."
      },
      stack: [
        { label: "automation", items: ["n8n", "Algolia HN API", "GitHub Search API", "RSS / Atom"] }
      ],
      github: "https://github.com/Devsharma08/n8n-news-aggregator"
    },
    {
      name: "GifLab",
      video: { src: "/project-previews/giflab-loop.mp4", poster: "/project-previews/giflab-loop-poster.webp" },
      outcome: "Edit and convert GIFs and video in the browser with FFmpeg WebAssembly.",
      desc: "A browser-native GIF and video editing tool that processes media locally with FFmpeg WASM.",
      capabilities: ["GIF + MP4 conversion", "Filters, stickers + text", "Compression"],
      problem: "Media conversion and lightweight edits should not require uploading files to a server for processing.",
      fullDesc: "GifLab handles GIF and MP4 conversion in the browser with FFmpeg WebAssembly, including filters, stickers, text overlays, and compression. The project also integrates Cloudinary and Giphy.",
      color: "#a3e635",
      status: "live",
      caseStudy: {
        problem: "GIF and video conversion and basic edits should be possible in the browser without sending source media to a processing server.",
        built: [
          "In-browser GIF and MP4 conversion with FFmpeg WebAssembly.",
          "Editing tools for filters, stickers, text overlays, and compression.",
          "Cloudinary and Giphy integrations."
        ],
        decisions: [
          { title: "Process media in the browser", issue: "Media conversion can expose private source files when processing is remote.", choice: "Use FFmpeg WebAssembly for browser-native conversion." },
          { title: "Keep common edits together", issue: "Small edits should not require a separate tool for each operation.", choice: "Combine filters, stickers, text overlays, and compression in one editor." },
          { title: "Connect media services", issue: "The project also needs access to hosted media and GIF content.", choice: "Integrate Cloudinary and Giphy." }
        ]
      },
      stack: [
        { label: "core engine", items: ["Vite", "React", "FFmpeg WASM", "Tailwind CSS"] },
        { label: "integrations", items: ["Cloudinary", "Giphy API", "IntersectionObserver"] }
      ],
      github: "https://github.com/Devsharma08/GifLab",
      demo: "https://gif-lab.vercel.app"
    },
  ],
  
  uiSamples: [
    {
      name: "Apple iPhone 15 Pro Showcase",
      desc: "A high-performance, visually stunning interactive showcase of the Apple iPhone 15 Pro landing page.",
      problem: "A static product page cannot convey a device's details and finishes as naturally as an interactive, real-time product experience.",
      fullDesc: "An advanced frontend clone focusing on Three.js 3D model rendering, scroll-bound entrance timelines, and high-fidelity video carousel progression. Focuses on premium Apple-standard animations and pixel-perfect layouts.",
      color: "#56b6c2",
      status: "live",
      date: "DATE UNLISTED",
      stack: [
        { label: "frontend & 3D", items: ["React.js", "Vite", "Three.js", "React Three Fiber", "React Three Drei", "GSAP (ScrollTrigger)", "Tailwind CSS"] }
      ],
      github: "https://github.com/Devsharma08/apple-website-clone",
      demo: "https://apple-webpage-clone-dun.vercel.app/",
      features: [
        "3D Model Interaction: Real-time 3D models with controls to rotate and view from any angle.",
        "Dynamic Configurations: Custom switching of colors and screen sizes with immediate model/UI updates.",
        "Apple-style Video Carousel: Custom video transitions, progress indicators, and staggered text fades.",
        "GSAP Timeline Animations: Fluid entrance animations and scrub-bound transitions driven by ScrollTrigger."
      ],
      challenges: [
        {
          title: "WebGL Context Exhaustion",
          issue: "Browsers crashing or failing to load when instantiating multiple Canvas renderers across different grid items.",
          solution: "Used Drei's View utility to route multiple 3D scenes through a single global Canvas container, keeping resource usage to a minimum."
        },
        {
          title: "State-Driven Video Sync",
          issue: "Tracking progress buffers and triggering transitions on video end without causing infinite React render loops.",
          solution: "Managed the playhead metadata and tracking states using useRef and useEffect hooks to avoid triggering component-wide updates."
        },
        {
          title: "Typography Baseline Alignment",
          issue: "Mixed-size typography headers in headers appearing vertically misaligned relative to icons.",
          solution: "Leveraged Tailwind's items-baseline layout rules to align text elements by their typographic baselines."
        }
      ],
      featured: true,
      highlightTag: "VISUAL MASTERPIECE"
    },
    {
      name: "Brainwave AI Landing Page",
      desc: "A polished landing page replica for the Brainwave AI chat application, featuring premium dark aesthetics.",
      problem: "AI products need to explain a complex set of capabilities in a way that feels clear, engaging, and cohesive rather than static or overwhelming.",
      fullDesc: "A landing page recreation built to study modern SaaS landing designs. Implements smooth parallax scrolling elements, custom SVG-bordered vectors, conic gradients, and scroll lock controls to deliver a premium user experience.",
      color: "#98c379",
      status: "live",
      date: "APR 2026",
      stack: [
        { label: "frontend", items: ["React 19", "Tailwind CSS v4", "Vite 8", "React Just Parallax", "Body Scroll Lock", "React Router DOM"] }
      ],
      github: "https://github.com/Devsharma08/Brainwave",
      demo: "https://brainwave-two-nu.vercel.app/",
      features: [
        "Header Navigation: Fixed position navbar with backdrop filters, custom mobile overlays, and body scroll lockout.",
        "Parallax Hero: Mouse-tracking parallax background rings, gradient outlines, and rotating orbit shapes.",
        "Clip-Path Features: Custom SVG clip-paths for complex feature cards and grid designs.",
        "Conic Gradients: Elegant colorful gradient borders enclosing pricing grids and roadmap cards."
      ],
      challenges: [
        {
          title: "Mobile Navigation Lockout",
          issue: "Preventing viewport scrolling on the main document body when the mobile navigation overlay is open.",
          solution: "Utilized a body scroll lock manager to restrict touch-move events exclusively on the document root while preserving internal menu scrolling."
        },
        {
          title: "Conic Gradient Vector Borders",
          issue: "Rendering high-resolution gradient borders that scale dynamically to complex card dimensions.",
          solution: "Engineered SVGs with absolute positioning layers, relative clip-paths, and gradient fills to act as background frames behind cards."
        }
      ],
      featured: true,
      highlightTag: "FEATURED"
    },
    {
      name: "OH Studio Showcase",
      desc: "A sleek, responsive, and highly interactive frontend replica of the OH Studio originally designed to showcase a modern design portfolio.",
      problem: "A creative portfolio needs to present visual work with motion and rich media while keeping browsing smooth and responsive.",
      fullDesc: "OH Studio is a custom-designed frontend portfolio replica focusing heavily on high-end animations, interactive transitions, and modern aesthetics. Utilizes native Framer Motion timelines for fluid scrolling loops and hover-bound gestures. Includes high-resolution media handling with inline, muted, auto-playing background videos and responsive vector graphics.",
      color: "#c678dd",
      status: "live",
      date: "APR 2026",
      stack: [
        { label: "frontend", items: ["React 19", "Vite", "Tailwind CSS v4", "Framer Motion", "Lottie React", "Lucide React"] }
      ],
      github: "https://github.com/Devsharma08/oh-studio",
      demo: "https://oh-studio-eta.vercel.app/",
      features: [
        "Infinite Scrolling Carousel: Utilizes Framer Motion for a seamlessly looping, smooth-scrolling hero section.",
        "Draggable Interactions: Hovering or clicking pauses auto-scroll animations dynamically.",
        "Dynamic Lottie Animations: High-quality SVG animations implemented natively via lottie-react.",
        "Modern UI & Typography: Tight tracking, text-balance, and tailored CSS styles using Tailwind v4.",
        "Rich Media Support: Integrated AVIF images and inline auto-playing .mp4 video backgrounds."
      ],
      challenges: [
        {
          title: "Handling Default Exports across Modules",
          issue: "Vite dev and production builds crashing due to direct default imports from CJS-packaged animation modules.",
          solution: "Implemented robust loader guards checking wrapper formats (LottieImport.default || LottieImport) to safely instantiate components."
        },
        {
          title: "Auto-pausing CSS vs Framer Motion",
          issue: "Handling play/pause triggers uniformly under rapid pointer movement without breaking motion states.",
          solution: "Coupled React synthetic pointer states for control triggers with high-specificity CSS rules to assure reliable mouse interactions."
        }
      ]
    },
    {
      name: "Basic Agency Showcase",
      desc: "A pixel-perfect, highly detailed interactive frontend showcase of the Basic Agency landing page.",
      problem: "Recreating a highly art-directed agency site means coordinating preloaders, video, scroll transitions, and theme changes without jarring motion.",
      fullDesc: "A detailed frontend recreation of the design language of Basic Agency, showcasing staggered entrance animations, scroll-triggered theme shifts, and custom video transitions. Integrates IntersectionObserver to toggle application styles dynamically based on the user's scroll position.",
      color: "#61afef",
      status: "live",
      date: "MAY 2026",
      stack: [
        { label: "frontend", items: ["React 19", "Vite 8", "Tailwind CSS v4", "tailwindcss-animate"] }
      ],
      github: "https://github.com/Devsharma08/basic-agency",
      demo: "https://basic-agency-seven.vercel.app/",
      features: [
        "Preload Sequence: Entrance text fades in from the bottom, followed by a white background strip sliding up (800ms).",
        "Hero Video Entrance: Auto-playing hero video slides in from the bottom (1000ms) once preloading signals completion.",
        "Intersection Observer Theme Toggle: Seamless transition to dark theme once the user scrolls to the Connect section."
      ],
      challenges: [
        {
          title: "Preloader Animation Orchestration",
          issue: "Preventing race conditions between preloader exit transitions and hero entrance schedules.",
          solution: "Constructed a state-driven callback mechanism that ensures the child components wait for preloader's onFinish trigger before mounting entry transitions."
        },
        {
          title: "Fluid Theme Shifting",
          issue: "Achieving high-performance background color fades on scroll without causing repaint stuttering in mobile browsers.",
          solution: "Utilized dynamic root CSS custom variables triggered by the IntersectionObserver API, offloading color fades to hardware-accelerated paint pipelines."
        }
      ]
    },
    {
      name: "Backstage Talks Magazine",
      desc: "A pixel-perfect, fully responsive replica of the visually striking Backstage Talks magazine website.",
      problem: "A digital magazine needs to make issue-by-issue browsing feel focused while keeping navigation and visual transitions in sync with scrolling.",
      fullDesc: "A detailed frontend clone showcasing synchronized scroll-spying, dynamically transitioning viewport backgrounds, and zero-dependency CSS snap-scrolling. Employs pointer-event overrides to allow smooth navigation interaction without layout conflicts.",
      color: "#e5c07b",
      status: "live",
      date: "APR 2026",
      stack: [
        { label: "frontend", items: ["React.js", "Vite", "Tailwind CSS", "Intersection Observer API", "CSS Scroll Snapping"] }
      ],
      github: "https://github.com/Devsharma08/Backstage-talk",
      demo: "https://backstage-talk-pied.vercel.app/",
      features: [
        "Dynamic Background Transitions: The viewport background fluidly transitions its color scheme as issues scroll by.",
        "Scroll Snapping: CSS snap-scrolling (y mandatory, snap-stop always) centers pages perfectly inside the viewport.",
        "Scroll-Spy Navigation: High-efficiency IntersectionObserver tracks the active cover and highlights sidebar links.",
        "Responsive Overlay Layouts: Overlay structures adapt gracefully across mobile, tablet, and ultrawide viewports."
      ],
      challenges: [
        {
          title: "State Lifting for Global Context",
          issue: "Synchronizing background color shifts across separate sections behind fixed header overlays without tearing.",
          solution: "Lifted the active index/color state to the root layout container, keeping scroll panels separate from the floating UI layers."
        },
        {
          title: "Pointer Events Engineering",
          issue: "Fixed full-screen navigation overlays blocking scroll gestures on scrollable container rows.",
          solution: "Structured pointer-events-none layout wrappers, re-enabling pointer-events-auto exclusively on specific buttons/links."
        },
        {
          title: "Data-Attributes over Hardcoded IDs",
          issue: "Matching observer boundaries to active colors dynamically as pages scale.",
          solution: "Injected dynamic dataset variables (data-color, data-index) directly onto render loops, letting the intersection observer query parameters procedurally."
        }
      ]
    }
  ],
  
  certifications: [
    { issuer: "Oracle Cloud", name: "OCI Generative AI Professional", year: "2025–26" },
    { issuer: "Oracle Cloud", name: "OCI AI Foundations Associate", year: "2025–26" },
    { issuer: "Oracle Cloud", name: "OCI Foundations Associate", year: "2025–26" }
  ],
  
  achievements: [
    "Competitive programming: 250+ LeetCode problems solved, top 4% of accounts (96th percentile).",
    "Hackathons and events: Led team DeepShiva to the national hackathon finals, presenting a tourism recommendation model to the Governor; led teams in multiple hackathons and organized college events."
  ],

  achievementStats: [
    { value: "Top 4%", label: "LeetCode", detail: "250+ problems · 96th percentile" },
    { value: "National finals", label: "Hackathon", detail: "Team DeepShiva · presented the tourism model to the Governor" },
    { value: "3×", label: "Oracle OCI", detail: "GenAI Professional · AI Foundations · Foundations" },
  ],
  
  socials: [
    {
      id: "website",
      label: "Website",
      value: "devsharma.dev",
      href: "https://devsharma.dev",
      color: "#56b6c2",
      path: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/dev-sharma-708074321",
      href: "https://linkedin.com/in/dev-sharma-708074321",
      color: "#0077b5",
      path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/Devsharma08",
      href: "https://github.com/Devsharma08",
      color: "#61afef",
      path: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.003-.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
    },
    {
      id: "email",
      label: "Email",
      value: "devsharma08072004@gmail.com",
      href: "mailto:devsharma08072004@gmail.com",
      color: "#98c379",
      path: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
    },
    {
      id: "leetcode",
      label: "LeetCode",
      value: "leetcode.com/u/Dev_sharma87",
      href: "https://leetcode.com/u/Dev_sharma87/",
      color: "#ffa116"
    },
    {
      id: "resume",
      label: "Resume",
      value: "resume.pdf",
      href: "/resume.pdf",
      color: "#7c3aed",
      path: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"
    }
  ]
};
