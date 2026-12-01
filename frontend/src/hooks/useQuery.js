import { useEffect, useState } from 'react'

export function useQuery(load, pollIntervalMs = 0) {
    const [state, setState] = useState({ data: null, error: null })

    useEffect(() => {
        const controller = new AbortController()
        const { signal } = controller
        let timer

        async function refresh() {
            try {
                const data = await load(signal)

                if (!signal.aborted) {
                    setState({ data, error: null })
                }
            } catch (error) {
                if (!signal.aborted) {
                    setState((previous) => ({ ...previous, error: error.message }))
                }
            } finally {
                if (!signal.aborted && pollIntervalMs > 0) {
                    timer = window.setTimeout(refresh, pollIntervalMs)
                }
            }
        }

        refresh()

        return () => {
            controller.abort()
            window.clearTimeout(timer)
        }
    }, [load, pollIntervalMs])

    return state
}