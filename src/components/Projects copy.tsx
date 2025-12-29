'use client'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform built with Next.js, featuring user authentication, payment processing, and admin dashboard.',
      image: '/api/placeholder/400/300',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
      featured: true
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      image: '/api/placeholder/400/300',
      technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
      featured: true
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'A beautiful weather dashboard with location-based forecasts, interactive maps, and detailed weather analytics.',
      image: '/api/placeholder/400/300',
      technologies: ['Vue.js', 'OpenWeather API', 'Chart.js', 'Vite'],
      featured: false
    },
    {
      id: 4,
      title: 'Mobile Fitness App',
      description: 'A cross-platform mobile fitness application with workout tracking, progress analytics, and social features.',
      image: '/api/placeholder/400/300',
      technologies: ['React Native', 'Firebase', 'Redux', 'Expo'],
      featured: false
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website showcasing creative work with smooth animations and interactive elements.',
      image: '/api/placeholder/400/300',
      technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
      featured: false
    },
    {
      id: 6,
      title: 'AI Chat Application',
      description: 'An intelligent chat application powered by AI, featuring natural language processing and conversation history.',
      image: '/api/placeholder/400/300',
      technologies: ['Python', 'OpenAI API', 'FastAPI', 'Redis'],
      featured: false
    }
  ]

  return (
    <section id="portfolio" className="py-20 bg-dark">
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

        <div className="relative w-[400px] h-[400px] mx-auto container mt-24">
          <div
            className="h-[150px] w-[150px] rounded-full absolute top-[-75px] right-0"
            style={{
              background: 'linear-gradient(to bottom, var(--tw-gradient-stops))',
              // Tailwind secondary is assumed to be #4A768F and primary #2563EB or similar
              // If you want to use Tailwind values, replace below with their respective CSS variables
              // You can also use tw classes instead of inline style if preferred
              '--tw-gradient-from': '#2563EB',
              '--tw-gradient-to': '#3B82F6',
              '--tw-gradient-stops': '#2563EB, #3B82F6',
              backdropFilter: 'blur(50px)',
              WebkitBackdropFilter: 'blur(50px)',
              opacity: 0.50,
            } as React.CSSProperties}
          />
          <div className="h-[300px] w-[300px] rounded-2xl border-2 border-secondary/20 border-width-4 absolute top-10 left-0">
          </div>
          <div className="h-[300px] w-[300px] rounded-2xl flex items-center justify-center border border-secondary/20 bg-white/10 backdrop-blur-md shadow-lg absolute top-0 left-7">
            🚀
          </div>
          {/* Project Name */}
          <h2 className="text-2xl md:text-5xl font-bold w-80 absolute top-16 left-[-150px]">
            <span className="text-white/80">E-Commerce Platform</span>
          </h2>
          {/* Project Description */}
          <p className="text-white/80 w-80 absolute top-[200px] left-[-150px] text-sm">
            A full-stack e-commerce platform built with Next.js, featuring user authentication, payment processing, and admin dashboard.
          </p>
          {/* View More Button */}
          <button className="absolute top-[285px] right-[30px] bg-gradient-to-r from-secondary/80 to-primary/80 hover:from-secondary hover:to-primary text-white text-xs py-2 px-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-1 group/btn">
            <span>EXPLORE MORE</span>
            <svg className="w-3 h-3 transform group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-darker border border-secondary/20 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Background Gradient Effect on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Project Image/Header */}
              <div className="relative h-56 bg-gradient-to-br from-secondary/40 via-secondary/20 to-darker overflow-hidden">
                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.1),transparent_50%)]"></div>
                </div>
                
                {/* Icon/Image Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl text-white/30 group-hover:text-white/50 transition-all duration-500 transform group-hover:scale-110">
                    🚀
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-darker via-darker/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Project Content */}
              <div className="relative z-10 p-6">
                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-white/70 mb-5 line-clamp-3 leading-relaxed text-sm">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-dark/80 border border-secondary/30 text-white/80 rounded-lg text-xs font-medium hover:border-primary/50 hover:text-primary hover:bg-primary/10 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View More Button */}
                <button className="w-full bg-gradient-to-r from-secondary/80 to-primary/80 hover:from-secondary hover:to-primary text-white text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group/btn">
                  <span>View More</span>
                  <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Decorative Corner Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
