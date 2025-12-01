"use client"

import { useState } from "react"
import { Download, ChevronDown } from "lucide-react"

export default function ExportMenu() {
  const [isOpen, setIsOpen] = useState(false)

  const exportData = (format: "csv" | "json") => {
    const mockData = {
      deviceId: "sensor_01",
      timestamp: new Date().toISOString(),
      data: {
        soil_moisture: 65,
        temperature: 24.5,
        humidity: 58,
        soil_ph: 6.8,
        water_level: 45,
        light_intensity: 8500,
        battery_voltage: 4.2,
      },
    }

    if (format === "csv") {
      const csv = generateCSV(mockData)
      downloadFile(csv, "sensor-data.csv", "text/csv")
    } else {
      const json = JSON.stringify(mockData, null, 2)
      downloadFile(json, "sensor-data.json", "application/json")
    }

    setIsOpen(false)
  }

  const generateCSV = (data: any) => {
    const headers = ["Timestamp", "Device ID", "Sensor Type", "Value", "Unit"]
    const rows = [headers.join(",")]

    const sensorTypes: Record<string, string> = {
      soil_moisture: "%",
      temperature: "°C",
      humidity: "%",
      soil_ph: "pH",
      water_level: "cm",
      light_intensity: "lux",
      battery_voltage: "V",
    }

    Object.entries(data.data).forEach(([key, value]) => {
      rows.push([data.timestamp, data.deviceId, key.replace(/_/g, " "), value, sensorTypes[key] || ""].join(","))
    })

    return rows.join("\n")
  }

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-primary flex items-center gap-2"
        aria-label="Export menu"
      >
        <Download size={18} />
        Export
        <ChevronDown size={16} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-surface dark:bg-dark-surface border border-border dark:border-dark-border rounded-lg shadow-lg z-50">
          <button
            onClick={() => exportData("csv")}
            className="w-full text-left px-4 py-3 hover:bg-background-secondary dark:hover:bg-dark-background-secondary transition-colors first:rounded-t-lg flex items-center gap-2"
          >
            <span className="text-sm font-medium">Export as CSV</span>
          </button>
          <button
            onClick={() => exportData("json")}
            className="w-full text-left px-4 py-3 hover:bg-background-secondary dark:hover:bg-dark-background-secondary transition-colors last:rounded-b-lg flex items-center gap-2"
          >
            <span className="text-sm font-medium">Export as JSON</span>
          </button>
        </div>
      )}
    </div>
  )
}
