'use client'

import { useState, useEffect, useRef } from 'react'

const SkillsCircular = () => {
    const [animatedSkills, setAnimatedSkills] = useState<{ [key: string]: number }>({
        'HTML': 0,
        'CSS': 0,
        'ANGULAR': 0,
        'JAVASCRIPT': 0,
        'REACT': 0
    })

    const [scrollOffset, setScrollOffset] = useState(0)
    const containerRef = useRef<HTMLDivElement>(null)

    const skills = [
        { name: 'HTML', percentage: 90, position: 'left-outer' },
        { name: 'CSS', percentage: 85, position: 'left-inner' },
        { name: 'ANGULAR', percentage: 97, position: 'center' },
        { name: 'JAVASCRIPT', percentage: 88, position: 'right-inner' },
        { name: 'REACT', percentage: 90, position: 'right-outer' }
    ]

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
            setScrollOffset(prev => {
                const newOffset = prev + e.deltaY * 0.5
                return Math.max(-200, Math.min(200, newOffset))
            })
        }

        const container = containerRef.current
        if (container) {
            container.addEventListener('wheel', handleWheel, { passive: false })
            return () => container.removeEventListener('wheel', handleWheel)
        }
    }, [])

    const calculateStrokeDasharray = (percentage: number) => {
        const radius = 60
        const circumference = 2 * Math.PI * radius
        const strokeDasharray = (percentage / 100) * circumference
        return `${strokeDasharray} ${circumference}`
    }

    const getPositionClasses = (position: string) => {
        switch (position) {
            case 'left-outer':
            case 'right-outer':
                return 'transform translate-y-[80px] blur-[5px]' // Furthest down
            case 'left-inner':
            case 'right-inner':
                return 'transform translate-y-[40px] blur-[3px]' // Slightly down
            case 'center':
                return 'transform translate-y-0' // At center level
            default:
                return ''
        }
    };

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
                className="flex justify-center items-center overflow-hidden h-[300px]"
                style={{ cursor: 'grab' }}
            >
                <div 
                    className="flex items-center space-x-8 md:space-x-12 lg:space-x-16 transition-transform duration-300 ease-out mt-[-80px]"
                    style={{ transform: `translateX(${scrollOffset}px)` }}
                >
                    {skills.map((skill, index) => (
                        <div 
                            key={skill.name} 
                            className={`relative ${getPositionClasses(skill.position)} ${
                                skill.position === 'center' ? 'z-20' : 'z-10'
                            }`}
                        >
                            <div className={`relative ${skill.position === 'center' ? '' : 'opacity-10'}`}>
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
                            <div className={`text-center mt-4 ${skill.position === 'center' ? '' : 'blur-[1px] opacity-70'}`}>
                                <span className="text-white text-2xl font-medium">
                                    {skill.name}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default SkillsCircular
