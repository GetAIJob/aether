/** Mutable pointer store: read inside useFrame, never triggers a React render. nx/ny are -1..1, y up. */
export const pointer = { nx: 0, ny: 0, speed: 0 }

let users = 0
const onMove = (e: PointerEvent) => {
  if (e.pointerType === 'touch') return
  const nx = (e.clientX / window.innerWidth) * 2 - 1
  const ny = 1 - (e.clientY / window.innerHeight) * 2
  // accumulated travel, drained by the scene: fast movement "kindles" the core
  pointer.speed = Math.min(1, pointer.speed + Math.hypot(nx - pointer.nx, ny - pointer.ny))
  pointer.nx = nx
  pointer.ny = ny
}

export function listenPointer() {
  if (users++ === 0) window.addEventListener('pointermove', onMove, { passive: true })
  return () => {
    if (--users === 0) window.removeEventListener('pointermove', onMove)
  }
}

/** 0..1 progress of the hero scrolling out, written by ScrollTrigger, read in useFrame. */
export const heroExit = { value: 0 }
