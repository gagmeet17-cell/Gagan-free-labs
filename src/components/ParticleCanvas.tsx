import { useEffect, useRef } from 'react'

export default function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let raf: number
    let w = 0, h = 0
    const mouse = { x: -999, y: -999 }

    class Particle {
      x = 0; y = 0; vx = 0; vy = 0; r = 0; life = 0; maxLife = 0; hue = 0
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * w; this.y = Math.random() * h
        this.vx = (Math.random() - 0.5) * 0.4; this.vy = (Math.random() - 0.5) * 0.4
        this.r = Math.random() * 1.5 + 0.5; this.life = Math.random()
        this.maxLife = 0.6 + Math.random() * 0.4; this.hue = Math.random() > 0.5 ? 195 : 270
      }
      update() {
        this.x += this.vx; this.y += this.vy; this.life += 0.003
        const dx = this.x - mouse.x, dy = this.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 100) { this.vx += (dx / dist) * 0.15; this.vy += (dy / dist) * 0.15 }
        this.vx *= 0.99; this.vy *= 0.99
        if (this.x < 0 || this.x > w || this.y < 0 || this.y > h || this.life > this.maxLife) this.reset()
      }
      draw() {
        const alpha = Math.sin((this.life / this.maxLife) * Math.PI) * 0.7
        ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${this.hue},100%,70%,${alpha})`; ctx.fill()
      }
    }

    const resize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight }
    let particles: Particle[] = []

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 90) {
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(0,229,255,${(1 - d / 90) * 0.12})`; ctx.lineWidth = 0.5; ctx.stroke()
          }
        }
      }
    }

    const loop = () => {
      ctx.clearRect(0, 0, w, h)
      const g1 = ctx.createRadialGradient(w * 0.3, h * 0.5, 0, w * 0.3, h * 0.5, w * 0.4)
      g1.addColorStop(0, 'rgba(0,180,255,0.04)'); g1.addColorStop(1, 'transparent')
      ctx.fillStyle = g1; ctx.fillRect(0, 0, w, h)
      drawConnections(); particles.forEach(p => { p.update(); p.draw() })
      raf = requestAnimationFrame(loop)
    }

    const onMouse = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top
    }

    window.addEventListener('resize', resize)
    canvas.addEventListener('mousemove', onMouse)
    resize()
    particles = Array.from({ length: 100 }, () => new Particle())
    loop()

    return () => {
      cancelAnimationFrame(raf)
      canvas.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} id="hero-canvas" style={{ width: '100%', height: '100%' }} />
}
