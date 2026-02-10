import { useCallback, useEffect, useRef } from "react"

export const usePausableTimer = (duration: number, handleRemove: () => void, isHover: boolean, createdAt: number) => {
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const startTimeRef = useRef<number>(0)
    const remainingRef = useRef<number>(duration)
    const pausedRef = useRef<boolean>(false)

    const start = useCallback(() => {
            if (pausedRef.current) return
            startTimeRef.current = Date.now()
            timerRef.current = setTimeout(() => handleRemove(), remainingRef.current)
        }, [handleRemove])
    
        const clear = () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current)
                timerRef.current = null
            }
        }
    
        const pause = useCallback(() => {
            if (pausedRef.current) return
            pausedRef.current = true
            clear()
            remainingRef.current -= Date.now() - startTimeRef.current
        }, [])
    
        const resume = useCallback(() => {
            if (!pausedRef.current) return
            pausedRef.current = false
            start()
        }, [start])
    
        useEffect(() => {
            if (isHover) {
                pause()
            } else {
                resume()
            }
    
        }, [resume, pause, isHover])
    
        useEffect(() => {
            clear()
            remainingRef.current = duration
            pausedRef.current = false
            start()
    
            return clear
        }, [createdAt, duration, start])
}