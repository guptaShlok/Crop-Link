"use client"

import { useState } from "react"
import { AlertCircle, TrendingDown, TrendingUp, X } from "lucide-react"

export interface Alert {
  id: string
  type: "critical" | "warning" | "info"
  title: string
  message: string
  timestamp: Date
  sensorKey: string
  value: number
  threshold: number
  direction: "above" | "below"
}

interface AlertHistoryProps {
  alerts: Alert[]
  onClear: (id: string) => void
}

export default function AlertHistory({ alerts, onClear }: AlertHistoryProps) {
  const [expanded, setExpanded] = useState(false)

  const getAlertIcon = (type: Alert["type"], direction: "above" | "below") => {
    if (type === "critical") {
      return <AlertCircle size={18} className="text-critical" />
    } else if (direction === "above") {
      return <TrendingUp size={18} className="text-warning" />
    } else {
      return <TrendingDown size={18} className="text-warning" />
    }
  }

  const getAlertColor = (type: Alert["type"]) => {
    switch (type) {
      case "critical":
        return "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
      case "warning":
        return "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800"
      default:
        return "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
    }
  }

  const recentAlerts = alerts.slice(-5)
  const totalAlerts = alerts.length

  if (totalAlerts === 0) return null

  return (
    <div className="card border-2 border-primary/20 dark:border-primary-light/20">
      <div className="p-6 cursor-pointer flex items-center justify-between" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-center gap-3">
          <AlertCircle size={20} className="text-warning" />
          <div>
            <h3 className="font-semibold text-text-primary dark:text-dark-text-primary">Alert History</h3>
            <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
              {totalAlerts} alert{totalAlerts !== 1 ? "s" : ""} recorded
            </p>
          </div>
        </div>
        <div className="text-2xl font-bold text-warning">{totalAlerts}</div>
      </div>

      {expanded && (
        <div className="border-t border-border dark:border-dark-border p-4 space-y-2 max-h-80 overflow-y-auto">
          {recentAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border ${getAlertColor(alert.type)} flex items-start justify-between gap-3`}
            >
              <div className="flex items-start gap-3 flex-1">
                {getAlertIcon(alert.type, alert.direction)}
                <div className="flex-1">
                  <p className="font-medium text-text-primary dark:text-dark-text-primary">{alert.title}</p>
                  <p className="text-sm text-text-secondary dark:text-dark-text-secondary">{alert.message}</p>
                  <p className="text-xs text-text-tertiary dark:text-dark-text-tertiary mt-1">
                    {alert.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
              <button
                onClick={() => onClear(alert.id)}
                className="p-1 hover:bg-background-secondary dark:hover:bg-dark-background-secondary rounded transition-colors"
                aria-label="Dismiss alert"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
