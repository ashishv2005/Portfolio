"use client";

import { useEffect, useRef } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const Hero = () => {
  const bgRef = useRef<HTMLDivElement | null>(null);

  // Cursor Parallax
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!bgRef.current) return;

      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 18;

      bgRef.current.style.transform = `translate(${x}px, ${y}px) scale(1.04)`;
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const particlesInit = async (engine: any) => {
    await loadSlim(engine);
  };

  return (
    <section
      id="home"
      className="
        relative min-h-screen flex items-center justify-center 
        overflow-hidden
        bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950
      "
    >
      {/* ORBS */}
      {/* <div className="pointer-events-none absolute -left-32 top-10 h-64 w-64 rounded-full bg-cyan-500/30 blur-3xl animate-pulse-slow" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-64 w-64 rounded-full bg-indigo-500/30 blur-3xl animate-pulse-slow delay-300" /> */}

      {/* PARTICLES */}
      <Particles
        className="absolute inset-0 z-[1]"
        init={particlesInit}
        options={{
          fullScreen: false,
          fpsLimit: 120,
          particles: {
            number: { value: 60, density: { enable: true, area: 800 } },
            color: { value: "#a5a5a5ff" },
            links: {
              enable: true,
              distance: 150,
              color: "#a5a5a5ff",
              opacity: 0.4,
              width: 1,
            },
            move: { enable: true, speed: 1.1 },
            opacity: { value: 0.7 },
            size: { value: { min: 1, max: 3 } },
          },
          interactivity: {
            events: { onHover: { enable: true, mode: "grab" } },
          },
        }}
      />

      {/* Background Mountain Image */}
      <div
        ref={bgRef}
        className="
          absolute inset-0 bg-cover bg-center bg-no-repeat
          opacity-40 md:opacity-60
          transition-transform duration-300 ease-out
        "
        style={{ backgroundImage: "url('/mountain-bg.png')" }}
      />

      {/* MAIN CONTENT */}
      <div className="relative z-[5] text-center px-4">
        {/* TITLE */}
        <h1
          className="
            text-4xl md:text-6xl lg:text-7xl font-extrabold
            text-white leading-tight
          "
        >
          Hi, I am{" "}
          <span
            className="
              drop-shadow-[0_0_25px_rgba(34,211,238,0.7)]
            "
            style={{ color: "deepskyblue" }}
          >
            Ashish Vaghela
          </span>
        </h1>

        {/* SUBTEXT */}
        <p
          className="
            max-w-3xl mx-auto text-white/70 mt-6
            text-base md:text-lg leading-relaxed
          "
        >
          Backend Developer crafting reliable APIs and full-stack applications
          using Node.js, Express, React, MongoDB & PostgreSQL — focused on
          performance, clean code, and real-world problem-solving.
        </p>

        {/* SOCIAL ICONS — OLD ORIGINAL SVGs */}
        <div className="flex justify-center space-x-6 pt-8">
          {[
            {
              name: "GitHub",
              icon: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
              link: "https://github.com/ashishv2005",
            },
            {
              name: "Instagram",
              icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
              link: "https://www.instagram.com/ashishvaghela13/",
            },
            {
              name: "LinkedIn",
              icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
              link: "https://www.linkedin.com/in/ashish-vaghela-619188305/",
            },
          ].map((social) => (
            <a
              key={social.name}
              href={social.link}
              target="_blank"
              className="w-12 h-12 border border-white rounded-full flex items-center justify-center text-white hover:text-[deepskyblue] hover:border-[deepskyblue] transition-all duration-300"
              aria-label={social.name}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d={social.icon} />
              </svg>
            </a>
          ))}
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-8 inset-x-0 z-[5] flex justify-center animate-bounce">
        <div className="flex flex-col items-center gap-2 text-xs tracking-[0.25em] text-slate-300/80 uppercase">
          <span>Scroll</span>

          <div className="h-11 w-6 rounded-full border border-cyan-400/60 flex items-start justify-center p-1 bg-white/5 backdrop-blur-md shadow-[0_0_15px_rgba(56,189,248,0.4)]">
            <div className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
