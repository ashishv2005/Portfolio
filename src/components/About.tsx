const About = () => {
  return (
    <section id="about" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title with Background Effect */}
        <div className="text-center mb-16 relative">
          <div className="relative inline-block">
            {/* Background Text Effect */}
            <div className="absolute inset-0 text-8xl md:text-9xl font-bold text-white/5 select-none">
              <span className="absolute about-bck">ABOUT</span>
              <span className="absolute me-bck">ME</span>
            </div>
            
            {/* Main Title */}
            <h2 className="text-4xl md:text-5xl font-bold relative z-10">
              <span className="text-primary">ABOUT</span>
              <span className="text-white/60"> ME</span>
            </h2>
            
            {/* Underline */}
            <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Profile Image */}
          <div className="flex justify-center">
            <div className="w-96 h-96 rounded-2xl overflow-hidden border-2 border-secondary/20 shadow-xl">
              <img src="/profile.png" alt="Ajay Vaghela profile picture" />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Hi, I am <span className="text-primary">Ajay Vaghela</span>
              </h3>
              <div className="flex flex-col mb-4">
                <span className="text-xl font-semibold text-primary">Software Engineer</span>
                <div className="w-16 h-0.5 bg-primary"></div>
              </div>
            </div>
            
            <p className="text-lg text-white/70 font-light leading-relaxed text-justify">
              As a solutions-driven software engineer specializing in full-stack MEAN & MERN development, I thrive on architecting robust, scalable applications that blend efficiency with elegant user experiences. My expertise spans building cloud-integrated, real-time systems using Node.js, React, Angular, and AWS, allowing me to transform ambitious ideas into polished, high-impact products.
            </p>

            <p className="text-lg text-white/70 font-light leading-relaxed text-justify">
              I’m passionate about leveraging cutting-edge technology, design thinking, and a strong engineering mindset to solve complex problems. My approach combines technical proficiency with creativity, ensuring that every project I undertake delivers innovation, reliability, and a seamless user journey.
            </p>

            {/* Download CV Button */}
            <div className="pt-4">
              <a
                href="/resume/RESUME.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-2 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Download CV
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
