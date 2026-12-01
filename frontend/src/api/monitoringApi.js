import { request, requestList } from './client.js'

export function fetchSensors() {
    return requestList('/mock/sensors.json')
}

export function fetchAlerts() {
    return requestList('/mock/alerts.json')
}

export async function postReading(reading) {
    await request('/api/sensor-readings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reading),
    })
}