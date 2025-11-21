"use client"

import { GraduationCap, Code, Microscope, Cpu } from "lucide-react"

export default function AcademicsSection() {
  const schools = [
    {
      icon: Code,
      name: "School of Technology",
      description: "Engineering excellence across 12 disciplines from CSE to Chemical Engineering.",
      programs: ["B.Tech", "M.Tech", "Ph.D"],
    },
    {
      icon: Microscope,
      name: "School of Science",
      description: "Advanced programs in Applied Mathematics, Physics, Chemistry, and Biosciences.",
      programs: ["M.Sc", "Ph.D", "Postdoc"],
    },
    {
      icon: Cpu,
      name: "School of Computing",
      description: "Cutting-edge computer science programs with focus on AI, ML, and Cybersecurity.",
      programs: ["B.Tech CSE", "M.Tech AI", "Ph.D"],
    },
    {
      icon: GraduationCap,
      name: "Continuing Education",
      description: "Professional development programs for working professionals and alumni.",
      programs: ["Workshops", "Certificates", "Specializations"],
    },
  ]

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
            Academics
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">World-Class Education Programs</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Comprehensive academic offerings across multiple schools delivering excellence in teaching, research, and
            innovation.
          </p>
        </div>

        {/* Schools Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {schools.map((school, index) => {
            const Icon = school.icon
            return (
              <div
                key={index}
                className="group relative p-8 rounded-xl glass-effect border border-border/50 hover:border-accent/50 transition-smooth hover:bg-accent/5 animate-fade-in-up overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Animated background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-smooth">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-smooth">
                        {school.name}
                      </h3>
                    </div>
                  </div>

                  <p className="text-foreground/70 mb-6">{school.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {school.programs.map((program, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-medium">
                        {program}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
