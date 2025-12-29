"use client";

import { useEffect, useRef, useState } from "react";

type StatKey = "experience" | "clients" | "projects";

type StatConfig = {
  value: number;
  label: string;
  key: StatKey;
  suffix?: string;
};

const StatsQuote = () => {
  const [counters, setCounters] = useState<Record<StatKey, number>>({
    experience: 0,
    clients: 0,
    projects: 0,
  });
  const hasAnimated = useRef(false);

  const stats: StatConfig[] = [
    // { value: 0.6, label: 'Years of Experience', key: 'experience', suffix: 'yrs' },
    // { value: 15, label: 'Satisfied Clients', key: 'clients', suffix: '+' },
    // { value: 2, label: 'Projects Completed', key: 'projects', suffix: '+' }
  ];

  useEffect(() => {
    if (hasAnimated.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            hasAnimated.current = true;

            // Animate counters
            stats.forEach((stat) => {
              const duration = 2000; // 2 seconds
              const steps = 60;
              const increment = stat.value / steps;
              let current = 0;

              const timer = setInterval(() => {
                current += increment;
                if (current >= stat.value) {
                  current = stat.value;
                  clearInterval(timer);
                }

                setCounters((prev) => ({
                  ...prev,
                  [stat.key]: Math.floor(current),
                }));
              }, duration / steps);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("stats-quote-section");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section
      id="stats-quote-section"
      className="py-16 overflow-hidden relative bg-black"
    >
      {/* Background Radial Glow */}
      <div
        className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(50, 50, 50, 0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Quote Section */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 md:mb-5 leading-tight">
            You can't use up creativity the more you use, more you have in your
            significant mind.
          </h2>
          {/* <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-3xl">
            Fueled by curiosity and a passion for innovation, I strive to turn complex problems into elegant solutions. With every project, I push the boundaries of creativity and technology to deliver exceptional digital experiences.
          </p> */}
        </div>

        {/* Statistics Section */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center gap-3 md:gap-4">
              {/* Large Number */}
              <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-none">
                <span>{counters[stat.key]}</span>
                {/* {stat.suffix && (
                  <span className="ml-1 text-3xl md:text-4xl font-semibold text-primary/80">
                    {stat.suffix}
                  </span>
                )} */}
              </div>
              {/* Label */}
              <div className="text-white text-sm md:text-base font-medium whitespace-nowrap">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsQuote;

{
  //Key Futures Icon
  /* <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center">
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
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Key Features
              </h3>
            </div>
}

//Technology Icon
{
  /* <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Technologies Used
              </h3>
            </div> */
}

{
  /* PROJECT HIGHLIGHTS */
}
{
  /* <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.3 }}
  className="pt-6"
>
  <div className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/30 to-black/30 border border-gray-800/50 backdrop-blur-sm">
    <h4 className="text-lg font-semibold text-cyan-300 mb-3">
      Project Highlights
    </h4>
    <div className="flex items-center gap-4 text-sm text-gray-400">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
        <span>Real-time Collaboration</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse delay-300"></div>
        <span>Scalable Architecture</span>
      </div>
    </div>
  </div>
</motion.div> */
}

{
  /* GITHUB BUTTON */
}
{
  /* <a
  href={project.github}
  target="_blank"
  rel="noopener noreferrer"
  className="
    group
    flex items-center justify-center gap-3
    py-3.5 px-6 rounded-xl
    bg-gradient-to-r from-gray-900 to-black
    border border-gray-700
    text-gray-300 font-semibold
    transition-all duration-300
    hover:scale-105
    hover:border-cyan-500/50
    hover:text-cyan-300
    hover:shadow-lg hover:shadow-cyan-500/20
    relative overflow-hidden
  "
>
  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-cyan-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
  <svg
    className="w-5 h-5 text-cyan-400"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032 .892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027 .546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
  <span className="relative">GitHub</span>
</a> */
}

{
  /* SCROLLING TOOLS ROW */
}
// <div className="relative overflow-hidden py-4">
//   {/* Gradient edges */}
//   <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black via-black/90 to-transparent z-20 pointer-events-none"></div>
//   <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black via-black/90 to-transparent z-20 pointer-events-none"></div>

//   <div
//     className={`
//     flex gap-6 md:gap-8
//     ${
//       category.direction === "left"
//         ? "animate-scroll-left"
//         : "animate-scroll-right"
//     }
//   `}
//   >
//     {[...category.tools, ...category.tools].map(
//       (tool, toolIndex) => (
//         <motion.div
//           key={toolIndex}
//           whileHover={{ y: -8, scale: 1.05 }}
//           className="
//           group relative
//           flex-shrink-0
//           rounded-2xl p-5
//           bg-gradient-to-br from-white/5 to-white/[0.02]
//           border border-white/10
//           backdrop-blur-sm
//           transition-all duration-300
//           hover:border-blue-500/50
//           hover:shadow-lg
//           hover:shadow-blue-500/10
//           w-[140px] md:w-[150px]
//           cursor-pointer
//           overflow-hidden
//         "
//         >
//           {/* Background glow effect */}
//           <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:via-blue-500/5 group-hover:to-cyan-500/10 transition-all duration-500 rounded-2xl"></div>

//           {/* Animated border */}
//           <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-blue-500/30 transition-all duration-300"></div>

//           {/* ICON CONTAINER */}
//           <div className="relative z-10 flex flex-col items-center">
//             <div
//               className="
//             w-16 h-16 md:w-18 md:h-18
//             rounded-xl
//             bg-gradient-to-br from-white/10 to-white/5
//             border border-white/10
//             flex items-center justify-center
//             mb-4
//             transition-all duration-300
//             group-hover:border-blue-400/40
//             group-hover:shadow-inner group-hover:shadow-blue-500/20
//           "
//             >
//               <div className="w-12 h-12 flex items-center justify-center">
//                 <img
//                   src={tool.icon}
//                   alt={tool.name}
//                   className="w-10 h-10 object-contain filter group-hover:brightness-125 transition-all duration-300"
//                 />
//               </div>
//             </div>

//             {/* TOOL NAME */}
//             <p
//               className="
//             text-sm font-medium
//             text-gray-300
//             transition-all duration-300
//             group-hover:text-white
//             group-hover:font-semibold
//             text-center
//           "
//             >
//               {tool.name}
//             </p>
//           </div>

//           {/* Bottom accent line */}
//           <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/50 transition-all duration-500"></div>
//         </motion.div>
//       )
//     )}
//   </div>
// </div>
