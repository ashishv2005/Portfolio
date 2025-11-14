'use client'

const TechnologyTools = () => {
  const categories = [
    {
      title: 'Programming & Frameworks',
      tools: [
        { name: 'JavaScript', icon: '/logos/javascript.svg' },
        { name: 'TypeScript', icon: '/logos/typescript.svg' },
        { name: 'Node JS', icon: '/logos/nodejs.svg' },
        { name: 'Express', icon: '/logos/express.png' },
        { name: 'React', icon: '/logos/react.svg' },
        { name: 'Angular', icon: '/logos/angular.svg' },
        { name: 'Next JS', icon: '/logos/nextjs.svg' },
        { name: 'Nest JS', icon: '/logos/nestjs.svg' },
        { name: 'HTML', icon: '/logos/html.svg' },
        { name: 'CSS', icon: '/logos/css.svg' },
      ],
      direction: 'left' // Scrolls left to right
    },
    {
      title: 'Databases & Storage',
      tools: [
        { name: 'MySQL', icon: '/logos/mysql.svg' },
        { name: 'PostgreSQL', icon: '/logos/postgresql.svg' },
        { name: 'MongoDB', icon: '/logos/mongodb.svg' },
        { name: 'Firebase', icon: '/logos/firebase.svg' },
        { name: 'Redis', icon: '/logos/redis.svg' }
      ],
      direction: 'right' // Scrolls right to left
    },
    {
      title: 'DevOps & Cloud',
      tools: [
        { name: 'Docker', icon: '/logos/docker.svg' },
        { name: 'Nginx', icon: '/logos/nginx.svg' },
        { name: 'AWS', icon: '/logos/aws.svg' },
        { name: 'Vercel', icon: '/logos/vercel.svg' },
        { name: 'Netlify', icon: '/logos/netlify.svg' },
        { name: 'Digital Ocean', icon: '/logos/digital-ocean.svg' },
        { name: 'Hostinger', icon: '/logos/hostinger.png' },
        { name: 'Firebase', icon: '/logos/firebase.svg' },
        { name: 'CI/CD', icon: '/logos/ci-cd.svg' },
        { name: 'Jenkins', icon: '/logos/jenkins.svg' }
      ],
      direction: 'left' // Scrolls left to right
    },
    {
      title: 'Tools & Collaboration',
      tools: [
        { name: 'Git', icon: '/logos/git.svg' },
        { name: 'GitHub', icon: '/logos/github.svg' },
        { name: 'GitLab', icon: '/logos/gitlab.svg' },
        { name: 'BitBucket', icon: '/logos/bitbucket.svg' },
        { name: 'VS Code', icon: '/logos/vscode.svg' },
        { name: 'Cursor', icon: '/logos/cursor.svg' },
        { name: 'Jira', icon: '/logos/jira.svg' },
        { name: 'Trello', icon: '/logos/trello.svg' },
        { name: 'Postman', icon: '/logos/postman.svg' },
        { name: 'Swagger', icon: '/logos/swagger.svg' },
        { name: 'Socket.IO', icon: '/logos/socket.svg' }
      ],
      direction: 'right' // Scrolls right to left
    }
  ]

  return (
    <section id="tools & technology" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title with Background Effect */}
        <div className="text-center mb-16 relative">
          <div className="relative inline-block">
            {/* Background Text Effect */}
            <div className="absolute inset-0 text-8xl md:text-9xl font-bold text-white/5 select-none">
              <span className="absolute tech-tools-bck">TECHNOLOGY & TOOLS</span>
            </div>
            
            {/* Main Title */}
            <h2 className="text-4xl md:text-5xl font-bold relative z-10">
              <span className="text-primary">TECHNOLOGY</span>
              <span className="text-white/60"> & TOOLS</span>
            </h2>
            
            {/* Underline */}
            <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
          </div>
        </div>

        {/* Categories with Scrolling Tools */}
        <div className="space-y-16 md:space-y-20">
          {categories.map((category, index) => (
            <div key={index} className="space-y-8">
              {/* Category Heading */}
              <div className="flex items-center justify-center gap-4">
                <div className="arrow-line-left"></div>
                <h3 className="text-2xl md:text-3xl font-bold text-white whitespace-nowrap">
                  {category.title}
                </h3>
                <div className="arrow-line-right"></div>
              </div>

              {/* Scrolling Tools Container */}
              <div className="relative overflow-hidden">
                {/* Gradient Overlays */}
                <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none"></div>

                {/* Scrolling Tools */}
                <div 
                  className={`flex gap-6 md:gap-8 ${
                    category.direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right'
                  }`}
                >
                  {/* Duplicate items for seamless loop */}
                  {[...category.tools, ...category.tools, ...category.tools].map((tool, toolIndex) => (
                    <div
                      key={toolIndex}
                      className="flex-shrink-0 w-[110px] md:w-[120px] px-3 py-4 bg-dark border border-secondary/20 rounded-lg shadow-lg hover:border-primary/50 hover:shadow-xl transition-all duration-300 group flex flex-col items-center gap-2"
                    >
                      {/* Tool Icon - Add your icons to /public/logos/ folder */}
                      <div className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 bg-secondary/20 rounded flex items-center justify-center border border-secondary/30 group-hover:border-primary/50 transition-colors duration-300 overflow-hidden">
                        {tool.icon ? (
                          <img 
                            src={tool.icon} 
                            alt={`${tool.name} logo`}
                            className="w-full h-full object-contain p-1.5 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                            onError={(e) => {
                              // Fallback to placeholder if icon not found
                              e.currentTarget.style.display = 'none'
                              const placeholder = e.currentTarget.parentElement?.querySelector('.icon-placeholder')
                              if (placeholder) placeholder.classList.remove('hidden')
                            }}
                          />
                        ) : null}
                        {/* Placeholder shown when no icon or icon fails to load */}
                        <span className={`icon-placeholder text-white/60 text-lg group-hover:text-primary transition-colors duration-300 ${tool.icon ? 'hidden' : ''}`}>
                          ⚙
                        </span>
                      </div>
                      <span className="text-white/90 font-medium text-xs md:text-sm text-center group-hover:text-primary transition-colors duration-300 break-words line-clamp-2">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechnologyTools

