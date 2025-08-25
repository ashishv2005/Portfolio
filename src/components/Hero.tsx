'use client'

import { useState, useEffect } from 'react'

const Hero = () => {
  const [currentText, setCurrentText] = useState(0)
  const texts = ['Web Developer', 'UI/UX Designer', 'Problem Solver', 'Tech Enthusiast']

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [texts.length])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/mountain-bg.png')`,
        }}
      >
        {/* Overlay for better text readability */}
        {/* <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/60 to-dark/90"></div> */}
      </div>
      
      {/* Stars Effect */}
      {/* <div className="stars"></div> */}
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white">
              Hi, I am{' '}
              <span className="text-primary">Ajay Vaghela</span>
            </h1>
            {/* <div className="h-16 md:h-20 flex items-center justify-center">
              <h3 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-primary">
                {texts[currentText]}
              </h3>
            </div> */}
          </div>

          {/* Description */}
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/70 leading-relaxed">
            I'm a web developer specializing in advanced, interactive websites through innovative design techniques.
          </p>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 pt-8">
            {[
              { name: 'GitHub', icon: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' },
              { name: 'Instagram', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
              { name: 'LinkedIn', icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' }
            ].map((social) => (
              <a
                key={social.name}
                href="#"
                className="w-12 h-12 border border-white rounded-full flex items-center justify-center text-white hover:text-primary hover:border-primary transition-all duration-300"
                aria-label={social.name}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d={social.icon} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg width="46" height="20" viewBox="0 0 46 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clip-path="url(#paint0_angular_324_18_clip_path)" data-figma-skip-parse="true"><g transform="matrix(0 0.00833333 -0.0208333 0 23 10)"><foreignObject x="-1300" y="-1300" width="2600" height="2600"><div style={{ background:"conic-gradient(from 90deg,rgba(255, 173, 0, 1) 0deg,rgba(236, 192, 99, 1) 172.5deg,rgba(255, 173, 0, 1) 360deg)", height:"100%",width:"100%",opacity:1}}></div></foreignObject></g></g><path d="M2.94753 0.690601C2.40845 0.259339 1.62183 0.346741 1.19057 0.885818C0.759308 1.4249 0.84671 2.21151 1.38579 2.64277L2.94753 0.690601ZM23 18.3334L22.2191 19.3094C22.6756 19.6747 23.3243 19.6747 23.7809 19.3094L23 18.3334ZM44.6142 2.64277C45.1533 2.21151 45.2407 1.4249 44.8094 0.885818C44.3782 0.346741 43.5915 0.259339 43.0525 0.690601L44.6142 2.64277ZM1.38579 2.64277L22.2191 19.3094L23.7809 17.3573L2.94753 0.690601L1.38579 2.64277ZM23.7809 19.3094L44.6142 2.64277L43.0525 0.690601L22.2191 17.3573L23.7809 19.3094Z" data-figma-gradient-fill="{&#34;type&#34;:&#34;GRADIENT_ANGULAR&#34;,&#34;stops&#34;:[{&#34;color&#34;:{&#34;r&#34;:1.0,&#34;g&#34;:0.67843139171600342,&#34;b&#34;:0.0,&#34;a&#34;:1.0},&#34;position&#34;:0.0},{&#34;color&#34;:{&#34;r&#34;:0.92916667461395264,&#34;g&#34;:0.75611698627471924,&#34;b&#34;:0.39102429151535034,&#34;a&#34;:1.0},&#34;position&#34;:0.47916665673255920},{&#34;color&#34;:{&#34;r&#34;:1.0,&#34;g&#34;:0.67843139171600342,&#34;b&#34;:0.0,&#34;a&#34;:1.0},&#34;position&#34;:1.0}],&#34;stopsVar&#34;:[],&#34;transform&#34;:{&#34;m00&#34;:2.5513481521829149e-15,&#34;m01&#34;:-41.666671752929688,&#34;m02&#34;:43.833328247070312,&#34;m10&#34;:16.666664123535156,&#34;m11&#34;:1.0205383291369240e-15,&#34;m12&#34;:1.666687011718750},&#34;opacity&#34;:1.0,&#34;blendMode&#34;:&#34;NORMAL&#34;,&#34;visible&#34;:true}"/>
          <defs>
          <clipPath id="paint0_angular_324_18_clip_path"><path d="M2.94753 0.690601C2.40845 0.259339 1.62183 0.346741 1.19057 0.885818C0.759308 1.4249 0.84671 2.21151 1.38579 2.64277L2.94753 0.690601ZM23 18.3334L22.2191 19.3094C22.6756 19.6747 23.3243 19.6747 23.7809 19.3094L23 18.3334ZM44.6142 2.64277C45.1533 2.21151 45.2407 1.4249 44.8094 0.885818C44.3782 0.346741 43.5915 0.259339 43.0525 0.690601L44.6142 2.64277ZM1.38579 2.64277L22.2191 19.3094L23.7809 17.3573L2.94753 0.690601L1.38579 2.64277ZM23.7809 19.3094L44.6142 2.64277L43.0525 0.690601L22.2191 17.3573L23.7809 19.3094Z"/></clipPath></defs>
        </svg>
      </div>
    </section>
  )
}

export default Hero
