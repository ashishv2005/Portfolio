'use client'

import { useEffect, useRef, useState } from 'react'

type StatKey = 'experience' | 'clients' | 'projects'

type StatConfig = {
  value: number
  label: string
  key: StatKey
  suffix?: string
}

const StatsQuote = () => {
  const [counters, setCounters] = useState<Record<StatKey, number>>({
    experience: 0,
    clients: 0,
    projects: 0
  })
  const hasAnimated = useRef(false)

  const stats: StatConfig[] = [
    { value: 5, label: 'Years of Experience', key: 'experience', suffix: 'yrs' },
    { value: 15, label: 'Satisfied Clients', key: 'clients', suffix: '+' },
    { value: 21, label: 'Projects Completed', key: 'projects', suffix: '+' }
  ]

  useEffect(() => {
    if (hasAnimated.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            hasAnimated.current = true
            
            // Animate counters
            stats.forEach((stat) => {
              const duration = 2000 // 2 seconds
              const steps = 60
              const increment = stat.value / steps
              let current = 0
              
              const timer = setInterval(() => {
                current += increment
                if (current >= stat.value) {
                  current = stat.value
                  clearInterval(timer)
                }
                
                setCounters((prev) => ({
                  ...prev,
                  [stat.key]: Math.floor(current)
                }))
              }, duration / steps)
            })
          }
        })
      },
      { threshold: 0.3 }
    )

    const element = document.getElementById('stats-quote-section')
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  return (
    <section id="stats-quote-section" className="py-16 bg-gradient-to-b from-dark via-darker to-dark relative overflow-hidden">
      {/* Background Radial Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(255,173,0,0.05),transparent_70%)]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Quote Section */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 md:mb-5 leading-tight">
            You can't use up creativity the more you use, more you have in your significant mind.
          </h2>
          <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-3xl">
            Fueled by curiosity and a passion for innovation, I strive to turn complex problems into elegant solutions. With every project, I push the boundaries of creativity and technology to deliver exceptional digital experiences.
          </p>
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
  )
}

export default StatsQuote

