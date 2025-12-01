// Data integration utilities for handling sensor data

export interface SensorPayload {
  deviceId: string
  timestamp: number
  location: string
  data: {
    soil_moisture?: { value: number; unit: string }
    temperature?: { value: number; unit: string }
    humidity?: { value: number; unit: string }
    soil_ph?: { value: number; unit: string }
    water_level?: { value: number; unit: string }
    light_intensity?: { value: number; unit: string }
    battery_voltage?: { value: number; unit: string }
    gps?: { lat: number; lng: number }
  }
  lora?: {
    rssi: number // Received Signal Strength Indicator
    snr: number // Signal to Noise Ratio
    sf: number // Spreading Factor (7-12)
    toa: number // Time on Air in ms
  }
  thresholds?: {
    [key: string]: { min: number; max: number }
  }
}

// Validate incoming sensor payload
export function validateSensorPayload(payload: unknown): payload is SensorPayload {
  const p = payload as any

  if (!p || typeof p !== "object") return false
  if (!p.deviceId || !p.timestamp || !p.data) return false
  if (typeof p.deviceId !== "string") return false
  if (typeof p.timestamp !== "number") return false
  if (typeof p.data !== "object") return false

  return true
}

// Parse LoRa metrics for display
export function parseLoRaMetrics(lora?: SensorPayload["lora"]) {
  if (!lora) return null

  return {
    rssi: {
      value: lora.rssi,
      label: "RSSI",
      unit: "dBm",
      interpretation: getSignalStrength(lora.rssi),
    },
    snr: {
      value: lora.snr.toFixed(1),
      label: "SNR",
      unit: "dB",
      interpretation: getSignalQuality(lora.snr),
    },
    sf: {
      value: lora.sf,
      label: "Spreading Factor",
      unit: "",
      interpretation: `SF${lora.sf}`,
    },
    toa: {
      value: lora.toa,
      label: "Time on Air",
      unit: "ms",
      interpretation: `${lora.toa}ms`,
    },
  }
}

// Get signal strength interpretation
export function getSignalStrength(rssi: number): string {
  if (rssi > -50) return "Excellent"
  if (rssi > -70) return "Good"
  if (rssi > -90) return "Fair"
  if (rssi > -110) return "Poor"
  return "Very Poor"
}

// Get signal quality interpretation
export function getSignalQuality(snr: number): string {
  if (snr > 10) return "Excellent"
  if (snr > 5) return "Good"
  if (snr > 0) return "Fair"
  if (snr > -5) return "Poor"
  return "Very Poor"
}

// Get status based on thresholds
export function getReadingStatus(value: number, min: number, max: number): "safe" | "warning" | "critical" {
  if (value < min || value > max) return "critical"
  if (value < min * 1.1 || value > max * 0.9) return "warning"
  return "safe"
}
