"use client"

import { useState, useEffect } from "react"
import Starfield from "@/components/starfield"
import Header from "@/components/header"
import Hero from "@/components/hero"
import AboutSection from "@/components/about-section"
import AcademicsSection from "@/components/academics-section"
import AdmissionsSection from "@/components/admissions-section"
import Features from "@/components/features"
import Stats from "@/components/stats"
import Programs from "@/components/programs"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <Starfield />

      {/* Content with relative positioning to layer above starfield */}
      <div className="relative z-10">
        <Header isScrolled={isScrolled} />
        <Hero />
        <AboutSection />
        <AcademicsSection />
        <AdmissionsSection />
        <Features />
        <Stats />
        <Programs />
        <ContactSection />
        <Footer />
      </div>
    </main>
  )
}
