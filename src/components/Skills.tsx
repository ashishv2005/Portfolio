const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React', level: 90 },
        { name: 'Next.js', level: 85 },
        { name: 'TypeScript', level: 80 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'HTML/CSS', level: 90 }
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', level: 75 },
        { name: 'Express.js', level: 70 },
        { name: 'Python', level: 65 },
        { name: 'PostgreSQL', level: 70 },
        { name: 'MongoDB', level: 65 }
      ]
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git', level: 85 },
        { name: 'Docker', level: 60 },
        { name: 'AWS', level: 55 },
        { name: 'Figma', level: 75 },
        { name: 'Agile', level: 80 }
      ]
    }
  ]

  return (
    <section id="skills" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            I've worked with a variety of technologies and tools to create amazing digital experiences. 
            Here are some of my key skills and proficiency levels.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-darker border border-secondary/20 rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-white mb-6 text-center">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-white/90">
                        {skill.name}
                      </span>
                      <span className="text-sm text-white/60">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-dark rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Grid */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-white text-center mb-8">
            Other Technologies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'Angular',
              'Node.js', 'Express', 'Python', 'Django', 'PostgreSQL', 'MongoDB',
              'Redis', 'GraphQL', 'REST API', 'Webpack', 'Vite', 'Jest',
              'Cypress', 'Docker', 'AWS', 'Vercel', 'Netlify', 'GitHub'
            ].map((tech, index) => (
              <div 
                key={index}
                className="bg-darker border border-secondary/20 rounded-lg p-4 text-center shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <span className="text-sm font-medium text-white/90">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-white mb-8">
            Certifications
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'AWS Certified Developer', issuer: 'Amazon Web Services', year: '2023' },
              { name: 'React Developer', issuer: 'Meta', year: '2023' },
              { name: 'Google Cloud Professional', issuer: 'Google', year: '2022' }
            ].map((cert, index) => (
              <div key={index} className="bg-darker border border-secondary/20 rounded-lg p-6 shadow-lg">
                <h4 className="font-semibold text-white mb-2">
                  {cert.name}
                </h4>
                <p className="text-sm text-white/80 mb-1">
                  {cert.issuer}
                </p>
                <p className="text-xs text-white/60">
                  {cert.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
