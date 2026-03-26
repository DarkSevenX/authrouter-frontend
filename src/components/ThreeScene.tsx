'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface ShapeConfig {
  size: number
  position: [number, number, number]
  color: number
  opacity: number
  speedX: number
  speedY: number
  speedZ: number
  driftX: number
  driftY: number
  driftPhase: number
}

const SHAPES: ShapeConfig[] = [
  { size: 0.9,  position: [ 3.2,  0.2, -1.5], color: 0x2dd4bf, opacity: 0.30, speedX: 0.25, speedY: 0.18, speedZ: 0.10, driftX: 0.4, driftY: 0.3, driftPhase: 0.0 },
  { size: 0.45, position: [-3.4,  1.3, -2.0], color: 0x818cf8, opacity: 0.35, speedX: 0.30, speedY: 0.22, speedZ: 0.15, driftX: 0.5, driftY: 0.4, driftPhase: 1.2 },
  { size: 0.30, position: [ 1.5, -2.6, -1.0], color: 0x2dd4bf, opacity: 0.25, speedX: 0.40, speedY: 0.30, speedZ: 0.20, driftX: 0.3, driftY: 0.5, driftPhase: 2.4 },
  { size: 0.55, position: [-1.8,  2.4, -2.5], color: 0x818cf8, opacity: 0.22, speedX: 0.20, speedY: 0.35, speedZ: 0.12, driftX: 0.6, driftY: 0.3, driftPhase: 0.8 },
  { size: 0.22, position: [ 4.0, -1.8, -1.0], color: 0x2dd4bf, opacity: 0.40, speedX: 0.50, speedY: 0.28, speedZ: 0.18, driftX: 0.2, driftY: 0.6, driftPhase: 3.5 },
  { size: 0.65, position: [-0.5, -3.0, -3.0], color: 0x818cf8, opacity: 0.18, speedX: 0.18, speedY: 0.40, speedZ: 0.25, driftX: 0.5, driftY: 0.2, driftPhase: 1.9 },
  { size: 0.35, position: [ 2.5,  2.8, -2.0], color: 0x2dd4bf, opacity: 0.28, speedX: 0.35, speedY: 0.20, speedZ: 0.30, driftX: 0.4, driftY: 0.4, driftPhase: 4.2 },
]

export default function ThreeScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(canvas.clientWidth, canvas.clientHeight)
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
    camera.position.set(0, 0, 6)

    // ── Build octahedra ────────────────────────────────────────────
    const meshes = SHAPES.map(cfg => {
      const geo = new THREE.OctahedronGeometry(cfg.size, 0)
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        wireframe: true,
        transparent: true,
        opacity: cfg.opacity,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(...cfg.position)
      scene.add(mesh)
      return { mesh, cfg }
    })

    // ── Mouse parallax ─────────────────────────────────────────────
    const mouse = { x: 0, y: 0 }
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth  - 0.5) * 2
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)

    // ── Resize ─────────────────────────────────────────────────────
    const handleResize = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    // ── Animation ──────────────────────────────────────────────────
    let rafId: number
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      meshes.forEach(({ mesh, cfg }) => {
        mesh.rotation.x = t * cfg.speedX
        mesh.rotation.y = t * cfg.speedY
        mesh.rotation.z = t * cfg.speedZ

        // Gentle floating drift
        mesh.position.y = cfg.position[1] + Math.sin(t * 0.5 + cfg.driftPhase) * cfg.driftY
        mesh.position.x = cfg.position[0] + Math.cos(t * 0.4 + cfg.driftPhase) * cfg.driftX
      })

      camera.position.x += (mouse.x * 0.3 - camera.position.x) * 0.04
      camera.position.y += (mouse.y * 0.25 - camera.position.y) * 0.04
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      meshes.forEach(({ mesh }) => {
        mesh.geometry.dispose()
        ;(mesh.material as THREE.MeshBasicMaterial).dispose()
      })
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  )
}
