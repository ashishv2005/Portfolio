"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Custom hook for calculating path length and points
const usePathProgress = (pathRef: React.RefObject<SVGPathElement>) => {
  const [pathLength, setPathLength] = useState(0);
  const [pathPoints, setPathPoints] = useState<DOMPoint[]>([]);

  useEffect(() => {
    if (!pathRef.current) return;

    const path = pathRef.current;
    const length = path.getTotalLength();
    setPathLength(length);

    // Pre-calculate points along the path for smooth interpolation
    const points: DOMPoint[] = [];
    const segmentCount = 100; // Higher = smoother but more memory
    for (let i = 0; i <= segmentCount; i++) {
      const point = path.getPointAtLength((i / segmentCount) * length);
      points.push(point);
    }
    setPathPoints(points);
  }, [pathRef]);

  return { pathLength, pathPoints };
};

const Services = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [pathData, setPathData] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  const { pathLength, pathPoints } = usePathProgress(pathRef);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Transform scroll progress to path position
  const ballProgress = useTransform(scrollYProgress, [0, 1], [0, pathLength]);

  const services = [
    {
      title: "Custom API Development",
      description:
        "Building secure, scalable, and high-performance REST APIs for applications.",
      position: "left",
    },
    {
      title: "Backend Development",
      description: "End-to-end web applications with Node.js backend.",
      position: "right",
    },
    {
      title: "E-commerce Solutions",
      description:
        "Online stores with product management, order handling, and payment gateway integration.",
      position: "left",
    },
    {
      title: "Deployment & Cloud Solutions",
      description:
        "CI/CD pipelines, cloud hosting (AWS, Firebase, Vercel), and server optimization.",
      position: "right",
    },
    {
      title: "Real-Time Applications",
      description:
        "Live chat, notifications, and streaming apps using WebSockets and message queues.",
      position: "left",
    },
    {
      title: "System Architecture & Optimization",
      description:
        "Designing scalable architectures, optimizing database queries, and improving performance.",
      position: "right",
    },
  ];

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Track visible items for mobile line animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = parseInt(
            entry.target.getAttribute("data-index") || "0"
          );
          if (entry.isIntersecting) {
            setVisibleItems((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            );
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "-50px 0px",
      }
    );

    const items = document.querySelectorAll("[data-service-item]");
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  // Calculate dynamic curve path for desktop/tablet
  useEffect(() => {
    const calculatePath = () => {
      if (!timelineRef.current || isMobile) return;

      const container = timelineRef.current;
      const items = container.querySelectorAll("[data-timeline-item]");
      const svgHeight = container.offsetHeight;
      const centerX = 50;

      if (items.length === 0) return;

      const points: Array<{ x: number; y: number }> = [];

      items.forEach((item) => {
        const iconElement = item.querySelector("[data-timeline-icon]");
        if (!iconElement) return;

        const rect = iconElement.getBoundingClientRect();
        const root = container.getBoundingClientRect();

        const centerY = rect.top + rect.height / 2 - root.top;
        const yPercent = (centerY / svgHeight) * 100;

        points.push({ x: centerX, y: yPercent });
      });

      if (points.length < 2) return;

      let path = `M ${points[0].x} ${points[0].y}`;

      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const offset = i % 2 === 0 ? -15 : 15;
        const midX = centerX + offset;
        const midY = (prev.y + curr.y) / 2;

        path += ` Q ${midX} ${midY}, ${curr.x} ${curr.y}`;
      }

      setPathData(path);
    };

    calculatePath();
    window.addEventListener("resize", calculatePath);

    setTimeout(calculatePath, 100);
    setTimeout(calculatePath, 500);

    return () => window.removeEventListener("resize", calculatePath);
  }, [isMobile]);

  // Calculate point on path based on progress
  const getPointAtProgress = (progress: number) => {
    if (!pathPoints.length || !pathLength) return { x: 50, y: 0 };

    const normalizedProgress = Math.max(0, Math.min(1, progress / pathLength));
    const pointIndex = Math.floor(normalizedProgress * (pathPoints.length - 1));

    return pathPoints[pointIndex] || pathPoints[0];
  };

  return (
    <section
      id="services"
      className="py-16 md:py-28 overflow-hidden relative bg-black"
      ref={containerRef}
    >
      {/* Background Radial Glow */}
      <div
        className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(50, 50, 50, 0.15) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-20 relative">
          <div className="relative inline-block">
            {/* Background Text Effect - Hidden on Mobile */}
            {isMobile && (
              <h1
                className="absolute left-1/2 top-1/2 -translate-x-1/2 font-extrabold text-white/5 select-none tracking-wider whitespace-nowrap text-center"
                style={{
                  fontSize: "clamp(3rem, 10vw, 6rem)",
                  transform: "translate(-50%, calc(-50% - 15px))",
                }}
              >
                SERVICES
              </h1>
            )}

            {/* Main Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold relative z-10"
            >
              <span className="bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
                SERVICES
              </span>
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

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 md:mt-8 max-w-2xl mx-auto text-white/70 text-base md:text-lg px-4"
          >
            Comprehensive backend solutions tailored to your business needs
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div
          ref={timelineRef}
          className="relative max-w-5xl mx-auto pt-4 md:pt-8"
        >
          {/* Animated Path & Moving Ball - Only for Desktop/Tablet */}
          {!isMobile && (
            <div className="absolute inset-0 w-full h-full pointer-events-none">
              {/* Desktop/Tablet: Curved Path */}
              {pathData && (
                <svg
                  className="w-full h-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient
                      id="pathGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                      <stop
                        offset="50%"
                        stopColor="#60a5fa"
                        stopOpacity="0.9"
                      />
                      <stop
                        offset="100%"
                        stopColor="#3b82f6"
                        stopOpacity="0.8"
                      />
                    </linearGradient>
                  </defs>

                  {/* Main Path */}
                  <path
                    ref={pathRef}
                    d={pathData}
                    stroke="url(#pathGradient)"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="8 6"
                    className="animate-dash-flow"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              )}
            </div>
          )}

          {/* Mobile: Animated Connecting Dots */}
          {isMobile && (
            <div className="absolute left-1/2 -translate-x-1/2 w-0 h-full pointer-events-none z-0">
              {/* Animated progress line */}
              <motion.div
                className="absolute w-0.5 bg-gradient-to-b from-blue-500 via-blue-400 to-blue-300 h-full"
                style={{
                  originY: 0,
                  scaleY: 0,
                }}
                animate={{
                  scaleY: visibleItems.length / services.length,
                }}
                transition={{
                  duration: 1.5,
                  ease: "easeInOut",
                }}
              />
            </div>
          )}

          {/* Timeline Items */}
          <div className="space-y-16 md:space-y-20 lg:space-y-28 relative">
            {services.map((service, index) => (
              <motion.div
                key={index}
                data-timeline-item
                data-service-item
                data-index={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative ${
                  isMobile
                    ? "flex flex-col items-center text-center px-4"
                    : "flex items-center justify-between"
                }`}
              >
                {/* Background Number - Hidden on Mobile */}
                {!isMobile && (
                  <div
                    className={`
                      absolute text-[2.5rem] md:text-[4rem] lg:text-[5rem] font-bold text-white/5 
                      select-none -z-10 top-1/2 -translate-y-1/2
                      ${
                        service.position === "left"
                          ? "right-[12%] lg:right-[8%]"
                          : "left-[12%] lg:left-[8%]"
                      }
                    `}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>
                )}

                {/* Desktop/Tablet: Left Side */}
                {!isMobile && service.position === "left" && (
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                    className="max-w-md w-[48%] pr-6 lg:pr-8 text-right"
                  >
                    <div className="group">
                      <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 tracking-wide group-hover:text-blue-300 transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                        {service.description}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Desktop/Tablet: Spacer for Right Side */}
                {!isMobile && service.position === "right" && (
                  <div className="w-[48%]"></div>
                )}

                {/* Timeline Icon with Enhanced Mobile Animation */}
                <div
                  data-timeline-icon
                  className={`
                    ${
                      isMobile
                        ? "relative mb-8 z-20"
                        : "absolute left-1/2 -translate-x-1/2"
                    }
                    flex-shrink-0
                  `}
                >
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.15,
                      type: "spring",
                      stiffness: 100,
                    }}
                    whileHover={{ scale: 1.1 }}
                    className="
                      relative w-16 h-16 md:w-14 md:h-14 rounded-xl
                      bg-gradient-to-br from-black/90 to-black/70
                      border-2 border-blue-500/50
                      backdrop-blur-xl
                      flex items-center justify-center
                      shadow-[0_0_25px_rgba(59,130,246,0.4)]
                      hover:shadow-[0_0_35px_rgba(59,130,246,0.6)]
                      transition-all duration-300
                      z-20
                    "
                  >
                    <div
                      className="
                      w-10 h-10 md:w-7 md:h-7 rounded-full
                      bg-gradient-to-br from-blue-500/30 to-blue-400/30
                      border border-blue-400/60
                      flex items-center justify-center
                      text-white text-lg md:text-base font-bold
                      shadow-inner
                    "
                    >
                      {index + 1}
                    </div>

                    {/* Mobile: Pulsing glow effect */}
                    {isMobile && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1.2, opacity: 0.4 }}
                        viewport={{ once: true }}
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.3, 0.1, 0.3],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.2,
                        }}
                        className="absolute inset-0 rounded-xl bg-blue-500/30 blur-lg"
                      />
                    )}
                  </motion.div>
                </div>

                {/* Desktop/Tablet: Right Side */}
                {!isMobile && service.position === "right" && (
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                    className="max-w-md w-[48%] pl-6 lg:pl-8"
                  >
                    <div className="group">
                      <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 tracking-wide group-hover:text-blue-300 transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                        {service.description}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Mobile Content with Enhanced Animations */}
                {isMobile && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 + 0.1 }}
                    className="text-center mt-2 px-4 z-10 bg-black/40 backdrop-blur-sm rounded-xl py-4"
                  >
                    <motion.h3
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
                      className="text-xl font-bold text-white mb-3 tracking-wide"
                    >
                      {service.title}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.15 + 0.3 }}
                      className="text-white/80 leading-relaxed"
                    >
                      {service.description}
                    </motion.p>
                  </motion.div>
                )}

                {/* Desktop/Tablet: Spacer for Left Side */}
                {!isMobile && service.position === "left" && (
                  <div className="w-[48%]"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
