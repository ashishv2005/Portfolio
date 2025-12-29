"use client";

import { useMemo, useState } from "react";
import data from "@/data/projects.json";
import { motion, AnimatePresence } from "framer-motion";

const filters = ["All", "Full Stack", "E-commerce"];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return data;
    return data.filter((p) => p.type === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-20 lg:py-24 overflow-x-hidden"
    >
      <div className="section-wrapper">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <div>
            <div className="magic-underline magic-underline-visible mb-4 inline-block">
              <p className="section-label text-sky-300/80">Projects</p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-50">
              Real projects,{" "}
              <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
                real learning
              </span>
              .
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl">
              A selection of work that shows how I think about structure,
              usability, and clean implementation.
            </p>
          </div>

          {/* FILTERS */}
          <div className="flex flex-wrap gap-2 text-[0.65rem] sm:text-xs">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1.5 rounded-full border text-[0.7rem] tracking-[0.16em] uppercase ${
                  activeFilter === f
                    ? "border-sky-400 bg-sky-500/20 text-sky-200"
                    : "border-slate-700/70 bg-slate-900/70 text-slate-300 hover:border-sky-500/60 hover:text-sky-200"
                } transition-colors`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* PROJECT LIST */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <AnimatePresence>
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
                className="glass-panel-soft border border-slate-700/70 overflow-hidden flex flex-col"
              >
                {/* MOBILE ORDER:
                    1. Title
                    2. Description
                    3. Image
                    4. Button
                */}

                {/* CONTENT */}
                <div className="p-5 flex flex-col gap-3 flex-1 order-1">
                  <h3 className="text-base sm:text-lg font-semibold text-slate-50">
                    {project.name}
                  </h3>

                  <p className="text-sm sm:text-[0.95rem] text-slate-300">
                    {project.description}
                  </p>
                </div>

                {/* IMAGE */}
                <div className="relative overflow-hidden order-2">
                  <img
                    src={project.thumbnail}
                    alt={project.name}
                    className="
                      w-full
                      h-48 sm:h-52 md:h-56
                      object-cover
                      transition-transform duration-500
                      sm:hover:scale-[1.06]
                    "
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                </div>

                {/* EXPLORE BUTTON */}
                <div className="p-5 pt-4 order-3">
                  <button
                    onClick={() =>
                      (window.location.href = `/project/${project.id}`)
                    }
                    className="
                      inline-flex items-center gap-2
                      px-4 py-2
                      rounded-full
                      bg-gradient-to-r from-secondary/80 to-primary/80
                      text-white text-xs font-semibold
                      transition-all duration-300
                      hover:scale-105
                      hover:from-secondary hover:to-[deepskyblue]
                      shadow-md
                    "
                  >
                    Explore More
                    <svg
                      className="w-3 h-3"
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
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;
