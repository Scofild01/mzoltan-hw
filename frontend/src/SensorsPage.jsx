import DataState from './components/DataState.jsx'
import { fetchSensors } from './api/monitoringApi.js'
import { useQuery } from './hooks/useQuery.js'

const sensorTypeLabels = {
    TEMPERATURE: 'Temperature',
    HUMIDITY: 'Humidity',
    ATMOSPHERIC_PRESSURE: 'Atmospheric pressure',
}

export default function SensorsPage() {
    const { data: sensors, error } = useQuery(fetchSensors)

    return (
        <main className="page">
            <h1>Sensors</h1>
            <p className="muted">Showing sample sensor data.</p>

            <DataState
                data={sensors}
                error={error}
                loadingMessage="Loading sensors…"
                emptyMessage="No sensors found."
                errorMessage="Could not load sensors."
            />

            {sensors?.length > 0 && (
                <div className="table-wrap">
                    <table aria-label="Sensors">
                        <thead>
                        <tr>
                            <th scope="col">Name</th>
                            <th scope="col">Type</th>
                        </tr>
                        </thead>
                        <tbody>
                        {sensors.map(({ id, name, type }) => (
                            <tr key={id}>
                                <td>{name}</td>
                                <td>{sensorTypeLabels[type] ?? type}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </main>
    )
}