"use client"

import { useInView } from "@/hooks/use-in-view"
import { BookOpen, Microscope, Code, Briefcase } from "lucide-react"

const programs = [
  {
    icon: BookOpen,
    title: "B.Tech Programs",
    description: "4-year undergraduate programs in diverse engineering disciplines.",
    tags: ["CSE", "Mechanical", "Electrical", "Civil"],
  },
  {
    icon: Microscope,
    title: "M.Tech Research",
    description: "Advanced research-focused postgraduate studies and innovations.",
    tags: ["AI & ML", "Robotics", "Biotech"],
  },
  {
    icon: Code,
    title: "Tech Bootcamps",
    description: "Intensive skills training in emerging technologies.",
    tags: ["Web Dev", "Cloud", "Blockchain"],
  },
  {
    icon: Briefcase,
    title: "Executive Programs",
    description: "Professional development for industry leaders.",
    tags: ["Management", "Digital Transform", "Innovation"],
  },
]

export default function Programs() {
  const { isInView, ref } = useInView()

  return (
    <section id="programs" ref={ref} className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Our <span className="gradient-text">Programs</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Diverse learning paths designed to shape tomorrow's leaders and innovators.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => {
            const Icon = program.icon
            return (
              <div
                key={index}
                className={`p-8 rounded-2xl glass-effect hover:border-primary/50 border border-border/20 hover:shadow-lg hover:shadow-primary/20 transition-smooth transform group ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: `${index * 0.1}s`,
                }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent p-3 mb-4 flex items-center justify-center group-hover:scale-110 transition-smooth">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{program.title}</h3>
                <p className="text-foreground/60 mb-6">{program.description}</p>
                <div className="flex flex-wrap gap-2">
                  {program.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-muted/50 text-primary hover:bg-primary/20 transition-smooth"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
