import React from 'react'
import { useToast } from '../useToast'

export const TestComponent = () => {
    const { addToast, toasts } = useToast()

    return (
        <div>
            <button onClick={() => addToast({ message: 'Success', type: 'success' })}>
                Add Toast
            </button>

            <div data-testid="toasts">
                {toasts.map(t => (
                    <div
                        key={t.id}
                        className={`toast toast-${t.type}`}
                        data-createdat={t.createdAt}
                    >
                        {t.message}
                    </div>
                ))}
            </div>
        </div>
    )
}
