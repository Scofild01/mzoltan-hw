import { afterEach, describe, expect, it, vi } from 'vitest'
import { postReading } from './monitoringApi.js'

const reading = {
    sensorId: '777d727e-6650-415f-85eb-9c9ca05f65c1',
    value: 23.45,
    timestamp: '2026-11-26T14:30:00',
}

afterEach(() => {
    vi.unstubAllGlobals()
})

describe('postReading', () => {
    it('sends the reading as JSON', async () => {
        const fetchMock = vi.fn().mockResolvedValue({ ok: true })
        vi.stubGlobal('fetch', fetchMock)

        await postReading(reading)

        expect(fetchMock).toHaveBeenCalledWith('/api/sensor-readings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(reading),
        })
    })

    it('rejects when the server returns an HTTP error', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: false,
            status: 400,
        }))

        await expect(postReading(reading)).rejects.toThrow('HTTP 400')
    })
})