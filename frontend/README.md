# IoT Monitoring Dashboard

A React and Vite dashboard for browsing sensors, submitting readings, and
viewing recent alerts.

## Run locally

Use Node.js 24 LTS. From the repository root:

```sh
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173/sensors. The navigation also links to
`/sensor-readings` and `/alerts`.

Run `npm test` to execute the API service and component tests. Run
`npm run build` to create a production build.

## Backend API assumptions

| Feature | Data source |
| --- | --- |
| Sensor list and form selector | `public/mock/sensors.json`. The backend exposes `POST /sensors`, and the list requires a `GET /sensors` endpoint. |
| Submit a reading | The Vite development proxy forwards `POST /api/sensor-readings` to `http://localhost:8080/sensor-readings`. |
| Alerts list | `public/mock/alerts.json` by default. The existing `GET /alerts/latest?sensorId=…` returns one alert per sensor. The dashboard list expects a `GET /alerts` endpoint that returns an array. |

The sensor and alert lists can be viewed with sample data while the backend is
offline. To test a real submission, start PostgreSQL and Kafka with
`docker compose up -d` from `backend/`, then start the Spring Boot application.
Create a sensor with `POST /sensors` and add its returned `id`, `name`, and
`type` to `frontend/public/mock/sensors.json`. Select that sensor in the form.
The ID must be a UUID for a sensor that exists in the running backend.
The form sends the timestamp as a local date-time, matching the backend's
`LocalDateTime` field.

HINT for the backend data creation:
In PowerShell run this
$sensor = Invoke-RestMethod `
  -Method Post `
-Uri 'http://localhost:8080/sensors' `
  -ContentType 'application/json' `
-Body '{"name":"Frontend test sensor","type":"TEMPERATURE"}'

$sensor | Select-Object id, name, type | ConvertTo-Json