"use client"

import type { SensorData } from "@/lib/types"

interface DeviceOverviewProps {
  data: SensorData
  lastUpdate: Date | null
}

export default function DeviceOverview({ data, lastUpdate }: DeviceOverviewProps) {
  const formatTime = (date: Date | null) => {
    if (!date) return "Never"
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="card p-6">
        <p className="text-text-secondary dark:text-dark-text-secondary text-sm mb-2">Device Name</p>
        <h3 className="text-xl font-semibold text-text-primary dark:text-dark-text-primary">{data.meta.deviceName}</h3>
      </div>

      <div className="card p-6">
        <p className="text-text-secondary dark:text-dark-text-secondary text-sm mb-2">Location</p>
        <h3 className="text-xl font-semibold text-text-primary dark:text-dark-text-primary capitalize">
          {data.location.replace(/_/g, " ")}
        </h3>
      </div>

      <div className="card p-6">
        <p className="text-text-secondary dark:text-dark-text-secondary text-sm mb-2">Last Update</p>
        <h3 className="text-xl font-semibold text-text-primary dark:text-dark-text-primary">
          {formatTime(lastUpdate)}
        </h3>
      </div>
    </div>
  )
}
