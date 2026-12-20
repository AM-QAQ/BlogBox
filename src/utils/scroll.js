// Only interpolate vertical wheel steps. Keep the document as the scroll container
// so sticky elements, touch inertia and browser history keep their native behavior.
export function setupWheelScroll(router) {
  const enabled = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)')
  let frame = 0, position, target, lastTime

  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
  }

  function advance(now) {
    frame = 0
    // A scrollbar drag, anchor or other external scroll takes priority.
    if (Math.abs(scrollY - position) > 1) return
    const fraction = 1 - Math.exp(-Math.max(0, now - lastTime) / 66)
    lastTime = now
    position += (target - position) * fraction
    if (Math.abs(target - position) < 0.6) position = target
    window.scrollTo(scrollX, position)
    if (position !== target) frame = requestAnimationFrame(advance)
  }

  function wheel(event) {
    if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
    if (event.target.closest('input, textarea, select, [contenteditable]')) return
    const inner = event.target.closest('.profile-index, .toc, pre, table')
    if (inner && inner.scrollHeight > inner.clientHeight) return

    const step = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1
    const delta = event.deltaY * step
    // Small, continuous trackpad deltas already include device inertia.
    if (Math.abs(delta) < 32) return stop()
    if (!frame || Math.sign(target - position) !== Math.sign(delta)) {
      position = target = scrollY
      lastTime = performance.now() - 8
    }
    const end = document.documentElement.scrollHeight - innerHeight
    target = Math.max(0, Math.min(end, target + delta))
    if (target === position) return stop()
    event.preventDefault()
    if (!frame) frame = requestAnimationFrame(advance)
  }

  function configure() {
    stop()
    if (enabled.matches) window.addEventListener('wheel', wheel, { passive: false })
    else window.removeEventListener('wheel', wheel)
  }
  configure()
  enabled.addEventListener('change', configure)
  const removeGuard = router.afterEach(stop)
  window.addEventListener('pointerdown', stop, true)
  window.addEventListener('keydown', stop, true)
  return () => {
    stop()
    removeGuard()
    enabled.removeEventListener('change', configure)
    window.removeEventListener('wheel', wheel)
    window.removeEventListener('pointerdown', stop, true)
    window.removeEventListener('keydown', stop, true)
  }
}
