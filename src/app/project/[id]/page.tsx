"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTypescript,
  SiAmazon,
  SiPhp,
  SiMysql,
  SiBootstrap,
  SiJavascript,
} from "react-icons/si";

type Project = {
  id: number;
  title: string;
  description: string;
  images: string[];
  features: string[];
  technologies: string[];
  github: string;
  live: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Web Wizard",
    description:
      "Web Wizard is a modern, interactive web-based editor that allows developers to visually build, preview, and deploy front-end applications with real-time rendering and modular UI blocks.",
    images: [
      "/projects/WebWizard1.jpeg",
      "/projects/WebWizard2.jpeg",
      "/projects/WebWizard3.jpeg",
      "/projects/WebWizard4.jpeg",
      "/projects/WebWizard.jpeg",
      "/projects/WebWizard14.jpeg",
      "/projects/WebWizard5.jpeg",
      "/projects/WebWizard6.jpeg",
      "/projects/WebWizard7.jpeg",
      "/projects/WebWizard8.jpeg",
      "/projects/WebWizard9.jpeg",
      "/projects/WebWizard10.jpeg",
      "/projects/WebWizard11.jpeg",
      "/projects/WebWizard12.jpeg",
      "/projects/WebWizard13.jpeg",
      "/projects/WebWizard15.jpeg",
      "/projects/WebWizard16.jpeg",
      "/projects/WebWizard17.jpeg",
      "/projects/WebWizard18.jpeg",
    ],
    features: [
      "Live code preview",
      "Drag & Drop UI Builder",
      "Instant deployment",
      "Reusable UI components",
    ],
    technologies: ["React", "Node.js", "MongoDB", "TypeScript", "AWS"],
    github: "https://github.com/ashishv2005",
    live: "http://localhost:3000/loading-demo",
  },
  {
    id: 2,
    title: "Chemical Selling",
    description:
      "Chemical Selling is a full-scale eCommerce platform for managing chemical products with secure ordering, billing, and admin control. Chemical Selling is a full-scale eCommerce platform for managing chemical products with secure ordering, billing, and admin control. Chemical Selling is a full-scale eCommerce platform for managing chemical products with secure ordering, billing, and admin control. Chemical Selling is a full-scale eCommerce platform for managing chemical products with secure ordering, billing, and admin control.",
    images: [
      "/projects/Chemical_Selling_1.jpg",
      "/projects/chemical_selling_home.jpeg",
      "/projects/Chemical_Selling_2.jpg",
      "/projects/Chemical_Selling_3.jpg",
      "/projects/Chemical_Selling_4.jpg",
      "/projects/Chemical_Selling_5.jpg",
      "/projects/Chemical_Selling_6.jpg",
      "/projects/Chemical_Selling_7.jpg",
      "/projects/Chemical_Selling_8.jpg",
      "/projects/Chemical_Selling_9.jpg",
      "/projects/Chemical_Selling_10.jpg",
      "/projects/Chemical_Selling_11.jpg",
      "/projects/Chemical_Selling_12.jpg",
      "/projects/Chemical_Selling_13.jpeg",
    ],
    features: [
      "Admin dashboard",
      "Order & invoice management",
      "Secure checkout",
      "Stock control system",
    ],
    technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    github: "https://github.com/ashishv2005",
    live: "https://example.com",
  },
];

export default function ProjectDetails() {
  const params = useParams();
  const router = useRouter();

  const projectId = Number(params.id);
  const project = projects.find((p) => p.id === projectId);

  const [index, setIndex] = useState(0);
  const [pause, setPause] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [showBackButton, setShowBackButton] = useState(true);
  const lastScrollY = useRef(0);

  /* Reset slider on project change */
  useEffect(() => {
    setIndex(0);
  }, [projectId]);

  /* Auto image slider */
  useEffect(() => {
    if (!project || pause) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(timer);
  }, [pause, project]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        // scrolling DOWN
        setShowBackButton(false);
      } else {
        // scrolling UP
        setShowBackButton(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!project) return;

    if (touchStart - touchEnd > 75) {
      // Swipe left - next image
      setIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
    }

    if (touchStart - touchEnd < -75) {
      // Swipe right - previous image
      setIndex((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
    }
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-xl sm:text-3xl">
        Project Not Found
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-white relative overflow-hidden">
      {/* BACK BUTTON */}
      <motion.button
        initial={{ opacity: 0, y: -10 }}
        animate={{
          opacity: showBackButton ? 1 : 0,
          y: showBackButton ? 0 : -20,
          pointerEvents: showBackButton ? "auto" : "none",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={() => router.back()}
        className="fixed top-6 left-6 z-50 px-5 py-2.5 rounded-full
  bg-gradient-to-br from-white/5 to-white/[0.02] border border-transparent group-hover:border-blue-500/30 transition-all duration-300 hover:scale-105 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/50
  text-sm sm:text-base shadow-lg shadow-black/50 group"
      >
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-cyan-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent font-medium">
            Back to Projects
          </span>
        </div>
      </motion.button>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-16 lg:mb-20 relative">
          {/* Background Text Effect */}
          <h1
            className="absolute left-1/2 top-1/2 -translate-x-1/2 font-extrabold text-white/5 select-none tracking-wider whitespace-nowrap"
            style={{
              fontSize: "clamp(2rem, 10vw, 6rem)",
              transform: "translate(-50%, calc(-50% - 15px))",
            }}
          >
            PROJECT DETAILS
          </h1>

          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold relative z-10
             bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent"
          >
            {project.title}
          </motion.h2>

          {/* Animated Underline */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "clamp(100px, 25vw, 150px)" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-32 md:w-40 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mt-4 md:mt-6"
          />
        </div>

        {/* MOBILE VIEW LAYOUT (lg:hidden) */}
        <div className="lg:hidden space-y-8">
          {/* DESCRIPTION (Without Box) - Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 flex items-center justify-center">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="rgb(96 165 250)"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 2l9 5-9 5-9-5 9-5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l9 5 9-5"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 17l9 5 9-5"
                  />
                </svg>
              </div>

              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                About This Project
              </h3>
            </div>
            <p className="text-white/80 leading-relaxed text-lg">
              {project.description}
            </p>
          </motion.div>

          {/* IMAGE SLIDER - Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            ref={sliderRef}
            onMouseEnter={() => setPause(true)}
            onMouseLeave={() => setPause(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="group relative rounded-2xl overflow-hidden border border-white/10 bg-black backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
          >
            <div className="relative w-full h-[250px] sm:h-[300px] md:h-[400px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={index}
                  src={project.images[index]}
                  alt={`${project.title} ${index + 1}`}
                  initial={{ x: 80, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -80, opacity: 0 }}
                  transition={{
                    duration: 0.6,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 w-full h-full object-contain"
                />
              </AnimatePresence>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* DOT INDICATORS */}
          </motion.div>
          <div className="flex justify-center gap-2 mt-6">
            {project.images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === i
                    ? "w-6 bg-gradient-to-r from-blue-500 to-cyan-400"
                    : "w-2 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
          {/* BUTTONS - Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {/* GITHUB BUTTON */}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-xl p-4 bg-gradient-to-br from-white/5 to-white/[0.02] border border-transparent group-hover:border-blue-500/30 transition-all duration-300 hover:scale-105 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/50"
            >
              <div className="relative z-10 flex items-center justify-center gap-3">
                <svg
                  className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032 .892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027 .546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span className="font-semibold text-white group-hover:text-cyan-300 transition-colors duration-300">
                  GitHub
                </span>
              </div>
            </a>

            {/* LIVE DEMO BUTTON */}
            <button
              onClick={() => {
                sessionStorage.setItem("demo-url", project.live);
                window.open("/loading-demo", "_blank");
              }}
              className="group relative rounded-xl p-4 bg-gradient-to-r from-blue-500 to-cyan-400 border border-blue-500/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
            >
              <div className="relative z-10 flex items-center justify-center gap-3">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 3h7v7M10 14L21 3M21 14v7H3V3h7"
                  />
                </svg>
                <span className="font-semibold text-white">Live Demo</span>
              </div>
            </button>
          </motion.div>

          {/* TECHNOLOGIES - Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="group relative rounded-2xl p-6 bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
          >
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-blue-500/0 transition-all duration-500" />
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-blue-500/30 transition-all duration-300" />

            {/* Header */}
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Technologies Used
              </h3>
            </div>

            {/* Technology Chips with React Icons */}
            <div className="flex flex-wrap gap-3 relative z-10">
              {project.technologies.map((tech, i) => {
                // Get the appropriate icon for each technology
                let IconComponent;
                let iconColor = "text-gray-300";

                switch (tech) {
                  case "React":
                    IconComponent = SiReact;
                    iconColor = "text-[#61DAFB]";
                    break;
                  case "Node.js":
                    IconComponent = SiNodedotjs;
                    iconColor = "text-[#339933]";
                    break;
                  case "MongoDB":
                    IconComponent = SiMongodb;
                    iconColor = "text-[#47A248]";
                    break;
                  case "TypeScript":
                    IconComponent = SiTypescript;
                    iconColor = "text-[#3178C6]";
                    break;
                  case "AWS":
                    IconComponent = SiAmazon;
                    iconColor = "text-[#FF9900]";
                    break;
                  case "PHP":
                    IconComponent = SiPhp;
                    iconColor = "text-[#777BB4]";
                    break;
                  case "MySQL":
                    IconComponent = SiMysql;
                    iconColor = "text-[#4479A1]";
                    break;
                  case "Bootstrap":
                    IconComponent = SiBootstrap;
                    iconColor = "text-[#7952B3]";
                    break;
                  case "JavaScript":
                    IconComponent = SiJavascript;
                    iconColor = "text-[#F7DF1E]";
                    break;
                  default:
                    IconComponent = null;
                }

                return (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.7 + i * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className="relative px-4 py-3 rounded-xl text-sm font-medium bg-gradient-to-br from-white/10 to-white/5 text-gray-300 border border-white/10 transition-all duration-300 group-hover:border-blue-400/30 hover:bg-gradient-to-br hover:from-blue-500/20 hover:to-blue-600/20 hover:text-white hover:shadow-md hover:shadow-blue-500/20 cursor-pointer overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="relative z-10 flex items-center gap-3">
                      {IconComponent && (
                        <IconComponent
                          className={`w-5 h-5 flex-shrink-0 ${iconColor}`}
                        />
                      )}
                      <span>{tech}</span>
                    </span>
                  </motion.span>
                );
              })}
            </div>

            {/* Bottom accent line */}
            <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/50 transition-all duration-500" />
          </motion.div>

          {/* KEY FEATURES - Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="group relative rounded-2xl p-6 bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
          >
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-blue-500/0 transition-all duration-500" />
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-blue-500/30 transition-all duration-300" />

            {/* Header with your specified icon */}
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-blue-400"
                  fill="none"
                  stroke="rgb(96 165 250)"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Key Features
              </h3>
            </div>

            {/* Features List - Line by line */}
            <div className="space-y-4 relative z-10">
              {project.features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.8 + i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 transition-all duration-300 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/10"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg
                      className="w-6 h-6 text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="mt-1.5 text-gray-300 group-hover:text-blue-200 transition-colors">
                    {feature}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Bottom accent line */}
            <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/50 transition-all duration-500" />
          </motion.div>
        </div>

        {/* DESKTOP VIEW LAYOUT (hidden on mobile, shown on lg and above) */}
        <div className="hidden lg:grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* LEFT COLUMN: Image slider + Buttons + Technologies */}
          <div className="space-y-8">
            {/* IMAGE SLIDER */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              ref={sliderRef}
              onMouseEnter={() => setPause(true)}
              onMouseLeave={() => setPause(false)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="group relative rounded-2xl overflow-hidden border border-white/10 bg-black backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
            >
              <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={index}
                    src={project.images[index]}
                    alt={`${project.title} ${index + 1}`}
                    initial={{ x: 100, opacity: 0, scale: 0.98 }}
                    animate={{ x: 0, opacity: 1, scale: 1 }}
                    exit={{ x: -100, opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.15,
                      ease: [0.22, 1, 0.36, 1], // premium smooth easing
                    }}
                    className="absolute inset-0 w-full h-full object-contain"
                  />
                </AnimatePresence>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </motion.div>
            {/* DOT INDICATORS */}
            <div className="flex justify-center items-center gap-3 mt-2">
              {project.images.map((_, i) => {
                const isActive = index === i;

                return (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className="relative group"
                    aria-label={`Go to slide ${i + 1}`}
                  >
                    {/* Glow */}
                    {isActive && (
                      <span className="absolute inset-0 rounded-full blur-md bg-cyan-400/60 animate-[pulse_2s_ease-in-out_infinite]" />
                    )}

                    {/* Dot */}
                    <span
                      className={`
            relative block rounded-full transition-all duration-300 ease-out
            ${
              isActive
                ? "w-6 h-2 bg-gradient-to-r from-blue-500 to-cyan-400 scale-110"
                : "w-2 h-2 bg-white/40 scale-100 group-hover:scale-125"
            }
          `}
                    />
                  </button>
                );
              })}
            </div>
            {/* BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {/* GITHUB BUTTON */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-xl p-4 bg-gradient-to-br from-white/5 to-white/[0.02] border border-transparent group-hover:border-blue-500/30 transition-all duration-300 hover:scale-105 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/50"
              >
                <div className="relative z-10 flex items-center justify-center gap-3">
                  <svg
                    className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032 .892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027 .546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span className="font-semibold text-white group-hover:text-cyan-300 transition-colors duration-300">
                    GitHub
                  </span>
                </div>
              </a>

              {/* LIVE DEMO BUTTON */}
              <button
                onClick={() => {
                  sessionStorage.setItem("demo-url", project.live);
                  window.open("/loading-demo", "_blank");
                }}
                className="group relative rounded-xl p-4 bg-gradient-to-r from-blue-500 to-cyan-400 border border-blue-500/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
              >
                <div className="relative z-10 flex items-center justify-center gap-3">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 3h7v7M10 14L21 3M21 14v7H3V3h7"
                    />
                  </svg>
                  <span className="font-semibold text-white">Live Demo</span>
                </div>
              </button>
            </motion.div>

            {/* TECHNOLOGIES */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="group relative rounded-2xl p-6 bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
            >
              {/* Background effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-blue-500/0 transition-all duration-500" />
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-blue-500/30 transition-all duration-300" />

              {/* Header */}
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Technologies Used
                </h3>
              </div>

              {/* Technology Chips with React Icons */}
              <div className="flex flex-wrap gap-3 relative z-10">
                {project.technologies.map((tech, i) => {
                  // Get the appropriate icon for each technology
                  let IconComponent;
                  let iconColor = "text-gray-300";

                  switch (tech) {
                    case "React":
                      IconComponent = SiReact;
                      iconColor = "text-[#61DAFB]";
                      break;
                    case "Node.js":
                      IconComponent = SiNodedotjs;
                      iconColor = "text-[#339933]";
                      break;
                    case "MongoDB":
                      IconComponent = SiMongodb;
                      iconColor = "text-[#47A248]";
                      break;
                    case "TypeScript":
                      IconComponent = SiTypescript;
                      iconColor = "text-[#3178C6]";
                      break;
                    case "AWS":
                      IconComponent = SiAmazon;
                      iconColor = "text-[#FF9900]";
                      break;
                    case "PHP":
                      IconComponent = SiPhp;
                      iconColor = "text-[#777BB4]";
                      break;
                    case "MySQL":
                      IconComponent = SiMysql;
                      iconColor = "text-[#4479A1]";
                      break;
                    case "Bootstrap":
                      IconComponent = SiBootstrap;
                      iconColor = "text-[#7952B3]";
                      break;
                    case "JavaScript":
                      IconComponent = SiJavascript;
                      iconColor = "text-[#F7DF1E]";
                      break;
                    default:
                      IconComponent = null;
                  }

                  return (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.6 + i * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      className="relative px-4 py-3 rounded-xl text-sm font-medium bg-gradient-to-br from-white/10 to-white/5 text-gray-300 border border-white/10 transition-all duration-300 group-hover:border-blue-400/30 hover:bg-gradient-to-br hover:from-blue-500/20 hover:to-blue-600/20 hover:text-white hover:shadow-md hover:shadow-blue-500/20 cursor-pointer overflow-hidden"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <span className="relative z-10 flex items-center gap-3">
                        {IconComponent && (
                          <IconComponent
                            className={`w-5 h-5 flex-shrink-0 ${iconColor}`}
                          />
                        )}
                        <span>{tech}</span>
                      </span>
                    </motion.span>
                  );
                })}
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/50 transition-all duration-500" />
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Description + Key Features */}
          <div className="space-y-8 lg:pt-0">
            {/* DESCRIPTION (Without Box) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="rgb(96 165 250)"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 2l9 5-9 5-9-5 9-5z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 12l9 5 9-5"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 17l9 5 9-5"
                    />
                  </svg>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  About This Project
                </h3>
              </div>
              <p className="text-white/80 leading-relaxed text-lg">
                {project.description}
              </p>
            </motion.div>

            {/* KEY FEATURES */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="group relative rounded-2xl p-6 bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
            >
              {/* Background effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-blue-500/0 transition-all duration-500" />
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-blue-500/30 transition-all duration-300" />

              {/* Header with your specified icon */}
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-400"
                    fill="none"
                    stroke="rgb(96 165 250)"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Key Features
                </h3>
              </div>

              {/* Features List - Line by line */}
              <div className="space-y-4 relative z-10">
                {project.features.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 transition-all duration-300 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/10"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0 mt-1">
                      <svg
                        className="w-6 h-6 text-blue-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="mt-1.5 text-gray-300 group-hover:text-blue-200 transition-colors">
                      {feature}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/50 transition-all duration-500" />
            </motion.div>
          </div>
        </div>

        {/* FOOT NOTE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500/10 to-blue-500/10 border border-blue-500/20 backdrop-blur-sm transition-all duration-300 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-500/10 group max-w-2xl mx-auto">
            <span className="text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-300">
              🚀
            </span>
            <p className="text-white/80 text-base transition-colors duration-300 group-hover:text-white text-center">
              Built with passion and attention to detail • All projects are
              fully functional and production-ready
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
