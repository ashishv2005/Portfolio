"use client";

import { motion } from "framer-motion";

const ToolsTechnology = () => {
  // Define specific colors for each technology
  const technologyColors = {
    // Programming & Frameworks
    JavaScript: {
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/30",
      text: "text-yellow-400",
      iconBg: "bg-yellow-500/20",
    },
    TypeScript: {
      bg: "bg-blue-600/10",
      border: "border-blue-600/30",
      text: "text-blue-400",
      iconBg: "bg-blue-600/20",
    },
    "Node JS": {
      bg: "bg-green-600/10",
      border: "border-green-600/30",
      text: "text-green-400",
      iconBg: "bg-green-600/20",
    },
    Express: {
      bg: "bg-gray-600/10",
      border: "border-gray-600/30",
      text: "text-gray-300",
      iconBg: "bg-gray-600/20",
    },
    React: {
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/30",
      text: "text-cyan-400",
      iconBg: "bg-cyan-500/20",
    },
    HTML: {
      bg: "bg-orange-600/10",
      border: "border-orange-600/30",
      text: "text-orange-400",
      iconBg: "bg-orange-600/20",
    },
    CSS: {
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      text: "text-blue-400",
      iconBg: "bg-blue-500/20",
    },

    // Databases & Storage
    MySQL: {
      bg: "bg-blue-700/10",
      border: "border-blue-700/30",
      text: "text-blue-300",
      iconBg: "bg-blue-700/20",
    },
    PostgreSQL: {
      bg: "bg-blue-800/10",
      border: "border-blue-800/30",
      text: "text-blue-300",
      iconBg: "bg-blue-800/20",
    },
    MongoDB: {
      bg: "bg-green-700/10",
      border: "border-green-700/30",
      text: "text-green-300",
      iconBg: "bg-green-700/20",
    },
    Firebase: {
      bg: "bg-yellow-600/10",
      border: "border-yellow-600/30",
      text: "text-yellow-300",
      iconBg: "bg-yellow-600/20",
    },
    Redis: {
      bg: "bg-red-600/10",
      border: "border-red-600/30",
      text: "text-red-400",
      iconBg: "bg-red-600/20",
    },

    // DevOps & Cloud
    Docker: {
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      text: "text-blue-400",
      iconBg: "bg-blue-500/20",
    },
    Nginx: {
      bg: "bg-green-800/10",
      border: "border-green-800/30",
      text: "text-green-300",
      iconBg: "bg-green-800/20",
    },
    AWS: {
      bg: "bg-orange-500/10",
      border: "border-orange-500/30",
      text: "text-orange-400",
      iconBg: "bg-orange-500/20",
    },
    Vercel: {
      bg: "bg-black/20",
      border: "border-gray-700/30",
      text: "text-gray-300",
      iconBg: "bg-gray-800/20",
    },
    Netlify: {
      bg: "bg-teal-600/10",
      border: "border-teal-600/30",
      text: "text-teal-400",
      iconBg: "bg-teal-600/20",
    },
    Hostinger: {
      bg: "bg-purple-600/10",
      border: "border-purple-600/30",
      text: "text-purple-400",
      iconBg: "bg-purple-600/20",
    },
    "CI/CD": {
      bg: "bg-indigo-600/10",
      border: "border-indigo-600/30",
      text: "text-indigo-400",
      iconBg: "bg-indigo-600/20",
    },

    // Tools & Collaboration
    Git: {
      bg: "bg-orange-600/10",
      border: "border-orange-600/30",
      text: "text-orange-400",
      iconBg: "bg-orange-600/20",
    },
    GitHub: {
      bg: "bg-gray-800/10",
      border: "border-gray-800/30",
      text: "text-gray-300",
      iconBg: "bg-gray-800/20",
    },
    GitLab: {
      bg: "bg-orange-700/10",
      border: "border-orange-700/30",
      text: "text-orange-300",
      iconBg: "bg-orange-700/20",
    },
    "VS Code": {
      bg: "bg-blue-600/10",
      border: "border-blue-600/30",
      text: "text-blue-400",
      iconBg: "bg-blue-600/20",
    },
    Cursor: {
      bg: "bg-green-500/10",
      border: "border-green-500/30",
      text: "text-green-400",
      iconBg: "bg-green-500/20",
    },
    Postman: {
      bg: "bg-orange-500/10",
      border: "border-orange-500/30",
      text: "text-orange-400",
      iconBg: "bg-orange-500/20",
    },
    "Socket.IO": {
      bg: "bg-black/20",
      border: "border-gray-700/30",
      text: "text-gray-300",
      iconBg: "bg-gray-800/20",
    },
  };

  const categories = [
    {
      title: "Programming & Frameworks",
      direction: "left",
      tools: [
        { name: "JavaScript", icon: "/logos/javascript.svg" },
        { name: "TypeScript", icon: "/logos/typescript.svg" },
        { name: "Node JS", icon: "/logos/nodejs.svg" },
        { name: "Express", icon: "/logos/express.png" },
        { name: "React", icon: "/logos/react.svg" },
        { name: "HTML", icon: "/logos/html.svg" },
        { name: "CSS", icon: "/logos/css.svg" },
      ],
    },
    {
      title: "Databases & Storage",
      direction: "right",
      tools: [
        { name: "MySQL", icon: "/logos/mysql.svg" },
        { name: "PostgreSQL", icon: "/logos/postgresql.svg" },
        { name: "MongoDB", icon: "/logos/mongodb.svg" },
        { name: "Firebase", icon: "/logos/firebase.svg" },
        { name: "Redis", icon: "/logos/redis.svg" },
      ],
    },
    {
      title: "DevOps & Cloud",
      direction: "left",
      tools: [
        { name: "Docker", icon: "/logos/docker.svg" },
        { name: "Nginx", icon: "/logos/nginx.svg" },
        { name: "AWS", icon: "/logos/aws.svg" },
        { name: "Vercel", icon: "/logos/vercel.svg" },
        { name: "Netlify", icon: "/logos/netlify.svg" },
        { name: "Hostinger", icon: "/logos/hostinger.png" },
        { name: "CI/CD", icon: "/logos/ci-cd.svg" },
      ],
    },
    {
      title: "Tools & Collaboration",
      direction: "right",
      tools: [
        { name: "Git", icon: "/logos/git.svg" },
        { name: "GitHub", icon: "/logos/github.svg" },
        { name: "GitLab", icon: "/logos/gitlab.svg" },
        { name: "VS Code", icon: "/logos/vscode.svg" },
        { name: "Cursor", icon: "/logos/cursor.svg" },
        { name: "Postman", icon: "/logos/postman.svg" },
        { name: "Socket.IO", icon: "/logos/socket.svg" },
      ],
    },
  ];

  return (
    <section
      id="tools"
      className="relative py-12 md:py-20 lg:py-24 overflow-hidden bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20 relative">
          <div className="relative inline-block">
            {/* Background Text Effect - Responsive */}
            <h1
              className="absolute left-1/2 top-1/2 -translate-x-1/2 font-extrabold text-white/5 select-none tracking-wider whitespace-nowrap"
              style={{
                fontSize: "clamp(2rem, 10vw, 6rem)",
                transform: "translate(-50%, calc(-50% - 15px))",
              }}
            >
              TOOLS & TECHNOLOGY
            </h1>

            {/* Main Title - Responsive */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold relative z-10"
            >
              <span className="bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
                Tools
              </span>
              <span className="text-white/60"> & Technology </span>
            </motion.h2>

            {/* Animated Underline */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "min(150px, 80%)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-32 md:w-40 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mt-4 md:mt-6"
            ></motion.div>
          </div>
        </div>

        {/* CATEGORY LIST */}
        <div className="space-y-12 md:space-y-16 lg:space-y-20">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="space-y-6 md:space-y-8"
            >
              {/* CATEGORY TITLE - Responsive */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center gap-4 sm:gap-6 group cursor-pointer"
              >
                <div className="h-0.5 w-8 sm:w-12 md:w-16 bg-gradient-to-r from-transparent to-blue-500 group-hover:w-16 sm:group-hover:w-20 md:group-hover:w-24 transition-all duration-500"></div>
                <h3
                  className="
                  text-xl sm:text-2xl md:text-3xl font-bold 
                  bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent
                  whitespace-nowrap
                  group-hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]
                  transition-all duration-300
                  px-2
                "
                >
                  {category.title}
                </h3>
                <div className="h-0.5 w-8 sm:w-12 md:w-16 bg-gradient-to-l from-transparent to-blue-500 group-hover:w-16 sm:group-hover:w-20 md:group-hover:w-24 transition-all duration-500"></div>
              </motion.div>

              {/* SCROLLING TOOLS ROW - Responsive */}
              <div className="relative overflow-hidden py-3 md:py-4">
                {/* Gradient edges - Responsive */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 z-20 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to right, #0c0c0c, rgba(12,12,12,0.9), transparent)",
                  }}
                ></div>

                <div
                  className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 z-20 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to left, #0c0c0c, rgba(12,12,12,0.9), transparent)",
                  }}
                ></div>

                <div
                  className={`
                  flex gap-4 sm:gap-6 md:gap-8
                  ${
                    category.direction === "left"
                      ? "animate-scroll-left"
                      : "animate-scroll-right"
                  }
                `}
                >
                  {[...category.tools, ...category.tools].map(
                    (tool, toolIndex) => (
                      <motion.div
                        key={toolIndex}
                        whileHover={{ y: -8, scale: 1.05 }}
                        className="
                        group relative
                        flex-shrink-0
                        rounded-xl sm:rounded-2xl p-4 sm:p-5
                        bg-gradient-to-br from-white/5 to-white/[0.02]
                        border border-white/10
                        backdrop-blur-sm
                        transition-all duration-300
                        hover:border-blue-500/50
                        hover:shadow-lg
                        hover:shadow-blue-500/10
                        w-[120px] sm:w-[130px] md:w-[140px] lg:w-[150px]
                        cursor-pointer
                        overflow-hidden
                      "
                      >
                        {/* Background glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:via-blue-500/5 group-hover:to-cyan-500/10 transition-all duration-500 rounded-xl sm:rounded-2xl"></div>

                        {/* Animated border */}
                        <div className="absolute inset-0 rounded-xl sm:rounded-2xl border border-transparent group-hover:border-blue-500/30 transition-all duration-300"></div>

                        {/* ICON CONTAINER - Responsive */}
                        <div className="relative z-10 flex flex-col items-center">
                          <div
                            className="
                          w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18
                          rounded-lg sm:rounded-xl
                          bg-gradient-to-br from-white/10 to-white/5
                          border border-white/10
                          flex items-center justify-center
                          mb-3 sm:mb-4
                          transition-all duration-300
                          group-hover:border-blue-400/40
                          group-hover:shadow-inner group-hover:shadow-blue-500/20
                        "
                          >
                            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
                              <img
                                src={tool.icon}
                                alt={tool.name}
                                className="w-8 h-8 sm:w-10 sm:h-10 object-contain filter group-hover:brightness-125 transition-all duration-300"
                              />
                            </div>
                          </div>

                          {/* TOOL NAME - Responsive */}
                          <p
                            className="
                          text-xs sm:text-sm font-medium
                          text-gray-300
                          transition-all duration-300
                          group-hover:text-white
                          group-hover:font-semibold
                          text-center
                          line-clamp-1
                        "
                          >
                            {tool.name}
                          </p>
                        </div>

                        {/* Bottom accent line */}
                        <div className="absolute bottom-0 left-3 right-3 sm:left-4 sm:right-4 h-0.5 bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/50 transition-all duration-500"></div>
                      </motion.div>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FOOTER NOTE - Responsive */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 md:mt-16 lg:mt-20 text-center"
        >
          <div
            className="
            inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4
            px-6 py-4 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl 
            bg-black/50
            border border-blue-500/20
            backdrop-blur-sm
            transition-all duration-300
            hover:border-blue-500/40
            hover:shadow-lg hover:shadow-blue-500/10
            group
            max-w-2xl mx-auto
          "
          >
            <span className="text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-400">
              🚀
            </span>
            <p className="text-white/80 text-sm sm:text-base transition-colors duration-300 group-hover:text-white text-center sm:text-left">
              Continuously expanding my tech stack to build better, faster, and
              more efficient solutions.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Add these styles to your global CSS for animations */}
      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 1rem));
          }
        }

        @keyframes scroll-right {
          0% {
            transform: translateX(calc(-50% - 1rem));
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll-left {
          animation: scroll-left 20s linear infinite;
        }

        .animate-scroll-right {
          animation: scroll-right 20s linear infinite;
        }

        @media (max-width: 640px) {
          .animate-scroll-left,
          .animate-scroll-right {
            animation-duration: 15s;
          }
        }

        /* Pause animation on hover */
        .animate-scroll-left:hover,
        .animate-scroll-right:hover {
          animation-play-state: paused;
        }

        /* Hide scrollbar */
        .overflow-hidden > div {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .overflow-hidden > div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default ToolsTechnology;
