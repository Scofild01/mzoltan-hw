import { useState } from 'react'
import { fetchSensors } from './api/monitoringApi.js'
import { useQuery } from './hooks/useQuery.js'
import { useSaveReading } from './hooks/useSaveReading.js'

export default function SensorReadingPage() {
    const { data: sensors, error: loadError } = useQuery(fetchSensors)
    const { save, submitting, result } = useSaveReading()
    const [validationError, setValidationError] = useState(null)

    async function submitReading(event) {
        event.preventDefault()

        if (submitting) return

        const form = event.currentTarget
        const data = new FormData(form)
        const sensorId = data.get('sensorId')
        const rawValue = data.get('value')
        const value = Number(rawValue)
        const timestamp = data.get('timestamp')

        if (
            !sensors?.some((sensor) => sensor.id === sensorId)
            || rawValue === null
            || rawValue === ''
            || !timestamp
        ) {
            setValidationError('Check the sensor, value and timestamp.')
            return
        }

        setValidationError(null)

        if (await save({ sensorId, value, timestamp })) {
            form.reset()
        }
    }

    return (
        <main>
            <a href="/sensors">Back to sensors</a>
            <h1>Add sensor reading</h1>

            {loadError && <p role="alert">Could not load sensors. {loadError}</p>}
            {!loadError && sensors === null && <p role="status">Loading sensors…</p>}
            {sensors?.length === 0 && <p>No sensors available.</p>}

            {sensors?.length > 0 && (
                <form onSubmit={submitReading}>
                    <fieldset disabled={submitting}>
                        <p>
                            <label>
                                Sensor{' '}
                                <select name="sensorId" defaultValue="" required>
                                    <option value="" disabled>Select a sensor</option>
                                    {sensors.map(({ id, name, type }) => (
                                        <option key={id} value={id}>
                                            {name} ({type})
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </p>

                        <p>
                            <label>
                                Value <input name="value" type="number" step="any" required />
                            </label>
                        </p>

                        <p>
                            <label>
                                Timestamp <input name="timestamp" type="datetime-local" required />
                            </label>
                        </p>

                        <button type="submit">
                            {submitting ? 'Saving…' : 'Save reading'}
                        </button>
                    </fieldset>
                </form>
            )}

            {validationError && <p role="alert">{validationError}</p>}

            {!validationError && result && (
                <p role={result.error ? 'alert' : 'status'}>{result.message}</p>
            )}
        </main>
    )
}