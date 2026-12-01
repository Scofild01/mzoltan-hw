import { Link, NavLink, Route, Routes } from 'react-router-dom'
import AlertsPage from './AlertsPage.jsx'
import SensorReadingPage from './SensorReadingPage.jsx'
import SensorsPage from './SensorsPage.jsx'

export default function App() {
    return (
        <>
            <header className="site-header">
                <nav className="navigation" aria-label="Main navigation">
                    <NavLink to="/sensors">Sensors</NavLink>
                    <NavLink to="/sensor-readings">Add sensor reading</NavLink>
                    <NavLink to="/alerts">Alerts</NavLink>
                </nav>
            </header>

            <Routes>
                <Route
                    path="/"
                    element={
                        <main className="page">
                            <h1>IoT Monitoring</h1>
                            <Link to="/sensors">View sensors</Link>
                        </main>
                    }
                />
                <Route path="/sensors" element={<SensorsPage />} />
                <Route path="/sensor-readings" element={<SensorReadingPage />} />
                <Route path="/alerts" element={<AlertsPage />} />
                <Route
                    path="*"
                    element={
                        <main className="page">
                            <h1>Page not found</h1>
                            <Link to="/sensors">View sensors</Link>
                        </main>
                    }
                />
            </Routes>
        </>
    )
}