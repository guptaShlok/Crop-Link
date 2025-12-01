import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    if (!data.deviceId || !data.timestamp || !data.data) {
      return NextResponse.json(
        { error: "Invalid payload structure. Required: deviceId, timestamp, data" },
        { status: 400 },
      )
    }

    const supabase = await createClient()

    const { error } = await supabase.from("sensor_readings").insert({
      device_id: data.deviceId,
      timestamp: new Date(data.timestamp).toISOString(),
      location: data.location || "unknown",
      soil_moisture: data.data.soil_moisture?.value,
      temperature: data.data.temperature?.value,
      humidity: data.data.humidity?.value,
      soil_ph: data.data.soil_ph?.value,
      water_level: data.data.water_level?.value,
      light_intensity: data.data.light_intensity?.value,
      battery_voltage: data.data.battery_voltage?.value,
      rssi: data.lora?.rssi,
      snr: data.lora?.snr,
      spreading_factor: data.lora?.sf,
      time_on_air: data.lora?.toa,
    })

    if (error) {
      console.error("[API] Database error:", error)
      return NextResponse.json({ error: "Failed to store sensor data", details: error.message }, { status: 500 })
    }

    console.log("[API] Data stored successfully for device:", data.deviceId)
    return NextResponse.json({ success: true, message: "Data stored successfully" }, { status: 200 })
  } catch (error) {
    console.error("[API] Request error:", error)
    return NextResponse.json(
      { error: "Internal server error", details: error instanceof Error ? error.message : "Unknown" },
      { status: 500 },
    )
  }
}
