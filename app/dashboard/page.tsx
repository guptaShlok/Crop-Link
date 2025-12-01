"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import DashboardHeader from "@/components/dashboard-header"
import DeviceOverview from "@/components/device-overview"
import SensorGrid from "@/components/sensor-grid"
import ThresholdConfig from "@/components/threshold-config"
import DeviceHealth from "@/components/device-health"
import AlertHistory, { type Alert } from "@/components/alert-history"
import { useToast } from "@/hooks/use-toast"
import type { SensorData, ThresholdConfig as ThresholdType, DeviceStatus } from "@/lib/types"

export default function DashboardPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [sensorData, setSensorData] = useState<SensorData | null>(null)
  const [thresholds, setThresholds] = useState<Record<string, ThresholdType>>({})
  const [showThresholdConfig, setShowThresholdConfig] = useState(false)
  const [deviceStatus, setDeviceStatus] = useState<DeviceStatus>({
    online: false,
    lastSeen: Date.now(),
  })
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [alertedSensors, setAlertedSensors] = useState<Set<string>>(new Set())

  const loadRealData = async () => {
    try {
      const devicesRes = await fetch("/api/get-device-list")
      if (!devicesRes.ok) {
        console.error("[Dashboard] Failed to fetch devices")
        loadMockData()
        return
      }

      const { data: devices } = await devicesRes.json()
      if (!devices || devices.length === 0) {
        console.log("[Dashboard] No devices found, using mock data")
        loadMockData()
        return
      }

      const deviceId = devices[0].id

      const readingsRes = await fetch(`/api/get-latest-readings?deviceId=${deviceId}&limit=1`)
      if (!readingsRes.ok) {
        console.error("[Dashboard] Failed to fetch readings")
        loadMockData()
        return
      }

      const { data: readings } = await readingsRes.json()

      if (!readings || readings.length === 0) {
        console.log("[Dashboard] No readings found yet, using mock data")
        loadMockData()
        return
      }

      const latestReading = readings[0]
      const mockData: SensorData = {
        deviceId: deviceId,
        timestamp: new Date(latestReading.timestamp).getTime(),
        location: latestReading.location || "greenhouse_main",
        meta: {
          protocolVersion: "v1",
          deviceName: devices[0].device_name || "Field Sensor",
          hardwareType: "esp32-custom",
        },
        data: {
          soil_moisture: { value: latestReading.soil_moisture || 0, unit: "%" },
          temperature: { value: latestReading.temperature || 0, unit: "°C" },
          humidity: { value: latestReading.humidity || 0, unit: "%" },
          soil_ph: { value: latestReading.soil_ph || 0, unit: "pH" },
          water_level: { value: latestReading.water_level || 0, unit: "cm" },
          light_intensity: { value: latestReading.light_intensity || 0, unit: "lux" },
          battery_voltage: { value: latestReading.battery_voltage || 0, unit: "V" },
          rssi: { value: latestReading.rssi || -100, unit: "dBm" },
          snr: { value: latestReading.snr || 0, unit: "dB" },
          spreading_factor: { value: latestReading.spreading_factor || 9, unit: "" },
          time_on_air: { value: latestReading.time_on_air || 0, unit: "ms" },
        },
      }

      setSensorData(mockData)
      setLastUpdate(new Date(latestReading.timestamp))
      setDeviceStatus({
        online: true,
        lastSeen: new Date(latestReading.timestamp).getTime(),
        rssi: latestReading.rssi || -100,
        snr: latestReading.snr || 0,
        spreadingFactor: latestReading.spreading_factor || 9,
      })
    } catch (error) {
      console.error("[Dashboard] Error loading real data:", error)
      loadMockData()
    }
  }

  const loadMockData = () => {
    const mockData: SensorData = {
      deviceId: "sensor_01",
      timestamp: Date.now(),
      location: "greenhouse_main",
      meta: {
        protocolVersion: "v1",
        deviceName: "Main Field Sensor",
        hardwareType: "esp32-custom",
      },
      data: {
        soil_moisture: { value: 65 + Math.random() * 10 - 5, unit: "%" },
        temperature: { value: 24.5 + Math.random() * 3 - 1.5, unit: "°C" },
        humidity: { value: 58 + Math.random() * 8 - 4, unit: "%" },
        soil_ph: { value: 6.8 + Math.random() * 0.5 - 0.25, unit: "pH" },
        water_level: { value: 45 + Math.random() * 15 - 7.5, unit: "cm" },
        light_intensity: { value: 8500 + Math.random() * 2000 - 1000, unit: "lux" },
        battery_voltage: { value: 4.2 + Math.random() * 0.2 - 0.1, unit: "V" },
        rssi: { value: -45 + Math.random() * 20, unit: "dBm" },
        snr: { value: 8 + Math.random() * 5, unit: "dB" },
        spreading_factor: { value: 9, unit: "" },
        time_on_air: { value: 120 + Math.random() * 30, unit: "ms" },
      },
    }

    setSensorData(mockData)
    setLastUpdate(new Date())
    setDeviceStatus({
      online: true,
      lastSeen: Date.now(),
      rssi: -45 + Math.random() * 20,
      snr: 8 + Math.random() * 5,
      spreadingFactor: 9,
    })
  }

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
      } else {
        setUser(user)
        await loadRealData()

        const interval = setInterval(() => {
          loadRealData()
        }, 15000)

        setIsLoading(false)
        return () => clearInterval(interval)
      }
    }

    checkAuth()
  }, [router])

  useEffect(() => {
    if (!sensorData || Object.keys(thresholds).length === 0) return

    const currentAlerts = new Set<string>()

    Object.entries(sensorData.data).forEach(([key, sensor]) => {
      const threshold = thresholds[key]
      if (!threshold) return

      const value = sensor.value
      const isBelowMin = value < threshold.min
      const isAboveMax = value > threshold.max

      if (isBelowMin || isAboveMax) {
        currentAlerts.add(key)

        if (!alertedSensors.has(key)) {
          const alertId = `${key}-${Date.now()}`
          const direction = isBelowMin ? "below" : "above"
          const alertType = direction === "below" ? "critical" : "warning"
          const threshold_val = isBelowMin ? threshold.min : threshold.max

          const newAlert: Alert = {
            id: alertId,
            type: alertType,
            title: `${key.replace(/_/g, " ")} ${alertType === "critical" ? "Below Minimum" : "Exceeds Maximum"}`,
            message: `${key.replace(/_/g, " ")} is ${direction} threshold (${value.toFixed(2)}${sensor.unit} ${isBelowMin ? "<" : ">"} ${threshold_val}${sensor.unit})`,
            timestamp: new Date(),
            sensorKey: key,
            value,
            threshold: threshold_val,
            direction,
          }

          setAlerts((prev) => [newAlert, ...prev])
          toast({
            title: newAlert.title,
            description: newAlert.message,
            variant: alertType === "critical" ? "destructive" : "default",
          })
        }
      }
    })

    setAlertedSensors(currentAlerts)
  }, [sensorData, thresholds, alertedSensors, toast])

  const handleThresholdSave = (newThresholds: Record<string, ThresholdType>) => {
    setThresholds(newThresholds)
    setShowThresholdConfig(false)
    setAlertedSensors(new Set())
    toast({
      title: "Thresholds Updated",
      description: "Sensor thresholds have been saved successfully",
    })
  }

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  const clearAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id))
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading dashboard...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background dark:bg-dark-background transition-colors">
      <DashboardHeader
        onConfigClick={() => setShowThresholdConfig(!showThresholdConfig)}
        deviceStatus={deviceStatus.online ? "online" : "offline"}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-6 animate-in fade-in duration-500">
        {sensorData && <DeviceOverview data={sensorData} lastUpdate={lastUpdate} />}

        {sensorData && (
          <DeviceHealth
            status={deviceStatus}
            batteryVoltage={sensorData.data.battery_voltage?.value || 0}
            rssi={sensorData.data.rssi?.value}
            snr={sensorData.data.snr?.value}
            spreadingFactor={sensorData.data.spreading_factor?.value}
            timeOnAir={sensorData.data.time_on_air?.value}
          />
        )}

        {showThresholdConfig && (
          <ThresholdConfig
            onSave={handleThresholdSave}
            currentThresholds={thresholds}
            onCancel={() => setShowThresholdConfig(false)}
          />
        )}

        {alerts.length > 0 && <AlertHistory alerts={alerts} onClear={clearAlert} />}

        {sensorData && <SensorGrid data={sensorData.data} thresholds={thresholds} />}
      </main>
    </div>
  )
}
