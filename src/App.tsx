import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Database, 
  Globe, 
  Layers, 
  Terminal, 
  Award, 
  BookOpen, 
  MapPin, 
  Download,
  ChevronRight,
  MessageSquare,
  Smartphone,
  Server,
  Network,
  Wrench
} from "lucide-react";

// --- Types ---
interface Project {
  title: string;
  tech: string[];
  description: string;
  bullets: string[];
  github?: string;
  live?: string;
  image: string;
}

interface SkillCategory {
  title: string;
  icon: any;
  skills: string[];
}

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-display font-bold tracking-tighter text-white"
        >
          YP<span className="text-brand-primary">.</span>
        </motion.div>
        
        <div className="hidden md:flex items-center gap-8">
          {["About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">
              {item}
            </a>
          ))}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-slate-200 transition-colors"
          >
            Hire Me
          </motion.a>
        </div>
      </div>
    </nav>
  );
};

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-display font-bold mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-slate-400 max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: "60px" }}
      viewport={{ once: true }}
      className="h-1 bg-brand-primary mt-4 rounded-full"
    />
  </div>
);

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="glass-card overflow-hidden group hover:border-brand-primary/50 transition-all duration-500"
  >
    <div className="h-48 overflow-hidden relative">
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      <div className="absolute bottom-4 left-4 flex gap-2">
        {project.tech.map(t => (
          <span key={t} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-white/10 backdrop-blur-md rounded-md text-white border border-white/10">
            {t}
          </span>
        ))}
      </div>
    </div>
    
    <div className="p-6">
      <h3 className="text-xl font-bold mb-3 group-hover:text-brand-primary transition-colors">{project.title}</h3>
      <p className="text-slate-400 text-sm mb-4 line-clamp-2">{project.description}</p>
      
      <ul className="space-y-2 mb-6">
        {project.bullets.map((bullet, i) => (
          <li key={i} className="text-xs text-slate-500 flex items-start gap-2">
            <ChevronRight className="w-3 h-3 mt-0.5 text-brand-primary flex-shrink-0" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      
      <div className="flex items-center gap-4 pt-4 border-t border-white/5">
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </a>
        )}
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
            <ExternalLink className="w-5 h-5" />
          </a>
        )}
      </div>
    </div>
  </motion.div>
);

const SkillGroup: React.FC<{ category: SkillCategory; index: number }> = ({ category, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="glass-card p-6 hover:bg-white/[0.05] transition-colors"
  >
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-brand-primary/10 rounded-lg text-brand-primary">
        <category.icon className="w-5 h-5" />
      </div>
      <h3 className="font-bold text-lg">{category.title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {category.skills.map(skill => (
        <span key={skill} className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-slate-300 border border-white/5">
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const projects: Project[] = [
    {
      title: "Park Plaza",
      tech: ["React", "Node.js", "MongoDB"],
      description: "Smart parking web application for real-time slot discovery and booking.",
      bullets: [
        "Optimized MongoDB queries reducing response time by 30%",
        "Designed scalable REST APIs with validation and error handling",
        "Implemented structured backend architecture"
      ],
      github: "https://github.com/potnuruyaswanth",
      image: "https://picsum.photos/seed/parking/800/600"
    },
    {
      title: "Career Path Recommender",
      tech: ["React", "FastAPI", "Python", "TailwindCSS"],
      description: "AI-powered platform recommending 50+ structured career paths.",
      bullets: [
        "Built recommendation logic based on user input",
        "Designed structured career roadmaps (skills, exams, education)",
        "Developed high-performance REST APIs with FastAPI"
      ],
      github: "https://github.com/potnuruyaswanth",
      image: "https://picsum.photos/seed/career/800/600"
    },
    {
      title: "Real-Time Chat App",
      tech: ["React", "Node.js", "WebSockets"],
      description: "Scalable real-time multi-user messaging platform.",
      bullets: [
        "Event-driven WebSocket architecture",
        "Sub-second message delivery across clients",
        "Connection lifecycle management & reconnection handling"
      ],
      github: "https://github.com/potnuruyaswanth",
      image: "https://picsum.photos/seed/chat/800/600"
    }
  ];

  const skillCategories: SkillCategory[] = [
    {
      title: "Programming",
      icon: Code2,
      skills: ["Java", "Python", "JavaScript", "SQL"]
    },
    {
      title: "Frontend",
      icon: Globe,
      skills: ["React", "TailwindCSS", "TypeScript", "Framer Motion"]
    },
    {
      title: "Backend",
      icon: Server,
      skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "WebSockets"]
    },
    {
      title: "Databases",
      icon: Database,
      skills: ["MySQL", "MongoDB", "PostgreSQL"]
    },
    {
      title: "Systems & Networking",
      icon: Network,
      skills: ["TCP/IP", "HTTP/HTTPS", "Nmap", "MFA Concepts"]
    },
    {
      title: "Tools & Platforms",
      icon: Wrench,
      skills: ["Git", "GitHub", "GCP", "Figma", "Arduino IDE", "MATLAB"]
    }
  ];

  return (
    <div className="relative min-h-screen bg-grid bg-mesh overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-widest mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
            </span>
            Available for Internships
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 leading-[1.1] tracking-tight"
          >
            Building Scalable Systems.<br />
            <span className="gradient-text">Engineering Intelligence.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Integrated M.Tech Software Engineering student at VIT-AP with expertise in Full Stack Development, Real-Time Systems, and AI-powered Applications.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#projects" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
              View Projects <ChevronRight className="w-4 h-4" />
            </a>
            <a href="#" className="w-full sm:w-auto px-8 py-4 glass-card font-bold text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              Download Resume <Download className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden glass-card p-2">
                <img 
                  src="https://picsum.photos/seed/yaswanth/800/800" 
                  alt="Potnuru Yaswanth" 
                  className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 glass-card p-6 hidden md:block">
                <div className="text-3xl font-bold text-brand-primary">9.03</div>
                <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Current CGPA</div>
              </div>
            </motion.div>
            
            <div>
              <SectionHeading>About Me</SectionHeading>
              <div className="space-y-6 text-slate-400 leading-relaxed">
                <p>
                  I am an <span className="text-white font-medium">Integrated M.Tech Software Engineering</span> student at <span className="text-white font-medium">VIT-AP University (2022–2027)</span>, driven by a passion for building high-impact digital solutions.
                </p>
                <p>
                  With a solid foundation in Data Structures, Algorithms, and System Design, I specialize in creating scalable full-stack applications and real-time systems. My technical journey is marked by a deep interest in AI-driven product engineering and cloud-native architectures.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  {[
                    { icon: Award, text: "Hackathon Finalist - GIH 2K24" },
                    { icon: BookOpen, text: "IEEE SCIS 2025 Publication" },
                    { icon: Cpu, text: "AI & ML Specialist" },
                    { icon: Layers, text: "Full Stack Architect" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="p-2 bg-brand-primary/10 rounded-lg text-brand-primary">
                        <item.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-slate-300">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="My technical arsenal categorized by domain expertise.">
            Technical Skills
          </SectionHeading>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat, i) => (
              <SkillGroup key={cat.title} category={cat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="A selection of my recent work focusing on scalability and impact.">
            Featured Projects
          </SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Publication Section */}
      <section className="py-24 px-6 bg-brand-primary/5">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <BookOpen className="w-32 h-32" />
            </div>
            
            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/20 text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-6 border border-brand-primary/30">
                Research Publication
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
                Minimizing Return Rates in Online Fashion through Personalized Avatar-Based Fitting
              </h2>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Accepted at <span className="text-white font-medium">SCIS 2025 (IEEE)</span>. Proposed an AI-driven virtual try-on framework using 3D avatar generation and fit-percentage scoring to reduce apparel return rates in e-commerce platforms.
              </p>
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Status: Accepted</span>
                <div className="h-4 w-[1px] bg-white/10" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Conference: IEEE SCIS 2025</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="My professional journey and academic contributions.">
            Experience
          </SectionHeading>
          
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l-2 border-brand-primary/30"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-brand-primary border-4 border-[#030303]" />
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold">Software Developer (Academic Projects)</h3>
                  <p className="text-brand-primary font-medium">VIT-AP University</p>
                </div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-2 md:mt-0">
                  Jan 2023 – Present
                </div>
              </div>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 flex-shrink-0" />
                  Designed full-stack and AI-driven systems following SDLC best practices.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 flex-shrink-0" />
                  Implemented real-time communication systems using WebSockets.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 flex-shrink-0" />
                  Built modular backend architectures focused on scalability and performance optimization.
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <SectionHeading>Let's Connect</SectionHeading>
              <p className="text-slate-400 mb-12 leading-relaxed">
                I'm currently looking for <span className="text-white font-medium">Software Engineering Internships</span> and open to discussing new opportunities or collaborations.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: Mail, label: "Email", value: "potnuruyaswanthp@gmail.com", href: "mailto:potnuruyaswanthp@gmail.com" },
                  { icon: Linkedin, label: "LinkedIn", value: "yaswanth-potnuru", href: "https://www.linkedin.com/in/yaswanth-potnuru-91b026275/" },
                  { icon: Github, label: "GitHub", value: "potnuruyaswanth", href: "https://github.com/potnuruyaswanth/" },
                  { icon: MapPin, label: "Location", value: "Andhra Pradesh, India", href: "#" }
                ].map((item, i) => (
                  <motion.a
                    key={i}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 p-4 glass-card hover:bg-white/5 transition-all group"
                  >
                    <div className="p-3 bg-brand-primary/10 rounded-xl text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">{item.label}</div>
                      <div className="text-slate-200 font-medium">{item.value}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-card p-8"
            >
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Subject</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors" placeholder="Internship Opportunity" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors resize-none" placeholder="Hello Yaswanth, I'd like to talk about..." />
                </div>
                <button className="w-full py-4 bg-brand-primary text-white font-bold rounded-xl hover:bg-brand-primary/90 transition-all flex items-center justify-center gap-2">
                  Send Message <MessageSquare className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-slate-500 text-sm">
            © 2026 Potnuru Yaswanth. All rights reserved.
          </div>
          <div className="text-slate-500 text-sm font-display italic">
            "Engineered with precision. Built for impact."
          </div>
          <div className="flex items-center gap-6">
            <a href="https://github.com/potnuruyaswanth/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/yaswanth-potnuru-91b026275/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:potnuruyaswanthp@gmail.com" className="text-slate-500 hover:text-white transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
