"use client"

import SensorCard from "./sensor-card"
import type { SensorReading, ThresholdConfig } from "@/lib/types"

interface SensorGridProps {
  data: Record<string, SensorReading>
  thresholds: Record<string, ThresholdConfig>
}

export default function SensorGrid({ data, thresholds }: SensorGridProps) {
  const getSensorLabel = (key: string) => {
    const labels: Record<string, string> = {
      soil_moisture: "Soil Moisture",
      temperature: "Temperature",
      humidity: "Humidity",
      soil_ph: "Soil pH",
      water_level: "Water Level",
      light_intensity: "Light Intensity",
      battery_voltage: "Battery Voltage",
      gps: "GPS Location",
      rssi: "Signal Strength",
      snr: "Signal to Noise",
      spreading_factor: "Spreading Factor",
      time_on_air: "Transmission Time",
    }
    return labels[key] || key.replace(/_/g, " ")
  }

  const filterSensorData = (data: Record<string, SensorReading>) => {
    const loraMetrics = ["rssi", "snr", "spreading_factor", "time_on_air"]
    return Object.fromEntries(Object.entries(data).filter(([key]) => !loraMetrics.includes(key)))
  }

  const filteredData = filterSensorData(data)

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Sensor Readings</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in duration-500">
        {Object.entries(filteredData).map(([key, sensor]) => (
          <SensorCard
            key={key}
            label={getSensorLabel(key)}
            value={sensor.value}
            unit={sensor.unit}
            threshold={thresholds[key]}
          />
        ))}
      </div>
    </div>
  )
}
