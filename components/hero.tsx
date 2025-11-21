"use client"

import { useEffect, useState } from "react"
import { ArrowRight, Sparkles } from "lucide-react"

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl animate-float opacity-50 animate-morph" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl animate-float animation-delay-2000 opacity-40 animate-morph-alt" />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-primary/50 rounded-full blur-3xl opacity-20 animate-float-wave animation-delay-700" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Pill Badge with enhanced animation */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-8 transform transition-smooth ${
            isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
          style={{ transitionDelay: "0.1s" }}
        >
          <Sparkles className="w-4 h-4 text-primary animate-pulse-glow" />
          <span className="text-sm font-medium">Welcome to Excellence</span>
        </div>

        {/* Main Heading with gradient animation */}
        <h1
          className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight transform transition-smooth ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: "0.2s" }}
        >
          <span className="gradient-text">Shaping</span> the Future of{" "}
          <span className="gradient-text-accent">Technology</span>
        </h1>

        {/* Subheading */}
        <p
          className={`text-base sm:text-lg md:text-xl text-foreground/70 mb-10 max-w-2xl mx-auto leading-relaxed transform transition-smooth ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: "0.3s" }}
        >
          IIT Bombay is India's premier technical institution, nurturing innovation and excellence since 1958. Join a
          community of innovators and leaders.
        </p>

        {/* CTA Buttons with enhanced hover effects */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center transform transition-smooth ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: "0.4s" }}
        >
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-primary/50 transition-smooth hover:scale-105 hover-lift group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore Programs
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-smooth" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 animate-shine" />
          </a>
          <a
            href="#features"
            className="px-8 py-3.5 rounded-full border border-border/50 text-foreground font-semibold hover:bg-muted transition-smooth hover:border-primary/50 hover-scale group"
          >
            Learn More
          </a>
        </div>

        {/* Stats Row with staggered animations */}
        <div
          className={`grid grid-cols-3 gap-4 mt-20 transform transition-smooth ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: "0.5s" }}
        >
          {[
            { number: "65+", label: "Years Legacy" },
            { number: "2000+", label: "Faculty & Staff" },
            { number: "15000+", label: "Students" },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-4 rounded-xl glass-effect hover:bg-muted/20 transition-smooth hover-lift group"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-xl sm:text-2xl font-bold gradient-text group-hover:animate-color-pulse">
                {stat.number}
              </div>
              <div className="text-xs sm:text-sm text-foreground/60 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
