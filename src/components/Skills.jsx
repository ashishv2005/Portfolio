"use client";

import skills from "@/data/skills.json";
import { motion } from "framer-motion";

const Skills = () => {
  return (
    <section id="skills" className="relative py-24">
      <div className="section-wrapper">
        <div className="text-center mb-16 relative">
          <div className="relative inline-block">
            {/* Background Text Effect */}
            <h1
              className="absolute left-1/2 top-1/2 -translate-x-1/2 font-extrabold text-white/5 select-none tracking-wider whitespace-nowrap text-center"
              style={{
                fontSize: "6rem",
                marginBottom: "5px",
                transform: "translate(-50%, calc(-50% - 15px))",
              }}
            >
              SKILLS & EXPERTISE
            </h1>

            {/* Main Title */}
            <h2 className="text-4xl md:text-5xl font-bold relative z-10">
              <span style={{ color: "deepskyblue" }}>Skills</span>
              <span className="text-white/60"> & Expertise</span>
            </h2>

            {/* Underline */}
            <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skills.map((block, idx) => (
            <motion.div
              key={block.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glass-panel-soft tilt-card border border-slate-700/60 p-4 sm:p-5 text-sm"
            >
              <p className="text-[0.7rem] uppercase tracking-[0.25em] text-slate-400 mb-3">
                {block.category}
              </p>
              <ul className="space-y-1.5 text-slate-100">
                {block.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-violet-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
