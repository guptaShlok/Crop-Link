export interface SensorReading {
  value: number
  unit: string
}

export interface SensorData {
  deviceId: string
  timestamp: number
  location: string
  meta: {
    protocolVersion: string
    deviceName: string
    hardwareType: string
  }
  data: Record<string, SensorReading>
}

export interface ThresholdConfig {
  min: number
  max: number
}

export interface ThresholdMap {
  [key: string]: ThresholdConfig
}

export interface DeviceStatus {
  online: boolean
  lastSeen: number
  rssi?: number
  snr?: number
  spreadingFactor?: number
  timeOnAir?: number
}
