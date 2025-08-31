'use client'

import { useState, useEffect, useRef } from 'react'

const SkillsCircular = () => {
    const [currentIndex, setCurrentIndex] = useState(2) // Start with center skill (ANGULAR)
    const [scrollOffset, setScrollOffset] = useState(0)
    const containerRef = useRef<HTMLDivElement>(null)

    const skills = [
        { name: 'HTML', percentage: 90, position: 'left-outer' },
        { name: 'CSS', percentage: 85, position: 'left-inner' },
        { name: 'ANGULAR', percentage: 97, position: 'center' },
        { name: 'JAVASCRIPT', percentage: 88, position: 'right-inner' },
        { name: 'REACT', percentage: 90, position: 'right-outer' }
    ]

    const [animatedSkills, setAnimatedSkills] = useState<{ [key: string]: number }>({
        'HTML': 0,
        'CSS': 0,
        'ANGULAR': 0,
        'JAVASCRIPT': 0,
        'REACT': 0
    })

    useEffect(() => {
        const timer = setTimeout(() => {
            skills.forEach((skill, index) => {
                setTimeout(() => {
                    setAnimatedSkills(prev => ({
                        ...prev,
                        [skill.name]: skill.percentage
                    }))
                }, index * 200)
            })
        }, 500)

        return () => clearTimeout(timer)
    }, [])

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            e.preventDefault()
            
            if (e.deltaY > 0) {
                // Scroll down - move to next skill
                setCurrentIndex(prev => (prev + 1) % skills.length)
            } else {
                // Scroll up - move to previous skill
                setCurrentIndex(prev => (prev - 1 + skills.length) % skills.length)
            }
        }

        const container = containerRef.current
        if (container) {
            container.addEventListener('wheel', handleWheel, { passive: false })
            return () => container.removeEventListener('wheel', handleWheel)
        }
    }, [skills.length])

    const calculateStrokeDasharray = (percentage: number) => {
        const radius = 60
        const circumference = 2 * Math.PI * radius
        const strokeDasharray = (percentage / 100) * circumference
        return `${strokeDasharray} ${circumference}`
    }

    const getSkillPosition = (skillIndex: number) => {
        const relativeIndex = (skillIndex - currentIndex + skills.length) % skills.length
        
        switch (relativeIndex) {
            case 0: // Current center skill
                return { 
                    transform: 'translateY(0px)', 
                    opacity: 1, 
                    blur: 0, 
                    zIndex: 20,
                    scale: 1
                }
            case 1: // Right inner
                return { 
                    transform: 'translateY(40px) translateX(200px)', 
                    opacity: 0.1, 
                    blur: 3, 
                    zIndex: 10,
                    scale: 0.9
                }
            case 2: // Right outer
                return { 
                    transform: 'translateY(80px) translateX(450px)', 
                    opacity: 0.05, 
                    blur: 5, 
                    zIndex: 5,
                    scale: 0.8
                }
            case 3: // Left outer (wrapped around)
                return { 
                    transform: 'translateY(80px) translateX(-450px)', 
                    opacity: 0.05, 
                    blur: 5, 
                    zIndex: 5,
                    scale: 0.8
                }
            case 4: // Left inner (wrapped around)
                return { 
                    transform: 'translateY(40px) translateX(-200px)', 
                    opacity: 0.1, 
                    blur: 3, 
                    zIndex: 10,
                    scale: 0.9
                }
            default:
                return { 
                    transform: 'translateY(0px)', 
                    opacity: 1, 
                    blur: 0, 
                    zIndex: 20,
                    scale: 1
                }
        }
    }

    return (
        <div className="py-16">
            {/* Section Title */}
            <div className="text-center mb-12">
                <h3 className="text-2xl font-semibold text-white uppercase">
                    My Skill
                </h3>
            </div>

            {/* Skills Container with Curved Layout */}
            <div 
                ref={containerRef}
                className="flex justify-center items-center overflow-hidden h-[400px]"
                style={{ cursor: 'grab' }}
            >
                <div className="relative flex items-center justify-center">
                    {skills.map((skill, index) => {
                        const position = getSkillPosition(index)
                        
                        return (
                            <div 
                                key={skill.name} 
                                className="absolute transition-all duration-500 ease-out"
                                style={{
                                    transform: position.transform,
                                    opacity: position.opacity,
                                    filter: `blur(${position.blur}px)`,
                                    zIndex: position.zIndex,
                                    scale: position.scale
                                }}
                            >
                                <div className="relative">
                                    {/* Circular Progress */}
                                    <svg className="w-32 h-32 md:w-40 md:h-40" viewBox="0 0 140 140">
                                        {/* Background Circle */}
                                        <circle
                                            cx="70"
                                            cy="70"
                                            r="60"
                                            fill="none"
                                            stroke="#1E2943"
                                            strokeWidth="8"
                                        />
                                        
                                        {/* Progress Circle */}
                                        <circle
                                            cx="70"
                                            cy="70"
                                            r="60"
                                            fill="none"
                                            stroke="#FFAD00D9"
                                            strokeWidth="8"
                                            strokeLinecap="round"
                                            strokeDasharray={calculateStrokeDasharray(animatedSkills[skill.name])}
                                            strokeDashoffset="0"
                                            transform="rotate(-90 70 70)"
                                            className="transition-all duration-1000 ease-out"
                                        />
                                    </svg>

                                    {/* Percentage Text */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-xl md:text-2xl font-bold text-white">
                                            {animatedSkills[skill.name]}%
                                        </span>
                                    </div>
                                </div>

                                {/* Skill Name */}
                                <div className="text-center mt-4">
                                    <span className="text-white text-2xl font-medium">
                                        {skill.name}
                                    </span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default SkillsCircular
