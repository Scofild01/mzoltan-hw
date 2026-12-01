import { useState } from 'react'
import { postReading } from '../api/monitoringApi.js'

export function useSaveReading() {
    const [submitting, setSubmitting] = useState(false)
    const [result, setResult] = useState(null)

    async function save(reading) {
        setSubmitting(true)
        setResult(null)

        try {
            await postReading(reading)
            setResult({ error: false, message: 'Reading saved.' })
            return true
        } catch (error) {
            setResult({
                error: true,
                message: `Could not save the reading. ${error.message}`,
            })
            return false
        } finally {
            setSubmitting(false)
        }
    }

    return { save, submitting, result }
}