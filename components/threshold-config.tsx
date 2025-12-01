"use client"

import { useState } from "react"
import { X } from "lucide-react"
import type { ThresholdConfig } from "@/lib/types"

interface ThresholdConfigProps {
  onSave: (thresholds: Record<string, ThresholdConfig>) => void
  currentThresholds: Record<string, ThresholdConfig>
  onCancel: () => void
}

const DEFAULT_THRESHOLDS = {
  soil_moisture: { min: 30, max: 80 },
  temperature: { min: 15, max: 35 },
  humidity: { min: 30, max: 90 },
  soil_ph: { min: 6, max: 7.5 },
  water_level: { min: 10, max: 100 },
  light_intensity: { min: 1000, max: 50000 },
  battery_voltage: { min: 3.7, max: 4.3 },
}

export default function ThresholdConfig({ onSave, currentThresholds, onCancel }: ThresholdConfigProps) {
  const [thresholds, setThresholds] = useState<Record<string, ThresholdConfig>>(
    Object.keys(DEFAULT_THRESHOLDS).length > 0 ? currentThresholds || DEFAULT_THRESHOLDS : {},
  )

  const handleChange = (key: string, field: "min" | "max", value: string) => {
    setThresholds((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: Number.parseFloat(value) || 0,
      },
    }))
  }

  const handleSave = () => {
    onSave(thresholds)
  }

  return (
    <div className="card p-8 bg-secondary-light dark:bg-dark-background-secondary border-2 border-primary dark:border-primary-light">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-primary dark:text-primary-light">Configure Thresholds</h2>
        <button
          onClick={onCancel}
          className="p-2 hover:bg-background-secondary dark:hover:bg-dark-background-secondary rounded-lg transition-colors"
          aria-label="Close configuration"
        >
          <X size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 max-h-96 overflow-y-auto">
        {Object.entries(DEFAULT_THRESHOLDS).map(([key, defaults]) => (
          <div
            key={key}
            className="bg-surface dark:bg-dark-surface p-4 rounded-lg border border-border dark:border-dark-border"
          >
            <label className="block text-sm font-semibold text-text-primary dark:text-dark-text-primary mb-3 capitalize">
              {key.replace(/_/g, " ")}
            </label>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-sm text-text-secondary dark:text-dark-text-secondary w-8">Min</span>
                <input
                  type="number"
                  step="0.1"
                  value={thresholds[key]?.min ?? defaults.min}
                  onChange={(e) => handleChange(key, "min", e.target.value)}
                  className="flex-1 px-3 py-2 border border-border dark:border-dark-border rounded bg-background dark:bg-dark-background text-text-primary dark:text-dark-text-primary"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-text-secondary dark:text-dark-text-secondary w-8">Max</span>
                <input
                  type="number"
                  step="0.1"
                  value={thresholds[key]?.max ?? defaults.max}
                  onChange={(e) => handleChange(key, "max", e.target.value)}
                  className="flex-1 px-3 py-2 border border-border dark:border-dark-border rounded bg-background dark:bg-dark-background text-text-primary dark:text-dark-text-primary"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3 justify-end">
        <button
          onClick={onCancel}
          className="px-4 py-2 bg-background-secondary dark:bg-dark-background-secondary hover:bg-background-tertiary dark:hover:bg-dark-background-tertiary rounded-lg font-medium transition-colors text-text-primary dark:text-dark-text-primary border border-border dark:border-dark-border"
        >
          Cancel
        </button>
        <button onClick={handleSave} className="btn-primary">
          Save Thresholds
        </button>
      </div>
    </div>
  )
}
