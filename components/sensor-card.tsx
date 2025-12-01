"use client"

import type { ThresholdConfig } from "@/lib/types"

interface SensorCardProps {
  label: string
  value: number
  unit: string
  threshold?: ThresholdConfig
}

export default function SensorCard({ label, value, unit, threshold }: SensorCardProps) {
  const getStatus = () => {
    if (!threshold) return "neutral"
    if (value < threshold.min) return "critical"
    if (value > threshold.max) return "warning"
    return "safe"
  }

  const status = getStatus()
  const statusColors = {
    safe: "text-success bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
    warning: "text-warning bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800",
    critical: "text-critical bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800",
    neutral:
      "text-text-secondary dark:text-dark-text-secondary bg-background-secondary dark:bg-dark-background-secondary border-border dark:border-dark-border",
  }

  return (
    <div className={`card card-hover p-6 border-2 ${statusColors[status]}`}>
      <p className="text-text-secondary dark:text-dark-text-secondary text-sm mb-3">{label}</p>

      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-3xl font-bold text-text-primary dark:text-dark-text-primary">{value.toFixed(1)}</span>
        <span className="text-lg text-text-secondary dark:text-dark-text-secondary">{unit}</span>
      </div>

      {threshold && (
        <div className="text-xs text-text-secondary dark:text-dark-text-secondary space-y-1">
          <p>
            Min: {threshold.min}
            {unit}
          </p>
          <p>
            Max: {threshold.max}
            {unit}
          </p>
        </div>
      )}

      {!threshold && (
        <p className="text-xs text-text-tertiary dark:text-dark-text-tertiary italic">
          Configure thresholds to enable alerts
        </p>
      )}
    </div>
  )
}
