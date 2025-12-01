import type { SensorData } from "./types"

export interface DataRecord {
  timestamp: number
  data: SensorData
}

class DataManager {
  private records: DataRecord[] = []
  private maxRecords = 1000

  addRecord(sensorData: SensorData) {
    this.records.push({
      timestamp: sensorData.timestamp,
      data: sensorData,
    })

    if (this.records.length > this.maxRecords) {
      this.records.shift()
    }
  }

  getRecords(limit?: number) {
    if (!limit) return this.records
    return this.records.slice(-limit)
  }

  exportAsCSV() {
    if (this.records.length === 0) return ""

    const headers = [
      "Timestamp",
      "Device ID",
      "Location",
      "Soil Moisture (%)",
      "Temperature (°C)",
      "Humidity (%)",
      "Soil pH",
      "Water Level (cm)",
      "Light Intensity (lux)",
      "Battery Voltage (V)",
    ]

    const rows = [headers.join(",")]

    this.records.forEach((record) => {
      const data = record.data
      rows.push(
        [
          new Date(data.timestamp).toISOString(),
          data.deviceId,
          data.location,
          data.data.soil_moisture?.value ?? "",
          data.data.temperature?.value ?? "",
          data.data.humidity?.value ?? "",
          data.data.soil_ph?.value ?? "",
          data.data.water_level?.value ?? "",
          data.data.light_intensity?.value ?? "",
          data.data.battery_voltage?.value ?? "",
        ].join(","),
      )
    })

    return rows.join("\n")
  }

  exportAsJSON() {
    return JSON.stringify(this.records, null, 2)
  }

  clearRecords() {
    this.records = []
  }
}

export const dataManager = new DataManager()
