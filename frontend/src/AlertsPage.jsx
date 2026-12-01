import {
    fetchAlerts,
    fetchSensors,
    useLiveAlerts,
} from './api/monitoringApi.js'
import DataState from './components/DataState.jsx'
import { useQuery } from './hooks/useQuery.js'

const pollIntervalMs = 5000

export default function AlertsPage() {
    const { data: items, error } = useQuery(fetchAlerts, pollIntervalMs)
    const { data: sensors } = useQuery(fetchSensors)

    const alerts = items?.toSorted(
        (first, second) => Date.parse(second.timestamp) - Date.parse(first.timestamp),
    ) ?? null

    const sensorNames = new Map(
        (sensors ?? []).map(({ id, name }) => [id, name]),
    )

    return (
        <main className="page">
            <h1>Alerts</h1>
            {!useLiveAlerts && <p className="muted">Showing sample alert data.</p>}

            <DataState
                data={alerts}
                error={error}
                loadingMessage="Loading alerts…"
                emptyMessage="No alerts found."
                errorMessage="Could not refresh alerts. Retrying automatically."
            />

            {alerts?.length > 0 && (
                <div className="table-wrap">
                    <table aria-label="Alerts">
                        <thead>
                        <tr>
                            <th scope="col">Message</th>
                            <th scope="col">Sensor</th>
                            <th scope="col">Timestamp</th>
                        </tr>
                        </thead>
                        <tbody>
                        {alerts.map(({ id, message, sensorId, timestamp }) => (
                            <tr key={id}>
                                <td>{message}</td>
                                <td>{sensorNames.get(sensorId) ?? sensorId}</td>
                                <td>
                                    <time dateTime={timestamp}>
                                        {new Date(timestamp).toLocaleString()}
                                    </time>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </main>
    )
}