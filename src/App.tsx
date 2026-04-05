import { motion } from 'motion/react';
import {
  Award,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  Cloud,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  LayoutGrid,
  Mail,
  MessageSquare,
  Server,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Workflow,
} from 'lucide-react';

type SkillCategory = {
  title: string;
  icon: typeof Code2;
  skills: string[];
};

type Project = {
  title: string;
  stack: string[];
  summary: string;
  bullets: string[];
  live?: string;
  github?: string;
};

type TimelineItem = {
  title: string;
  organization: string;
  period: string;
  description: string[];
};

const skills: SkillCategory[] = [
  {
    title: 'Languages',
    icon: Code2,
    skills: ['Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    title: 'Core CS',
    icon: TerminalSquare,
    skills: ['DSA', 'OOP', 'OS', 'DBMS', 'CN'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['FastAPI', 'Node.js', 'Express', 'REST APIs', 'WebSockets'],
  },
  {
    title: 'AI / LLM',
    icon: Bot,
    skills: ['RAG', 'FAISS', 'Embeddings', 'Prompt Engineering', 'Gemini'],
  },
  {
    title: 'ML / Data',
    icon: Workflow,
    skills: ['Machine Learning', 'Data Analysis', 'Statistical Modeling', 'Feature Engineering'],
  },
  {
    title: 'Tools',
    icon: Cloud,
    skills: ['Git', 'GitHub', 'Postman', 'Docker', 'Linux', 'GCP'],
  },
];

const projects: Project[] = [
  {
    title: 'Gemini Study Mate AI Agent',
    stack: ['Vertex AI', 'FastAPI', 'Docker', 'Gemini'],
    summary:
      'Production-ready AI agent for summarization, key-point extraction, and classification with structured outputs.',
    bullets: [
      'Built REST APIs with FastAPI for real-time inference and tool-based reasoning.',
      'Applied prompt engineering for reliable JSON responses and task-oriented workflows.',
      'Deployed on Google Cloud Run with Docker and secure IAM configuration.',
    ],
    live: 'https://studymate-agent-210736874902.us-central1.run.app/',
  },
  {
    title: 'PDF-Based RAG Question Answering System',
    stack: ['FastAPI', 'FAISS', 'Sentence Transformers'],
    summary:
      'End-to-end PDF retrieval system for context-aware question answering over uploaded documents.',
    bullets: [
      'Implemented text extraction, embedding generation, and similarity search with FAISS.',
      'Designed a retrieval pipeline that returns grounded answers from document context.',
      'Integrated a local LLM workflow for low-latency document intelligence.',
    ],
    github: 'https://github.com/potnuruyaswanth/llm-rag',
  },
  {
    title: 'Real-Time Chat Application',
    stack: ['React', 'Node.js', 'WebSockets'],
    summary:
      'Scalable messaging platform focused on low-latency, multi-user communication.',
    bullets: [
      'Implemented event-driven WebSocket architecture for live messaging.',
      'Designed backend modules for connection lifecycle, reconnection, and consistency.',
      'Validated JSON communication and performed functional testing for reliability.',
    ],
    live: 'https://real-time-chat-tan-beta.vercel.app/',
    github: 'https://github.com/potnuruyaswanth/real-time-chat',
  },
  {
    title: 'Plant Disease Detection',
    stack: ['Python', 'CNN', 'Deep Learning'],
    summary:
      'Image classification model for crop disease detection using a CNN-based deep learning pipeline.',
    bullets: [
      'Developed preprocessing and training workflows for labeled plant image data.',
      'Improved model accuracy through iterative experimentation and evaluation.',
      'Built a practical ML pipeline for agricultural problem solving.',
    ],
    github: 'https://github.com/potnuruyaswanth/plant-disease-detection',
  },
];

const education: TimelineItem[] = [
  {
    title: 'Integrated M.Tech in Software Engineering',
    organization: 'Vellore Institute of Technology, Amaravati',
    period: '2022 - 2027',
    description: ['CGPA: 9.03 / 10', 'Strong focus on software engineering, AI systems, and application development.'],
  },
  {
    title: 'Intermediate (12th Grade)',
    organization: 'Sri Viswa Junior College, Visakhapatnam',
    period: '2020 - 2022',
    description: ['Score: 94.4%', 'Built a strong academic foundation in mathematics and science.'],
  },
  {
    title: 'Secondary Education (10th Grade)',
    organization: 'Narayana High School, Visakhapatnam',
    period: '2019 - 2020',
    description: ['Score: 99.6%', 'Consistent academic performance and disciplined study approach.'],
  },
];

const highlights = [
  'Finalist - Great India Hackfest 2K24',
  'IEEE SCIS 2025 accepted publication',
  'Contributor to open-source projects',
  'Active participant in hackathons and coding competitions',
];

const certifications = [
  'Python Essentials 1 & 2 - Cisco',
  'Artificial Intelligence Fundamentals - IBM',
  'Math Lab Onramp Certification',
  'Image Processing Onramp Certification',
];

function SectionHeading({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <div className="section-kicker mb-4">{kicker}</div>
      <h2 className="section-title mb-4 leading-tight">{title}</h2>
      <p className="text-slate-300/90 leading-7">{description}</p>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="chip">{children}</span>;
}

function CardTitle({ icon: Icon, title }: { icon: typeof Sparkles; title: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-brand-200">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
    </div>
  );
}

export default function App() {
  return (
    <div className="relative overflow-hidden">
      <div className="grid-overlay pointer-events-none absolute inset-0 opacity-60" />
      <div className="orb left-[-80px] top-24 h-56 w-56 bg-brand-500/30" />
      <div className="orb right-[-40px] top-40 h-72 w-72 bg-amber-400/15" />
      <div className="orb bottom-24 left-1/3 h-64 w-64 bg-cyan-400/10" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111f]/80 backdrop-blur-xl">
        <div className="container-shell flex items-center justify-between py-4">
          <a href="#home" className="flex items-center gap-3 font-display text-lg font-bold text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-brand-200">PY</span>
            Potnuru Yaswanth
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#skills">Skills</a>
            <a className="nav-link" href="#projects">Projects</a>
            <a className="nav-link" href="#education">Education</a>
            <a className="nav-link" href="#contact">Contact</a>
          </nav>
          <a className="button-secondary text-sm" href="/resume_yaswanth_capstone_one_page.pdf" download>
            <Download className="h-4 w-4" />
            Resume
          </a>
        </div>
      </header>

      <main id="home" className="container-shell relative z-10">
        <section className="grid items-center gap-12 py-16 lg:min-h-[92vh] lg:grid-cols-[1.25fr_0.75fr] lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-kicker mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              Open to internships, jobs, and collaborations
            </div>
            <h1 className="max-w-4xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              Software Engineering student building scalable systems, AI tools, and real-time products.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300/90">
              I am Potnuru Yaswanth, an Integrated M.Tech student focused on DSA, full-stack development, AI/LLM systems, and reliable software delivery. This portfolio is a concise snapshot of my academic path, projects, and technical strengths.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a className="button-primary" href="#projects">
                <LayoutGrid className="h-4 w-4" />
                View Projects
              </a>
              <a className="button-secondary" href="#contact">
                <MessageSquare className="h-4 w-4" />
                Contact Me
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Pill>React</Pill>
              <Pill>FastAPI</Pill>
              <Pill>Node.js</Pill>
              <Pill>FAISS</Pill>
              <Pill>Docker</Pill>
              <Pill>GCP</Pill>
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="panel relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-transparent to-amber-400/5" />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">Portfolio snapshot</div>
                  <h2 className="mt-2 text-3xl">Potnuru Yaswanth</h2>
                </div>
                <div className="rounded-3xl border border-brand-400/20 bg-brand-500/10 px-4 py-3 text-center">
                  <div className="text-xs uppercase tracking-[0.24em] text-brand-100">CGPA</div>
                  <div className="text-2xl font-bold text-white">9.03</div>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="metric-card">
                  <div className="text-sm text-slate-400">Research</div>
                  <div className="mt-2 text-lg font-semibold text-white">Accepted IEEE publication</div>
                </div>
                <div className="metric-card">
                  <div className="text-sm text-slate-400">Projects</div>
                  <div className="mt-2 text-lg font-semibold text-white">AI, RAG, chat, CV</div>
                </div>
              </div>

              <div className="mt-4 rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-brand-100">
                  <ShieldCheck className="h-4 w-4" />
                  Core strengths
                </div>
                <div className="flex flex-wrap gap-2">
                  <Pill>Problem solving</Pill>
                  <Pill>API design</Pill>
                  <Pill>Testing</Pill>
                  <Pill>Debugging</Pill>
                  <Pill>AI integration</Pill>
                </div>
              </div>
            </div>
          </motion.aside>
        </section>

        <section id="about" className="py-10 lg:py-16">
          <div className="panel grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
            <div>
              <SectionHeading
                kicker="About"
                title="Practical engineering with a strong academic base"
                description="My work spans full-stack apps, AI-assisted workflows, retrieval systems, and software testing. I care about building systems that are understandable, maintainable, and useful in real scenarios."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-brand-200" />
                    <span className="text-sm leading-6 text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
              <CardTitle icon={BriefcaseBusiness} title="Professional Summary" />
              <p className="text-slate-300 leading-7">
                Software Engineering student with strong foundations in Data Structures, Algorithms, and SDLC. Experienced in building scalable full-stack applications using React and Node.js, with hands-on exposure to manual testing, API validation, and debugging. Skilled in developing reliable systems and ensuring application quality through structured testing.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-xs uppercase tracking-[0.24em] text-slate-400">Focus</div>
                  <div className="mt-2 font-semibold text-white">AI + Full Stack</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-xs uppercase tracking-[0.24em] text-slate-400">Style</div>
                  <div className="mt-2 font-semibold text-white">Scalable and testable</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="py-10 lg:py-16">
          <SectionHeading
            kicker="Skills"
            title="Technical stack built for product delivery"
            description="These are the tools and concepts I use across software development, machine learning, and AI-driven application workflows."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {skills.map((group) => (
              <div key={group.title} className="panel">
                <CardTitle icon={group.icon} title={group.title} />
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Pill key={skill}>{skill}</Pill>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="py-10 lg:py-16">
          <SectionHeading
            kicker="Projects"
            title="Selected work from AI, backend, and real-time systems"
            description="The projects below reflect the kind of engineering problems I like to solve: retrieval, inference, concurrency, and dependable APIs."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="panel group transition hover:-translate-y-1 hover:border-white/20">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.22em] text-brand-100">{project.stack.join(' · ')}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-brand-100 transition group-hover:bg-brand-500/15">
                    <ExternalLink className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-slate-300 leading-7">{project.summary}</p>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
                  {project.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-200" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center justify-end gap-3 border-t border-white/10 pt-5">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-brand-200"
                    >
                      Live
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-brand-200"
                    >
                      GitHub
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="py-10 lg:py-16">
          <SectionHeading
            kicker="Education"
            title="Academic background and foundation"
            description="My coursework and scores support the technical path I am building across engineering, AI, and software development."
          />
          <div className="mt-10 grid gap-6">
            {education.map((item) => (
              <div key={item.title} className="panel">
                <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{item.title}</h3>
                    <p className="mt-1 text-brand-100">{item.organization}</p>
                  </div>
                  <div className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">{item.period}</div>
                </div>
                <div className="mt-4 space-y-2 text-slate-300">
                  {item.description.map((line) => (
                    <p key={line} className="leading-7">{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-10 lg:py-16">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="panel">
              <CardTitle icon={BookOpen} title="Publication" />
              <h3 className="text-2xl font-bold leading-tight">
                Minimizing Return Rates in Online Fashion through Personalized Avatar-Based Fitting
              </h3>
              <p className="mt-4 text-slate-300 leading-7">
                Accepted at SCIS 2025 (IEEE). The work explores an AI-driven virtual try-on framework using avatar generation and fit-percentage scoring to reduce apparel return rates in e-commerce platforms.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Pill>Accepted Publication</Pill>
                <Pill>IEEE SCIS 2025</Pill>
                <Pill>AI-driven fitting</Pill>
              </div>
            </div>
            <div className="panel">
              <CardTitle icon={Award} title="Activities & Certifications" />
              <div className="grid gap-3">
                {certifications.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-brand-200" />
                    <span className="text-sm leading-6 text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-10 pb-20 lg:py-16 lg:pb-28">
          <div className="panel grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <SectionHeading
                kicker="Contact"
                title="Let’s connect"
                description="I’m available for internships, project collaborations, and engineering opportunities where I can contribute to product quality and technical delivery."
              />
              <div className="mt-8 space-y-4 text-sm text-slate-300">
                <a href="mailto:potnuruyaswanthp@gmail.com" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                  <Mail className="h-5 w-5 text-brand-200" />
                  potnuruyaswanthp@gmail.com
                </a>
                <a href="https://github.com/potnuruyaswanth" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                  <Github className="h-5 w-5 text-brand-200" />
                  github.com/potnuruyaswanth
                </a>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <GraduationCap className="h-5 w-5 text-brand-200" />
                  VIT Amaravati, Andhra Pradesh
                </div>
              </div>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-6 sm:p-8">
              <h3 className="text-2xl font-bold">Quick summary</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Primary strength</div>
                  <div className="mt-2 font-semibold text-white">AI + Backend systems</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Preferred stack</div>
                  <div className="mt-2 font-semibold text-white">FastAPI, React, Node.js</div>
                </div>
              </div>
              <div className="mt-6 rounded-3xl border border-brand-400/20 bg-brand-500/10 p-5">
                <div className="text-sm font-semibold text-brand-100">Resume</div>
                <p className="mt-2 text-sm leading-6 text-slate-200">
                  Download the latest one-page resume directly from this portfolio.
                </p>
                <a href="/resume_yaswanth_capstone_one_page.pdf" download className="button-primary mt-4 w-full sm:w-auto">
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/20 py-8">
        <div className="container-shell flex flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Potnuru Yaswanth. Built from resume details.</p>
          <div className="flex items-center gap-5">
            <a href="mailto:potnuruyaswanthp@gmail.com" className="transition hover:text-white">
              <Mail className="h-4 w-4" />
            </a>
            <a href="https://github.com/potnuruyaswanth" target="_blank" rel="noreferrer" className="transition hover:text-white">
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
