"use client"

import { Activity, Zap, Radio, TrendingUp } from "lucide-react"
import type { DeviceStatus } from "@/lib/types"

interface DeviceHealthProps {
  status: DeviceStatus
  batteryVoltage: number
  rssi?: number
  snr?: number
  spreadingFactor?: number
  timeOnAir?: number
}

export default function DeviceHealth({
  status,
  batteryVoltage,
  rssi,
  snr,
  spreadingFactor,
  timeOnAir,
}: DeviceHealthProps) {
  const getBatteryStatus = (voltage: number) => {
    if (voltage >= 4.0)
      return { label: "Excellent", color: "text-green-700 dark:text-green-300", bg: "bg-green-50 dark:bg-green-950/20" }
    if (voltage >= 3.8)
      return { label: "Good", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-950/20" }
    if (voltage >= 3.6)
      return { label: "Fair", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-950/20" }
    return { label: "Low", color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-950/20" }
  }

  const getRssiStatus = (rssiValue?: number) => {
    if (rssiValue === undefined) return { label: "Unknown", quality: "neutral" }
    if (rssiValue > -50) return { label: "Excellent", quality: "excellent" }
    if (rssiValue > -60) return { label: "Good", quality: "good" }
    if (rssiValue > -70) return { label: "Fair", quality: "fair" }
    if (rssiValue > -100) return { label: "Poor", quality: "poor" }
    return { label: "Very Poor", quality: "critical" }
  }

  const getSnrStatus = (snrValue?: number) => {
    if (snrValue === undefined) return "Unknown"
    if (snrValue > 10) return "Excellent"
    if (snrValue > 5) return "Good"
    if (snrValue > 0) return "Fair"
    return "Poor"
  }

  const getLastSeenText = (timestamp: number) => {
    const now = Date.now()
    const diff = (now - timestamp) / 1000

    if (diff < 60) return "Just now"
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
    return `${Math.floor(diff / 86400)}d ago`
  }

  const batteryStatus = getBatteryStatus(batteryVoltage)
  const rssiStatus = getRssiStatus(rssi)
  const snrStatus = getSnrStatus(snr)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 animate-in fade-in duration-500">
      {/* Connection Status */}
      <div className="card p-5 hover:shadow-md transition-shadow duration-300">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Activity size={16} className="text-primary" />
            Connection
          </h3>
          <div
            className={`w-2 h-2 rounded-full transition-all duration-500 ${
              status.online ? "bg-green-600 dark:bg-green-400 animate-pulse" : "bg-neutral-400 dark:bg-neutral-600"
            }`}
          />
        </div>
        <p
          className={`text-lg font-bold transition-colors duration-300 ${
            status.online ? "text-green-700 dark:text-green-300" : "text-neutral-600 dark:text-neutral-400"
          }`}
        >
          {status.online ? "Online" : "Offline"}
        </p>
        <p className="text-xs text-muted-foreground mt-2">Last: {getLastSeenText(status.lastSeen)}</p>
      </div>

      {/* Battery Status */}
      <div className={`card p-5 hover:shadow-md transition-all duration-300 border ${batteryStatus.bg}`}>
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Zap size={16} className="text-primary" />
            Battery
          </h3>
        </div>
        <p className={`text-lg font-bold ${batteryStatus.color}`}>{batteryStatus.label}</p>
        <p className="text-xs text-muted-foreground mt-2">{batteryVoltage.toFixed(2)}V</p>
      </div>

      {/* RSSI - LoRa Signal Strength */}
      {rssi !== undefined && (
        <div className="card p-5 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Radio size={16} className="text-primary" />
              RSSI
            </h3>
          </div>
          <p className="text-lg font-bold text-primary">{rssi.toFixed(0)} dBm</p>
          <p className="text-xs text-muted-foreground mt-2">{rssiStatus.label}</p>
        </div>
      )}

      {/* SNR - Signal to Noise Ratio */}
      {snr !== undefined && (
        <div className="card p-5 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <TrendingUp size={16} className="text-primary" />
              SNR
            </h3>
          </div>
          <p className="text-lg font-bold text-primary">{snr.toFixed(1)} dB</p>
          <p className="text-xs text-muted-foreground mt-2">{snrStatus}</p>
        </div>
      )}

      {/* Spreading Factor - LoRa Configuration */}
      {spreadingFactor !== undefined && (
        <div className="card p-5 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Radio size={16} className="text-primary" />
              Spreading Factor
            </h3>
          </div>
          <p className="text-lg font-bold text-primary">SF{spreadingFactor}</p>
          <p className="text-xs text-muted-foreground mt-2">
            {spreadingFactor <= 7 ? "High Speed" : spreadingFactor <= 9 ? "Balanced" : "Long Range"}
          </p>
        </div>
      )}

      {/* Time on Air - LoRa Transmission Duration */}
      {timeOnAir !== undefined && (
        <div className="card p-5 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Activity size={16} className="text-primary" />
              Time on Air
            </h3>
          </div>
          <p className="text-lg font-bold text-primary">{timeOnAir.toFixed(0)} ms</p>
          <p className="text-xs text-muted-foreground mt-2">Transmission time</p>
        </div>
      )}
    </div>
  )
}
