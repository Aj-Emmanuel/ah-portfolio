import { useEffect, useRef } from 'react'

const ACCENT = [14, 165, 233]   // cyan --accent in RGB
const LINES  = 4                // number of chart series

function makeDataLine(width, height, index) {
  const points = []
  const segments = 12 + Math.floor(Math.random() * 6)
  const baseY = height * (0.25 + index * 0.18)
  const amplitude = height * (0.06 + Math.random() * 0.08)
  for (let i = 0; i <= segments; i++) {
    points.push({
      x: (i / segments) * width,
      y: baseY + (Math.random() - 0.5) * 2 * amplitude,
    })
  }
  return { points, speed: 0.18 + Math.random() * 0.22, offset: Math.random() * 1000, alpha: 0.12 + Math.random() * 0.1 }
}

export default function ChartBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let rafId, lines = [], w = 0, h = 0

    const resize = () => {
      w = canvas.width  = window.innerWidth
      h = canvas.height = window.innerHeight
      lines = Array.from({ length: LINES }, (_, i) => makeDataLine(w, h, i))
    }

    // draw a single smooth chart line, animating left-to-right reveal
    const drawLine = (line, t) => {
      const { points, speed, offset, alpha } = line
      const progress = ((t * speed + offset) % 2000) / 2000 // 0..1 loop
      const totalPts = points.length

      ctx.beginPath()
      ctx.strokeStyle = `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},${alpha})`
      ctx.lineWidth = 1.5
      ctx.lineJoin = 'round'
      ctx.lineCap  = 'round'

      let started = false
      for (let i = 0; i < totalPts - 1; i++) {
        const segStart = i / (totalPts - 1)
        const segEnd   = (i + 1) / (totalPts - 1)
        if (segStart > progress) break

        const p0 = points[i]
        const p1 = points[i + 1]

        if (!started) { ctx.moveTo(p0.x, p0.y); started = true }

        if (segEnd <= progress) {
          ctx.lineTo(p1.x, p1.y)
        } else {
          // partial last segment
          const frac = (progress - segStart) / (segEnd - segStart)
          ctx.lineTo(p0.x + (p1.x - p0.x) * frac, p0.y + (p1.y - p0.y) * frac)
        }
      }
      ctx.stroke()

      // dot at the current head
      const headIdx = Math.min(Math.floor(progress * (totalPts - 1)), totalPts - 2)
      const localFrac = (progress * (totalPts - 1)) - headIdx
      const hp = points[headIdx]
      const hn = points[headIdx + 1]
      const hx = hp.x + (hn.x - hp.x) * localFrac
      const hy = hp.y + (hn.y - hp.y) * localFrac

      ctx.beginPath()
      ctx.arc(hx, hy, 3, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},${alpha * 3})`
      ctx.fill()

      // glow dot
      ctx.beginPath()
      ctx.arc(hx, hy, 6, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},${alpha * 0.8})`
      ctx.fill()
    }

    // faint horizontal grid lines
    const drawGrid = () => {
      ctx.strokeStyle = `rgba(30,41,59,0.7)`
      ctx.lineWidth = 1
      const rows = 8
      for (let i = 1; i < rows; i++) {
        ctx.beginPath()
        ctx.moveTo(0, (i / rows) * h)
        ctx.lineTo(w, (i / rows) * h)
        ctx.stroke()
      }
      // faint vertical ticks
      const cols = 12
      for (let i = 1; i < cols; i++) {
        ctx.beginPath()
        ctx.moveTo((i / cols) * w, 0)
        ctx.lineTo((i / cols) * w, h)
        ctx.stroke()
      }
    }

    const render = (t) => {
      ctx.clearRect(0, 0, w, h)
      drawGrid()
      lines.forEach(line => drawLine(line, t))
      rafId = requestAnimationFrame(render)
    }

    resize()
    window.addEventListener('resize', resize)
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="chart-bg" aria-hidden="true" />
}
