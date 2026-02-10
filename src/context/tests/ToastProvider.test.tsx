import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TestComponent } from './TestComponent'
import { ToastProvider } from '../ToastContext'
import { within } from '@testing-library/react'

describe('ToastProvider / useToast', () => {

    it('adds toast', async () => {
        const user = userEvent.setup()

        render(
            <ToastProvider>
                <TestComponent />
            </ToastProvider>
        )

        await user.click(screen.getByText('Add Toast'))

        const container = screen.getByTestId('toasts')

        const toast = within(container).getByText('Success')
        expect(toast).toBeInTheDocument()
        expect(container.children).toHaveLength(1)
    })

    it('doesnt add duplicate toast and updates creatioin time', async () => {
        const user = userEvent.setup()

        render(
            <ToastProvider>
                <TestComponent />
            </ToastProvider>
        )

        const container = screen.getByTestId('toasts')

        await user.click(screen.getByText('Add Toast'))
        const firstToast = within(container).getByText('Success')
        const firstCreatedAt = Number(firstToast.getAttribute('data-createdat'))

        await new Promise(r => setTimeout(r, 1))

        await user.click(screen.getByText('Add Toast'))

        const toasts = within(container).getAllByText('Success')
        expect(toasts).toHaveLength(1)

        const newCreatedAt = Number(toasts[0].getAttribute('data-createdat'))
        expect(newCreatedAt).toBeGreaterThan(firstCreatedAt)
    })
})
