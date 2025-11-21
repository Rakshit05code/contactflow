"use client"

import { useInView } from "@/hooks/use-in-view"
import CountUp from "@/components/count-up"

const stats = [
  { label: "Years of Excellence", value: 65, suffix: "+" },
  { label: "Active Researchers", value: 2000, suffix: "+" },
  { label: "Current Students", value: 15000, suffix: "+" },
  { label: "Global Alumni Network", value: 120, suffix: "K+" },
]

export default function Stats() {
  const { isInView, ref } = useInView()

  return (
    <section ref={ref} className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`p-8 rounded-2xl glass-effect text-center transform transition-smooth ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: `${index * 0.1}s`,
              }}
            >
              <div className="text-4xl sm:text-5xl font-bold gradient-text mb-2">
                {isInView ? <CountUp end={stat.value} suffix={stat.suffix} /> : "0"}
              </div>
              <p className="text-sm text-foreground/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
