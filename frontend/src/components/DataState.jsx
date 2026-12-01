export default function DataState({
                                      data,
                                      error,
                                      loadingMessage,
                                      emptyMessage,
                                      errorMessage,
                                  }) {
    if (error) {
        return (
            <p className="notice notice--error" role="alert">
                {errorMessage} {error}
            </p>
        )
    }

    if (data === null) {
        return (
            <p className="notice" role="status">
                {loadingMessage}
            </p>
        )
    }

    if (data.length === 0) {
        return <p className="notice">{emptyMessage}</p>
    }

    return null
}