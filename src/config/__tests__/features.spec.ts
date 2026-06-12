import { describe, expect, it } from 'vitest'

import { features, isEnabled } from '@/config/features'

describe('feature flags', () => {
  it('exposes a typed flag object', () => {
    expect(typeof features.themeToggle).toBe('boolean')
    expect(typeof features.demoCounter).toBe('boolean')
    expect(typeof features.experimental).toBe('boolean')
  })

  it('isEnabled reads the flag value', () => {
    expect(isEnabled('demoCounter')).toBe(features.demoCounter)
    expect(isEnabled('experimental')).toBe(false)
  })
})
