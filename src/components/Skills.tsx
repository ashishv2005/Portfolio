"use client";

import { motion } from "framer-motion";

const Skills = () => {
  const skillCategories = [
    {
      title: "Backend Development",
      icon: "⚙️",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "Feathers.js",
        "Authentication & Security",
      ],
    },
    {
      title: "Database Design & Management",
      icon: "🗄️",
      skills: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
    },
    {
      title: "Deployment & DevOps",
      icon: "🚀",
      skills: ["CI/CD", "Docker", "AWS", "Nginx", "Vercel", "Firebase Hosting"],
    },
    {
      title: "Agile & Collaboration",
      icon: "🤝",
      skills: ["Git / GitHub / GitLab"],
    },
  ];

  return (
    <section
      id="skills"
      className="relative py-16 md:py-24 bg-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-20 relative">
          <div className="relative inline-block">
            {/* Background Text Effect */}
            <h1
              className="
    absolute left-1/2 top-1/2 -translate-x-1/2
    font-extrabold text-white/5 select-none tracking-wider
    whitespace-nowrap text-center
    px-2
  "
              style={{
                fontSize: "clamp(2.2rem, 8vw, 6rem)",
                transform: "translate(-50%, calc(-50% - 15px))",
              }}
            >
              SKILLS & EXPERTISE
            </h1>

            {/* Main Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold relative z-10 px-4"
            >
              <span className="bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
                Skills &
              </span>
              <span className="text-white/60"> Expertise</span>
            </motion.h2>

            {/* Animated Underline */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "clamp(100px, 25vw, 150px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-32 md:w-40 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mt-4 md:mt-6"
            ></motion.div>
          </div>
        </div>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-3xl mx-auto text-center text-white/70 text-base md:text-lg mb-12 md:mb-16 px-4"
        >
          A refined collection of tools & technologies I specialize in while
          building scalable and production-ready systems.
        </motion.p>

        {/* SKILLS GRID - Responsive layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 relative">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="
                group relative
                rounded-2xl p-5 md:p-6
                bg-gradient-to-br from-white/5 to-white/[0.02]
                border border-white/10
                backdrop-blur-sm
                transition-all duration-300
                hover:border-blue-500/50
                hover:shadow-lg
                hover:shadow-blue-500/10
                cursor-pointer
                overflow-hidden
              "
            >
              {/* Background glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-blue-500/0 transition-all duration-500"></div>

              {/* Animated border effect */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-blue-500/30 transition-all duration-300"></div>

              {/* HEADER */}
              <div
                className="
                  flex items-center gap-3 md:gap-4 mb-4 md:mb-6 relative z-10
                  px-3 py-2 rounded-lg
                  transition-all duration-300
                  group-hover:translate-x-1
                "
              >
                <div className="text-3xl md:text-4xl transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-400">
                  {category.icon}
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-white transition-colors duration-300 group-hover:text-blue-300">
                  {category.title}
                </h3>
              </div>

              {/* SKILLS CHIPS */}
              <div className="flex flex-wrap gap-2 md:gap-3 relative z-10">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className="
                      relative
                      px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl text-xs md:text-sm font-medium
                      bg-gradient-to-br from-white/10 to-white/5
                      text-gray-300
                      border border-white/10
                      transition-all duration-300
                      group-hover:border-blue-400/30
                      hover:bg-gradient-to-br hover:from-blue-500/20 hover:to-blue-600/20
                      hover:text-white
                      hover:shadow-md hover:shadow-blue-500/20
                      cursor-pointer
                      overflow-hidden
                    "
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                    <span className="relative z-10">{skill}</span>
                  </motion.span>
                ))}
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-4 right-4 md:left-6 md:right-6 h-0.5 bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/50 transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>

        {/* FOOT NOTE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 md:mt-16 text-center"
        >
          <div
            className="
            inline-flex flex-col sm:flex-row items-center gap-3 md:gap-4 
            px-6 py-4 md:px-8 md:py-4 rounded-2xl 
            bg-gradient-to-r from-blue-500/10 to-blue-500/10 
            border border-blue-500/20
            backdrop-blur-sm
            transition-all duration-300
            hover:border-blue-400/40
            hover:shadow-lg hover:shadow-blue-500/10
            group
            max-w-2xl mx-auto
          "
          >
            <span className="text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-300">
              💡
            </span>
            <p className="text-white/80 text-sm md:text-base transition-colors duration-300 group-hover:text-white text-center">
              Always exploring new tools and improving engineering
              craftsmanship.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
