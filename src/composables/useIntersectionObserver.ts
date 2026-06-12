import { onBeforeUnmount, ref, watch, type Ref } from 'vue'

export interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  /** Stop observing once the target first becomes visible. */
  once?: boolean
}

/**
 * Track whether a referenced element is intersecting the viewport.
 * Pass a template ref; read the returned `isIntersecting` ref reactively.
 */
export function useIntersectionObserver(
  target: Ref<Element | null>,
  options: UseIntersectionObserverOptions = {},
) {
  const { once = false, ...observerInit } = options
  const isIntersecting = ref(false)
  let observer: IntersectionObserver | null = null

  function cleanup(): void {
    observer?.disconnect()
    observer = null
  }

  const stop = watch(
    target,
    (el) => {
      cleanup()
      if (!el || typeof IntersectionObserver === 'undefined') return
      observer = new IntersectionObserver((entries) => {
        const entry = entries[0]
        isIntersecting.value = entry.isIntersecting
        if (entry.isIntersecting && once) cleanup()
      }, observerInit)
      observer.observe(el)
    },
    { immediate: true, flush: 'post' },
  )

  onBeforeUnmount(() => {
    stop()
    cleanup()
  })

  return { isIntersecting }
}
