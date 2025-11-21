"use client"

import { Heart, Github, Linkedin, Twitter } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    "Quick Links": [
      { label: "About", href: "#" },
      { label: "Admissions", href: "#" },
      { label: "Academics", href: "#" },
      { label: "Research", href: "#" },
    ],
    Resources: [
      { label: "Library", href: "#" },
      { label: "Student Portal", href: "#" },
      { label: "Alumni", href: "#" },
      { label: "Career Services", href: "#" },
    ],
    Legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  }

  const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ]

  return (
    <footer className="relative border-t border-border/50 bg-muted/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-full md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">IIT</span>
              </div>
              <span className="text-lg font-bold gradient-text">IIT Bombay</span>
            </div>
            <p className="text-foreground/60 text-sm">Shaping the future of technology and innovation since 1958.</p>
            <div className="flex gap-4 pt-4">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className="w-10 h-10 rounded-lg glass-effect hover:bg-primary hover:text-white flex items-center justify-center transition-smooth"
                    aria-label={link.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <h4 className="font-semibold text-foreground">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-foreground/60 hover:text-primary transition-smooth text-sm">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-border/50 pt-8">
          {/* Bottom Section */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-foreground/60 text-sm text-center sm:text-left">
              © {currentYear} IIT Bombay. All rights reserved.
            </p>
            <p className="text-foreground/60 text-sm flex items-center gap-1">
              Crafted with <Heart className="w-4 h-4 text-red-500 fill-current" /> for excellence
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
