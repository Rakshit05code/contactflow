"use client"

import { CheckCircle, Calendar, AlertCircle, GraduationCap } from "lucide-react"

export default function AdmissionsSection() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 font-semibold text-sm mb-4">
            Admissions
          </span>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">Join Our Community</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Competitive admission processes designed to identify talented individuals committed to excellence.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* JEE Advanced */}
          <div className="group p-8 rounded-xl glass-effect border border-border/50 hover:border-purple-500/50 transition-smooth hover:bg-purple-500/5 animate-fade-in-up">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-foreground">B.Tech Admissions</h3>
            </div>
            <p className="text-foreground/70 mb-6">
              Admission through JEE Advanced - one of the world's toughest engineering entrance exams.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                Nationwide Entrance Test
              </li>
              <li className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                Merit-Based Selection
              </li>
              <li className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                4-Year Program
              </li>
            </ul>
          </div>

          {/* Postgraduate */}
          <div
            className="group p-8 rounded-xl glass-effect border border-border/50 hover:border-purple-500/50 transition-smooth hover:bg-purple-500/5 animate-fade-in-up"
            style={{ animationDelay: "100ms" }}
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Postgraduate Programs</h3>
            </div>
            <p className="text-foreground/70 mb-6">
              Advanced M.Tech, M.Sc and Ph.D programs for specialized research and higher education.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                Entrance Examinations
              </li>
              <li className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                Research Opportunities
              </li>
              <li className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                Specialization Focus
              </li>
            </ul>
          </div>

          {/* Important Info */}
          <div
            className="group p-8 rounded-xl glass-effect border border-border/50 hover:border-purple-500/50 transition-smooth hover:bg-purple-500/5 animate-fade-in-up"
            style={{ animationDelay: "200ms" }}
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Key Information</h3>
            </div>
            <p className="text-foreground/70 mb-6">
              Important details and resources for prospective students and applicants.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                Application Portal
              </li>
              <li className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                Merit Lists
              </li>
              <li className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                Counseling Details
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
