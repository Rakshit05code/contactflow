"use client"

import { useInView } from "@/hooks/use-in-view"
import { Zap, Users, Globe, Brain, Award, Building2 } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "World-Class Education",
    description: "Cutting-edge curriculum designed to prepare leaders for global challenges.",
  },
  {
    icon: Zap,
    title: "Innovation Hub",
    description: "State-of-the-art research facilities and labs for groundbreaking discoveries.",
  },
  {
    icon: Users,
    title: "Global Community",
    description: "Connect with diverse students and faculty from around the world.",
  },
  {
    icon: Award,
    title: "Excellence Recognized",
    description: "Consistently ranked among Asia's top technical institutions.",
  },
  {
    icon: Globe,
    title: "Industry Partnerships",
    description: "Strong collaborations with leading global tech companies.",
  },
  {
    icon: Building2,
    title: "Campus Infrastructure",
    description: "Modern facilities spanning 600+ acres of lush green campus.",
  },
]

export default function Features() {
  const { isInView, ref } = useInView()

  return (
    <section id="features" ref={ref} className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Why Choose <span className="gradient-text">IIT Bombay?</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Experience excellence through our comprehensive programs and world-class facilities.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className={`p-8 rounded-2xl glass-effect hover:bg-muted/30 transition-smooth hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transform ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: `${index * 0.1}s`,
                }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent p-3 mb-4 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
                <p className="text-foreground/60">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
