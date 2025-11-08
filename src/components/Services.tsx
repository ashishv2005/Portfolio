'use client'

import { useEffect, useRef, useState } from 'react'

const Services = () => {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [pathData, setPathData] = useState('')

  const services = [
    {
      title: 'Custom API Development',
      description: 'Building secure, scalable, and high-performance REST APIs for applications.',
      position: 'left'
    },
    {
      title: 'Full-Stack Web Development',
      description: 'End-to-end web applications with Node.js backend and modern frontend frameworks.',
      position: 'right'
    },
    {
      title: 'E-commerce Solutions',
      description: 'Online stores with product management, order handling, and payment gateway integration.',
      position: 'left'
    },
    {
      title: 'Deployment & Cloud Solutions',
      description: 'CI/CD pipelines, cloud hosting (AWS, Firebase, Vercel), and server optimization.',
      position: 'right'
    },
    {
      title: 'Real-Time Applications',
      description: 'Live chat, notifications, and streaming apps using WebSockets and message queues.',
      position: 'left'
    },
    {
      title: 'System Architecture & Optimization',
      description: 'Designing scalable architectures, optimizing database queries, and improving performance.',
      position: 'right'
    }
  ]

  useEffect(() => {
    const calculatePath = () => {
      if (!timelineRef.current) return

      const container = timelineRef.current
      const items = container.querySelectorAll('[data-timeline-item]')
      const svgHeight = container.offsetHeight
      const centerX = 50 // center position (50% = center)

      if (items.length === 0) return

      const points: Array<{ x: number; y: number }> = []
      
      items.forEach((item) => {
        // Get the icon element which is at the center
        const iconElement = item.querySelector('[data-timeline-icon]')
        if (!iconElement) return

        const iconRect = iconElement.getBoundingClientRect()
        const containerRect = container.getBoundingClientRect()
        
        // Calculate the center point of the icon
        const iconCenterY = iconRect.top + iconRect.height / 2 - containerRect.top
        const yPercent = (iconCenterY / svgHeight) * 100
        
        points.push({ x: centerX, y: yPercent })
      })

      if (points.length < 2) return

      // Create a smooth curve through all points
      let path = `M ${points[0].x} ${points[0].y}`
      
      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1]
        const curr = points[i]
        
        // Alternate curve direction for wave effect
        const offset = (i % 2 === 0) ? -12 : 12
        const midX = centerX + offset
        const midY = (prev.y + curr.y) / 2
        
        // Use quadratic curve to connect through the center point
        path += ` Q ${midX} ${midY}, ${curr.x} ${curr.y}`
      }

      setPathData(path)
    }

    calculatePath()
    window.addEventListener('resize', calculatePath)
    
    // Recalculate after delays to ensure layout is complete
    setTimeout(calculatePath, 100)
    setTimeout(calculatePath, 500)

    return () => {
      window.removeEventListener('resize', calculatePath)
    }
  }, [])

  return (
    <section id="services" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title with Background Effect */}
        <div className="text-center mb-16 relative">
          <div className="relative inline-block">
            {/* Background Text Effect */}
            <div className="absolute inset-0 text-8xl md:text-9xl font-bold text-white/5 select-none">
              <span className="absolute services-bck w-[450px]">SERVICES</span>
            </div>
            
            {/* Main Title */}
            <h2 className="text-4xl md:text-5xl font-bold relative z-10">
              <span className="text-primary">SERVICES</span>
            </h2>
            
            {/* Underline */}
            <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
          </div>
        </div>

        {/* Timeline Container */}
        <div ref={timelineRef} className="relative max-w-5xl mx-auto pt-8">
          {/* Curved Dashed Timeline */}
          {pathData && (
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-full h-full pointer-events-none overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path
                  d={pathData}
                  stroke="rgba(255, 173, 0, 0.85)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="8 4"
                  opacity="0.7"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          )}

          {/* Services Timeline Items */}
          <div className="space-y-20 md:space-y-28">
            {services.map((service, index) => (
              <div
                key={index}
                data-timeline-item
                className="relative flex items-center justify-between"
              >
                {/* Background Number */}
                <div 
                  className={`absolute text-9xl md:text-[12rem] font-bold text-white/5 select-none -z-10 top-1/2 -translate-y-1/2 ${
                    service.position === 'left' ? 'right-[15%] md:right-[10%]' : 'left-[15%] md:left-[10%]'
                  }`}
                >
                  {index + 1}
                </div>

                {/* Service Content - Left Side */}
                {service.position === 'left' && (
                  <div className="relative z-10 max-w-md w-[45%] md:w-[48%] pr-4 md:pr-0 text-right md:text-left">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3 uppercase">
                      {service.title}
                    </h3>
                    <p className="text-white/70 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                )}

                {/* Empty space for right side items */}
                {service.position === 'right' && <div className="w-[45%] md:w-[48%]"></div>}

                {/* Timeline Icon (3D Rounded Square with Circle) */}
                <div data-timeline-icon className="absolute left-1/2 transform -translate-x-1/2 z-20 flex-shrink-0">
                  <div className="relative w-12 h-12 md:w-16 md:h-16 rounded-lg border-2 border-primary bg-gradient-to-br from-darker via-darker to-dark flex items-center justify-center timeline-icon-3d">
                    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-gradient-to-br from-primary via-primary to-yellow-400 shadow-[0_0_8px_rgba(255,173,0,0.6)]"></div>
                  </div>
                </div>

                {/* Service Content - Right Side */}
                {service.position === 'right' && (
                  <div className="relative z-10 max-w-md w-[45%] md:w-[48%] pl-4 md:pl-0 text-left md:text-right">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3 uppercase">
                      {service.title}
                    </h3>
                    <p className="text-white/70 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                )}

                {/* Empty space for left side items */}
                {service.position === 'left' && <div className="w-[45%] md:w-[48%]"></div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services

