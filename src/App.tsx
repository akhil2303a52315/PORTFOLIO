import { ReactNode, useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Database, 
  BrainCircuit, 
  Award, 
  FileText, 
  ChevronRight,
  GraduationCap,
  Briefcase,
  Terminal,
  CheckCircle2
} from "lucide-react";

const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-display font-bold mb-2"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-white/50 font-mono text-sm uppercase tracking-widest"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: "60px" }}
      viewport={{ once: true }}
      className="h-1 bg-accent mt-4"
    />
  </div>
);

const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={`glass rounded-2xl p-6 transition-all duration-300 hover:border-accent/30 ${className}`}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Send email via FormSubmit (free email forwarding service)
      const formData = new FormData();
      formData.append("name", formState.name);
      formData.append("email", formState.email);
      formData.append("message", formState.message);
      formData.append("_subject", `Portfolio Contact from ${formState.name}`);
      formData.append("_captcha", "false");
      formData.append("_template", "table");

      const response = await fetch("https://formsubmit.co/ajax/mutpurakhilreddy@gmail.com", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("FormSubmit request failed");
      }

      // Also save to Firestore as a backup record
      try {
        await addDoc(collection(db, "messages"), {
          name: formState.name,
          email: formState.email,
          message: formState.message,
          createdAt: serverTimestamp(),
        });
      } catch (firestoreErr) {
        // Firestore save is optional — email was already sent
        console.warn("Firestore backup save failed:", firestoreErr);
      }

      setIsSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("Error sending message:", err);
      setError("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const skills = [
    { name: "Languages", items: ["C++", "Python", "SQL"], icon: <Code2 className="w-5 h-5" /> },
    { name: "Specialized", items: ["Machine Learning", "Deep Learning", "Computer Vision"], icon: <BrainCircuit className="w-5 h-5" /> },
    { name: "Platforms", items: ["Jupyter Notebook", "VS Code", "Scikit-learn", "TensorFlow"], icon: <Terminal className="w-5 h-5" /> },
    { name: "Coursework", items: ["DSA", "OOPs", "Operating Systems"], icon: <Database className="w-5 h-5" /> },
  ];

  const projects = [
    {
      title: "Smart Grid Load Forecasting System",
      tech: "Python • Scikit-learn • Deep Learning",
      description: "Implemented ensemble learning (Random Forest, XGBoost) and LSTM models for electricity load forecasting using historical time-series data with feature engineering and hyperparameter tuning.",
      date: "Dec 2025",
      github: "https://github.com/akhil2303a52315/SMART-GRID-PROJECT",
      demo: "https://github.com/akhil2303a52315/SMART-GRID-PROJECT"
    },
    {
      title: "AI Fitness Tracker",
      tech: "Python • Deep Learning • CNN • Computer Vision",
      description: "Developed an AI-powered fitness tracking system that uses computer vision to monitor exercises, count repetitions, and analyze form in real-time.",
      date: "Nov 2025",
      github: "https://github.com/akhil2303a52315/AI-FITNESS-TRACKER"
    }
  ];

  const certifications = [
    { name: "Oracle Certified AI Foundations Professional", date: "Sep 2025", url: "https://www.linkedin.com/posts/akhil-reddy-458a21292_oracle-genai-ai-activity-7420004286568325120-h49n?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEb8g0QBjlw6PSKSA_j4VmcMT2cxQdeyRlM" },
    { name: "Oracle Certified Gen AI Professional", date: "Aug 2025", url: "https://www.linkedin.com/posts/akhil-reddy-458a21292_generativeai-oracle-certification-activity-7369592707758895104-IcBO?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEb8g0QBjlw6PSKSA_j4VmcMT2cxQdeyRlM" },
    { name: "IBM Machine Learning", date: "Feb 2025", url: "https://www.linkedin.com/posts/akhil-reddy-458a21292_machinelearning-python-ibm-share-7439665976033398784-eKii?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEb8g0QBjlw6PSKSA_j4VmcMT2cxQdeyRlM" },
    { name: "Accenture Certified Artificial Intelligence", date: "Feb 2025", url: "https://www.linkedin.com/posts/akhil-reddy-458a21292_artificialintelligence-accenture-ai-activity-7420007297340477441-EdhV?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEb8g0QBjlw6PSKSA_j4VmcMT2cxQdeyRlM" }
  ];

  return (
    <div className="min-h-screen grid-bg selection:bg-accent selection:text-bg overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b-0 bg-bg/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-end">
          <div className="hidden md:flex gap-8 text-sm font-mono uppercase tracking-widest text-white/60 mr-8">
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#experience" className="hover:text-accent transition-colors">Experience</a>
            <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
          </div>
          <a 
            href="#contact"
            className="px-5 py-2 rounded-full border border-accent/50 text-accent text-xs font-mono uppercase tracking-widest hover:bg-accent hover:text-bg transition-all duration-300"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-5xl">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 text-accent text-xs font-mono uppercase tracking-widest mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Available for Internships
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-display font-bold mb-8 leading-[0.9] tracking-tighter"
            >
              Mutpur Akhil Reddy
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/60 mb-10 leading-relaxed"
            >
              AI/ML Engineer specializing in deep learning, data analysis, and building intelligent systems. 
              Currently pursuing B.Tech in CSE (AI & ML) with a passion for transforming complex data into impactful real-world solutions.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <div className="flex gap-4">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="p-3 rounded-xl glass hover:text-accent transition-all">
                  <Github className="w-6 h-6" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-3 rounded-xl glass hover:text-accent transition-all">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="mailto:mutpurakhilreddy@gmail.com" className="p-3 rounded-xl glass hover:text-accent transition-all">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
              <div className="flex items-center gap-6 ml-auto md:ml-8">
                <div className="text-center">
                  <div className="text-2xl font-display font-bold">9.4</div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/40">CGPA</div>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <div className="text-2xl font-display font-bold">2027</div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/40">Graduation</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full group">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                    {skill.icon}
                  </div>
                  <h3 className="text-lg font-display font-bold mb-4">{skill.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map(item => (
                      <span key={item} className="px-2 py-1 rounded-md bg-white/5 text-white/60 text-xs font-mono">
                        {item}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section id="experience" className="py-20 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Experience */}
            <div>
              <SectionHeader title="Experience" subtitle="Professional Journey" />
              <div className="space-y-8">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l border-border"
                >
                  <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-accent glow" />
                  <div className="mb-1 text-accent font-mono text-xs uppercase tracking-widest">Jul 2024 — Sep 2024</div>
                  <h3 className="text-xl font-display font-bold">AI/ML Intern</h3>
                  <div className="text-white/60 mb-4 flex items-center gap-2">
                    <a 
                      href="https://www.linkedin.com/posts/akhil-reddy-458a21292_aicteinternship-aicteneat-aicte-activity-7236251198348009473-YDxK/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEb8g0QBjlw6PSKSA_j4VmcMT2cxQdeyRlM" 
                      target="_blank" 
                      rel="noreferrer"
                      className="hover:text-accent transition-colors flex items-center gap-2"
                    >
                      AICTE <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <ul className="space-y-3 text-white/50 text-sm">
                    <li className="flex gap-2">
                      <ChevronRight className="w-4 h-4 text-accent shrink-0" />
                      Analyzed data and developed ML models during a 10-week internship.
                    </li>
                    <li className="flex gap-2">
                      <ChevronRight className="w-4 h-4 text-accent shrink-0" />
                      Expertise in data preprocessing, feature engineering, and neural networks using TensorFlow.
                    </li>
                    <li className="flex gap-2">
                      <ChevronRight className="w-4 h-4 text-accent shrink-0" />
                      Delivered 3+ production-ready models and automated data pipelines.
                    </li>
                  </ul>
                </motion.div>
              </div>
            </div>

            {/* Education */}
            <div>
              <SectionHeader title="Education" subtitle="Academic Background" />
              <div className="space-y-8">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l border-border"
                >
                  <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-accent glow" />
                  <div className="mb-1 text-accent font-mono text-xs uppercase tracking-widest">2023 — 2027</div>
                  <h3 className="text-xl font-display font-bold">B.Tech in Computer Science</h3>
                  <div className="text-white/60 mb-2">SR University, Warangal</div>
                  <div className="text-white/40 text-sm mb-4">Specialization in AI & ML</div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/5 border border-border text-sm">
                    <GraduationCap className="w-4 h-4 text-accent" />
                    CGPA: 9.4 / 10
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Featured Projects" subtitle="Technical Work" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="group h-full flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-xl bg-accent/10 text-accent">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-white/30">{project.date}</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-accent/80 font-mono text-[10px] uppercase tracking-widest mb-4">
                    {project.tech}
                  </p>
                  <p className="text-white/50 text-sm leading-relaxed mb-8 flex-grow">
                    {project.description}
                  </p>
                  <div className="flex gap-4">
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white hover:text-accent transition-colors"
                    >
                      View Source <Github className="w-4 h-4" />
                    </a>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications & Certs */}
      <section className="py-20 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Publications */}
            <div>
              <SectionHeader title="Publications" subtitle="Patents" />
              <div className="space-y-6">
                <Card className="border-l-4 border-l-emerald-500">
                  <div className="flex gap-4">
                    <Award className="w-6 h-6 text-emerald-500 shrink-0" />
                    <div>
                      <a 
                        href="https://www.linkedin.com/posts/akhil-reddy-458a21292_patentpublication-agtech-artificialintelligence-activity-7419741863127162880-NB7d?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEb8g0QBjlw6PSKSA_j4VmcMT2cxQdeyRlM"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-accent transition-colors"
                      >
                        <h4 className="font-display font-bold mb-2 flex items-center gap-2">
                          AI-based Smart Farming System <ExternalLink className="w-3 h-3" />
                        </h4>
                      </a>
                      <p className="text-white/50 text-sm mb-2">Patent (India — App No. 202541133643 A) for crop yield prediction and profit-optimized rotation.</p>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-500/60">Patent Published</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <SectionHeader title="Certifications" subtitle="Verified Skills" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certifications.map((cert) => (
                  <a 
                    key={cert.name} 
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl glass flex flex-col justify-between hover:border-accent/50 transition-all group"
                  >
                    <h4 className="text-sm font-bold mb-4 leading-tight group-hover:text-accent transition-colors">{cert.name}</h4>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono text-white/30">{cert.date}</span>
                      <Award className="w-4 h-4 text-accent/40 group-hover:text-accent transition-colors" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-40 px-6 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full max-w-5xl">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-left"
            >
              <h2 className="text-5xl md:text-6xl font-display font-bold mb-8 tracking-tighter">
                Let's build something <span className="accent-gradient">extraordinary</span>.
              </h2>
              <p className="text-lg text-white/50 mb-12">
                Currently seeking internship opportunities in AI/ML. 
                Feel free to reach out for collaborations or just a friendly tech chat.
              </p>
              <div className="space-y-6">
                <a 
                  href="mailto:mutpurakhilreddy@gmail.com" 
                  className="flex items-center gap-4 text-white/60 hover:text-accent transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span>mutpurakhilreddy@gmail.com</span>
                </a>
                <a 
                  href="https://linkedin.com/in/akhil-reddy" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-white/60 hover:text-accent transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <span>linkedin.com/in/akhil-reddy</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="space-y-4" 
                    onSubmit={handleSubmit}
                  >
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-white/40 mb-2">Name</label>
                      <input 
                        required
                        type="text" 
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-white/5 border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors" 
                        placeholder="Your Name" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-white/40 mb-2">Email</label>
                      <input 
                        required
                        type="email" 
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-white/5 border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors" 
                        placeholder="your@email.com" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-white/40 mb-2">Message</label>
                      <textarea 
                        required
                        rows={4} 
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full bg-white/5 border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors" 
                        placeholder="How can I help you?"
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-accent text-bg font-display font-bold rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"} <Mail className="w-4 h-4" />
                    </button>
                    {error && (
                      <p className="text-red-500 text-xs font-mono mt-2">{error}</p>
                    )}
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center text-accent mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-2">Message Sent!</h3>
                    <p className="text-white/50 text-sm mb-8">
                      Thank you for reaching out. I'll get back to you as soon as possible.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="text-accent font-mono text-xs uppercase tracking-widest hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-white/30 text-[10px] font-mono uppercase tracking-widest">
            © 2026 Mutpur Akhil Reddy
          </div>
          <div className="flex gap-8 text-[10px] font-mono uppercase tracking-widest text-white/40">
            <a href="#" className="hover:text-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
