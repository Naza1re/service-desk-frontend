const API_URL = "http://localhost:8080/api/v0.1"

export async function exportEntities(query: string, page: number, pageSize: number) {
    const response = await fetch(`${API_URL}/export/entities`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, page, pageSize }),
    })

    if (!response.ok) throw new Error("Ошибка при запросе")

    return await response.blob()
}
