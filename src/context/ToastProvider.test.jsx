import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ToastProvider from './ToastProvider'
import useToast from './useToast'

const wrapper = ({ children }) => <ToastProvider>{children}</ToastProvider>

describe('ToastProvider', () => {
  it('adds a toast and exposes the queue', () => {
    const { result } = renderHook(() => useToast(), { wrapper })

    act(() => {
      result.current.addToast({
        message: 'Saved',
        variant: 'success',
        duration: 0,
      })
    })

    expect(result.current.toasts).toHaveLength(1)
    expect(result.current.toasts[0].message).toBe('Saved')
  })

  it('deduplicates by message and variant', () => {
    const { result } = renderHook(() => useToast(), { wrapper })

    act(() => {
      result.current.addToast({ message: 'Saved', variant: 'success', duration: 0 })
      result.current.addToast({ message: 'Saved', variant: 'success', duration: 0 })
    })

    expect(result.current.toasts).toHaveLength(1)
  })

  it('keeps different variants separate and removes by id', () => {
    const { result } = renderHook(() => useToast(), { wrapper })

    act(() => {
      result.current.addToast({ message: 'Saved', variant: 'success', duration: 0 })
      result.current.addToast({ message: 'Saved', variant: 'error', duration: 0 })
    })

    expect(result.current.toasts).toHaveLength(2)

    const id = result.current.toasts[0].id
    act(() => {
      result.current.removeToast(id)
    })

    expect(result.current.toasts).toHaveLength(1)
    expect(result.current.toasts[0].variant).toBe('error')
  })

  it('clears the whole queue', () => {
    const { result } = renderHook(() => useToast(), { wrapper })

    act(() => {
      result.current.addToast({ message: 'One', duration: 0 })
      result.current.addToast({ message: 'Two', duration: 0 })
      result.current.clearAllToasts()
    })

    expect(result.current.toasts).toHaveLength(0)
  })
})
