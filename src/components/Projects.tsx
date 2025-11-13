'use client'

import { useState } from 'react'

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const projects = [
    {
      id: 1,
      title: 'GSM-ERP',
      description: 'A comprehensive container management and transportation ERP system with multi-role panels and real-time container tracking.',
      image: '/projects/gsm_erp.png',
      technologies: ['Angular', 'TypeScript', 'NodeJS', 'MySQL', 'AWS'],
    },
    {
      id: 2,
      title: 'Datalix',
      description: 'A cybersecurity platform that scans websites to identify underlying technologies, with features for credit management, notifications, and Stripe-based payments.',
      image: '/projects/datalix_home.jpg',
      technologies: ['Angular', 'NodeJS', 'MySQL', 'Stripe', 'Docker'],
    },
    {
      id: 3,
      title: 'PICKY-PIGS',
      description: 'A QR-based restaurant ordering platform with smart search and Stripe payment integration.',
      image: '/projects/picky_pigs_home.png',
      technologies: ['ReactJS', 'NodeJS', 'MongoDB', 'Stripe', 'Digital-Ocean'],
    },
    {
      id: 4,
      title: 'DIVEROID',
      description: 'A scuba diving system that tracks dives, media, and environmental data through connected diving devices.',
      image: '/projects/diveroid_home.png',
      technologies: ['NodeJS', 'Angular', 'MySQL', 'AWS'],
    },
    {
      id: 5,
      title: 'MOSHUN',
      description: 'A platform that enables users to build and deploy web projects easily using simple HTML, CSS, and JavaScript sections.',
      image: '/projects/moshun_projects.jpeg',
      technologies: ['ReactJS', 'NodeJS', 'MongoDB', 'TypeScript', 'AWS'],
    }
  ]

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  return (
    <section id="projects" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title with Background Effect */}
        <div className="text-center mb-16 relative">
          <div className="relative inline-block">
            {/* Background Text Effect */}
            <div className="absolute inset-0 text-8xl md:text-9xl font-bold text-white/5 select-none">
              <span className="absolute projects-bck">PROJECTS</span>
            </div>
            
            {/* Main Title */}
            <h2 className="text-4xl md:text-5xl font-bold relative z-10">
              <span className="text-primary">PROJECTS</span>
            </h2>
            
            {/* Underline */}
            <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
          </div>
        </div>
        
        {/* Description */}
        <div className="text-center mb-16">
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for creating 
            innovative digital solutions.
          </p>
        </div>

        {/* Projects Carousel */}
        <div className="relative w-full max-w-5xl mx-auto">
          {/* Carousel Container */}
          <div className="relative overflow-hidden">
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {projects.map((project) => (
                <div key={project.id} className="min-w-full flex-shrink-0">
                  <div className="relative w-[400px] h-[400px] mx-auto mt-[140px]">
                    {/* Glowing Effect */}
                    <div
                      className="h-[150px] w-[150px] rounded-full absolute top-[-75px] right-[-175px] transition-opacity duration-500"
                      style={{
                        background: 'radial-gradient(circle, rgb(74 118 143) 0%, rgb(74 118 143) 40%, rgb(74 118 143) 80%)',
                        filter: 'blur(40px)',
                        opacity: 0.7,
                      }}
                    />
                    
                    {/* 3D Border Effect - Left and Bottom */}
                    <div className="h-[250px] w-[400px] rounded-2xl border-[3px] border-secondary/20 absolute top-14 left-0" />
                    
                    {/* Project Card */}
                    <div className="h-[250px] w-[400px] rounded-2xl flex items-center justify-center border border-secondary/20 bg-white/10 backdrop-blur-md shadow-lg absolute top-0 left-28 transition-all duration-500 group hover:scale-105">
                      <img
                        src={project.image}
                        style={{ width: '400px', height: '250px' }}
                        className="rounded-2xl"
                        alt={project.title}
                      />
                    </div>
                    
                    {/* Project Name */}
                    <h2 className="text-2xl md:text-5xl font-bold w-80 absolute top-16 left-[-210px] transition-all duration-500">
                      <span className="text-white/80">{project.title}</span>
                    </h2>
                    
                    {/* Project Description */}
                    <p className="text-white/80 w-80 absolute top-[150px] left-[-210px] text-sm transition-all duration-500">
                      {project.description}
                    </p>
                    
                    {/* View More Button */}
                    {/* <button className="absolute top-[265px] right-[-150px] bg-gradient-to-r from-secondary/80 to-primary/80 hover:from-secondary hover:to-primary text-white text-xs py-2 px-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-1 group/btn">
                      <span>EXPLORE MORE</span>
                      <svg className="w-3 h-3 transform group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button> */}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevProject}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border-2 border-white/30 hover:border-white/60 bg-dark/70 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:scale-110 z-30 group"
          >
            <svg className="w-6 h-6 text-white transform group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextProject}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border-2 border-white/30 hover:border-white/60 bg-dark/70 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:scale-110 z-30 group"
          >
            <svg className="w-6 h-6 text-white transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Project Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'w-8 bg-primary' 
                    : 'w-2 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
