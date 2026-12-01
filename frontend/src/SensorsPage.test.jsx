// @vitest-environment jsdom

import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import SensorsPage from './SensorsPage.jsx'

vi.mock('./hooks/useQuery.js', () => ({
    useQuery: () => ({
        data: [{ id: 'sensor-1', name: 'Weather Station', type: 'ATMOSPHERIC_PRESSURE' }],
        error: null,
    }),
}))

afterEach(cleanup)

it('shows the sensor name and type in the table', () => {
    render(<SensorsPage />)

    const table = within(screen.getByRole('table', { name: 'Sensors' }))

    expect(table.getByRole('cell', { name: 'Weather Station' })).toBeTruthy()
    expect(table.getByRole('cell', { name: 'Atmospheric pressure' })).toBeTruthy()
})