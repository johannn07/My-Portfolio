import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { ToastProvider, useToast } from './Toast'

function Trigger() {
  const toast = useToast()
  return <button onClick={() => toast.show('Saved!')}>go</button>
}

describe('Toast', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('hides itself after 4 seconds', () => {
    render(<ToastProvider><Trigger /></ToastProvider>)
    fireEvent.click(screen.getByText('go'))
    expect(screen.getByText('Saved!')).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(4000))
    expect(screen.queryByText('Saved!')).not.toBeInTheDocument()
  })

  it('stays while hovered or focused, then hides 4 seconds after you leave', () => {
    render(<ToastProvider><Trigger /></ToastProvider>)
    fireEvent.click(screen.getByText('go'))
    const toast = screen.getByText('Saved!').parentElement!
    fireEvent.mouseEnter(toast)
    act(() => vi.advanceTimersByTime(10000))
    expect(screen.getByText('Saved!')).toBeInTheDocument()
    fireEvent.mouseLeave(toast)
    act(() => vi.advanceTimersByTime(3900))
    expect(screen.getByText('Saved!')).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(200))
    expect(screen.queryByText('Saved!')).not.toBeInTheDocument()

    fireEvent.click(screen.getByText('go'))
    fireEvent.focus(screen.getByRole('button', { name: 'Dismiss' }))
    act(() => vi.advanceTimersByTime(10000))
    expect(screen.getByText('Saved!')).toBeInTheDocument()
  })
})
