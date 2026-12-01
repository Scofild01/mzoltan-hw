// @vitest-environment jsdom

import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import AlertsPage from './AlertsPage.jsx'
import { fetchAlerts } from './api/monitoringApi.js'
import { useQuery } from './hooks/useQuery.js'

vi.mock('./hooks/useQuery.js', () => ({
    useQuery: vi.fn(),
}))

afterEach(() => {
    cleanup()
    vi.resetAllMocks()
})

it('shows the latest alert first and displays the sensor name', () => {
    const alerts = [
        {
            id: 1,
            sensorId: 'sensor-1',
            message: 'Alert 1',
            timestamp: '2026-11-26T14:00:00',
        },
        {
            id: 2,
            sensorId: 'sensor-1',
            message: 'Alert 2',
            timestamp: '2026-11-26T14:30:00',
        },
    ]

    useQuery.mockImplementation((load) => ({
        data: load === fetchAlerts
            ? alerts
            : [{ id: 'sensor-1', name: 'Alert 3' }],
        error: null,
    }))

    render(<AlertsPage />)

    const table = screen.getByRole('table')
    const [, firstAlertRow, secondAlertRow] = within(table).getAllByRole('row')

    expect(within(firstAlertRow).getByText('Alert 2')).toBeTruthy()
    expect(within(firstAlertRow).getByText('Alert 3')).toBeTruthy()
    expect(within(secondAlertRow).getByText('Alert 1')).toBeTruthy()
})