export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
  createdAt: number;
}

export interface ToastContextValue {
    toasts: Toast[];
    addToast: (toast: Omit<Toast, 'id' | 'createdAt'>) => void;
    removeToast: (id: string) => void;
}

export interface ToastInput {
    message: string;
    type: Toast['type'];
    duration?: number;
}