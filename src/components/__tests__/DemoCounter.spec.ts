import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'

import DemoCounter from '@/components/DemoCounter.vue'
import { useCounterStore } from '@/stores/counter'

function mountCounter() {
  return mount(DemoCounter, {
    global: {
      plugins: [createTestingPinia({ stubActions: false })],
    },
  })
}

describe('DemoCounter', () => {
  it('renders the initial count', () => {
    const wrapper = mountCounter()
    expect(wrapper.get('[data-testid="count"]').text()).toBe('0')
  })

  it('increments when the increment button is clicked', async () => {
    const wrapper = mountCounter()
    const store = useCounterStore()

    await wrapper.get('button').trigger('click')

    expect(store.count).toBe(1)
    expect(wrapper.get('[data-testid="count"]').text()).toBe('1')
  })
})
