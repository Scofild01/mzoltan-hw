// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import SensorReadingPage from './SensorReadingPage.jsx'

vi.mock('./hooks/useQuery.js', () => ({
    useQuery: () => ({
        data: [{ id: 'sensor-1', name: 'Greenhouse North', type: 'TEMPERATURE' }],
        error: null,
    }),
}))

afterEach(cleanup)

it('shows the available sensor and the reading form', () => {
    render(<SensorReadingPage />)

    const sensor = screen.getByRole('option', { name: /Greenhouse North/ })

    expect(sensor.value).toBe('sensor-1')
    expect(screen.getByLabelText('Value')).toBeTruthy()
    expect(screen.getByLabelText('Timestamp')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Save reading' })).toBeTruthy()
})