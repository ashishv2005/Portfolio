'use client'

import { useState, useEffect } from 'react'

const navItems = [
  { label: 'home', id: 'home' },
  { label: 'about', id: 'about' },
  { label: 'services', id: 'services' },
  { label: 'tools & technology', id: 'tools' },
  { label: 'projects', id: 'projects' },
]

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [pendingSection, setPendingSection] = useState<string | null>(null)

  // Navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // ✅ FINAL MOBILE-SAFE SCROLL LOGIC
  useEffect(() => {
    if (!isMobileMenuOpen && pendingSection) {
      const element = document.getElementById(pendingSection)

      if (element) {
        const headerOffset = 80 // navbar height
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset

        requestAnimationFrame(() => {
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth',
          })
        })
      }

      setPendingSection(null)
    }
  }, [isMobileMenuOpen, pendingSection])

  const scrollToSection = (sectionId: string) => {
    setPendingSection(sectionId)
    setIsMobileMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold">
              <span className="text-primary">A</span>
              <span className="text-white">shish</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-white hover:text-[deepskyblue] px-3 py-2 rounded-md text-sm font-medium capitalize"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Button */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-secondary to-primary text-white px-6 py-2 rounded-lg font-medium hover:opacity-90"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
         <div
  className="
    md:hidden mt-2
    bg-black/40
    backdrop-blur-xl
    border border-blue-500/40
    rounded-xl
    shadow-[0_8px_40px_rgba(0,191,255,0.25)]
  "
>

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-3 text-white hover:text-[deepskyblue] capitalize"
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={() => scrollToSection('contact')}
             className="
  block w-full text-left px-4 py-3
  text-white
  bg-white/5
  backdrop-blur-xl
  border-t border-blue-500/30
  hover:bg-white/10
  transition
  rounded-b-xl
"

            >
              Contact
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation
