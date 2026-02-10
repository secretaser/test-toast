import React, {
    useCallback,
    useMemo,
    useState,
    type ReactNode,
} from 'react'
import type { Toast, ToastInput } from '../types/types'
import { ToastItem } from '../components/ToastItem'
import { ToastContext } from './useToast'

const DEFAULT_DURATION = 3000

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<Toast[]>([])


    const addToast = useCallback((toast: ToastInput) => {
        setToasts(prev => {
            const existing = prev.find(
                t => t.type === toast.type && t.message === toast.message
            )

            if (existing) {
                console.log('found existing')

                return prev.map(t =>
                    t.id === existing.id
                        ? {
                            ...t,
                            duration: toast.duration ?? t.duration ?? DEFAULT_DURATION,
                            createdAt: Date.now(),
                        }
                        : t
                )
            }

            return [
                ...prev,
                {
                    id: Date.now().toString(),
                    message: toast.message,
                    type: toast.type,
                    duration: toast.duration ?? DEFAULT_DURATION,
                    createdAt: Date.now(),
                },
            ]
        })
    }, [])

    const removeToast = useCallback((id: string) => {
        setToasts(prev => prev.filter(t => t.id !== id))
    }, [])

    const value = useMemo(() => ({ toasts, addToast, removeToast }), [toasts, addToast, removeToast])

    return (
        <ToastContext.Provider value={value}>
            {children}

            <div className="toast-list">
                {toasts.map(toast => (
                    <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
                ))}
            </div>
        </ToastContext.Provider>
    )
}

