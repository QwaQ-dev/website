import { useCallback, useEffect, useRef } from 'react'

/** Owns a cancellable sequence of browser timers and guarantees cleanup on unmount. */
export function useTimerSequence() {
	const timers = useRef<number[]>([])
	const clear = useCallback(() => {
		timers.current.forEach(window.clearTimeout)
		timers.current = []
	}, [])
	const schedule = useCallback((delay: number, callback: () => void) => {
		const timer = window.setTimeout(callback, delay)
		timers.current.push(timer)
		return timer
	}, [])
	useEffect(() => clear, [clear])
	return { schedule, clear }
}
