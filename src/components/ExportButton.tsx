import React, { useState } from "react"
import { exportEntities } from "../services/api"

export const ExportButton: React.FC = () => {
    const [query, setQuery] = useState("")

    const handleExport = async () => {
        try {
            // передаем query, page=0, pageSize=50
            const blob = await exportEntities(query, 0, 50)
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement("a")
            a.href = url
            a.download = "entities.xlsx"
            a.click()
            window.URL.revokeObjectURL(url)
        } catch (e) {
            console.error(e)
        }
    }

    return (
        <div>
            <input
                type="text"
                placeholder="Введите query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ marginRight: "10px", padding: "5px" }}
            />
            <button onClick={handleExport}>Скачать Excel</button>
        </div>
    )
}
