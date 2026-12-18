import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Céu estrelado em <canvas> (leve e rápido, inclusive no celular).
 * - Estrelas em 3D que cintilam e se afastam bem devagar.
 * - Poeira luminosa subindo suavemente.
 * - Modo "warp": a câmera atravessa a galáxia (usado na abertura).
 */
export default function Starfield({ warp = false }) {
  const canvasRef = useRef(null)
  const warpRef = useRef(warp)
  const reduce = useReducedMotion()

  useEffect(() => {
    warpRef.current = warp
  }, [warp])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let fov = 0
    let prevW = -1
    let stars = []
    let dust = []
    let raf = 0
    let speed = 0.00022
    let last = performance.now()

    // sprite de brilho suave (desenhar imagem é mais barato que shadowBlur)
    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = 64
    const sctx = sprite.getContext('2d')
    const grad = sctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    grad.addColorStop(0, 'rgba(247,240,255,1)')
    grad.addColorStop(0.25, 'rgba(241,184,212,0.55)')
    grad.addColorStop(1, 'rgba(185,160,232,0)')
    sctx.fillStyle = grad
    sctx.fillRect(0, 0, 64, 64)

    const tints = ['247,240,255', '247,240,255', '247,240,255', '185,160,232', '241,184,212']

    const newStar = (randomZ) => {
      const z = randomZ ? Math.random() * 0.95 + 0.05 : 1
      return {
        x: (Math.random() * 2 - 1) * (w / fov) * 1.1,
        y: (Math.random() * 2 - 1) * (h / fov) * 1.1,
        z,
        pz: z,
        tw: Math.random() * Math.PI * 2,
        tws: 0.6 + Math.random() * 1.8,
        tint: tints[(Math.random() * tints.length) | 0],
      }
    }
    const newDust = (randomY) => ({
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + 20,
      r: 4 + Math.random() * 10,
      vy: 4 + Math.random() * 10,
      sway: Math.random() * Math.PI * 2,
      a: 0.08 + Math.random() * 0.22,
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      w = window.innerWidth
      h = window.innerHeight
      fov = Math.max(w, h) * 0.5
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // no celular a barra de endereço muda a altura ao rolar: não recria o céu por isso
      const sameWidth = w === prevW && stars.length
      prevW = w
      if (sameWidth) {
        if (reduce) draw(0, 0)
        return
      }
      const count = Math.min(420, Math.max(160, Math.round((w * h) / 3200)))
      stars = Array.from({ length: count }, () => newStar(true))
      const dustCount = Math.min(28, Math.round((w * h) / 45000) + 8)
      dust = Array.from({ length: dustCount }, () => newDust(true))
      if (reduce) draw(0, 0)
    }

    const draw = (dt, t) => {
      ctx.clearRect(0, 0, w, h)
      const cx = w / 2
      const cy = h / 2
      const warping = warpRef.current && !reduce
      const target = warping ? 0.045 : 0.00022
      speed += (target - speed) * Math.min(1, dt * (warping ? 1.6 : 4.5))
      const streak = speed > 0.003

      ctx.lineCap = 'round'
      for (const s of stars) {
        s.pz = s.z
        if (!reduce) s.z -= speed * dt * 60
        if (s.z <= 0.02) {
          Object.assign(s, newStar(false))
          continue
        }
        const sx = cx + (s.x / s.z) * fov
        const sy = cy + (s.y / s.z) * fov
        if (sx < -50 || sx > w + 50 || sy < -50 || sy > h + 50) {
          Object.assign(s, newStar(false))
          continue
        }
        const depth = 1 - s.z
        const size = depth * 2.1 + 0.5
        const twinkle = reduce ? 0.8 : 0.55 + 0.45 * Math.sin(s.tw + t * 0.001 * s.tws)
        const alpha = Math.min(1, (0.4 + depth * 0.9) * twinkle)

        if (streak) {
          const px = cx + (s.x / s.pz) * fov
          const py = cy + (s.y / s.pz) * fov
          ctx.strokeStyle = `rgba(${s.tint},${alpha})`
          ctx.lineWidth = size
          ctx.beginPath()
          ctx.moveTo(px, py)
          ctx.lineTo(sx, sy)
          ctx.stroke()
        } else {
          ctx.fillStyle = `rgba(${s.tint},${alpha})`
          ctx.beginPath()
          ctx.arc(sx, sy, size, 0, Math.PI * 2)
          ctx.fill()
          if (size > 1.7) {
            ctx.globalAlpha = alpha * 0.5
            ctx.drawImage(sprite, sx - size * 5, sy - size * 5, size * 10, size * 10)
            ctx.globalAlpha = 1
          }
        }
      }

      // poeira luminosa
      for (const p of dust) {
        if (!reduce) {
          p.y -= p.vy * dt
          p.sway += dt * 0.6
        }
        const x = p.x + Math.sin(p.sway) * 14
        if (p.y < -30) Object.assign(p, newDust(false))
        ctx.globalAlpha = p.a * (warping ? 0.3 : 1)
        ctx.drawImage(sprite, x - p.r, p.y - p.r, p.r * 2, p.r * 2)
      }
      ctx.globalAlpha = 1
    }

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      draw(dt, now)
      raf = requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduce) {
        last = performance.now()
        raf = requestAnimationFrame(loop)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    if (!reduce) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduce])

  return <canvas ref={canvasRef} className="starfield-canvas" aria-hidden="true" />
}
