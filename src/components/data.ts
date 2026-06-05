import type { Education, Experience, Project, SkillGroup } from "./types";

export const education: Education[] = [
  {
    school: "Birla Institute of Technology and Science",
    location: "Pilani, India",
    program: "Bachelor of Science in Computer Science",
    score: "CGPA 8.75",
    period: "Aug 2024 - May 2027",
  },
  {
    school: "Scaler School of Technology",
    location: "Bengaluru, Karnataka",
    program: "BS + MS in Computer Science",
    score: "CGR 8.80",
    period: "Aug 2024 - May 2028",
  },
];

export const experience: Experience[] = [
  {
    company: "InterviewBee AI",
    role: "SDE Intern",
    period: "Jun 2025 - Oct 2025",
    logo: {
      src: "https://interviewbee.ai/images/logo/logo-light.svg",
      alt: "InterviewBee AI logo",
      href: "https://interviewbee.ai/",
    },
    points: [
      "Integrated a voice AI agent that reduced audio processing latency by 30% while maintaining 99% uptime during concurrent sessions.",
      "Engineered a real-time streaming pipeline for LLM interview feedback with sub-200ms latency.",
      "Built an event-driven suggestion engine using bi-directional socket events, cutting live response latency by 40%.",
    ],
  },
  {
    company: "Infigon Futures",
    role: "Full Stack Developer Intern",
    period: "Apr 2025 - May 2025",
    logo: {
      src: "https://www.infigonfutures.com/_next/image?q=75&url=%2Fv2%2Fimages%2Fshared%2Finfigon-log-white.png&w=384",
      alt: "Infigon Futures logo",
      href: "https://www.infigonfutures.com/",
    },
    points: [
      "Created a one-click marketing asset generator with generative AI, reducing design turnaround by more than 80%.",
      "Developed a centralized lead management platform for sales and operations workflows.",
      "Revamped core landing pages to improve architecture, engagement, and conversion quality.",
    ],
  },
  {
    company: "WaveNxt Technologies",
    role: "SDE Intern",
    period: "Feb 2025 - Apr 2025",
    logo: {
      src: "https://www.google.com/s2/favicons?domain=wavenxt.com&sz=128",
      alt: "WaveNxt Technologies icon",
      href: "https://www.wavenxt.com/",
    },
    points: [
      "Worked on full-stack development and validation of test software for modern test and measurement systems.",
      "Implemented live backend-to-frontend data streaming with Socket.IO for dynamic test-parameter graphs.",
      "Engineered backend services to compute and persist Wi-Fi performance metrics with fewer processing errors.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "PRism",
    stack: ["FastAPI", "LangGraph", "LangChain", "OpenRouter", "Next.js", "PostgreSQL"],
    summary: "AI agent that reviews GitHub PRs and delivers automated, actionable code feedback.",
    repo: "https://github.com/akshat-code21/PRism",
    live: "https://pr-agent.akshat21.me",
    points: [
      "Automates review agents that parse git diffs and enforce security and maintainability checks.",
      "Injects AI-generated insights back into GitHub as threaded review comments.",
      "Uses PyGitHub and Unidiff to extract structured diffs for reliable LLM feedback.",
    ],
  },
  {
    name: "Quizly",
    stack: ["TypeScript", "React", "Bun", "Express", "Prisma", "PostgreSQL", "WebSockets", "Clerk"],
    summary: "Full-stack quiz platform with code-based join, timed sessions, and live WebSocket leaderboards.",
    repo: "https://github.com/akshat-code21/realtime-quiz-app",
    live: "https://quizly.akshat21.me",
    points: [
      "Built low-latency quiz synchronization for concurrent users with WebSockets and Bun.",
      "Integrated Clerk authentication and TanStack Query caching to reduce redundant API calls.",
      "Designed a scalable Prisma and PostgreSQL schema for rapid state updates.",
    ],
  },
  {
    name: "DSA Tutor",
    stack: ["TypeScript", "LangChain", "Next.js", "PGVector", "Vercel AI SDK", "PostgreSQL"],
    summary: "RAG-powered DSA tutor for instant algorithm explanations.",
    repo: "https://github.com/akshat-code21/dsa-helper",
    live: "https://dsa-helper.akshat21.me",
    points: [
      "Uses a custom PGVector and LangChain RAG pipeline for source-backed DSA explanations.",
      "Streams responses through Next.js and the Vercel AI SDK for a snappy chat experience.",
      "Persists multi-session chat history with Prisma and PostgreSQL for reliable thread isolation.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    description: "Daily programming foundations for typed web apps, backend logic, and automation.",
    signal: "Typed product code",
    skills: ["TypeScript", "Java", "JavaScript", "Python"],
  },
  {
    name: "Agentic Systems",
    description: "LLM workflows, retrieval pipelines, graph orchestration, and source-backed AI experiences.",
    signal: "AI product layer",
    skills: ["LangChain", "LangGraph", "CrewAI", "PGVector", "AI SDK"],
  },
  {
    name: "Backend",
    description: "APIs, real-time streams, sockets, schema design, and service architecture.",
    signal: "Realtime systems",
    skills: ["Express", "Node.js", "WebSockets", "Prisma", "Design Patterns", "Hono", "Socket.IO", "NestJS", "Bun"],
  },
  {
    name: "Frontend",
    description: "React interfaces with clean state, fast data fetching, and polished Tailwind UI.",
    signal: "Interface craft",
    skills: ["React.js", "Next.js", "Tailwind CSS", "shadcn/ui", "Redux", "TanStack Query"],
  },
  {
    name: "Infrastructure",
    description: "Databases, cloud primitives, monorepo workflows, and deployment-ready systems.",
    signal: "Scale + deploy",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Monorepo", "Turborepo", "AWS EC2", "AWS S3", "AWS Lambda", "GCP"],
  },
];

export const techLogos: Record<string, string> = {
  TypeScript: "https://cdn.simpleicons.org/typescript/3178C6",
  Java: "https://cdn.simpleicons.org/openjdk/E76F00",
  JavaScript: "https://cdn.simpleicons.org/javascript/F7DF1E",
  Python: "https://cdn.simpleicons.org/python/3776AB",
  LangChain: "https://cdn.simpleicons.org/langchain/1DB954",
  LangGraph: "https://cdn.simpleicons.org/langchain/1DB954",
  PGVector: "https://cdn.simpleicons.org/postgresql/4169E1",
  "AI SDK": "https://cdn.simpleicons.org/vercel/475569",
  Express: "https://cdn.simpleicons.org/express/64748B",
  "Node.js": "https://cdn.simpleicons.org/nodedotjs/5FA04E",
  WebSockets: "https://cdn.simpleicons.org/socketdotio/64748B",
  Prisma: "https://cdn.simpleicons.org/prisma/5B6EAE",
  Hono: "https://cdn.simpleicons.org/hono/E36002",
  "Socket.IO": "https://cdn.simpleicons.org/socketdotio/64748B",
  NestJS: "https://cdn.simpleicons.org/nestjs/E0234E",
  Bun: "https://cdn.simpleicons.org/bun/F9F1E1",
  "React.js": "https://cdn.simpleicons.org/react/149ECA",
  "Next.js": "https://cdn.simpleicons.org/nextdotjs/475569",
  "Tailwind CSS": "https://cdn.simpleicons.org/tailwindcss/06B6D4",
  "shadcn/ui": "https://cdn.simpleicons.org/shadcnui/475569",
  Redux: "https://cdn.simpleicons.org/redux/764ABC",
  "TanStack Query": "https://cdn.simpleicons.org/reactquery/FF4154",
  PostgreSQL: "https://cdn.simpleicons.org/postgresql/4169E1",
  MySQL: "https://cdn.simpleicons.org/mysql/4479A1",
  MongoDB: "https://cdn.simpleicons.org/mongodb/47A248",
  Turborepo: "https://cdn.simpleicons.org/turborepo/EF4444",
  "AWS EC2": "https://cdn.simpleicons.org/amazonec2/FF9900",
  "AWS S3": "https://cdn.simpleicons.org/amazons3/569A31",
  "AWS Lambda": "https://cdn.simpleicons.org/awslambda/FF9900",
  GCP: "https://cdn.simpleicons.org/googlecloud/4285F4",
};

export const featuredTech = [
  "TypeScript",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "LangChain",
  "LangGraph",
  "PostgreSQL",
  "Prisma",
  "Socket.IO",
  "Bun",
  "AWS Lambda",
  "GCP",
];

export const navItems = [
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
];
