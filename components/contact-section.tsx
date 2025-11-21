"use client"
import ContactForm from "@/components/contact-form"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Get in <span className="gradient-text">Touch</span>
              </h2>
              <p className="text-foreground/60 text-lg">
                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "admissions@iitb.ac.in",
                  href: "mailto:admissions@iitb.ac.in",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+91 (022) 2576 7000",
                  href: "tel:+912225767000",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "Bombay, Maharashtra, India",
                  href: "#",
                },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-start gap-4 p-4 rounded-xl glass-effect hover:bg-muted/30 transition-smooth group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/40 transition-smooth">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{item.label}</div>
                      <div className="text-foreground/60 text-sm group-hover:text-primary transition-smooth">
                        {item.value}
                      </div>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 rounded-2xl glass-effect border border-primary/20">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
