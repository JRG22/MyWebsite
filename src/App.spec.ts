import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App.vue'

describe('CV template', () => {
  beforeEach(() => {
    localStorage.clear()
    HTMLDialogElement.prototype.showModal = function () { this.open = true }
    HTMLDialogElement.prototype.close = function () { this.open = false }
  })

  afterEach(() => vi.restoreAllMocks())

  it('renders the placeholder CV sections', () => {
    const wrapper = mount(App)
    expect(wrapper.get('h1').text()).toBe('Your Name')
    expect(wrapper.findAll('.entry')).toHaveLength(3)
    expect(wrapper.text()).toContain('Experience')
    expect(wrapper.text()).toContain('Education')
    expect(wrapper.text()).toContain('Skills')
    wrapper.unmount()
  })

  it('saves edits and restores them on a new mount', async () => {
    const wrapper = mount(App)
    await wrapper.get('.toolbar-actions button').trigger('click')
    expect(wrapper.get('dialog').attributes('open')).toBeDefined()
    await wrapper.get('input').setValue('Alex Example')
    await wrapper.get('form').trigger('submit')
    expect(wrapper.get('h1').text()).toBe('Alex Example')
    wrapper.unmount()
    const restored = mount(App)
    expect(restored.get('h1').text()).toBe('Alex Example')
    restored.unmount()
  })

  it('opens the browser print dialog', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {})
    const wrapper = mount(App)
    await wrapper.get('.button-primary').trigger('click')
    expect(print).toHaveBeenCalledOnce()
    wrapper.unmount()
  })
})
