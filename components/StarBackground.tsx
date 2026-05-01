"use client"

import { useEffect, useRef } from "react"

type Star = {
  x: number
  y: number
  r: number
  baseOpacity: number
  opacity: number
  color: string
  vx: number
  vy: number
  twinkleFreq: number
  twinklePhase: number
  bright?: boolean
  twinkleAmp?: number
}

export default function StarBackground({ count = 150 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const starsRef = useRef<Star[]>([])

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext("2d")!

    let W = window.innerWidth
    let H = window.innerHeight

    const DPR = Math.max(1, window.devicePixelRatio || 1)

    const resize = () => {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = Math.floor(W * DPR)
      canvas.height = Math.floor(H * DPR)
      canvas.style.width = `${W}px`
      canvas.style.height = `${H}px`
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
    }

    const rand = (a: number, b: number) => a + Math.random() * (b - a)

    const initStars = () => {
      const isMobile = window.innerWidth < 768
      const mobileCount = count ? Math.floor(count / 2.5) : 60
      const N = Math.max(30, Math.min(200, isMobile ? mobileCount : (count || 150)))
      
      starsRef.current = Array.from({ length: N }).map(() => {
        const r = rand(isMobile ? 0.3 : 0.5, isMobile ? 1.0 : 1.5)
        const speed = 0.005 + (r / 2) * 0.015
        const angle = Math.random() * Math.PI * 2
        const bright = Math.random() < 0.15 
        const twinkleAmp = bright ? rand(1.5, 2.5) : rand(0.8, 1.5)
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          r,
          baseOpacity: rand(0.3, 0.9),
          opacity: 0,
          color: Math.random() > 0.8 ? "#a8d0ff" : "#ffffff",
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed * 0.5,
          twinkleFreq: rand(0.8, 2.5),
          twinklePhase: Math.random() * Math.PI * 2,
          bright,
          twinkleAmp,
        } as Star
      })
    }

    let last = performance.now()

    const draw = (t: number) => {
      const dt = Math.min(40, t - last)
      last = t

      ctx.clearRect(0, 0, W, H)
      ctx.fillStyle = "#000"
      ctx.fillRect(0, 0, W, H)

      const stars = starsRef.current

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]

        // gentle drift movement
        s.x += s.vx * dt
        s.y += s.vy * dt

        // wrap around canvas
        if (s.x < 0) s.x = W
        if (s.x > W) s.x = 0
        if (s.y < 0) s.y = H
        if (s.y > H) s.y = 0

        // beautiful twinkle effect
        const tw = Math.sin((t / 1000) * s.twinkleFreq + s.twinklePhase)
        const amp = s.twinkleAmp ?? 1
        // Create a sharper twinkle by exponentiating the sine wave slightly
        const mapped = Math.pow((tw + 1) / 2, 1.5) 
        s.opacity = Math.min(1.0, s.baseOpacity * (0.2 + mapped * amp))

        const drawX = s.x
        const drawY = s.y

        let rc = 255, gc = 255, bc = 255
        if (s.color === "#a8d0ff") {
          rc = 168; gc = 208; bc = 255
        }

        const coreAlpha = Math.min(1, s.opacity)
        const glowAlpha = Math.min(0.5, s.opacity * (s.bright ? 0.8 : 0.3))

        // Draw glow
        ctx.globalCompositeOperation = 'lighter'
        const glowRadius = s.bright ? s.r * 8 : s.r * 4
        const grd = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, glowRadius)
        grd.addColorStop(0, `rgba(${rc},${gc},${bc},${glowAlpha})`)
        grd.addColorStop(1, "transparent")
        ctx.fillStyle = grd
        ctx.fillRect(drawX - glowRadius, drawY - glowRadius, glowRadius * 2, glowRadius * 2)

        // Draw core
        ctx.beginPath()
        ctx.arc(drawX, drawY, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rc},${gc},${bc},${coreAlpha})`
        ctx.fill()
        ctx.globalCompositeOperation = 'source-over'
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    resize()
    initStars()
    window.addEventListener("resize", resize)

    rafRef.current = requestAnimationFrame(draw)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.removeEventListener("resize", resize)
    }
  }, [count])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 w-full h-full pointer-events-none"
      style={{ background: "#000" }}
      aria-hidden
    />
  )
}
