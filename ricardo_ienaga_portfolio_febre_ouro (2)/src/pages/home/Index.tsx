import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Mail, Phone, ChevronDown, ExternalLink, Award, Briefcase, Globe, Zap, TrendingUp, Layers, Play, ChevronDown as ChevronDownIcon, Target, Users, Lightbulb, Megaphone, BarChart3, GraduationCap, Medal, BookOpen } from "lucide-react";
import { SiWhatsapp, SiLinkedin } from "react-icons/si";

/* ── Scroll Reveal Hook & Helpers ───────────────────── */
function useReveal(amount = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount });
  return { ref, isInView };
}

// Smooth scroll helper with offset for fixed header
function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (element) {
    const headerOffset = 80; // Height of fixed navbar
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }
}

/* ── Particles Canvas ───────────────────────────────── */
function ParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);
    type Pt = { x: number; y: number; r: number; vx: number; vy: number; a: number; va: number };
    type Ln = { x1: number; y1: number; x2: number; y2: number; a: number; va: number; spd: number };
    const pts: Pt[] = Array.from({ length: 80 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
      a: Math.random() * 0.7 + 0.05, va: (Math.random() - 0.5) * 0.004,
    }));
    const lns: Ln[] = Array.from({ length: 16 }, () => ({
      x1: Math.random() * W, y1: Math.random() * H,
      x2: Math.random() * W, y2: Math.random() * H,
      a: Math.random() * 0.1 + 0.02, va: (Math.random() - 0.5) * 0.0015,
      spd: (Math.random() - 0.5) * 0.35,
    }));
    const G = "rgba(212,175,55,";
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.a += p.va;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        p.a = Math.max(0.05, Math.min(0.8, p.a));
        if (p.a <= 0.05 || p.a >= 0.8) p.va *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = G + p.a + ")"; ctx.fill();
      });
      lns.forEach(l => {
        l.x1 += l.spd * 0.5; l.y1 += l.spd * 0.3;
        l.x2 += l.spd * 0.3; l.y2 += l.spd * 0.5;
        l.a += l.va;
        if (l.x1 < -150 || l.x1 > W + 150) l.spd *= -1;
        if (l.y1 < -150 || l.y1 > H + 150) l.spd *= -1;
        l.a = Math.max(0.02, Math.min(0.1, l.a));
        if (l.a <= 0.02 || l.a >= 0.1) l.va *= -1;
        ctx.beginPath(); ctx.moveTo(l.x1, l.y1); ctx.lineTo(l.x2, l.y2);
        ctx.strokeStyle = G + l.a + ")"; ctx.lineWidth = 0.5; ctx.stroke();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", onResize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }} />;
}

/* ── Navbar ─────────────────────────────────────────── */
function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  
  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["inicio", "sobre", "experiencia", "marcas", "cases", "competencias", "formacao", "certificacoes", "contato"];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // Handle hash links on page load
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => scrollToSection(hash), 100);
    }
  }, []);
  
  const links = [
    { label: "Início", href: "inicio" },
    { label: "Sobre", href: "sobre" },
    { label: "Experiência", href: "experiencia" },
    { label: "Marcas", href: "marcas" },
    { label: "Cases", href: "cases" },
    { label: "Competências", href: "competencias" },
    { label: "Formação", href: "formacao" },
    { label: "Certificações", href: "certificacoes" },
    { label: "Contato", href: "contato" },
  ];
  
  const handleNavClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    scrollToSection(sectionId);
    setOpen(false);
  };
  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(13,13,13,0.94)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(212,175,55,0.1)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
        <span className="text-white/80 text-sm tracking-[0.3em] uppercase font-light select-none">
          R<span style={{ color: "#D4AF37" }}>I</span>
        </span>
        <nav className="hidden lg:flex items-center gap-6">
          {links.map(l => (
            <button
              key={l.href}
              onClick={(e) => handleNavClick(e, l.href)}
              className={`text-[10px] tracking-[0.12em] uppercase transition-colors duration-300 ${
                activeSection === l.href 
                  ? "text-[#D4AF37] font-medium" 
                  : "text-white/50 hover:text-[#D4AF37]"
              }`}
            >
              {l.label}
            </button>
          ))}
          <a href="mailto:ricardoienaga@gmail.com"
            className="text-[10px] tracking-[0.15em] uppercase px-4 py-2 border transition-all duration-300 hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37]"
            style={{ borderColor: "rgba(212,175,55,0.45)", color: "#D4AF37" }}>
            Hire Me
          </a>
        </nav>
        <button className="lg:hidden p-1" onClick={() => setOpen(v => !v)}>
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`block h-px bg-white/60 transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-px bg-white/60 transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px bg-white/60 transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: "auto" }} 
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t" 
            style={{ background: "rgba(10,10,10,0.98)", borderColor: "rgba(212,175,55,0.1)" }}>
            <div className="px-6 py-5 flex flex-col gap-5">
              {links.map(l => (
                <button 
                  key={l.href} 
                  onClick={(e) => handleNavClick(e, l.href)}
                  className={`text-xs tracking-[0.2em] uppercase text-left transition-colors ${
                    activeSection === l.href ? "text-[#D4AF37]" : "text-white/60 hover:text-[#D4AF37]"
                  }`}>
                  {l.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ── Section Title ──────────────────────────────────── */
function SectionTitle({ label, title, sub }: { label: string; title: string; sub?: string }) {
  const { ref, isInView } = useReveal(0.2);
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 32 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="text-center mb-20">
      <p className="text-[10px] uppercase tracking-[0.35em] mb-4" style={{ color: "#D4AF37" }}>{label}</p>
      <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 300, color: "#fff", lineHeight: 1.1 }}>{title}</h2>
      {sub && <p className="text-white/40 text-sm max-w-lg mx-auto mt-4 leading-relaxed">{sub}</p>}
      <div className="w-10 h-px mx-auto mt-7" style={{ background: "linear-gradient(90deg,transparent,#D4AF37,transparent)" }} />
    </motion.div>
  );
}

/* ── Hero ───────────────────────────────────────────── */
function Hero() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.3], [0, 70]);
  const op = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  return (
    <section id="inicio" style={{ minHeight: "100vh", background: "#0D0D0D", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <ParticlesCanvas />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 55% at 50% 50%, rgba(212,175,55,0.045) 0%, transparent 65%)" }} />
      <motion.div style={{ y, opacity: op }} className="relative z-10 text-center px-6 max-w-5xl mx-auto w-full">
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.1 }}
          className="text-[10px] uppercase tracking-[0.4em] mb-7" style={{ color: "#D4AF37", letterSpacing: "0.38em" }}>
          Portfólio Profissional
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(3.6rem,11vw,8rem)", fontWeight: 300, color: "#fff", lineHeight: 0.92, letterSpacing: "-0.01em", marginBottom: "1.25rem" }}>
          Ricardo<br />
          <em style={{ color: "#D4AF37", fontStyle: "italic" }}>Ienaga</em>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="text-[10px] uppercase tracking-[0.22em] text-white/40 mb-8">
          Marketing&nbsp;·&nbsp;Branding&nbsp;·&nbsp;Atendimento Publicitário&nbsp;·&nbsp;Planejamento Estratégico
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className="w-14 h-px mx-auto mb-8"
          style={{ background: "linear-gradient(90deg,transparent,#D4AF37,transparent)" }} />
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.0 }}
          className="text-white/50 max-w-2xl mx-auto leading-relaxed mb-12"
          style={{ fontSize: "clamp(0.9rem,1.8vw,1.1rem)" }}>
          Mais de 10 anos conectando grandes marcas, campanhas e experiências através da comunicação estratégica.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => scrollToSection("experiencia")}
            className="px-9 py-3.5 text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:scale-105 hover:brightness-110"
            style={{ background: "#D4AF37", color: "#0D0D0D", letterSpacing: "0.2em" }}>
            Ver Portfólio
          </button>
          <button 
            onClick={() => scrollToSection("contato")}
            className="px-9 py-3.5 text-[11px] uppercase tracking-[0.2em] border transition-all duration-300 hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37]"
            style={{ borderColor: "rgba(212,175,55,0.4)", color: "#D4AF37" }}>
            Entrar em Contato
          </button>
        </motion.div>
      </motion.div>
      <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>
        <span className="text-[9px] uppercase tracking-[0.3em] text-white/25">Scroll</span>
        <ChevronDown size={13} style={{ color: "rgba(212,175,55,0.45)" }} />
      </motion.div>
    </section>
  );
}

/* ── Sobre ──────────────────────────────────────────── */
function Sobre() {
  const { ref, isInView } = useReveal(0.1);
  const tags = ["Atendimento Publicitário", "Branding", "Trade Marketing", "Planejamento Estratégico", "Gestão de Campanhas", "Experiência Omnichannel"];
  const stats = [{ num: "10+", lbl: "Anos" }, { num: "15+", lbl: "Marcas" }, { num: "8+", lbl: "Agências" }];
  return (
    <section id="sobre" className="py-28 px-6" style={{ background: "#0D0D0D" }}>
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="Sobre Mim" title="Estratégia com Propósito" />
        <div className="grid md:grid-cols-2 gap-16 items-start" ref={ref}>
          <motion.div initial={{ opacity: 0, x: -36 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <div className="relative p-8" style={{ background: "rgba(255,255,255,0.018)", border: "1px solid rgba(212,175,55,0.09)" }}>
              <div className="absolute -top-3 -left-3 w-12 h-12 border-t border-l" style={{ borderColor: "rgba(212,175,55,0.3)" }} />
              <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b border-r" style={{ borderColor: "rgba(212,175,55,0.3)" }} />
              <p className="text-white/65 leading-[1.95] text-[0.93rem] mb-5">
                Profissional com <span style={{ color: "#D4AF37" }}>mais de 10 anos de experiência</span> em Marketing, Trade Marketing, Planejamento Estratégico e Atendimento Publicitário, com atuação em grandes agências e empresas do mercado.
              </p>
              <p className="text-white/55 leading-[1.95] text-[0.93rem] mb-5">
                Experiência sólida em campanhas promocionais on e offline, desenvolvimento de ações em PDV, visual merchandising, relacionamento com clientes, execução de campanhas cooperadas e gestão de equipes e fornecedores.
              </p>
              <p className="text-white/55 leading-[1.95] text-[0.93rem]">
                Perfil <span className="text-white/80">analítico, criativo e colaborativo</span>, com foco em resultado, execução e performance.
              </p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 36 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>
            <p className="text-[10px] uppercase tracking-[0.3em] mb-6" style={{ color: "#D4AF37" }}>Áreas de Expertise</p>
            <div className="flex flex-wrap gap-2.5 mb-10">
              {tags.map((t, i) => (
                <motion.span key={t}
                  initial={{ opacity: 0, scale: 0.88 }} animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.45, delay: 0.25 + i * 0.07 }}
                  className="text-[10px] uppercase tracking-[0.14em] px-4 py-2.5 border transition-all duration-300 hover:border-[#D4AF37]/50 hover:text-[#D4AF37] cursor-default"
                  style={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)" }}>
                  {t}
                </motion.span>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-5">
              {stats.map((s, i) => (
                <motion.div key={s.lbl}
                  initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.5 + i * 0.1 }}
                  className="text-center py-6 border-t" style={{ borderColor: "rgba(212,175,55,0.18)" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2.4rem", fontWeight: 300, color: "#D4AF37", lineHeight: 1 }}>{s.num}</div>
                  <div className="text-[9px] uppercase tracking-[0.2em] text-white/35 mt-2">{s.lbl}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── Experience Data ────────────────────────────────── */
const experiences = [
  { company: "Agência Plano 1", role: "Supervisor de Contas", period: "Abril 2025 — Atual", account: "Samsung", tag: "Atual", items: ["Atendimento diário da conta Samsung", "Campanhas online e offline", "Briefings estratégicos e cronogramas", "Aprovação de peças criativas e produção gráfica", "Planejamento de eventos e ativações"] },
  { company: "BETEC HAVAS", role: "Supervisor de Contas", period: "Abr 2023 — Fev 2024", account: "GPA — Grupo Pão de Açúcar", tag: null, items: ["Gestão estratégica do Grupo Pão de Açúcar", "Campanhas integradas on e offline", "Alinhamento com times internos e cliente"] },
  { company: "OLIVER Agency", role: "Gerente de Demanda", period: "Nov 2022 — Jan 2023", account: "Itaú Empresas", tag: null, items: ["Gestão de fluxo de demandas criativas", "Interface entre cliente e squads", "Suporte a comunicação B2B"] },
  { company: "Agência Mestiça", role: "Supervisor de Contas", period: "Jun 2022 — Out 2022", account: "Roldão Atacadista", tag: null, items: ["Atendimento ao varejo atacadista", "Campanhas cooperadas e PDV", "Gestão de fornecedores"] },
  { company: "Flix Media", role: "Analista de Planejamento & Inteligência de Mercado", period: "Abr 2019 — Fev 2022", account: "Projetos Crossmedia", tag: null, items: ["Planejamento de mídia online e offline", "Geolocalização e KPIs", "Storytelling comercial e Branding", "Geomarketing e pesquisa de mercado"] },
  { company: "Young & Rubicam", role: "Executivo de Contas", period: "2018", account: "Santander", tag: null, items: ["Comunicação financeira de grande escala", "Campanhas nacionais"] },
  { company: "Agência Babel Azza", role: "Executivo de Contas", period: "Anterior", account: "Apple · Banco Safra · Kumon · Lab. Aché", tag: null, items: ["Gestão multi-conta premium", "Tecnologia, financeiro e saúde", "Campanhas integradas"] },
  { company: "Publicis", role: "Executivo de Contas", period: "Anterior", account: "Carrefour · Centauro · CVC · Discovery", tag: null, items: ["Agência global de grande porte", "Varejo, esportes, turismo e entretenimento", "Campanhas integradas 360°"] },
  { company: "Artplan", role: "Assistente de Contas", period: "Início de Carreira", account: "Cartão Elo · Óticas Carol · Abril Educação", tag: null, items: ["Iniciação no atendimento publicitário", "Campanhas nacionais de grande alcance"] },
];

/* ── Experiência ────────────────────────────────────── */
function ExperienceCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const { ref, isInView } = useReveal(0.1);
  const isLeft = index % 2 === 0;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -28 : 28, y: 10 }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className={`relative mb-8 md:w-[calc(50%-2.5rem)] ${isLeft ? "md:mr-auto md:pr-0" : "md:ml-auto md:pl-0"} pl-7 md:pl-0`}>
      {/* timeline dot mobile */}
      <div className="absolute left-0 top-4 w-2 h-2 rounded-full md:hidden"
        style={{ background: "#D4AF37", boxShadow: "0 0 7px rgba(212,175,55,0.6)" }} />
      {/* timeline dot desktop */}
      <div className="hidden md:block absolute top-4 w-2 h-2 rounded-full"
        style={{
          background: "#D4AF37", boxShadow: "0 0 10px rgba(212,175,55,0.65)",
          [isLeft ? "right" : "left"]: "calc(-2.5rem - 3px)",
        }} />
      <motion.div
        whileHover={{ borderColor: "rgba(212,175,55,0.3)", boxShadow: "0 8px 40px rgba(0,0,0,0.5)", y: -3 }}
        className="p-6 transition-all duration-350 cursor-default"
        style={{ background: "rgba(255,255,255,0.022)", border: "1px solid rgba(255,255,255,0.058)" }}>
        <div className="flex items-start justify-between gap-3 mb-1 flex-wrap">
          <p className="text-[9px] uppercase tracking-[0.28em]" style={{ color: "rgba(212,175,55,0.6)" }}>{exp.period}</p>
          {exp.tag && (
            <span className="text-[8px] uppercase tracking-[0.2em] px-2.5 py-1 shrink-0"
              style={{ background: "rgba(212,175,55,0.1)", color: "#D4AF37", border: "1px solid rgba(212,175,55,0.22)" }}>
              {exp.tag}
            </span>
          )}
        </div>
        <h3 className="text-white font-medium text-[0.97rem] mb-0.5">{exp.company}</h3>
        <p className="text-[10px] uppercase tracking-[0.16em] text-white/40 mb-2">{exp.role}</p>
        <p className="text-[11px] italic mb-4" style={{ color: "rgba(212,175,55,0.55)" }}>Conta: {exp.account}</p>
        <ul className="space-y-1.5">
          {exp.items.map(h => (
            <li key={h} className="flex items-start gap-2 text-[0.8rem] text-white/48 leading-snug">
              <span className="mt-[5px] w-1 h-1 rounded-full shrink-0" style={{ background: "#D4AF37", opacity: 0.55 }} />
              {h}
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

function Experiencia() {
  return (
    <section id="experiencia" className="py-28 px-6" style={{ background: "#090909" }}>
      <div className="max-w-5xl mx-auto">
        <SectionTitle label="Experiência" title="Trajetória Profissional"
          sub="Construída nas melhores agências e marcas do mercado brasileiro e global." />
        <div className="relative">
          <div className="absolute left-2.5 md:left-1/2 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(212,175,55,0.25) 10%, rgba(212,175,55,0.25) 90%, transparent)" }} />
          {experiences.map((exp, i) => <ExperienceCard key={exp.company} exp={exp} index={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ── Marcas ─────────────────────────────────────────── */
const brands = [
  { name: "Samsung", sector: "Tecnologia" }, { name: "Itaú", sector: "Financeiro" },
  { name: "GPA", sector: "Varejo" }, { name: "Santander", sector: "Financeiro" },
  { name: "Apple", sector: "Tecnologia" }, { name: "Carrefour", sector: "Varejo" },
  { name: "Discovery", sector: "Entretenimento" }, { name: "Cartão Elo", sector: "Financeiro" },
  { name: "CVC", sector: "Turismo" }, { name: "Centauro", sector: "Esportes" },
];

function BrandCard({ b, i }: { b: typeof brands[0]; i: number }) {
  const { ref, isInView } = useReveal(0.08);
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: i * 0.055 }}
      whileHover={{ borderColor: "rgba(212,175,55,0.45)", background: "rgba(212,175,55,0.035)", y: -5 }}
      className="group flex flex-col items-center justify-center p-7 text-center transition-all duration-350 cursor-default"
      style={{ border: "1px solid rgba(255,255,255,0.055)", background: "rgba(255,255,255,0.018)" }}>
      <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.35rem", fontWeight: 400 }}
        className="text-white/50 group-hover:text-[#D4AF37] transition-all duration-300">{b.name}</span>
      <span className="text-[9px] uppercase tracking-[0.2em] text-white/22 mt-2 group-hover:text-[#D4AF37]/45 transition-colors">
        {b.sector}
      </span>
    </motion.div>
  );
}

function Marcas() {
  return (
    <section id="marcas" className="py-28 px-6" style={{ background: "#0D0D0D" }}>
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="Portfólio de Clientes" title="Grandes Marcas Atendidas"
          sub="Relacionamento com marcas líderes de mercado em diferentes segmentos." />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {brands.map((b, i) => <BrandCard key={b.name} b={b} i={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ── Cases de Sucesso ───────────────────────────────── */
interface CaseStudy {
  id: string;
  client: string;
  project: string;
  category: string;
  image: string;
  challenge: string;
  solution: string;
  result: string;
  videos?: { title: string; url: string }[];
}

const CASES: CaseStudy[] = [
  {
    id: 'elo',
    client: 'Cartão Elo',
    project: 'Campanha de Lançamento e Branding',
    category: 'Branding & Campanha 360°',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    challenge: 'Posicionar o Cartão Elo como uma bandeira de pagamentos inovadora e acessível no mercado brasileiro, competindo com players consolidados.',
    solution: 'Desenvolvimento de estratégia de branding completa, desde a definição de tom de voz até a criação de campanhas integradas em múltiplos touchpoints.',
    result: 'Aumento significativo na percepção de marca e adesão de novos usuários através de campanhas criativas e segmentação estratégica.'
  },
  {
    id: 'discovery',
    client: 'Discovery Channel',
    project: 'Febre do Ouro',
    category: 'Reality Show & Mídia',
    image: '/images/febre-ouro.png',
    challenge: 'Promover o reality show "Febre do Ouro" no Brasil, adaptando o conteúdo internacional para o público brasileiro.',
    solution: 'Campanha de mídia integrada com conteúdo localizado, parcerias estratégicas e ativações digitais engajadoras.',
    result: 'Alta audiência e engajamento nas redes sociais, consolidando o programa como referência no gênero reality de aventura.'
  },
  {
    id: 'sabrina-duda',
    client: 'Discovery Channel',
    project: 'Sabrina Sato & Duda Nagle',
    category: 'Conteúdo & Entretenimento',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
    challenge: 'Criar conteúdo autêntico e engajador com influenciadores para fortalecer a presença da marca no entretenimento brasileiro.',
    solution: 'Produção de conteúdo exclusivo com Sabrina Sato e Duda Nagle, alinhando valores da marca com o lifestyle dos influenciadores.',
    result: 'Milhões de visualizações e interações orgânicas, gerando buzz positivo e aproximação com o público jovem.'
  },
  {
    id: 'oticas-carol',
    client: 'Óticas Carol',
    project: 'Campanha Visto Carol',
    category: 'Varejo & Mídia Digital',
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&q=80',
    challenge: 'Reposicionar a marca no varejo ótico brasileiro, destacando a qualidade e variedade dos produtos de forma emocional.',
    solution: 'Campanha "Visto Carol" com filmes publicitários para TV e digital, focando em storytelling emocional e lifestyle.',
    result: 'Aumento de vendas e fortalecimento do brand equity, com campanha premiada e amplamente reconhecida pelo público.',
    videos: [
      { title: 'Visto Carol - Filme 1', url: 'https://www.youtube.com/embed/q5sOSwg8erY' },
      { title: 'Visto Carol - Filme 2', url: 'https://www.youtube.com/embed/JiHIOMAjdQU' },
      { title: 'Visto Carol - Filme 3', url: 'https://www.youtube.com/embed/iOABgsId7mI' },
      { title: 'Visto Carol - Making Of', url: 'https://www.youtube.com/embed/62735sA-VjI' }
    ]
  },
  {
    id: 'carrefour',
    client: 'Carrefour',
    project: 'Faz a Sua',
    category: 'Varejo & Campanha 360°',
    image: 'https://agents-download.skywork.ai/image/rt/680c120fbee022d6d7c1dd8442551989.jpg',
    challenge: 'Conectar o Carrefour com os consumidores de forma mais próxima e personalizada, destacando a diversidade de produtos.',
    solution: 'Campanha "Faz a Sua" com abordagem inclusiva e personalizada, atingindo diferentes perfis de consumidores.',
    result: 'Engajamento massivo e aumento de tráfego nas lojas físicas e online, com campanha reconhecida no mercado publicitário.'
  }
];

function CaseCard({ caseStudy, index }: { caseStudy: CaseStudy; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeVideo, setActiveVideo] = useState(0);
  const { ref, isInView } = useReveal(0.1);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-[#D4AF37]/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.15)]">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={caseStudy.image}
            alt={caseStudy.project}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/50 to-transparent" />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 text-xs font-medium bg-[#D4AF37]/20 text-[#D4AF37] rounded-full border border-[#D4AF37]/30 backdrop-blur-sm">
              {caseStudy.category}
            </span>
          </div>

          {/* Client Logo Area */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "'Cormorant Garamond',serif" }}>{caseStudy.client}</h3>
            <p className="text-[#A0A0A0] text-sm mt-1">{caseStudy.project}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {!isExpanded ? (
              <motion.div
                key="preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <p className="text-[#888] text-sm line-clamp-2 mb-4">{caseStudy.challenge}</p>
                <button
                  onClick={() => setIsExpanded(true)}
                  className="flex items-center gap-2 text-[#D4AF37] text-sm font-medium hover:text-[#E5C158] transition-colors"
                >
                  Ver case completo
                  <ChevronDownIcon className="w-4 h-4" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="expanded"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4"
              >
                <div className="space-y-3">
                  <div>
                    <h4 className="text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-1">Desafio</h4>
                    <p className="text-[#CCC] text-sm leading-relaxed">{caseStudy.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-1">Solução</h4>
                    <p className="text-[#CCC] text-sm leading-relaxed">{caseStudy.solution}</p>
                  </div>
                  <div>
                    <h4 className="text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-1">Resultado</h4>
                    <p className="text-[#CCC] text-sm leading-relaxed">{caseStudy.result}</p>
                  </div>
                </div>

                {/* Videos Section */}
                {caseStudy.videos && caseStudy.videos.length > 0 && (
                  <div className="pt-4 border-t border-[#2A2A2A]">
                    <h4 className="text-white text-sm font-semibold mb-3 flex items-center gap-2">
                      <Play className="w-4 h-4 text-[#D4AF37]" />
                      Vídeos da Campanha
                    </h4>
                    <div className="aspect-video rounded-lg overflow-hidden bg-black mb-3">
                      <iframe
                        src={caseStudy.videos[activeVideo].url}
                        title={caseStudy.videos[activeVideo].title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {caseStudy.videos.map((video, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveVideo(idx)}
                          className={`px-3 py-1.5 text-xs rounded-full transition-all ${
                            activeVideo === idx
                              ? 'bg-[#D4AF37] text-black font-medium'
                              : 'bg-[#1A1A1A] text-[#888] hover:bg-[#2A2A2A]'
                          }`}
                        >
                          {video.title}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setIsExpanded(false)}
                  className="text-[#666] text-sm hover:text-[#888] transition-colors"
                >
                  Mostrar menos
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

function CasesSection() {
  return (
    <section id="cases" className="py-28 px-6" style={{ background: "#0A0A0A" }}>
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          label="Portfólio" 
          title="Cases de Sucesso"
          sub="Uma seleção de projetos estratégicos desenvolvidos para marcas líderes no mercado brasileiro, combinando criatividade, dados e execução impecável."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASES.map((caseStudy, index) => (
            <CaseCard key={caseStudy.id} caseStudy={caseStudy} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-8 rounded-2xl bg-gradient-to-r from-[#141414] to-[#1A1A1A] border border-[#2A2A2A]">
            <div className="text-left">
              <h3 className="text-xl font-semibold text-white mb-1">Quer ver mais cases?</h3>
              <p className="text-[#888] text-sm">Entre em contato para uma apresentação completa do portfólio.</p>
            </div>
            <a
              href="mailto:ricardoienaga@gmail.com"
              className="px-6 py-3 bg-[#D4AF37] text-black font-medium rounded-full hover:bg-[#E5C158] transition-all duration-300 whitespace-nowrap"
            >
              Solicitar Apresentação
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Competências ───────────────────────────────────── */
const skills = [
  { icon: <Briefcase size={17} />, label: "Atendimento Publicitário" },
  { icon: <Award size={17} />, label: "Branding" },
  { icon: <TrendingUp size={17} />, label: "Planejamento Estratégico" },
  { icon: <Layers size={17} />, label: "Trade Marketing" },
  { icon: <Globe size={17} />, label: "CRM" },
  { icon: <Zap size={17} />, label: "Gestão de Projetos" },
  { icon: <Award size={17} />, label: "Campanhas 360°" },
  { icon: <TrendingUp size={17} />, label: "Visual Merchandising" },
  { icon: <Briefcase size={17} />, label: "Storytelling" },
  { icon: <Globe size={17} />, label: "Geomarketing" },
  { icon: <Layers size={17} />, label: "Mídia Online e Offline" },
];
const tools = ["Google Ads", "RD Station", "WordPress", "Photoshop", "Illustrator", "InDesign", "PowerPoint", "Excel"];
const langs = [{ lang: "Inglês", level: "Avançado", pct: 85 }, { lang: "Espanhol", level: "Avançado", pct: 82 }];

function Competencias() {
  const { ref, isInView } = useReveal(0.08);
  return (
    <section id="competencias" className="py-28 px-6" style={{ background: "#080808" }}>
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="Skills" title="Competências & Ferramentas" />
        <div ref={ref} className="grid md:grid-cols-2 gap-14">
          {/* Skills */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] mb-7" style={{ color: "#D4AF37" }}>Competências</p>
            <div className="space-y-2.5">
              {skills.map((s, i) => (
                <motion.div key={s.label}
                  initial={{ opacity: 0, x: -22 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.055 }}
                  whileHover={{ x: 7, borderColor: "rgba(212,175,55,0.28)" }}
                  className="flex items-center gap-4 px-5 py-3.5 transition-all duration-300 cursor-default"
                  style={{ border: "1px solid rgba(255,255,255,0.048)", background: "rgba(255,255,255,0.012)" }}>
                  <span style={{ color: "rgba(212,175,55,0.65)" }}>{s.icon}</span>
                  <span className="text-[0.82rem] text-white/60 tracking-wide">{s.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
          {/* Tools + Languages */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] mb-7" style={{ color: "#D4AF37" }}>Ferramentas</p>
            <div className="flex flex-wrap gap-2.5 mb-12">
              {tools.map((t, i) => (
                <motion.span key={t}
                  initial={{ opacity: 0, scale: 0.85 }} animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  whileHover={{ borderColor: "rgba(212,175,55,0.5)", color: "#D4AF37" }}
                  className="text-[10px] uppercase tracking-[0.15em] px-4 py-2.5 border transition-all duration-300 cursor-default"
                  style={{ borderColor: "rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.48)" }}>
                  {t}
                </motion.span>
              ))}
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] mb-7" style={{ color: "#D4AF37" }}>Idiomas</p>
            {langs.map((l, i) => (
              <motion.div key={l.lang} className="mb-7"
                initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.15 }}>
                <div className="flex justify-between items-baseline mb-2.5">
                  <span className="text-sm text-white/72">{l.lang}</span>
                  <span className="text-[9px] uppercase tracking-[0.18em]" style={{ color: "rgba(212,175,55,0.65)" }}>{l.level}</span>
                </div>
                <div className="h-px w-full" style={{ background: "rgba(255,255,255,0.07)" }}>
                  <motion.div className="h-px"
                    initial={{ width: "0%" }} animate={isInView ? { width: `${l.pct}%` } : {}}
                    transition={{ duration: 1.3, delay: 0.7 + i * 0.2, ease: [0.22, 1, 0.36, 1] }}
                    style={{ background: "linear-gradient(90deg,#D4AF37,rgba(212,175,55,0.25))" }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Formação ───────────────────────────────────────── */
const education = [
  {
    degree: "Bacharelado em Publicidade e Propaganda",
    institution: "FIAM FAAM",
    period: "Concluído em 2014",
    description: "Formação completa em comunicação, criação publicitária, planejamento de mídia e atendimento."
  },
];

function Formacao() {
  const { ref, isInView } = useReveal(0.1);
  return (
    <section id="formacao" className="py-28 px-6" style={{ background: "#0A0A0A" }}>
      <div className="max-w-5xl mx-auto">
        <SectionTitle label="Educação" title="Formação Acadêmica" />
        <div ref={ref} className="space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="p-8 border transition-all duration-300 hover:border-[#D4AF37]/30"
              style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.015)" }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg" style={{ background: "rgba(212,175,55,0.1)" }}>
                    <GraduationCap size={24} style={{ color: "#D4AF37" }} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-lg">{edu.degree}</h3>
                    <p className="text-[#D4AF37]/70 text-sm mt-1">{edu.institution}</p>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 rounded-full self-start"
                  style={{ background: "rgba(212,175,55,0.1)", color: "#D4AF37", border: "1px solid rgba(212,175,55,0.2)" }}>
                  {edu.period}
                </span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed ml-[4.5rem]">{edu.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Certificações ──────────────────────────────────── */
const certifications = [
  { name: "Curso Completo em IA: Agentes de IA, ChatGPT, MidJourney, Engenharia de Prompts", issuer: "Udemy", year: "2026" },
  { name: "Anúncios de Alta Performance com tecnologia de IA", issuer: "Google", year: "2026" },
  { name: "Google Ads", issuer: "Udemy", year: "2020" },
  { name: "Lógica e Programação", issuer: "Udemy", year: "2020" },
];

function Certificacoes() {
  const { ref, isInView } = useReveal(0.1);
  return (
    <section id="certificacoes" className="py-28 px-6" style={{ background: "#0D0D0D" }}>
      <div className="max-w-5xl mx-auto">
        <SectionTitle label="Qualificações" title="Certificações & Cursos" />
        <div ref={ref} className="grid md:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ borderColor: "rgba(212,175,55,0.3)", background: "rgba(212,175,55,0.03)" }}
              className="flex items-center gap-4 p-5 border transition-all duration-300"
              style={{ borderColor: "rgba(255,255,255,0.05)", background: "rgba(255,255,255,0.01)" }}
            >
              <div className="p-2.5 rounded-lg shrink-0" style={{ background: "rgba(212,175,55,0.08)" }}>
                <Medal size={20} style={{ color: "#D4AF37" }} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-white/80 text-sm font-medium truncate">{cert.name}</h4>
                <p className="text-white/40 text-xs mt-0.5">{cert.issuer} • {cert.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA Final ──────────────────────────────────────── */
function CTAFinal() {
  const { ref, isInView } = useReveal(0.2);
  return (
    <section className="py-36 px-6 relative overflow-hidden" style={{ background: "#0D0D0D" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 68%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(212,175,55,0.18),transparent)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(212,175,55,0.18),transparent)" }} />
      <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }} className="max-w-3xl mx-auto text-center relative z-10">
        <p className="text-[10px] uppercase tracking-[0.35em] mb-6" style={{ color: "#D4AF37" }}>Próximo Passo</p>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,5.5vw,4rem)", fontWeight: 300, lineHeight: 1.15, color: "#fff", marginBottom: "1.5rem" }}>
          "Grandes marcas precisam de{" "}
          <em style={{ color: "#D4AF37", fontStyle: "italic" }}>grandes conexões."</em>
        </h2>
        <div className="w-10 h-px mx-auto my-8" style={{ background: "linear-gradient(90deg,transparent,#D4AF37,transparent)" }} />
        <p className="text-white/45 text-[0.93rem] leading-relaxed mb-12 max-w-md mx-auto">
          Estou disponível para novos desafios em Marketing, Branding, Comunicação e Atendimento Publicitário.
        </p>
        <motion.button 
          onClick={() => scrollToSection("contato")}
          whileHover={{ scale: 1.05 }} 
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-3 px-10 py-4 text-[11px] uppercase tracking-[0.22em] font-medium"
          style={{ background: "#D4AF37", color: "#0D0D0D", boxShadow: "0 4px 32px rgba(212,175,55,0.22)" }}>
          Vamos Conversar
          <ExternalLink size={13} />
        </motion.button>
      </motion.div>
    </section>
  );
}

/* ── Contato ────────────────────────────────────────── */
function ContactCard({ c, i }: { c: { icon: React.ReactNode; label: string; value: string; href: string }; i: number }) {
  const { ref, isInView } = useReveal(0.1);
  return (
    <div ref={ref}>
      <motion.a href={c.href}
        target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
        initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: i * 0.09 }}
        whileHover={{ borderColor: "rgba(212,175,55,0.4)", background: "rgba(212,175,55,0.03)", y: -5 }}
        className="group flex flex-col items-center text-center p-8 transition-all duration-350"
        style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.018)", display: "flex" }}>
        <span className="mb-4 transition-colors duration-300 group-hover:text-[#D4AF37]"
          style={{ color: "rgba(212,175,55,0.55)" }}>{c.icon}</span>
        <span className="text-[9px] uppercase tracking-[0.22em] text-white/28 mb-2">{c.label}</span>
        <span className="text-[0.82rem] text-white/58 group-hover:text-white/80 transition-colors break-all leading-snug">{c.value}</span>
      </motion.a>
    </div>
  );
}

function Contato() {
  const contacts = [
    { icon: <Mail size={20} />, label: "E-mail", value: "ricardoienaga@gmail.com", href: "mailto:ricardoienaga@gmail.com" },
    { icon: <Phone size={20} />, label: "Telefone", value: "(11) 99362-2626", href: "tel:+5511993622626" },
    { icon: <SiLinkedin size={20} />, label: "LinkedIn", value: "linkedin.com/in/ricardoienaga", href: "https://www.linkedin.com/in/ricardo-ienaga-%F0%9F%8F%B3%EF%B8%8F%E2%80%8D%F0%9F%8C%88-708a8549/" },
    { icon: <SiWhatsapp size={20} />, label: "WhatsApp", value: "(11) 99362-2626", href: "https://wa.me/5511993622626?text=Olá%20Ricardo!" },
  ];
  return (
    <section id="contato" className="py-28 px-6" style={{ background: "#090909" }}>
      <div className="max-w-5xl mx-auto">
        <SectionTitle label="Contato" title="Vamos Conversar?" sub="Aberto a oportunidades, projetos e parcerias estratégicas." />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {contacts.map((c, i) => <ContactCard key={c.label} c={c} i={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ── Footer ─────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="py-10 px-6 text-center" style={{ background: "#050505", borderTop: "1px solid rgba(212,175,55,0.07)" }}>
      <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", color: "rgba(255,255,255,0.2)", marginBottom: "0.4rem" }}>Ricardo Ienaga</p>
      <p className="text-[9px] uppercase tracking-[0.28em] text-white/15">Marketing · Branding · Atendimento Publicitário</p>
      <p className="text-[9px] text-white/15 mt-4">© {new Date().getFullYear()} Ricardo Ienaga — Todos os direitos reservados.</p>
    </footer>
  );
}

/* ── SEO Meta ───────────────────────────────────────── */
function SEOMeta(): null {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.title = "Ricardo Ienaga | Marketing · Branding · Atendimento Publicitário";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", "Portfólio de Ricardo Ienaga — Profissional com +10 anos em Marketing, Branding, Atendimento Publicitário, Planejamento Estratégico e Trade Marketing. Experiência em Samsung, Itaú, Apple, Santander, Carrefour e mais.");
    const kw = document.querySelector('meta[name="keywords"]');
    if (kw) kw.setAttribute("content", "Marketing, Branding, Atendimento Publicitário, Planejamento Estratégico, Trade Marketing, Supervisor de Contas, Executivo de Contas, Comunicação, Publicidade, CRM, Campanhas 360, Gestão de Projetos, Mídia Online e Offline, Ricardo Ienaga");
  }, []);
  return null;
}

/* ── Page ───────────────────────────────────────────── */
const Index = () => (
  <div style={{ background: "#0D0D0D", minHeight: "100vh" }}>
    <SEOMeta />
    <Navbar />
    <Hero />
    <Sobre />
    <Experiencia />
    <Marcas />
    <CasesSection />
    <Competencias />
    <Formacao />
    <Certificacoes />
    <CTAFinal />
    <Contato />
    <Footer />
  </div>
);

export default Index;
