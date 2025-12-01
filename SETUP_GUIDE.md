# CROP LINK Dashboard - Setup Guide

## Part 1: Database Schema Setup

Your Supabase database needs to be initialized with the required tables. Follow these steps:

### Step 1: Access Your Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign in with your account
3. Navigate to your project (should match your `NEXT_PUBLIC_SUPABASE_URL`)
4. Click on "SQL Editor" in the left sidebar

### Step 2: Run the SQL Scripts

You have two SQL migration scripts in the `/scripts` folder:

**First, run `001_create_users_and_devices.sql`:**
1. Copy the entire contents of `scripts/001_create_users_and_devices.sql`
2. Paste it into the Supabase SQL Editor
3. Click "Run" or press Cmd+Enter
4. Verify that tables are created successfully

**Then, run `002_create_profile_trigger.sql`:**
1. Copy the entire contents of `scripts/002_create_profile_trigger.sql`
2. Paste it into the SQL Editor
3. Click "Run"
4. This creates an automatic trigger for user profile creation

### Step 3: Verify Tables

After running the scripts, you should see these tables in the "Table Editor" section:
- `profiles` - User profile information
- `devices` - IoT device registrations per user
- `sensor_readings` - Historical sensor data with LoRa metrics
- `sensor_thresholds` - Alert thresholds per sensor
- `alert_history` - Alert logs

---

## Part 2: Connecting Real Data from Hardware

### Hardware Data Flow

\`\`\`
ESP32 Field Node (433 MHz LoRa)
        ↓
LoRa Gateway (Receives + WiFi)
        ↓
REST API Endpoint (Your backend)
        ↓
Supabase Database
        ↓
Dashboard (Real-time display)
\`\`\`

### Step 1: Create an API Route for Data Ingestion

Create a new file at `app/api/ingest-sensor-data/route.ts`:

\`\`\`typescript
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    // Validate the payload structure
    if (!data.deviceId || !data.timestamp || !data.data) {
      return NextResponse.json(
        { error: 'Invalid payload structure' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Insert sensor reading into Supabase
    const { error } = await supabase
      .from('sensor_readings')
      .insert({
        device_id: data.deviceId,
        timestamp: new Date(data.timestamp),
        soil_moisture: data.data.soil_moisture?.value,
        temperature: data.data.temperature?.value,
        humidity: data.data.humidity?.value,
        soil_ph: data.data.soil_ph?.value,
        water_level: data.data.water_level?.value,
        light_intensity: data.data.light_intensity?.value,
        battery_voltage: data.data.battery_voltage?.value,
        // LoRa specific metrics
        rssi: data.lora?.rssi,
        snr: data.lora?.snr,
        spreading_factor: data.lora?.sf,
        time_on_air: data.lora?.toa,
      })

    if (error) {
      console.error('Database error:', error)
      return NextResponse.json(
        { error: 'Failed to store sensor data' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: true, message: 'Data stored successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
\`\`\`

### Step 2: Configure Your Gateway to Send Data

On your ESP32 Gateway, use this payload format:

\`\`\`json
{
  "deviceId": "sensor_001",
  "timestamp": 1701302400000,
  "location": "field_a",
  "data": {
    "soil_moisture": { "value": 65, "unit": "%" },
    "temperature": { "value": 24.5, "unit": "°C" },
    "humidity": { "value": 58, "unit": "%" },
    "soil_ph": { "value": 6.8, "unit": "pH" },
    "water_level": { "value": 45, "unit": "cm" },
    "light_intensity": { "value": 8500, "unit": "lux" },
    "battery_voltage": { "value": 4.2, "unit": "V" }
  },
  "lora": {
    "rssi": -95,
    "snr": 8.5,
    "sf": 9,
    "toa": 120
  }
}
\`\`\`

Send a POST request to: `https://your-domain.com/api/ingest-sensor-data`

### Step 3: Arduino/ESP32 Example Code

\`\`\`cpp
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
const char* serverUrl = "https://your-domain.com/api/ingest-sensor-data";

void sendSensorData() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");

    // Create JSON payload
    StaticJsonDocument<512> doc;
    doc["deviceId"] = "sensor_001";
    doc["timestamp"] = millis();
    doc["location"] = "field_a";
    
    // Sensor data
    doc["data"]["soil_moisture"]["value"] = readSoilMoisture();
    doc["data"]["soil_moisture"]["unit"] = "%";
    doc["data"]["temperature"]["value"] = readTemperature();
    doc["data"]["temperature"]["unit"] = "°C";
    
    // LoRa metrics (from LoRa module)
    doc["lora"]["rssi"] = loraRSSI;
    doc["lora"]["snr"] = loraSNR;
    doc["lora"]["sf"] = loraSpreadingFactor;
    doc["lora"]["toa"] = loraTimeOnAir;

    String payload;
    serializeJson(doc, payload);

    int httpResponseCode = http.POST(payload);
    
    if (httpResponseCode > 0) {
      Serial.println("Data sent successfully");
    } else {
      Serial.println("Error sending data");
    }
    
    http.end();
  }
}

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi connected");
}

void loop() {
  // Send data every 10 minutes
  sendSensorData();
  delay(600000); // 10 minutes
}
\`\`\`

---

## Part 3: Real-Time Dashboard Updates

The dashboard automatically fetches data using:

\`\`\`typescript
// In app/dashboard/page.tsx
const { data: readings, isLoading } = useSWR(
  `/api/get-latest-readings?deviceId=${deviceId}`,
  fetcher,
  { refreshInterval: 60000 } // Refresh every 60 seconds
)
\`\`\`

Create the API route `app/api/get-latest-readings/route.ts` to fetch from Supabase.

---

## Part 4: Accessing Supabase Tables Directly

### Through Supabase Dashboard

1. Go to your Supabase project
2. Click "Table Editor" in the sidebar
3. You'll see all your tables with data
4. Click on any row to view details
5. You can add/edit/delete rows directly

### Through the Dashboard

1. Sign up on your CROP LINK dashboard
2. Register a device
3. Send test data using the API
4. View readings in real-time on the dashboard

---

## Troubleshooting

**Q: I don't see tables in Supabase**
- A: Make sure you ran both SQL scripts in order. Go to SQL Editor and execute them again.

**Q: Data not appearing in dashboard**
- A: Check that your API endpoint is correct and accessible. Test with Postman first.

**Q: LoRa metrics showing as null**
- A: Ensure your gateway is including the `lora` object in the payload.

**Q: Real-time updates not working**
- A: Make sure Supabase Real-time is enabled (check in project settings).
