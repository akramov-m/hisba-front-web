import type { MaybeRefOrGetter } from 'vue'
import { AI_TYPEWRITER_MAX_DURATION_MS, AI_TYPEWRITER_MIN_CHARS_PER_SECOND } from '~/constants/common/ai-chat'

export function useTypewriter(total: MaybeRefOrGetter<number>, enabled: MaybeRefOrGetter<boolean>, onDone: () => void) {
  const shown = ref(toValue(enabled) ? 0 : toValue(total))
  let frame: number | null = null
  let startedAt = 0
  let startedFrom = 0

  const typing = computed(() => shown.value < toValue(total))

  function stop() {
    if (frame !== null) {
      cancelAnimationFrame(frame)
      frame = null
    }
  }

  function finish() {
    stop()
    shown.value = toValue(total)
    onDone()
  }

  function step(now: number) {
    const target = toValue(total)
    const charsPerSecond = Math.max(AI_TYPEWRITER_MIN_CHARS_PER_SECOND, (target * 1000) / AI_TYPEWRITER_MAX_DURATION_MS)
    shown.value = Math.min(target, startedFrom + Math.floor(((now - startedAt) / 1000) * charsPerSecond))
    if (shown.value >= target) {
      finish()
      return
    }
    frame = requestAnimationFrame(step)
  }

  function start() {
    if (!import.meta.client || frame !== null || !typing.value) {
      return
    }
    if (prefersReducedMotion()) {
      finish()
      return
    }
    startedAt = performance.now()
    startedFrom = shown.value
    frame = requestAnimationFrame(step)
  }

  watch(() => [toValue(total), toValue(enabled)] as const, ([value, active]) => {
    if (!active) {
      stop()
      shown.value = value
      return
    }
    start()
  }, { immediate: true })

  onBeforeUnmount(stop)

  return { shown, typing, finish }
}
