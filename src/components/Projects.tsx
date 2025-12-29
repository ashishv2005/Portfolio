"use client";

import { useEffect, useState } from "react";

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

  const projects = [
    {
      id: 1,
      title: "Web Wizard",
      description:
        "A platform that enables users to build and deploy web projects easily using simple HTML, CSS, and JavaScript sections.",
      image: "/projects/WebWizard.jpeg",
    },
    {
      id: 2,
      title: "Chemical Selling",
      description:
        "The Chemical Selling Project is an e-commerce platform designed for the sale and distribution of chemicals.",
      image: "/projects/chemical_selling_home.jpeg",
    },
  ];

  /* ---------------- MOBILE CHECK ---------------- */
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  /* ---------------- AUTO SCROLL (MOBILE ONLY) ---------------- */
  useEffect(() => {
    if (!isMobile) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isMobile, projects.length]);

  /* ---------------- NAVIGATION ---------------- */
  const nextProject = () =>
    setCurrentIndex((prev) => (prev + 1) % projects.length);

  const prevProject = () =>
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);

  /* ---------------- SWIPE HANDLERS ---------------- */
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    const diff = touchStartX - touchEndX;
    const threshold = 50;

    if (diff > threshold) nextProject();
    if (diff < -threshold) prevProject();

    setTouchStartX(0);
    setTouchEndX(0);
  };

  return (
    <section id="projects" className="py-20 lg:py-28 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* ---------------- TITLE ---------------- */}
        <div className="text-center mb-12 md:mb-16 relative">
          <div className="relative inline-block">
            {/* Background Text */}
            <h1
              className="absolute left-1/2 top-1/2 -translate-x-1/2 font-extrabold text-white/5 select-none tracking-wider whitespace-nowrap text-center"
              style={{
                fontSize: "clamp(3rem, 10vw, 6rem)",
                transform: "translate(-50%, calc(-50% - 15px))",
              }}
            >
              PROJECTS
            </h1>

            {/* Main Title */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold relative z-10">
              <span className="bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
                Featured
              </span>
              <span className="text-white/60"> Work</span>
            </h2>

            {/* Underline */}
            <div className="w-32 md:w-40 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mt-4 md:mt-6" />
          </div>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-6 md:mt-8">
            Here are some of my recent projects that showcase my skills and
            passion for creating innovative digital solutions.
          </p>
        </div>

        {/* ---------------- MOBILE VIEW ---------------- */}
        {isMobile ? (
          <div
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {projects.map((project) => (
                <div key={project.id} className="min-w-full px-4">
                  <div className="flex flex-col items-center gap-5 text-center">
                    {/* 1. Project Name */}
                    <h3 className="text-2xl font-bold text-white">
                      {project.title}
                    </h3>

                    {/* 2. Project Description */}
                    <p className="text-white/75 text-base">
                      {project.description}
                    </p>

                    {/* 3. Project Image */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-52 object-cover rounded-xl"
                    />

                    {/* 4. Explore More Button */}
                    <button
                      onClick={() =>
                        (window.location.href = `/project/${project.id}`)
                      }
                      className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold transition-all hover:scale-105"
                    >
                      Explore More →
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-3 mt-6">
              {projects.map((_, i) => (
                <span
                  key={i}
                  className={`rounded-full transition-all duration-300 ${
                    i === currentIndex
                      ? "w-8 h-2 bg-gradient-to-r from-blue-500 to-cyan-400"
                      : "w-2 h-2 bg-gray-700"
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* ---------------- DESKTOP VIEW (OLD LAYOUT) ---------------- */
          <div className="relative w-full max-w-6xl mx-auto">
            {/* Carousel Container */}
            <div className="relative overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {projects.map((project) => (
                  <div key={project.id} className="min-w-full flex-shrink-0">
                    <div className="relative w-[480px] h-[420px] mx-auto mt-[140px]">
                      {/* Glowing Effect */}
                      <div
                        className="h-[150px] w-[150px] rounded-full absolute top-[-75px] right-[-175px] transition-opacity duration-500"
                        style={{
                          background:
                            "radial-gradient(circle, rgb(74 118 143) 0%, rgb(74 118 143) 40%, rgb(74 118 143) 80%)",
                          filter: "blur(40px)",
                          opacity: 0.7,
                        }}
                      />

                      {/* 3D Border Effect - Left and Bottom */}
                      <div
                        className="h-[300px] w-[500px] rounded-2xl border-[3px] border-blue-400/20 absolute top-[90px] left-[180px] bg-gradient-to-br from-white/5 to-white/[0.02]
                border border-white/10
                backdrop-blur-sm
                transition-all duration-300
                hover:border-blue-500/50
                hover:shadow-lg
                hover:shadow-blue-500/10
                overflow-hidden"
                      />

                      {/* Project Card */}
                      <div
                        className="h-[320px] w-[520px] rounded-2xl flex items-center justify-center border border-blue-400/20 bg-white/10 backdrop-blur-md shadow-lg absolute top-0 left-[17rem] transition-all duration-500 group hover:scale-105 bg-gradient-to-br from-white/5 to-white/[0.02]
                border border-white/10
                backdrop-blur-sm
                transition-all duration-300
                hover:border-blue-500/50
                hover:shadow-lg
                hover:shadow-blue-500/10
                overflow-hidden"
                      >
                        <img
                          src={project.image}
                          style={{ width: "500px", height: "300px" }}
                          className="rounded-2xl object-inherit"
                          alt={project.title}
                        />

                        {/* Dots Indicator on Image Bottom */}
                        {/* <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
                          {projects.map((_, i) => (
                            <button
                              key={i}
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentIndex(i);
                              }}
                              className={`
                                transition-all duration-300 rounded-full
                                ${
                                  i === currentIndex
                                    ? "w-10 h-2 bg-gradient-to-r from-blue-500 to-cyan-400"
                                    : "w-2 h-2 bg-white/70 hover:bg-white"
                                }
                              `}
                            />
                          ))}
                        </div> */}
                      </div>

                      {/* Project Name (Left Side) */}
                      <h2 className="absolute top-8 left-[-260px] w-[24rem] text-[52px] font-bold tracking-tight text-white leading-[1.1]">
                        {project.title}
                      </h2>

                      <div className="absolute top-[150px] left-[-260px] w-[24rem]">
                        {/* Project Description */}
                        <p className="text-[17px] text-white/75 leading-[1.6] mb-6">
                          {project.description}
                        </p>

                        {/* Explore More Button */}
                        <button
                          onClick={() =>
                            (window.location.href = `/project/${project.id}`)
                          }
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
                        >
                          Explore More
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop Navigation Arrows - 3D Style */}
            <button
              onClick={prevProject}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 w-16 h-16 rounded-full border border-white/20 bg-black/40 backdrop-blur-md items-center justify-center shadow-[inset_0_2px_8px_rgba(255,255,255,0.1),0_4px_20px_rgba(0,0,0,0.4)] transition-all duration-300 hover:scale-110 hover:border-white/40 hover:shadow-[inset_0_2px_12px_rgba(255,255,255,0.2),0_6px_30px_rgba(0,212,255,0.3)] z-30 group hidden md:flex"
              aria-label="Previous project"
            >
              <svg
                className="w-7 h-7 text-white group-hover:text-cyan-300 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={nextProject}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 w-16 h-16 rounded-full border border-white/20 bg-black/40 backdrop-blur-md items-center justify-center shadow-[inset_0_2px_8px_rgba(255,255,255,0.1),0_4px_20px_rgba(0,0,0,0.4)] transition-all duration-300 hover:scale-110 hover:border-white/40 hover:shadow-[inset_0_2px_12px_rgba(255,255,255,0.2),0_6px_30px_rgba(0,212,255,0.3)] z-30 group hidden md:flex"
              aria-label="Next project"
            >
              <svg
                className="w-7 h-7 text-white group-hover:text-cyan-300 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            {/* Desktop Dots Indicator (Alternative) */}
            <div className="flex justify-center items-center gap-4 mt-16 md:mt-20">
              {projects.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`
                    transition-all duration-500 ease-out rounded-full
                    ${
                      i === currentIndex
                        ? "w-12 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_20px_rgba(34,211,238,0.5)]"
                        : "w-2 h-2 bg-gray-700 hover:bg-gray-600"
                    }
                  `}
                  aria-label={`Go to project ${i + 1}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
