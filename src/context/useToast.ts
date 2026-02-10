import { createContext, useContext } from "react"
import type { ToastContextValue } from "../types/types"

export const ToastContext = createContext<ToastContextValue | null>(null)

export const useToast = () => {
    const context = useContext(ToastContext)
    if (!context) throw new Error('useToast must be used within ToastProvider')
    return context
}