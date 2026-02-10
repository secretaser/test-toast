import React, { useCallback, useEffect, useState } from 'react'
import type { Toast } from '../types/types'
import { useHover } from '../hooks/useHover'
import { usePausableTimer } from '../hooks/usePausableTimer'

interface ToastItemProps {
    toast: Toast;
    onRemove: (id: string) => void;
}

export const ToastItem: React.FC<ToastItemProps> = ({ toast, onRemove }) => {
    const { id, message, type, duration = 3000, createdAt } = toast
    const [visible, setVisible] = useState(false)
    const [isHover, bindHover] = useHover()

    useEffect(() => {
        const frame = requestAnimationFrame(() => setVisible(true))
        return () => cancelAnimationFrame(frame)
    }, [])

    const handleRemove = useCallback(() => {
        setVisible(false)
        setTimeout(() => onRemove(id), 300)
    }, [id, onRemove])

    usePausableTimer(duration, handleRemove, isHover, createdAt)

    return (
        <div
            className={`toast toast-${type} 
                ${visible ? 'toast-entering' : 'toast-exiting'}`}
            {...bindHover}
        >
            <div className='message'>{message}</div>
            <button onClick={() => handleRemove()}>×</button>
        </div>
    )
}
