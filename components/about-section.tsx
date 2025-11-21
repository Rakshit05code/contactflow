"use client"

import { BookOpen, Zap, Users, Globe } from "lucide-react"

export default function AboutSection() {
  const highlights = [
    {
      icon: BookOpen,
      title: "Excellence in Education",
      description: "Rigorous academic programs combining theory with practical applications.",
    },
    {
      icon: Zap,
      title: "Cutting-Edge Research",
      description: "World-class research facilities advancing innovation and technology.",
    },
    {
      icon: Users,
      title: "Global Community",
      description: "Students and faculty from 50+ countries fostering diverse perspectives.",
    },
    {
      icon: Globe,
      title: "Industry Partnerships",
      description: "Strong connections with leading organizations and tech companies worldwide.",
    },
  ]

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            About Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">Shaping Tomorrow's Leaders</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Since 1958, IIT Bombay has been at the forefront of technical education and research, transforming talented
            minds into innovative problem-solvers who shape the future.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
          {/* Left Side - Highlights */}
          <div className="space-y-6 animate-fade-in-left">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon
              return (
                <div
                  key={index}
                  className="group p-6 rounded-xl glass-effect hover:bg-primary/5 transition-smooth border border-border/50 hover:border-primary/50 animate-scale-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-smooth">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{highlight.title}</h3>
                      <p className="text-sm text-foreground/60">{highlight.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right Side - Stats Showcase */}
          <div className="grid grid-cols-2 gap-4 animate-fade-in-right">
            <div className="col-span-2 p-8 rounded-xl glass-effect border border-border/50 hover:border-primary/50 transition-smooth">
              <h3 className="text-2xl font-bold gradient-text mb-2">Founded in 1958</h3>
              <p className="text-foreground/70">
                India's premier technical institution, consistently ranked among Asia's best.
              </p>
            </div>
            <div className="p-6 rounded-xl glass-effect border border-border/50 hover:border-primary/50 transition-smooth hover:bg-primary/5">
              <p className="text-3xl font-bold gradient-text">16</p>
              <p className="text-sm text-foreground/70 mt-2">Academic Departments</p>
            </div>
            <div className="p-6 rounded-xl glass-effect border border-border/50 hover:border-primary/50 transition-smooth hover:bg-primary/5">
              <p className="text-3xl font-bold gradient-text">13K+</p>
              <p className="text-sm text-foreground/70 mt-2">Student Community</p>
            </div>
            <div className="p-6 rounded-xl glass-effect border border-border/50 hover:border-primary/50 transition-smooth hover:bg-primary/5">
              <p className="text-3xl font-bold gradient-text">50+</p>
              <p className="text-sm text-foreground/70 mt-2">Countries Represented</p>
            </div>
            <div className="p-6 rounded-xl glass-effect border border-border/50 hover:border-primary/50 transition-smooth hover:bg-primary/5">
              <p className="text-3xl font-bold gradient-text">500+</p>
              <p className="text-sm text-foreground/70 mt-2">Faculty Members</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
