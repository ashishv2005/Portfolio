'use client'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Backend Development',
      icon: '⚙️',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'Microservices', 'Authentication & Security'],
      gradient: 'from-secondary/20 to-primary/10',
      borderColor: 'border-secondary/30'
    },
    {
      title: 'Database Design & Management',
      icon: '🗄️',
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase'],
      gradient: 'from-primary/20 to-secondary/10',
      borderColor: 'border-secondary/30'
    },
    {
      title: 'Frontend Development',
      icon: '🎨',
      skills: ['React', 'Angular', 'Next.js', 'Responsive UI'],
      gradient: 'from-secondary/20 to-primary/20',
      borderColor: 'border-secondary/30'
    },
    {
      title: 'Deployment & DevOps',
      icon: '🚀',
      skills: ['CI/CD', 'Docker', 'AWS', 'Nginx', 'Vercel', 'Firebase Hosting'],
      gradient: 'from-primary/20 to-secondary/20',
      borderColor: 'border-secondary/30'
    },
    {
      title: 'Agile & Collaboration',
      icon: '🤝',
      skills: ['Git/GitHub/GitLab', 'Jira', 'Scrum', 'Teamwork'],
      gradient: 'from-secondary/20 to-primary/20',
      borderColor: 'border-secondary/30'
    }
  ]

  return (
    <section id="skills" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title with Background Effect */}
        <div className="text-center mb-16 relative">
          <div className="relative inline-block">
            {/* Background Text Effect */}
            <div className="absolute inset-0 text-8xl md:text-9xl font-bold text-white/5 select-none">
              <span className="absolute skills-bck w-[450px]">SKILLS &</span>
              <span className="absolute expertise-bck">EXPERTISE</span>
            </div>
            
            {/* Main Title */}
            <h2 className="text-4xl md:text-5xl font-bold relative z-10">
              <span className="text-primary">SKILLS</span>
              <span className="text-white/60"> & EXPERTISE</span>
            </h2>
            
            {/* Underline */}
            <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
          </div>
        </div>
        
        {/* Description */}
        <div className="text-center mb-16">
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and expertise across various domains of software development.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`group relative bg-darker border ${category.borderColor} rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden`}
            >
              {/* Background Gradient Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-4xl transform group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white group-hover:text-primary transition-colors duration-300">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 bg-dark/50 border border-secondary/20 text-white/90 rounded-lg text-sm font-medium hover:bg-primary/20 hover:border-primary/50 hover:text-primary transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative Corner Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-darker border border-secondary/20 rounded-full">
            <span className="text-primary text-lg">💡</span>
            <p className="text-white/80 text-sm md:text-base">
              Continuously learning and adapting to new technologies and best practices
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills

