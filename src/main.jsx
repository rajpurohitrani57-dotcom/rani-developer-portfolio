
// import React, { useState, useEffect } from "react";
// import { createRoot } from "react-dom/client";
// import { motion, AnimatePresence } from "framer-motion";

// import {
//   Github, Linkedin, Mail, ArrowUpRight, ArrowDown,
//   Code2, Database, BrainCircuit, Globe, Terminal,
//   Trophy, GraduationCap, Sparkles, Layers3, Cpu,
//   Server, Menu, X, MapPin, Download, ExternalLink,
//   ChevronRight, BriefcaseBusiness, Award, Zap,
//   GitBranch, Rocket, MousePointer2, Send, Calendar,
//   CheckCircle2, Monitor, Cloud, FileCode2,
//   CloudRain, Map, ShieldCheck
// } from "lucide-react";
// import "./styles.css";

// // ---------------------------------------------
// // PERSONAL INFORMATION
// // ---------------------------------------------

// const profile = {
//   name: "Rani Rajpurohit",
//   role: "Computer Science & Engineering Student",
//   location: "Bengaluru, India",
//   email: "rajpurohitrani57@gmail.com",
//   github: "https://github.com/rajpurohitrani57-dotcom",
//   linkedin: "https://linkedin.com/in/rani-rajpurohit-3901103a5",
//   resume: "/resume.pdf",
// };

// // ---------------------------------------------
// // SKILLS
// // ---------------------------------------------

// const skills = [
//   {
//     category: "Programming",
//     icon: Code2,
//     color: "purple",
//     description: "Building strong programming fundamentals.",
//     items: ["C", "C++", "Python", "Java", "JavaScript"]
//   },
//   {
//     category: "Frontend Development",
//     icon: Monitor,
//     color: "cyan",
//     description: "Creating modern and responsive interfaces.",
//     items: ["HTML5", "CSS3", "React", "Next.js"]
//   },
//   {
//     category: "Backend Development",
//     icon: Server,
//     color: "pink",
//     description: "Building application logic and APIs.",
//     items: ["Node.js", "FastAPI", "REST APIs", "Firebase"]
//   },
//   {
//     category: "Databases",
//     icon: Database,
//     color: "orange",
//     description: "Working with structured and unstructured data.",
//     items: ["MySQL", "PostgreSQL", "MongoDB", "Firestore"]
//   },
//   {
//     category: "AI & Data Science",
//     icon: BrainCircuit,
//     color: "purple",
//     description: "Exploring intelligent and data-driven systems.",
//     items: ["Machine Learning", "Generative AI", "LLMs", "PyTorch"]
//   },
//   {
//     category: "Tools & Platforms",
//     icon: Terminal,
//     color: "cyan",
//     description: "Development, deployment and collaboration.",
//     items: ["Git", "GitHub", "VS Code", "Postman", "GCP"]
//   }
// ];

// // ---------------------------------------------
// // PROJECTS
// // ---------------------------------------------


// const projects = [
//   {
//     id: "01",
//     title: "IntelRoute",
//     category: "SMART SUPPLY CHAIN",
//     description:
//       "A multi-modal logistics platform designed to compare transportation options, visualize routes and provide weather-based logistics insights.",
//     tech: ["JavaScript", "Leaflet.js", "Firebase", "OSRM", "REST APIs"],
//     icon: Map,
//     theme: "intel",
//     visualTitle: "ROUTE INTELLIGENCE",
//     visualSubtitle: "MULTI-MODAL LOGISTICS",
//     visualStats: [
//       ["ROUTES", "Optimized"],
//       ["MAPS", "Live View"],
//       ["WEATHER", "Insights"]
//     ],
//     url: "https://intelroute-app.vercel.app/",
//     button: "Explore Live Project"
//   },
//   {
//     id: "02",
//     title: "Financial Trust Shield",
//     category: "AI & FINANCIAL SECURITY",
//     description:
//       "An AI-powered financial trust concept addressing phishing, deepfakes, digital deception and financial scams through intelligent analysis.",
//     tech: ["AI / ML", "Generative AI", "NLP", "Python", "FastAPI"],
//     icon: ShieldCheck,
//     theme: "trust",
//     visualTitle: "FINANCIAL TRUST",
//     visualSubtitle: "SECURITY INTELLIGENCE",
//     visualStats: [
//       ["ANALYSIS", "AI Powered"],
//       ["THREATS", "Detection"],
//       ["TRUST", "Protection"]
//     ],
//     url: "https://financial-trust-shield.lovable.app/",
//     button: "View Prototype"
//   },
//   {
//     id: "03",
//     title: "Climate Digital Twin",
//     category: "AI & CLIMATE TECHNOLOGY",
//     description:
//       "An AI-driven digital twin concept for India's climate, involving IMD rainfall datasets, data processing and CNN-LSTM-based rainfall prediction.",
//     tech: ["Python", "PyTorch", "NumPy", "xarray", "CNN-LSTM"],
//     icon: CloudRain,
//     theme: "climate",
//     visualTitle: "CLIMATE INTELLIGENCE",
//     visualSubtitle: "RAINFALL PREDICTION",
//     visualStats: [
//       ["DATA", "IMD"],
//       ["MODEL", "CNN-LSTM"],
//       ["FOCUS", "India"]
//     ],
//     url: "https://github.com/rajpurohitrani57-dotcom",
//     button: "Visit GitHub Profile"
//   }
// ];


// function Projects() {
//   return (
//     <section className="section-container section-space" id="projects">

//       <SectionTitle
//         tag="MY CREATIONS"
//         title={<>Things I've <span className="gradient-text">Built.</span></>}
//         subtitle="Turning ideas into practical technology solutions."
//       />

//       <div className="projects-grid">

//         {projects.map((project) => {
//           const Icon = project.icon;

//           return (
//             <motion.article
//               key={project.id}
//               className={`project-card ${project.theme}`}
//               initial={{ opacity: 0, y: 25 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               whileHover={{ y: -9 }}
//               transition={{ duration: 0.35 }}
//             >

//               <div className="project-visual">
//                 <span className="project-number">
//                   {project.id}
//                 </span>

//                 <div className="project-orbit" />
//                 <div className="project-orbit second" />

//                 <div className="project-icon">
//                   <Icon size={42} />
//                 </div>

//                 <span className="project-visual-label">
//                   {project.visualTitle}
//                 </span>
//               </div>

//               <div className="project-info">

//                 <span className="project-subtitle">
//                   {project.category}
//                 </span>

//                 <h3>{project.title}</h3>

//                 <p>{project.description}</p>

//                 <div className="project-tech">
//                   {project.tech.map((item) => (
//                     <span key={item}>{item}</span>
//                   ))}
//                 </div>

//                 <a
//                   className="project-visit"
//                   href={project.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   {project.button}
//                   <ArrowUpRight size={17} />
//                 </a>

//               </div>
//             </motion.article>
//           );
//         })}

//       </div>

//       <div className="github-banner">
//         <Github size={20} />

//         <span>Want to explore more of my code?</span>

//         <a
//           href={profile.github}
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Visit GitHub <ArrowUpRight size={15} />
//         </a>
//       </div>

//     </section>
//   );
// }



// // ---------------------------------------------
// // EDUCATION
// // ---------------------------------------------

// const education = [
//   {
//     year: "2024 — 2028",
//     title: "B.E. Computer Science & Engineering",
//     subtitle: "Data Science",
//     place: "SJB Institute of Technology",
//     result: "CGPA 9.3",
//     icon: GraduationCap
//   },
//   {
//     year: "Pre-University",
//     title: "PCMC",
//     subtitle: "Science",
//     place: "Seshadripuram Independent PU College",
//     result: "89%",
//     icon: BookIcon
//   },
//   {
//     year: "Secondary Education",
//     title: "Class 10",
//     subtitle: "School Education",
//     place: "New Presidency High School",
//     result: "98%",
//     icon: Award
//   }
// ];

// function BookIcon(props) {
//   return <FileCode2 {...props} />;
// }

// // ---------------------------------------------
// // CERTIFICATIONS
// // ---------------------------------------------

// const certifications = [
//   {
//     name: "Oracle Agentic AI Certified Foundations Associate",
//     issuer: "Oracle",
//     icon: BrainCircuit
//   },
//   {
//     name: "Google Cloud Study Jams",
//     issuer: "Google Cloud",
//     icon: Cloud
//   },
//   {
//     name: "Joy of Computing using Python",
//     issuer: "NPTEL",
//     icon: Code2
//   },
//   {
//     name: "Large Language Models",
//     issuer: "NPTEL",
//     icon: Cpu
//   }
// ];

// // ---------------------------------------------
// // ACHIEVEMENTS
// // ---------------------------------------------

// const achievements = [
//   {
//     title: "CodeStorm Hackathon",
//     description: "Winner — SJB Institute of Technology",
//     icon: Trophy
//   },
//   {
//     title: "Agentic AI Ideathon",
//     description: "Atria Institute of Technology",
//     icon: BrainCircuit
//   },
//   {
//     title: "Technical Hackathons",
//     description: "Collaborative innovation and rapid prototyping",
//     icon: Rocket
//   }
// ];

// // ---------------------------------------------
// // ANIMATION SETTINGS
// // ---------------------------------------------

// const fadeUp = {
//   hidden: { opacity: 0, y: 35 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.7, ease: "easeOut" }
//   }
// };

// const stagger = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.12 }
//   }
// };

// // ---------------------------------------------
// // REUSABLE SECTION TITLE
// // ---------------------------------------------

// function SectionTitle({ tag, title, subtitle }) {
//   return (
//     <motion.div
//       className="section-heading"
//       variants={fadeUp}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true }}
//     >
//       <div className="section-tag">
//         <span className="tag-line"></span>
//         {tag}
//       </div>

//       <h2>{title}</h2>

//       <p>{subtitle}</p>
//     </motion.div>
//   );
// }

// // ---------------------------------------------
// // ANIMATED BACKGROUND
// // ---------------------------------------------

// function Background() {
//   return (
//     <div className="background-effects">
//       <div className="aurora aurora-one"></div>
//       <div className="aurora aurora-two"></div>
//       <div className="aurora aurora-three"></div>

//       <div className="grid-overlay"></div>

//       {Array.from({ length: 35 }).map((_, i) => (
//         <span
//           className="particle"
//           key={i}
//           style={{
//             left: `${(i * 37) % 100}%`,
//             top: `${(i * 61) % 100}%`,
//             animationDelay: `${(i % 8) * 0.7}s`,
//             animationDuration: `${5 + (i % 5)}s`
//           }}
//         />
//       ))}
//     </div>
//   );
// }

// // ---------------------------------------------
// // NAVIGATION
// // ---------------------------------------------

// function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 30);
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const links = ["About", "Skills", "Projects", "Journey", "Contact"];

//   return (
//     <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
//       <a href="#home" className="logo">
//         <span className="logo-symbol">R.</span>
//         <span className="logo-text">RANI<span> / DEV</span></span>
//       </a>

//       <button
//         className="menu-toggle"
//         onClick={() => setOpen(!open)}
//         aria-label="Toggle menu"
//       >
//         {open ? <X /> : <Menu />}
//       </button>

//       <nav className={open ? "nav-menu nav-active" : "nav-menu"}>
//         {links.map((link) => (
//           <a
//             key={link}
//             href={`#${link.toLowerCase()}`}
//             onClick={() => setOpen(false)}
//           >
//             {link}
//           </a>
//         ))}

//         <a
//           href="#contact"
//           className="nav-contact"
//           onClick={() => setOpen(false)}
//         >
//           Let's Connect <ArrowUpRight size={15} />
//         </a>
//       </nav>
//     </header>
//   );
// }

// // ---------------------------------------------
// // HERO SECTION
// // ---------------------------------------------

// function Hero() {
//   return (
//     <section className="hero section-container" id="home">
//       <div className="hero-content">

//         <motion.div
//           className="hero-status"
//           initial={{ opacity: 0, y: 15 }}
//           animate={{ opacity: 1, y: 0 }}
//         >
//           <span className="status-dot"></span>
//           AVAILABLE FOR LEARNING & COLLABORATION
//         </motion.div>

//         <motion.p
//           className="hero-intro"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.2 }}
//         >
//           HELLO, WORLD! I'M
//         </motion.p>

//         <motion.h1
//           initial={{ opacity: 0, y: 35 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           Rani
//           <span className="hero-name-gradient">
//             Rajpurohit<span className="purple-dot">.</span>
//           </span>
//         </motion.h1>

//         <motion.div
//           className="hero-role"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.4 }}
//         >
//           <span className="role-indicator"></span>
//           {profile.role}
//         </motion.div>

//         <motion.p
//           className="hero-description"
//           initial={{ opacity: 0, y: 15 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.5 }}
//         >
//           Passionate about building practical technology solutions,
//           solving challenging problems and exploring the possibilities
//           of Artificial Intelligence and full-stack development.
//         </motion.p>

//         <motion.div
//           className="hero-buttons"
//           initial={{ opacity: 0, y: 15 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.65 }}
//         >
//           <a href="#projects" className="primary-button">
//             Explore My Work <ArrowUpRight size={17} />
//           </a>

//           <a href={profile.resume} download className="secondary-button">
//             <Download size={16} /> Download Resume
//           </a>
//         </motion.div>

//         <div className="hero-socials">
//           <a href={profile.github} target="_blank" rel="noreferrer">
//             <Github />
//           </a>

//           <a href={profile.linkedin} target="_blank" rel="noreferrer">
//             <Linkedin />
//           </a>

//           <a href={`mailto:${profile.email}`}>
//             <Mail />
//           </a>

//           <span className="social-divider"></span>

//           <span className="location-text">
//             <MapPin size={14} /> {profile.location}
//           </span>
//         </div>
//       </div>



// <div className="hero-actions">
//   <a href="#projects" className="explore-work">
//     <span className="explore-icon">
//       <Sparkles size={17} />
//     </span>
//     <span>
//       <strong>Explore My Work</strong>
//       <small>Projects & technical creations</small>
//     </span>
//     <ArrowUpRight size={18} />
//   </a>
// </div>

// <div className="hero-social-links">
//   <a
//     href="https://github.com/rajpurohitrani57-dotcom"
//     target="_blank"
//     rel="noreferrer"
//   >
//     <Github size={17} />
//     Visit GitHub
//     <ArrowUpRight size={13} />
//   </a>

//   <a
//     href="https://www.linkedin.com/in/rani-rajpurohit-3901103a5/"
//     target="_blank"
//     rel="noreferrer"
//   >
//     <Linkedin size={17} />
//     Visit LinkedIn
//     <ArrowUpRight size={13} />
//   </a>

//   <a href="mailto:rajpurohitrani57@gmail.com">
//     <Mail size={17} />
//     Email Me
//     <ArrowUpRight size={13} />
//   </a>
// </div>


//       <motion.div
//         className="hero-image-area"
//         initial={{ opacity: 0, scale: 0.85 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 1 }}
//       >
//         <div className="orbit orbit-one"></div>
//         <div className="orbit orbit-two"></div>
//         <div className="orbit orbit-three"></div>

//         <div className="photo-glow"></div>

//         <div className="profile-card">
//           <div className="photo-label">
//             <span>PROFILE / 001</span>
//             <span>2026</span>
//           </div>

//           <img
//             src="/images/profile.jpeg"
//             alt="Rani Rajpurohit"
//             className="profile-photo"
//           />

//           <div className="photo-footer">
//             <span>DEVELOPER IN PROGRESS</span>
//             <span className="photo-online">
//               <span></span> ACTIVE
//             </span>
//           </div>
//         </div>

//         <motion.div
//           className="floating-card floating-code"
//           animate={{ y: [0, -10, 0] }}
//           transition={{ repeat: Infinity, duration: 4 }}
//         >
//           <Code2 />
//           <span>Problem Solver</span>
//         </motion.div>

//         <motion.div
//           className="floating-card floating-ai"
//           animate={{ y: [0, 10, 0] }}
//           transition={{ repeat: Infinity, duration: 5 }}
//         >
//           <Sparkles />
//           <span>AI Enthusiast</span>
//         </motion.div>

//         <div className="image-index">01 <span>/ 05</span></div>
//       </motion.div>

//       <a href="#about" className="scroll-indicator">
//         SCROLL TO EXPLORE <ArrowDown size={15} />
//       </a>
//     </section>
//   );
// }

// // ---------------------------------------------
// // ABOUT SECTION
// // ---------------------------------------------

// function About() {
//   return (
//     <section className="section-container section-space" id="about">
//       <SectionTitle
//         tag="GET TO KNOW ME"
//         title={<>A little about <span className="gradient-text">myself.</span></>}
//         subtitle="The person behind the projects, code and curiosity."
//       />

//       <div className="about-layout">

//         <motion.div
//           className="about-main glass-card"
//           variants={fadeUp}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//         >
//           <div className="card-label">01 / INTRODUCTION</div>

//           <h3>
//             Turning curiosity
//             <span> into creation.</span>
//           </h3>

//           <p>
//             I am a Computer Science and Engineering student specializing
//             in Data Science, passionate about creating practical solutions
//             through technology.
//           </p>

//           <p>
//             My technical interests include Data Structures and Algorithms,
//             full-stack development, API integration, Machine Learning and
//             Generative AI. I enjoy taking ideas from problem identification
//             to working prototypes.
//           </p>

//           <p>
//             Along with technical learning, I value leadership, teamwork,
//             communication and business-oriented problem solving.
//           </p>

//           <div className="about-keywords">
//             <span>Problem Solving</span>
//             <span>Leadership</span>
//             <span>Innovation</span>
//             <span>Teamwork</span>
//           </div>
//         </motion.div>

//         <div className="about-side">
//           {[
//             {
//               icon: Code2,
//               title: "DSA & Problem Solving",
//               text: "Developing strong algorithmic thinking."
//             },
//             {
//               icon: Globe,
//               title: "Full-stack Development",
//               text: "Building frontend and backend applications."
//             },
//             {
//               icon: BrainCircuit,
//               title: "AI & Machine Learning",
//               text: "Exploring intelligent technology."
//             },
//             {
//               icon: BriefcaseBusiness,
//               title: "Leadership & Business",
//               text: "Team coordination and practical operations experience."
//             }
//           ].map((item, i) => {
//             const Icon = item.icon;

//             return (
//               <motion.div
//                 className="about-mini-card"
//                 key={item.title}
//                 variants={fadeUp}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.1 }}
//               >
//                 <div className="mini-icon"><Icon /></div>
//                 <div>
//                   <h4>{item.title}</h4>
//                   <p>{item.text}</p>
//                 </div>
//                 <ChevronRight className="mini-arrow" />
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------------------------------------------
// // SKILLS SECTION
// // ---------------------------------------------

// function Skills() {
//   return (
//     <section className="section-container section-space" id="skills">
//       <SectionTitle
//         tag="TECHNICAL TOOLKIT"
//         title={<>Technologies I <span className="gradient-text">work with.</span></>}
//         subtitle="A growing collection of languages, frameworks and tools."
//       />

//       <motion.div
//         className="skills-grid"
//         variants={stagger}
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true }}
//       >
//         {skills.map((skill) => {
//           const Icon = skill.icon;

//           return (
//             <motion.div
//               className={`skill-card ${skill.color}`}
//               variants={fadeUp}
//               key={skill.category}
//               whileHover={{ y: -9, scale: 1.015 }}
//             >
//               <div className="skill-top">
//                 <div className="skill-icon"><Icon /></div>
//                 <span className="card-label">TECH / STACK</span>
//               </div>

//               <h3>{skill.category}</h3>
//               <p>{skill.description}</p>

//               <div className="skill-tags">
//                 {skill.items.map((item) => (
//                   <span key={item}>{item}</span>
//                 ))}
//               </div>

//               <div className="skill-hover-icon">
//                 <ArrowUpRight />
//               </div>
//             </motion.div>
//           );
//         })}
//       </motion.div>
//     </section>
//   );
// }

// // ---------------------------------------------
// // PROJECT FILTER
// // ---------------------------------------------

// // function Projects() {
// //   const [filter, setFilter] = useState("All");

// //   const filters = ["All", "Web Development", "AI / ML", "Backend"];

// //   const filteredProjects =
// //     filter === "All"
// //       ? projects
// //       : projects.filter((project) => project.category === filter);

// //   return (
// //     <section className="section-container section-space" id="projects">
// //       <SectionTitle
// //         tag="FEATURED PROJECTS"
// //         title={<>Things I've <span className="gradient-text">built.</span></>}
// //         subtitle="A selection of projects, prototypes and technical explorations."
// //       />

// //       <div className="project-filters">
// //         {filters.map((item) => (
// //           <button
// //             key={item}
// //             className={filter === item ? "filter-button active-filter" : "filter-button"}
// //             onClick={() => setFilter(item)}
// //           >
// //             {item}
// //           </button>
// //         ))}
// //       </div>

// //       <motion.div layout className="projects-grid">
// //         <AnimatePresence mode="popLayout">
// //           {filteredProjects.map((project) => {
// //             const Icon = project.icon;

// //             return (
// //               <motion.article
// //                 layout
// //                 key={project.id}
// //                 className={`project-card ${project.color}`}
// //                 initial={{ opacity: 0, y: 25 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 exit={{ opacity: 0, scale: 0.95 }}
// //                 transition={{ duration: 0.35 }}
// //               >
// //                 <div className="project-visual">
// //                   <span className="project-number">{project.number}</span>

// //                   <div className="project-orbit"></div>
// //                   <div className="project-orbit second"></div>

// //                   <div className="project-icon">
// //                     <Icon size={40} />
// //                   </div>

// //                   <span className="project-visual-label">
// //                     SELECTED WORK
// //                   </span>
// //                 </div>

// //                 <div className="project-info">
// //                   <span className="project-subtitle">
// //                     {project.subtitle}
// //                   </span>

// //                   <h3>{project.title}</h3>

// //                   <p>{project.description}</p>

// //                   <div className="project-tech">
// //                     {project.tech.map((item) => (
// //                       <span key={item}>{item}</span>
// //                     ))}
// //                   </div>

// //                   <a
// //                     className="project-visit"
// //                     href={project.link}
// //                     target="_blank"
// //                     rel="noreferrer"
// //                   >
// //                     Explore Project <ArrowUpRight size={16} />
// //                   </a>
// //                 </div>
// //               </motion.article>
// //             );
// //           })}
// //         </AnimatePresence>
// //       </motion.div>

// //       <div className="github-banner">
// //         <Github size={20} />
// //         <span>Want to explore more of my code?</span>
// //         <a href={profile.github} target="_blank" rel="noreferrer">
// //           Visit GitHub <ArrowUpRight size={15} />
// //         </a>
// //       </div>
// //     </section>
// //   );
// // }

// // ---------------------------------------------
// // JOURNEY SECTION
// // ---------------------------------------------

// function Journey() {
//   return (
//     <section className="section-container section-space" id="journey">
//       <SectionTitle
//         tag="MY JOURNEY"
//         title={<>Learning. Building. <span className="gradient-text">Growing.</span></>}
//         subtitle="My academic journey, achievements and certifications."
//       />

//       <div className="journey-layout">

//         <div className="journey-column">
//           <h3 className="column-heading">
//             <GraduationCap /> EDUCATION
//           </h3>

//           <div className="timeline">
//             {education.map((item, i) => {
//               const Icon = item.icon;

//               return (
//                 <motion.div
//                   className="timeline-card"
//                   key={item.title}
//                   variants={fadeUp}
//                   initial="hidden"
//                   whileInView="visible"
//                   viewport={{ once: true }}
//                   transition={{ delay: i * 0.1 }}
//                 >
//                   <span className="timeline-dot"></span>
//                   <span className="timeline-year">{item.year}</span>

//                   <h4>{item.title}</h4>
//                   <p>{item.subtitle}</p>
//                   <span className="timeline-place">{item.place}</span>

//                   <div className="timeline-score">{item.result}</div>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>

//         <div className="journey-column">
//           <h3 className="column-heading">
//             <Trophy /> ACHIEVEMENTS
//           </h3>

//           <div className="achievement-list">
//             {achievements.map((item, i) => {
//               const Icon = item.icon;

//               return (
//                 <motion.div
//                   className="achievement-card"
//                   key={item.title}
//                   variants={fadeUp}
//                   initial="hidden"
//                   whileInView="visible"
//                   viewport={{ once: true }}
//                   transition={{ delay: i * 0.1 }}
//                 >
//                   <div className="achievement-icon"><Icon /></div>

//                   <div>
//                     <h4>{item.title}</h4>
//                     <p>{item.description}</p>
//                   </div>

//                   <ArrowUpRight className="achievement-arrow" />
//                 </motion.div>
//               );
//             })}
//           </div>

//           <h3 className="column-heading certification-heading">
//             <Award /> CERTIFICATIONS
//           </h3>

//           <div className="certification-list">
//             {certifications.map((cert) => {
//               const Icon = cert.icon;

//               return (
//                 <div className="certification-item" key={cert.name}>
//                   <div className="cert-icon"><Icon /></div>
//                   <div>
//                     <h4>{cert.name}</h4>
//                     <p>{cert.issuer}</p>
//                   </div>
//                   <CheckCircle2 className="cert-check" />
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------------------------------------------
// // CONTACT SECTION
// // ---------------------------------------------

// function Contact() {
//   return (
//     <section className="section-container contact-section" id="contact">
//       <div className="contact-panel">

//         <div className="contact-orb"></div>

//         <div className="contact-content">
//           <span className="section-tag">
//             <span className="tag-line"></span>
//             LET'S CONNECT
//           </span>

//           <h2>
//             Have an idea?
//             <span className="gradient-text"> Let's build it.</span>
//           </h2>

//           <p>
//             Interested in collaborating, learning together or exploring
//             opportunities? I'd love to connect and discuss ideas.
//           </p>

//           <a
//             href={`mailto:${profile.email}`}
//             className="primary-button"
//           >
//             Send Me an Email <Send size={16} />
//           </a>
//         </div>

//         <div className="contact-decoration">
//           <Mail />
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------------------------------------------
// // FOOTER
// // ---------------------------------------------

// function Footer() {
//   return (
//     <footer className="footer section-container">
//       <a href="#home" className="logo">
//         <span className="logo-symbol">R.</span>
//         <span className="logo-text">RANI<span> / DEV</span></span>
//       </a>

//       <p>Designed with curiosity. Built with code.</p>

//       <div className="footer-socials">
//         <a href={profile.github} target="_blank" rel="noreferrer">
//           <Github />
//         </a>

//         <a href={profile.linkedin} target="_blank" rel="noreferrer">
//           <Linkedin />
//         </a>

//         <a href={`mailto:${profile.email}`}>
//           <Mail />
//         </a>
//       </div>

//       <span className="copyright">
//         © {new Date().getFullYear()} Rani Rajpurohit
//       </span>
//     </footer>
//   );
// }

// // ---------------------------------------------
// // BACK TO TOP + SCROLL PROGRESS
// // ---------------------------------------------

// function ScrollTools() {
//   const [scroll, setScroll] = useState(0);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const update = () => {
//       const total =
//         document.documentElement.scrollHeight - window.innerHeight;

//       setScroll(total > 0 ? (window.scrollY / total) * 100 : 0);
//       setVisible(window.scrollY > 400);
//     };

//     window.addEventListener("scroll", update);

//     return () => window.removeEventListener("scroll", update);
//   }, []);

//   return (
//     <>
//       <div className="scroll-progress">
//         <div style={{ width: `${scroll}%` }}></div>
//       </div>

//       <AnimatePresence>
//         {visible && (
//           <motion.button
//             className="back-to-top"
//             initial={{ opacity: 0, scale: 0.7 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.7 }}
//             onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//             aria-label="Back to top"
//           >
//             <ArrowDown className="up-arrow" />
//           </motion.button>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

// // ---------------------------------------------
// // MAIN APPLICATION
// // ---------------------------------------------

// function App() {
//   useEffect(() => {
//     const moveGlow = (e) => {
//       document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
//       document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
//     };

//     window.addEventListener("mousemove", moveGlow);

//     return () => window.removeEventListener("mousemove", moveGlow);
//   }, []);

//   return (
//     <div className="app">
//       <Background />

//       <div className="mouse-glow"></div>

//       <ScrollTools />

//       <Navbar />

//       <main>
//         <Hero />
//         <About />
//         <Skills />
//         <Projects />
//         <Journey />
//         <Contact />
//       </main>

//       <Footer />
//     </div>
//   );
// }

// createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );



import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "framer-motion";

import {
  Github, Linkedin, Mail, ArrowUpRight, ArrowDown,
  Code2, Database, BrainCircuit, Globe, Terminal,
  Trophy, GraduationCap, Sparkles, Layers3, Cpu,
  Server, Menu, X, MapPin, Download, ExternalLink,
  ChevronRight, BriefcaseBusiness, Award, Zap,
  GitBranch, Rocket, MousePointer2, Send, Calendar,
  CheckCircle2, Monitor, Cloud, FileCode2,
  CloudRain, Map, ShieldCheck
} from "lucide-react";
import "./styles.css";

// ---------------------------------------------
// PERSONAL INFORMATION
// ---------------------------------------------

const profile = {
  name: "Rani Rajpurohit",
  role: "Computer Science & Engineering Student",
  location: "Bengaluru, India",
  email: "rajpurohitrani57@gmail.com",
  github: "https://github.com/rajpurohitrani57-dotcom",
  linkedin: "https://linkedin.com/in/rani-rajpurohit-3901103a5",
  resume: "/resume.pdf",
};

// ---------------------------------------------
// SKILLS
// ---------------------------------------------

const skills = [
  {
    category: "Programming",
    icon: Code2,
    color: "purple",
    description: "Building strong programming fundamentals.",
    items: ["C", "C++", "Python", "Java", "JavaScript"]
  },
  {
    category: "Frontend Development",
    icon: Monitor,
    color: "cyan",
    description: "Creating modern and responsive interfaces.",
    items: ["HTML5", "CSS3", "React", "Next.js"]
  },
  {
    category: "Backend Development",
    icon: Server,
    color: "pink",
    description: "Building application logic and APIs.",
    items: ["Node.js", "FastAPI", "REST APIs", "Firebase"]
  },
  {
    category: "Databases",
    icon: Database,
    color: "orange",
    description: "Working with structured and unstructured data.",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firestore"]
  },
  {
    category: "AI & Data Science",
    icon: BrainCircuit,
    color: "purple",
    description: "Exploring intelligent and data-driven systems.",
    items: ["Machine Learning", "Generative AI", "LLMs", "PyTorch"]
  },
  {
    category: "Tools & Platforms",
    icon: Terminal,
    color: "cyan",
    description: "Development, deployment and collaboration.",
    items: ["Git", "GitHub", "VS Code", "Postman", "GCP"]
  }
];

// ---------------------------------------------
// PROJECTS
// ---------------------------------------------


const projects = [
  {
    id: "01",
    title: "IntelRoute",
    category: "SMART SUPPLY CHAIN",
    description:
      "A multi-modal logistics platform designed to compare transportation options, visualize routes and provide weather-based logistics insights.",
    tech: ["JavaScript", "Leaflet.js", "Firebase", "OSRM", "REST APIs"],
    icon: Map,
    theme: "intel",
    visualTitle: "ROUTE INTELLIGENCE",
    visualSubtitle: "MULTI-MODAL LOGISTICS",
    visualStats: [
      ["ROUTES", "Optimized"],
      ["MAPS", "Live View"],
      ["WEATHER", "Insights"]
    ],
    url: "https://intelroute-app.vercel.app/",
    button: "Explore Live Project"
  },
  {
    id: "02",
    title: "Financial Trust Shield",
    category: "AI & FINANCIAL SECURITY",
    description:
      "An AI-powered financial trust concept addressing phishing, deepfakes, digital deception and financial scams through intelligent analysis.",
    tech: ["AI / ML", "Generative AI", "NLP", "Python", "FastAPI"],
    icon: ShieldCheck,
    theme: "trust",
    visualTitle: "FINANCIAL TRUST",
    visualSubtitle: "SECURITY INTELLIGENCE",
    visualStats: [
      ["ANALYSIS", "AI Powered"],
      ["THREATS", "Detection"],
      ["TRUST", "Protection"]
    ],
    url: "https://financial-trust-shield.lovable.app/",
    button: "View Prototype"
  },
  {
    id: "03",
    title: "Climate Digital Twin",
    category: "AI & CLIMATE TECHNOLOGY",
    description:
      "An AI-driven digital twin concept for India's climate, involving IMD rainfall datasets, data processing and CNN-LSTM-based rainfall prediction.",
    tech: ["Python", "PyTorch", "NumPy", "xarray", "CNN-LSTM"],
    icon: CloudRain,
    theme: "climate",
    visualTitle: "CLIMATE INTELLIGENCE",
    visualSubtitle: "RAINFALL PREDICTION",
    visualStats: [
      ["DATA", "IMD"],
      ["MODEL", "CNN-LSTM"],
      ["FOCUS", "India"]
    ],
    url: "https://github.com/rajpurohitrani57-dotcom",
    button: "Visit GitHub Profile"
  }
];


function Projects() {
  return (
    <section className="section-container section-space" id="projects">

      <SectionTitle
        tag="MY CREATIONS"
        title={<>Things I've <span className="gradient-text">Built.</span></>}
        subtitle="Turning ideas into practical technology solutions."
      />

      <div className="projects-grid">

        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <motion.article
              key={project.id}
              className={`project-card ${project.theme}`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -9 }}
              transition={{ duration: 0.35 }}
            >

              <div className="project-visual">
                <span className="project-number">
                  {project.id}
                </span>

                <div className="project-orbit" />
                <div className="project-orbit second" />

                <div className="project-icon">
                  <Icon size={42} />
                </div>

                <span className="project-visual-label">
                  {project.visualTitle}
                </span>
              </div>

              <div className="project-info">

                <span className="project-subtitle">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <a
                  className="project-visit"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.button}
                  <ArrowUpRight size={17} />
                </a>

              </div>
            </motion.article>
          );
        })}

      </div>

      <div className="github-banner">
        <Github size={20} />

        <span>Want to explore more of my code?</span>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit GitHub <ArrowUpRight size={15} />
        </a>
      </div>

    </section>
  );
}



// ---------------------------------------------
// EDUCATION
// ---------------------------------------------

const education = [
  {
    year: "2024 — 2028",
    title: "B.E. Computer Science & Engineering",
    subtitle: "Data Science",
    place: "SJB Institute of Technology",
    result: "CGPA 9.3",
    icon: GraduationCap
  },
  {
    year: "Pre-University",
    title: "PCMC",
    subtitle: "Science",
    place: "Seshadripuram Independent PU College",
    result: "89%",
    icon: BookIcon
  },
  {
    year: "Secondary Education",
    title: "Class 10",
    subtitle: "School Education",
    place: "New Presidency High School",
    result: "98%",
    icon: Award
  }
];

function BookIcon(props) {
  return <FileCode2 {...props} />;
}

// ---------------------------------------------
// CERTIFICATIONS
// ---------------------------------------------

const certifications = [
  {
    name: "Oracle Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    icon: BrainCircuit
  },
  {
    name: "Google Cloud Study Jams",
    issuer: "Google Cloud",
    icon: Cloud
  },
  {
    name: "Joy of Computing using Python",
    issuer: "NPTEL",
    icon: Code2
  },
  {
    name: "Large Language Models",
    issuer: "NPTEL",
    icon: Cpu
  }
];

// ---------------------------------------------
// ACHIEVEMENTS
// ---------------------------------------------

const achievements = [
  {
    title: "CodeStorm Hackathon",
    description: "Winner — SJB Institute of Technology",
    icon: Trophy
  },
  {
    title: "Agentic AI Ideathon",
    description: "Atria Institute of Technology",
    icon: BrainCircuit
  },
  {
    title: "Technical Hackathons",
    description: "Collaborative innovation and rapid prototyping",
    icon: Rocket
  }
];

// ---------------------------------------------
// ANIMATION SETTINGS
// ---------------------------------------------

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
};

// ---------------------------------------------
// REUSABLE SECTION TITLE
// ---------------------------------------------

function SectionTitle({ tag, title, subtitle }) {
  return (
    <motion.div
      className="section-heading"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="section-tag">
        <span className="tag-line"></span>
        {tag}
      </div>

      <h2>{title}</h2>

      <p>{subtitle}</p>
    </motion.div>
  );
}

// ---------------------------------------------
// ANIMATED BACKGROUND
// ---------------------------------------------

function Background() {
  return (
    <div className="background-effects">
      <div className="aurora aurora-one"></div>
      <div className="aurora aurora-two"></div>
      <div className="aurora aurora-three"></div>

      <div className="grid-overlay"></div>

      {Array.from({ length: 35 }).map((_, i) => (
        <span
          className="particle"
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 61) % 100}%`,
            animationDelay: `${(i % 8) * 0.7}s`,
            animationDuration: `${5 + (i % 5)}s`
          }}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------
// NAVIGATION
// ---------------------------------------------

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["About", "Skills", "Projects", "Journey", "Contact"];

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <a href="#home" className="logo">
        <span className="logo-symbol">R.</span>
        <span className="logo-text">RANI<span> / DEV</span></span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? "nav-menu nav-active" : "nav-menu"}>
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setOpen(false)}
          >
            {link}
          </a>
        ))}

        <a
          href="#contact"
          className="nav-contact"
          onClick={() => setOpen(false)}
        >
          Let's Connect <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

// ---------------------------------------------
// HERO SECTION
// ---------------------------------------------

function Hero() {
  return (
    <section className="hero section-container" id="home">
      <div className="hero-content">

        <motion.div
          className="hero-status"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="status-dot"></span>
          AVAILABLE FOR LEARNING & COLLABORATION
        </motion.div>

        <motion.p
          className="hero-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          HELLO, WORLD! I'M
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Rani
          <span className="hero-name-gradient">
            Rajpurohit<span className="purple-dot">.</span>
          </span>
        </motion.h1>

        <motion.div
          className="hero-role"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <span className="role-indicator"></span>
          {profile.role}
        </motion.div>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Passionate about building practical technology solutions,
          solving challenging problems and exploring the possibilities
          of Artificial Intelligence and full-stack development.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          <a href="#projects" className="primary-button">
            Explore My Work <ArrowUpRight size={17} />
          </a>

          <a href={profile.resume} download className="secondary-button">
            <Download size={16} /> Download Resume
          </a>
        </motion.div>

        <div className="hero-socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Visit GitHub">
            <Github size={17} />
            <span>Visit GitHub</span>
          </a>

          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Visit LinkedIn">
            <Linkedin size={17} />
            <span>Visit LinkedIn</span>
          </a>

          <a href={`mailto:${profile.email}`} aria-label="Email Rani">
            <Mail size={17} />
            <span>Email Me</span>
          </a>

          <span className="social-divider"></span>

          <span className="location-text">
            <MapPin size={14} /> {profile.location}
          </span>
        </div>
      </div>

      <motion.div
        className="hero-image-area"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="orbit orbit-three"></div>

        <div className="photo-glow"></div>

        <div className="profile-card">
          <div className="photo-label">
            <span>PROFILE / 001</span>
            <span>2026</span>
          </div>

          <img
            src="/images/profile.jpeg"
            alt="Rani Rajpurohit"
            className="profile-photo"
          />

          <div className="photo-footer">
            <span>DEVELOPER IN PROGRESS</span>
            <span className="photo-online">
              <span></span> ACTIVE
            </span>
          </div>
        </div>

        <motion.div
          className="floating-card floating-code"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          <Code2 />
          <span>Problem Solver</span>
        </motion.div>

        <motion.div
          className="floating-card floating-ai"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 5 }}
        >
          <Sparkles />
          <span>AI Enthusiast</span>
        </motion.div>

        <div className="image-index">01 <span>/ 05</span></div>
      </motion.div>

      <a href="#about" className="scroll-indicator">
        SCROLL TO EXPLORE <ArrowDown size={15} />
      </a>
    </section>
  );
}

// ---------------------------------------------
// ABOUT SECTION
// ---------------------------------------------

function About() {
  return (
    <section className="section-container section-space" id="about">
      <SectionTitle
        tag="GET TO KNOW ME"
        title={<>A little about <span className="gradient-text">myself.</span></>}
        subtitle="The person behind the projects, code and curiosity."
      />

      <div className="about-layout">

        <motion.div
          className="about-main glass-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="card-label">01 / INTRODUCTION</div>

          <h3>
            Turning curiosity
            <span> into creation.</span>
          </h3>

          <p>
            I am a Computer Science and Engineering student specializing
            in Data Science, passionate about creating practical solutions
            through technology.
          </p>

          <p>
            My technical interests include Data Structures and Algorithms,
            full-stack development, API integration, Machine Learning and
            Generative AI. I enjoy taking ideas from problem identification
            to working prototypes.
          </p>

          <p>
            Along with technical learning, I value leadership, teamwork,
            communication and business-oriented problem solving.
          </p>

          <div className="about-keywords">
            <span>Problem Solving</span>
            <span>Leadership</span>
            <span>Innovation</span>
            <span>Teamwork</span>
          </div>
        </motion.div>

        <div className="about-side">
          {[
            {
              icon: Code2,
              title: "DSA & Problem Solving",
              text: "Developing strong algorithmic thinking."
            },
            {
              icon: Globe,
              title: "Full-stack Development",
              text: "Building frontend and backend applications."
            },
            {
              icon: BrainCircuit,
              title: "AI & Machine Learning",
              text: "Exploring intelligent technology."
            },
            {
              icon: BriefcaseBusiness,
              title: "Leadership & Business",
              text: "Team coordination and practical operations experience."
            }
          ].map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="about-mini-card"
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="mini-icon"><Icon /></div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
                <ChevronRight className="mini-arrow" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------
// SKILLS SECTION
// ---------------------------------------------

function Skills() {
  return (
    <section className="section-container section-space" id="skills">
      <SectionTitle
        tag="TECHNICAL TOOLKIT"
        title={<>Technologies I <span className="gradient-text">work with.</span></>}
        subtitle="A growing collection of languages, frameworks and tools."
      />

      <motion.div
        className="skills-grid"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <motion.div
              className={`skill-card ${skill.color}`}
              variants={fadeUp}
              key={skill.category}
              whileHover={{ y: -9, scale: 1.015 }}
            >
              <div className="skill-top">
                <div className="skill-icon"><Icon /></div>
                <span className="card-label">TECH / STACK</span>
              </div>

              <h3>{skill.category}</h3>
              <p>{skill.description}</p>

              <div className="skill-tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="skill-hover-icon">
                <ArrowUpRight />
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

// ---------------------------------------------
// PROJECT FILTER
// ---------------------------------------------

// function Projects() {
//   const [filter, setFilter] = useState("All");

//   const filters = ["All", "Web Development", "AI / ML", "Backend"];

//   const filteredProjects =
//     filter === "All"
//       ? projects
//       : projects.filter((project) => project.category === filter);

//   return (
//     <section className="section-container section-space" id="projects">
//       <SectionTitle
//         tag="FEATURED PROJECTS"
//         title={<>Things I've <span className="gradient-text">built.</span></>}
//         subtitle="A selection of projects, prototypes and technical explorations."
//       />

//       <div className="project-filters">
//         {filters.map((item) => (
//           <button
//             key={item}
//             className={filter === item ? "filter-button active-filter" : "filter-button"}
//             onClick={() => setFilter(item)}
//           >
//             {item}
//           </button>
//         ))}
//       </div>

//       <motion.div layout className="projects-grid">
//         <AnimatePresence mode="popLayout">
//           {filteredProjects.map((project) => {
//             const Icon = project.icon;

//             return (
//               <motion.article
//                 layout
//                 key={project.id}
//                 className={`project-card ${project.color}`}
//                 initial={{ opacity: 0, y: 25 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.95 }}
//                 transition={{ duration: 0.35 }}
//               >
//                 <div className="project-visual">
//                   <span className="project-number">{project.number}</span>

//                   <div className="project-orbit"></div>
//                   <div className="project-orbit second"></div>

//                   <div className="project-icon">
//                     <Icon size={40} />
//                   </div>

//                   <span className="project-visual-label">
//                     SELECTED WORK
//                   </span>
//                 </div>

//                 <div className="project-info">
//                   <span className="project-subtitle">
//                     {project.subtitle}
//                   </span>

//                   <h3>{project.title}</h3>

//                   <p>{project.description}</p>

//                   <div className="project-tech">
//                     {project.tech.map((item) => (
//                       <span key={item}>{item}</span>
//                     ))}
//                   </div>

//                   <a
//                     className="project-visit"
//                     href={project.link}
//                     target="_blank"
//                     rel="noreferrer"
//                   >
//                     Explore Project <ArrowUpRight size={16} />
//                   </a>
//                 </div>
//               </motion.article>
//             );
//           })}
//         </AnimatePresence>
//       </motion.div>

//       <div className="github-banner">
//         <Github size={20} />
//         <span>Want to explore more of my code?</span>
//         <a href={profile.github} target="_blank" rel="noreferrer">
//           Visit GitHub <ArrowUpRight size={15} />
//         </a>
//       </div>
//     </section>
//   );
// }

// ---------------------------------------------
// JOURNEY SECTION
// ---------------------------------------------

function Journey() {
  return (
    <section className="section-container section-space" id="journey">
      <SectionTitle
        tag="MY JOURNEY"
        title={<>Learning. Building. <span className="gradient-text">Growing.</span></>}
        subtitle="My academic journey, achievements and certifications."
      />

      <div className="journey-layout">

        <div className="journey-column">
          <h3 className="column-heading">
            <GraduationCap /> EDUCATION
          </h3>

          <div className="timeline">
            {education.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="timeline-card"
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="timeline-dot"></span>
                  <span className="timeline-year">{item.year}</span>

                  <h4>{item.title}</h4>
                  <p>{item.subtitle}</p>
                  <span className="timeline-place">{item.place}</span>

                  <div className="timeline-score">{item.result}</div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="journey-column">
          <h3 className="column-heading">
            <Trophy /> ACHIEVEMENTS
          </h3>

          <div className="achievement-list">
            {achievements.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="achievement-card"
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="achievement-icon"><Icon /></div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>

                  <ArrowUpRight className="achievement-arrow" />
                </motion.div>
              );
            })}
          </div>

          <h3 className="column-heading certification-heading">
            <Award /> CERTIFICATIONS
          </h3>

          <div className="certification-list">
            {certifications.map((cert) => {
              const Icon = cert.icon;

              return (
                <div className="certification-item" key={cert.name}>
                  <div className="cert-icon"><Icon /></div>
                  <div>
                    <h4>{cert.name}</h4>
                    <p>{cert.issuer}</p>
                  </div>
                  <CheckCircle2 className="cert-check" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------
// CONTACT SECTION
// ---------------------------------------------

function Contact() {
  return (
    <section className="section-container contact-section" id="contact">
      <div className="contact-panel">

        <div className="contact-orb"></div>

        <div className="contact-content">
          <span className="section-tag">
            <span className="tag-line"></span>
            LET'S CONNECT
          </span>

          <h2>
            Have an idea?
            <span className="gradient-text"> Let's build it.</span>
          </h2>

          <p>
            Interested in collaborating, learning together or exploring
            opportunities? I'd love to connect and discuss ideas.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="primary-button"
          >
            Send Me an Email <Send size={16} />
          </a>
        </div>

        <div className="contact-decoration">
          <Mail />
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------
// FOOTER
// ---------------------------------------------

function Footer() {
  return (
    <footer className="footer section-container">
      <a href="#home" className="logo">
        <span className="logo-symbol">R.</span>
        <span className="logo-text">RANI<span> / DEV</span></span>
      </a>

      <p>Designed with curiosity. Built with code.</p>

      <div className="footer-socials">
        <a href={profile.github} target="_blank" rel="noreferrer">
          <Github />
        </a>

        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <Linkedin />
        </a>

        <a href={`mailto:${profile.email}`}>
          <Mail />
        </a>
      </div>

      <span className="copyright">
        © {new Date().getFullYear()} Rani Rajpurohit
      </span>
    </footer>
  );
}

// ---------------------------------------------
// BACK TO TOP + SCROLL PROGRESS
// ---------------------------------------------

function ScrollTools() {
  const [scroll, setScroll] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;

      setScroll(total > 0 ? (window.scrollY / total) * 100 : 0);
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", update);

    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <div className="scroll-progress">
        <div style={{ width: `${scroll}%` }}></div>
      </div>

      <AnimatePresence>
        {visible && (
          <motion.button
            className="back-to-top"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
          >
            <ArrowDown className="up-arrow" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

// ---------------------------------------------
// MAIN APPLICATION
// ---------------------------------------------

function App() {
  useEffect(() => {
    const moveGlow = (e) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", moveGlow);

    return () => window.removeEventListener("mousemove", moveGlow);
  }, []);

  return (
    <div className="app">
      <Background />

      <div className="mouse-glow"></div>

      <ScrollTools />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
