"use client"

import { useEffect, useRef } from "react"

interface Star {
  x: number
  y: number
  radius: number
  opacity: number
  vx: number
  vy: number
  twinkleDuration: number
  pulseDelay: number
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Initialize stars
    const stars: Star[] = []
    const starCount = Math.min(200, Math.floor((canvas.width * canvas.height) / 5000))

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        opacity: Math.random() * 0.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        twinkleDuration: Math.random() * 3 + 2,
        pulseDelay: Math.random() * Math.PI * 2,
      })
    }

    let animationFrameId: number
    let time = 0

    const animate = () => {
      // Clear canvas with fade effect
      ctx.fillStyle = "rgba(8, 8, 20, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw and update stars
      stars.forEach((star, index) => {
        // Update position
        star.x += star.vx
        star.y += star.vy

        // Wrap around edges
        if (star.x < 0) star.x = canvas.width
        if (star.x > canvas.width) star.x = 0
        if (star.y < 0) star.y = canvas.height
        if (star.y > canvas.height) star.y = 0

        // Calculate twinkle effect
        const twinklePhase = ((time / 1000) % star.twinkleDuration) / star.twinkleDuration
        const twinkle = Math.sin(twinklePhase * Math.PI * 2) * 0.3 + 0.7

        // Calculate pulse effect
        const pulsePhase = (time / 3000) * Math.PI * 2 + star.pulseDelay
        const pulse = Math.sin(pulsePhase) * 0.2 + 1

        // Draw star glow
        const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.radius * 3)
        gradient.addColorStop(0, `rgba(132, 83, 255, ${star.opacity * twinkle * 0.6})`)
        gradient.addColorStop(1, "rgba(132, 83, 255, 0)")
        ctx.fillStyle = gradient
        ctx.fillRect(star.x - star.radius * 3, star.y - star.radius * 3, star.radius * 6, star.radius * 6)

        // Draw star core
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * twinkle * pulse})`
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius * pulse, 0, Math.PI * 2)
        ctx.fill()
      })

      time += 16
      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(132, 83, 255, 0.1), rgba(8, 8, 20, 1))" }}
    />
  )
}
