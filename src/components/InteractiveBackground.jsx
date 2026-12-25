import { useEffect, useRef } from 'react'

const STORAGE_FALLBACK_PALETTE = {
  particle: '96, 165, 250',
  particleAlt: '129, 140, 248',
  link: '96, 165, 250',
  glow1: 'rgba(59, 130, 246, 0.16)',
  glow2: 'rgba(99, 102, 241, 0.12)',
  particleAlpha: 0.52,
  linkAlpha: 0.18,
}

function readPalette() {
  const styles = getComputedStyle(document.documentElement)
  const get = (name, fallback) => styles.getPropertyValue(name).trim() || fallback
  const parseNum = (name, fallback) => {
    const val = Number.parseFloat(get(name, String(fallback)))
    return Number.isFinite(val) ? val : fallback
  }

  return {
    particle: get('--bg-particle', STORAGE_FALLBACK_PALETTE.particle),
    particleAlt: get('--bg-particle-alt', STORAGE_FALLBACK_PALETTE.particleAlt),
    link: get('--bg-link', STORAGE_FALLBACK_PALETTE.link),
    glow1: get('--bg-glow-1', STORAGE_FALLBACK_PALETTE.glow1),
    glow2: get('--bg-glow-2', STORAGE_FALLBACK_PALETTE.glow2),
    particleAlpha: parseNum('--bg-particle-alpha', STORAGE_FALLBACK_PALETTE.particleAlpha),
    linkAlpha: parseNum('--bg-link-alpha', STORAGE_FALLBACK_PALETTE.linkAlpha),
  }
}

function createParticles(width, height) {
  const area = width * height
  const target = Math.round(area / 21000)
  const count = Math.max(24, Math.min(72, target))

  return Array.from({ length: count }, (_, index) => {
    const angle = Math.random() * Math.PI * 2
    const speed = 0.12 + Math.random() * 0.24
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      baseSpeed: speed,
      radius: 1.2 + Math.random() * 1.9,
      alt: index % 3 === 0,
      phase: Math.random() * Math.PI * 2,
    }
  })
}

function InteractiveBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return undefined

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let prefersReduced = motionQuery.matches
    let isHidden = document.hidden
    let rafId = 0
    let lastTime = 0
    let width = 0
    let height = 0
    let palette = readPalette()
    let particles = []
    let pulses = []

    const pointer = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      strength: 0,
      active: false,
    }

    const resize = () => {
      const nextWidth = window.innerWidth
      const nextHeight = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      width = nextWidth
      height = nextHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (!particles.length) {
        particles = createParticles(width, height)
      } else {
        const nextCount = createParticles(width, height).length
        for (const p of particles) {
          p.x = Math.min(Math.max(p.x, 0), width)
          p.y = Math.min(Math.max(p.y, 0), height)
        }
        if (Math.abs(particles.length - nextCount) > 8) {
          particles = createParticles(width, height)
        }
      }

      if (!pointer.active) {
        pointer.x = width * 0.5
        pointer.y = height * 0.35
        pointer.targetX = pointer.x
        pointer.targetY = pointer.y
      }
    }

    const drawAmbientGlows = (timeSec, staticFrame) => {
      const drift1X = staticFrame ? 0 : Math.sin(timeSec * 0.18) * width * 0.06
      const drift1Y = staticFrame ? 0 : Math.cos(timeSec * 0.14) * height * 0.05
      const drift2X = staticFrame ? 0 : Math.cos(timeSec * 0.16) * width * 0.05
      const drift2Y = staticFrame ? 0 : Math.sin(timeSec * 0.12) * height * 0.06

      const maxDim = Math.max(width, height)

      const g1x = width * 0.18 + drift1X
      const g1y = height * 0.18 + drift1Y
      const g1r = Math.max(260, maxDim * 0.48)
      const grad1 = ctx.createRadialGradient(g1x, g1y, 0, g1x, g1y, g1r)
      grad1.addColorStop(0, palette.glow1)
      grad1.addColorStop(1, 'transparent')
      ctx.fillStyle = grad1
      ctx.fillRect(0, 0, width, height)

      const g2x = width * 0.84 + drift2X
      const g2y = height * 0.78 + drift2Y
      const g2r = Math.max(240, maxDim * 0.44)
      const grad2 = ctx.createRadialGradient(g2x, g2y, 0, g2x, g2y, g2r)
      grad2.addColorStop(0, palette.glow2)
      grad2.addColorStop(1, 'transparent')
      ctx.fillStyle = grad2
      ctx.fillRect(0, 0, width, height)

      if (!staticFrame && pointer.strength > 0.01) {
        const pr = Math.max(180, Math.min(340, maxDim * 0.28))
        const gradP = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, pr)
        gradP.addColorStop(0, `rgba(${palette.particle}, ${(0.18 * pointer.strength).toFixed(3)})`)
        gradP.addColorStop(0.5, `rgba(${palette.particleAlt}, ${(0.06 * pointer.strength).toFixed(3)})`)
        gradP.addColorStop(1, 'transparent')
        ctx.fillStyle = gradP
        ctx.fillRect(0, 0, width, height)
      }
    }

    const drawScene = (timeSec, dt, staticFrame) => {
      ctx.clearRect(0, 0, width, height)
      drawAmbientGlows(timeSec, staticFrame)

      const isCompact = width < 640
      const linkDist = isCompact ? 105 : 135
      const linkDistSq = linkDist * linkDist
      const interactRadius = isCompact ? 135 : 180
      const interactRadiusSq = interactRadius * interactRadius

      if (!staticFrame) {
        const lerp = 1 - Math.exp(-dt * 9)
        pointer.x += (pointer.targetX - pointer.x) * lerp
        pointer.y += (pointer.targetY - pointer.y) * lerp
        const targetStrength = pointer.active ? 1 : 0
        pointer.strength += (targetStrength - pointer.strength) * (1 - Math.exp(-dt * 4.5))
      }

      // Update particles and draw tap/click ripples
      for (const p of particles) {
        if (!staticFrame) {
          const step = dt * 60
          p.x += p.vx * step
          p.y += p.vy * step

          if (pointer.strength > 0.04) {
            const dx = pointer.x - p.x
            const dy = pointer.y - p.y
            const distSq = dx * dx + dy * dy
            if (distSq > 1 && distSq < interactRadiusSq) {
              const dist = Math.sqrt(distSq)
              const force = (1 - dist / interactRadius) * 0.045 * pointer.strength * step
              const nx = dx / dist
              const ny = dy / dist
              // Soft magnetic pull with a subtle tangential swirl
              p.vx += (nx * 0.72 - ny * 0.28) * force
              p.vy += (ny * 0.72 + nx * 0.28) * force
            }
          }

          // Gently relax speed back to ambient drift
          const speed = Math.hypot(p.vx, p.vy)
          const maxSpeed = p.baseSpeed * 3.4
          if (speed > maxSpeed) {
            p.vx = (p.vx / speed) * maxSpeed
            p.vy = (p.vy / speed) * maxSpeed
          } else if (speed > p.baseSpeed) {
            const damp = Math.pow(0.985, step)
            p.vx *= damp
            p.vy *= damp
          }

          const margin = 16
          if (p.x < -margin) p.x = width + margin
          else if (p.x > width + margin) p.x = -margin
          if (p.y < -margin) p.y = height + margin
          else if (p.y > height + margin) p.y = -margin
        }
      }

      // Connecting lines between nearby nodes
      ctx.lineWidth = 1
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy
          if (distSq < linkDistSq) {
            const ratio = 1 - Math.sqrt(distSq) / linkDist
            const alpha = ratio * ratio * palette.linkAlpha
            if (alpha > 0.008) {
              ctx.strokeStyle = `rgba(${palette.link}, ${alpha.toFixed(3)})`
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.stroke()
            }
          }
        }

        // Subtle lines linking pointer/finger to nearby nodes
        if (!staticFrame && pointer.strength > 0.05) {
          const dx = pointer.x - a.x
          const dy = pointer.y - a.y
          const distSq = dx * dx + dy * dy
          if (distSq < interactRadiusSq) {
            const ratio = 1 - Math.sqrt(distSq) / interactRadius
            const alpha = ratio * palette.linkAlpha * 1.65 * pointer.strength
            if (alpha > 0.01) {
              ctx.strokeStyle = `rgba(${palette.particle}, ${alpha.toFixed(3)})`
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(pointer.x, pointer.y)
              ctx.stroke()
            }
          }
        }
      }

      // Expanding ripple rings on tap/click
      if (!staticFrame && pulses.length) {
        const nextPulses = []
        for (const pulse of pulses) {
          pulse.radius += dt * 190
          pulse.alpha -= dt * 1.1
          if (pulse.alpha > 0.01) {
            ctx.strokeStyle = `rgba(${palette.particle}, ${(pulse.alpha * 0.28).toFixed(3)})`
            ctx.lineWidth = 1.25
            ctx.beginPath()
            ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2)
            ctx.stroke()
            nextPulses.push(pulse)
          }
        }
        pulses = nextPulses
      }

      // Draw particles
      for (const p of particles) {
        const twinkle = staticFrame ? 1 : 0.84 + Math.sin(timeSec * 1.15 + p.phase) * 0.16
        const alpha = palette.particleAlpha * twinkle
        const color = p.alt ? palette.particleAlt : palette.particle
        ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const renderStatic = () => {
      stopLoop()
      drawScene(0, 0, true)
    }

    const tick = (now) => {
      rafId = 0
      if (prefersReduced || isHidden) return

      if (!lastTime) lastTime = now
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      drawScene(now / 1000, dt, false)
      rafId = window.requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (prefersReduced) {
        renderStatic()
        return
      }
      if (isHidden || rafId) return
      lastTime = 0
      rafId = window.requestAnimationFrame(tick)
    }

    const setPointerTarget = (x, y) => {
      if (!pointer.active) {
        pointer.x = x
        pointer.y = y
      }
      pointer.targetX = x
      pointer.targetY = y
      pointer.active = true
    }

    const spawnPulse = (x, y) => {
      if (prefersReduced || isHidden) return
      pulses.push({ x, y, radius: 6, alpha: 1 })
      if (pulses.length > 4) pulses.shift()
    }

    const handlePointerMove = (event) => {
      setPointerTarget(event.clientX, event.clientY)
    }

    const handlePointerDown = (event) => {
      setPointerTarget(event.clientX, event.clientY)
      spawnPulse(event.clientX, event.clientY)
    }

    const handlePointerRelease = (event) => {
      if (event.pointerType === 'touch') {
        pointer.active = false
      }
    }

    const handleTouchMove = (event) => {
      const touch = event.touches[0]
      if (!touch) return
      setPointerTarget(touch.clientX, touch.clientY)
    }

    const handleTouchStart = (event) => {
      const touch = event.touches[0]
      if (!touch) return
      setPointerTarget(touch.clientX, touch.clientY)
    }

    const handleTouchEnd = () => {
      pointer.active = false
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    const handleVisibilityChange = () => {
      isHidden = document.hidden
      if (isHidden) {
        stopLoop()
      } else {
        startLoop()
      }
    }

    const handleMotionChange = (event) => {
      prefersReduced = event.matches
      if (prefersReduced) {
        pulses = []
        pointer.active = false
        pointer.strength = 0
        renderStatic()
      } else {
        startLoop()
      }
    }

    const handleResize = () => {
      resize()
      if (prefersReduced) renderStatic()
    }

    const themeObserver = new MutationObserver(() => {
      palette = readPalette()
      if (prefersReduced || isHidden) {
        renderStatic()
      }
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    resize()
    startLoop()

    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerup', handlePointerRelease, { passive: true })
    window.addEventListener('pointercancel', handlePointerLeave, { passive: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true })
    window.addEventListener('blur', handlePointerLeave)
    document.documentElement.addEventListener('mouseleave', handlePointerLeave)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', handleMotionChange)
    } else if (motionQuery.addListener) {
      motionQuery.addListener(handleMotionChange)
    }

    return () => {
      stopLoop()
      themeObserver.disconnect()
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerRelease)
      window.removeEventListener('pointercancel', handlePointerLeave)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('touchcancel', handleTouchEnd)
      window.removeEventListener('blur', handlePointerLeave)
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', handleMotionChange)
      } else if (motionQuery.removeListener) {
        motionQuery.removeListener(handleMotionChange)
      }
    }
  }, [])

  return <canvas ref={canvasRef} className="interactive-bg" aria-hidden="true" />
}

export default InteractiveBackground
