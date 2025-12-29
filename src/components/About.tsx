"use client";

import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="relative py-16 md:py-24 overflow-hidden bg-black"
    >
      {/* Background Elements - Similar to Skills */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-64 md:w-96 h-64 md:h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-64 md:w-96 h-64 md:h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title - Similar to Skills */}
        <div className="text-center mb-12 md:mb-20 relative">
          <div className="relative inline-block">
            {/* Background Text Effect - Similar to Skills */}
            <h1
              className="
                absolute left-1/2 top-1/2 -translate-x-1/2
                font-extrabold text-white/5 select-none tracking-wider
                whitespace-nowrap text-center px-2
              "
              style={{
                fontSize: "clamp(2.2rem, 8vw, 6rem)",
                transform: "translate(-50%, calc(-50% - 15px))",
              }}
            >
              ABOUT ME
            </h1>

            {/* Main Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold relative z-10 px-4"
            >
              <span className="bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
                ABOUT
              </span>
              <span className="text-white/60"> ME</span>
            </motion.h2>

            {/* Animated Underline - Similar to Skills */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "clamp(100px, 25vw, 150px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-32 md:w-40 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mt-4 md:mt-6"
            ></motion.div>
          </div>
        </div>

        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT — PROFILE IMAGE WITH ENHANCED EFFECTS */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Outer Glow Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 via-blue-500/10 to-blue-500/20 blur-xl scale-110 group-hover:scale-125 transition-all duration-700"></div>

              {/* Image Container */}
              <div
                className="
                  group relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden
                  border-2 border-white/10
                  shadow-[0_0_50px_rgba(59,130,246,0.2)]
                  backdrop-blur-sm
                  transition-all duration-700
                  hover:scale-105 hover:shadow-[0_0_80px_rgba(59,130,246,0.3)]
                  hover:border-blue-500/40
                "
              >
                <img
                  src="/profile.png"
                  alt="Profile"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Animated Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Floating Particles Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                  {[...Array(15)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-white rounded-full animate-float"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${i * 0.2}s`,
                      }}
                    ></div>
                  ))}
                </div>

                {/* Diagonal Shine */}
                <span
                  className="
                    absolute inset-0 rounded-full pointer-events-none
                    bg-gradient-to-tr from-transparent via-white/30 to-transparent
                    translate-x-[-150%] translate-y-[150%]
                    group-hover:translate-x-[150%] group-hover:translate-y-[-150%]
                    transition-transform duration-[1.8s] ease-out
                  "
                ></span>
              </div>

              {/* Floating Badge - Similar to Skills chips but larger */}
              {/* <motion.div
                initial={{ y: 0 }}
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute -bottom-4 -right-4 px-4 py-2 rounded-full
                  bg-gradient-to-r from-blue-500/10 to-blue-500/10
                  border border-blue-500/20
                  backdrop-blur-sm
                  transition-all duration-300
                  hover:border-blue-400/40
                  hover:shadow-lg hover:shadow-blue-500/10
                  group
                "
              >
                <span className="text-sm font-semibold text-white transition-colors duration-300 group-hover:text-blue-300">
                  Backend Developer
                </span>
              </motion.div> */}
            </div>
          </motion.div>

          {/* RIGHT — TEXT BLOCK */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 md:space-y-8"
          >
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
              Hi, I am{" "}
              <span
                className="
                bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent
                font-extrabold
                transition-all duration-300
              "
              >
                Ashish Vaghela
              </span>
            </h3>

            {/* Role Badge - Similar to Skills header */}
            <div className="inline-block group">
              <div className="flex items-center gap-3">
                <span className="text-lg md:text-xl font-semibold bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
                  Backend Developer
                </span>
                <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-blue-400 group-hover:w-24 transition-all duration-300"></div>
              </div>
            </div>

            {/* GLASS TEXT CARD - Similar to Skills cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ y: -5 }}
              className="
                group relative
                rounded-2xl p-6 md:p-8
                bg-gradient-to-br from-white/5 to-white/[0.02]
                border border-white/10
                backdrop-blur-sm
                transition-all duration-300
                hover:border-blue-500/50
                hover:shadow-lg
                hover:shadow-blue-500/10
                overflow-hidden
                cursor-pointer
              "
            >
              {/* Background glow effect on hover - Similar to Skills */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-blue-500/0 transition-all duration-500 rounded-2xl"></div>

              {/* Animated border effect - Similar to Skills */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-blue-500/30 transition-all duration-300"></div>

              <div className="relative z-10">
                <p className="text-base md:text-lg text-white/80 leading-relaxed mb-4 group-hover:text-white/90 transition-colors duration-300">
                  As a solutions-driven backend developer, I architect scalable,
                  cloud-integrated systems that combine performance with elegant
                  user experiences. My expertise spans Node.js, React, Angular,
                  and AWS — building real-time, production-grade applications.
                </p>

                <p className="text-base md:text-lg text-white/80 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                  I love transforming complex ideas into reliable, high-impact
                  products using engineering clarity, creative problem-solving,
                  and the latest technologies.
                </p>
              </div>

              {/* Bottom accent line - Similar to Skills */}
              <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/50 transition-all duration-500"></div>
            </motion.div>

            {/* BUTTON - Similar to Skills footer card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="pt-4"
            >
              <a
                href="/resume/Ashish-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group relative inline-flex items-center gap-3 
                  px-6 py-3 md:px-8 md:py-4 rounded-xl
                  bg-gradient-to-r from-blue-500/10 to-blue-500/10
                  border border-blue-500/20
                  backdrop-blur-sm
                  transition-all duration-300
                  hover:border-blue-400/40
                  hover:shadow-lg hover:shadow-blue-500/10
                  overflow-hidden
                "
              >
                {/* Background glow effect - Similar to Skills */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-blue-500/0 transition-all duration-500"></div>

                {/* Animated border - Similar to Skills */}
                <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-blue-500/30 transition-all duration-300"></div>

                <span className="relative z-10 text-white font-semibold text-sm md:text-base transition-colors duration-300 group-hover:text-blue-300">
                  Download CV
                </span>
                <svg
                  className="w-4 h-4 md:w-5 md:h-5 relative z-10 transition-transform duration-300 group-hover:translate-y-1 text-white group-hover:text-blue-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>

                {/* Bottom accent line - Similar to Skills */}
                <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/50 transition-all duration-500"></div>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Add CSS for floating animation */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-20px) translateX(10px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default About;
