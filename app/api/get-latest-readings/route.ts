import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const deviceId = searchParams.get("deviceId")
    const limit = Number.parseInt(searchParams.get("limit") || "100")

    if (!deviceId) {
      return NextResponse.json({ error: "deviceId query parameter required" }, { status: 400 })
    }

    const supabase = await createClient()

    const { data, error } = await supabase
      .from("sensor_readings")
      .select("*")
      .eq("device_id", deviceId)
      .order("timestamp", { ascending: false })
      .limit(limit)

    if (error) {
      console.error("[API] Query error:", error)
      return NextResponse.json({ error: "Failed to fetch sensor data" }, { status: 500 })
    }

    return NextResponse.json({ data }, { status: 200 })
  } catch (error) {
    console.error("[API] Error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
