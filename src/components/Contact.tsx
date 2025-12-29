"use client";

import { useEffect, useRef, useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [isIconAnimating, setIsIconAnimating] = useState(false);
  const iconAnimationTimeout = useRef<NodeJS.Timeout | null>(null);

  const triggerIconAnimation = () => {
    if (iconAnimationTimeout.current)
      clearTimeout(iconAnimationTimeout.current);
    setIsIconAnimating(true);
    iconAnimationTimeout.current = setTimeout(
      () => setIsIconAnimating(false),
      800
    );
  };

  useEffect(() => {
    return () => {
      if (iconAnimationTimeout.current)
        clearTimeout(iconAnimationTimeout.current);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return triggerIconAnimation();

    triggerIconAnimation();
    setIsSubmitting(true);
    setStatusMessage(null);
    setIsError(false);

    try {
      const response = await fetch("api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      type ContactResponse = {
        message?: string;
        errors?: Record<string, string>;
      };

      const data: ContactResponse = await response.json();

      if (!response.ok) {
        const errorMessage =
          data.errors && Object.values(data.errors).find((v) => Boolean(v));
        setIsError(true);
        setStatusMessage(
          errorMessage ??
            data.message ??
            "Something went wrong. Please try again."
        );
        return;
      }

      setStatusMessage(
        data.message ?? "Thank you! I will get back to you soon."
      );
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (e) {
      setIsError(true);
      setStatusMessage("Unable to send message. Try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: "M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Email",
      value: "ashishv1303@gmail.com",
      link: "mailto:ashishv1303@gmail.com",
    },
    {
      icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
      title: "Phone",
      value: "+91 6351898540",
      link: "tel:+916351898540",
    },
    {
      icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
      title: "Location",
      value: "Surat, Gujarat, India - 395010",
      link: "#",
    },
  ];

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes sendPlane {
            0% { transform: translate3d(0,0,0) rotate(-8deg) scale(1); opacity: 1; }
            30% { transform: translate3d(8px,-8px,0) rotate(-2deg) scale(1.05); opacity: 1; }
            60% { transform: translate3d(22px,-20px,0) rotate(6deg) scale(.97); opacity: .85; }
            100% { transform: translate3d(36px,-32px,0) rotate(12deg) scale(.9); opacity: 0; }
          }
          .plane-icon.animate {
            animation: sendPlane .85s cubic-bezier(.22,.61,.36,1) forwards;
          }

          /* ⭐ Glow effect for Send Message Box */
          .contact-glow {
            transition: all 0.35s ease;
          }
          .contact-glow:hover {
            box-shadow: 0 0 30px rgba(0,255,255,0.25),
                        0 0 60px rgba(0,255,255,0.15);
            transform: translateY(-3px);
          }

          /* ⭐ Glow effect for Contact Info Boxes */
          .contact-info-glow {
              transition: all 0.35s ease;
          }
          .contact-info-glow:hover {
          border: 1px solid #1e72f0;
  box-shadow: 0 0 25px rgba(30,114,240,0.45),
              0 0 60px rgba(51,106,252,0.35),
              0 0 90px rgba(39,208,254,0.25);
  transform: translateY(-3px);
          }
  /* ================= SEND MESSAGE HOVER EFFECT ================= */

.send-message-box {
  position: relative;
  border: 1px solid transparent;
   transition: all 0.35s ease;
}

/* Hover = blue border + shadow */
.send-message-box:hover {
     border: 1px solid #1e72f0;
  box-shadow: 0 0 25px rgba(30,114,240,0.45),
              0 0 60px rgba(51,106,252,0.35),
              0 0 90px rgba(39,208,254,0.25);
  transform: translateY(-3px);
}

/* Back blue glow (behind the box) */
.send-message-box::after {
  content: "";
  position: absolute;
  inset: -30px;               /* glow size */
  z-index: -1;                /* behind box */
  background: radial-gradient(
    circle,
  
    transparent 65%
  );
  filter: blur(40px);
  opacity: 0;
  transition: opacity 0.3s ease;
}

/* Glow visible only on hover */
.send-message-box:hover::after {
  opacity: 1;
}

  
        `,
        }}
      />

      <section
        id="contact"
        className="py-28 py-16 overflow-hidden relative bg-black"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* TITLE */}
          <div className="text-center mb-12 md:mb-16 relative">
            <div className="relative inline-block">
              {/* Background Text Effect - Responsive */}
              <h1
                className="absolute left-1/2 top-1/2 -translate-x-1/2 font-extrabold text-white/5 select-none tracking-wider whitespace-nowrap text-center px-2"
                style={{
                  fontSize: "clamp(2.5rem, 10vw, 6rem)",
                  transform: "translate(-50%, calc(-50% - 10px))",
                }}
              >
                GET IN TOUCH
              </h1>

              {/* Main Title - Responsive */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold relative z-10 px-4">
                <span className="bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
                  Get In
                </span>
                <span className="text-white/60"> Touch</span>
              </h2>

              {/* Underline - Responsive */}
              <div className="w-32 md:w-40 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mt-4 md:mt-6" />
            </div>
          </div>

          {/*DESCRIPTION*/}
          <div className="text-center mb-16">
            <p className="text-lg text-white/80 max-width-2xl mx-auto">
              I'm always interested in hearing about new opportunities.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* CONTACT FORM BOX WITH GLOW ⭐ */}
            <div
              className="contact-glow send-message-box bg-black rounded-xl p-8"
              style={{}}
            >
              <h3 className="text-2xl font-semibold text-white mb-6">
                Send Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-white/90 mb-2 block text-sm">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-white/10 text-white rounded-lg
focus:border-[#1e72f0] focus:ring-0 focus:outline-none transition-colors duration-200 bg-gradient-to-br from-white/5 to-white/[0.02]
                border border-white/10
                backdrop-blur-sm
                transition-all duration-300
                hover:border-blue-500/50
                hover:shadow-lg
                hover:shadow-blue-500/10
                overflow-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-white/90 mb-2 block text-sm">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-white/10 text-white rounded-lg
focus:border-[#1e72f0] focus:ring-0 focus:outline-none transition-colors duration-200 bg-gradient-to-br from-white/5 to-white/[0.02]
                border border-white/10
                backdrop-blur-sm
                transition-all duration-300
                hover:border-blue-500/50
                hover:shadow-lg
                hover:shadow-blue-500/10
                overflow-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-white/90 mb-2 block text-sm">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Project inquiry"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border border-white/10 text-white rounded-lg
focus:border-[#1e72f0] focus:ring-0 focus:outline-none transition-colors duration-200 bg-gradient-to-br from-white/5 to-white/[0.02]
                border border-white/10
                backdrop-blur-sm
                transition-all duration-300
                hover:border-blue-500/50
                hover:shadow-lg
                hover:shadow-blue-500/10
                overflow-hidden"
                  />
                </div>

                <div>
                  <label className="text-white/90 mb-2 block text-sm">
                    Message
                  </label>
                  <textarea
                    name="message"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-black border border-white/10 text-white rounded-lg
focus:border-[#1e72f0] focus:ring-0 focus:outline-none transition-colors duration-200 bg-gradient-to-br from-white/5 to-white/[0.02]
                border border-white/10
                backdrop-blur-sm
                transition-all duration-300
                hover:border-blue-500/50
                hover:shadow-lg
                hover:shadow-blue-500/10
                overflow-hidden"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-6 rounded-lg text-white bg-gradient-to-r from-secondary to-primary hover:opacity-90 transition flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <svg
                        className={`w-5 h-5 plane-icon ${
                          isIconAnimating ? "animate" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M3 11.2L21 4 13 21l-2.5-7.5L3 11.2z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M3 11.2l7.5 2.3"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {statusMessage && (
                  <p
                    className={`text-center text-sm ${
                      isError ? "text-red-400" : "text-green-400"
                    }`}
                  >
                    {statusMessage}
                  </p>
                )}
              </form>
            </div>

            {/* RIGHT SIDE CONTACT INFO */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-white mb-6">
                  Contact Information
                </h3>
                <p className="text-white/80 mb-8">
                  I'm always open to discussing new projects, creative ideas, or
                  opportunities.
                </p>
              </div>

              {/* PHONE - EMAIL - LOCATION */}
              <div className="space-y-6">
                {contactInfo.map((info, i) => (
                  <a
                    key={i}
                    href={info.link}
                    className="contact-info-glow flex items-center space-x-4 p-4 rounded-lg bg-white/5 backdrop-blur-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02]
                border border-white/10
                backdrop-blur-sm transition-all duration-300
                hover:border-blue-500/50
                hover:shadow-lg
                hover:shadow-blue-500/10
                cursor-pointer
                overflow-hidden"
                  >
                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/10">
                      <svg
                        className="w-6 h-6 text-primary"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          d={info.icon}
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{info.title}</h4>
                      <p className="text-white/80">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* SOCIAL LINKS */}
              <div>
                <h4 className="text-xl font-semibold text-white mb-4">
                  Follow Me
                </h4>
                <div className="flex space-x-4">
                  {[
                    {
                      name: "GitHub",
                      icon: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
                      link: "https://github.com/ashishv2005",
                    },
                    {
                      name: "LinkedIn",
                      icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
                      link: "https://www.linkedin.com/in/ashish-vaghela-619188305/",
                    },
                    {
                      name: "Instagram",
                      icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
                      link: "https://www.instagram.com/ashishvaghela13/",
                    },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.link}
                      target="_blank"
                      className="w-12 h-12
  bg-white/5 backdrop-blur-md
  border border-white/10
  rounded-lg
  flex items-center justify-center
  text-white/80
  hover:text-[#1e72f0]
  hover:border-[#1e72f0]
  hover:bg-white/10
  transition-all duration-300
  transform hover:scale-110"
                      aria-label={social.name}
                    >
                      <svg
                        className="w-6 h-6"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d={social.icon} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
