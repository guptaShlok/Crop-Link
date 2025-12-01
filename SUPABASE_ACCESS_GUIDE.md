# How to Access Supabase and Verify Your Data

## Quick Access to Your Supabase Project

### Step 1: Open Supabase Dashboard
1. Visit [supabase.com](https://supabase.com)
2. Sign in with your account
3. Click on your project from the list

### Step 2: View Your Tables

You now have access to the following tables:

#### **1. `profiles` Table**
- **Purpose**: User account information
- **Columns**: `id`, `user_id`, `full_name`, `organization`, `created_at`
- **Access**: Click "Table Editor" → Select "profiles"

#### **2. `devices` Table**
- **Purpose**: IoT device registrations
- **Columns**: `id`, `user_id`, `device_name`, `device_id`, `location`, `hardware_type`, `created_at`
- **Access**: Click "Table Editor" → Select "devices"

#### **3. `sensor_readings` Table** ⭐ (Most Important)
- **Purpose**: All sensor data from your devices
- **Key Columns**:
  - `device_id`: Which device sent this data
  - `timestamp`: When the reading was taken
  - `soil_moisture`, `temperature`, `humidity`, `soil_ph`, `water_level`, `light_intensity`, `battery_voltage`
  - **LoRa Metrics**: `rssi`, `snr`, `spreading_factor`, `time_on_air`
- **Access**: Click "Table Editor" → Select "sensor_readings"

#### **4. `sensor_thresholds` Table**
- **Purpose**: Alert configuration per sensor
- **Columns**: `id`, `device_id`, `sensor_name`, `min_value`, `max_value`, `created_at`
- **Access**: Click "Table Editor" → Select "sensor_thresholds"

#### **5. `alert_history` Table**
- **Purpose**: Log of all alerts triggered
- **Columns**: `id`, `device_id`, `sensor_name`, `alert_type`, `value`, `threshold`, `created_at`
- **Access**: Click "Table Editor" → Select "alert_history"

---

## Verifying Data is Being Stored

### Method 1: Using Supabase Dashboard UI

**To see live sensor data:**
1. Go to Supabase Dashboard
2. Click "Table Editor" in the left sidebar
3. Select "sensor_readings"
4. You should see rows with data like:
   \`\`\`
   device_id    timestamp           temperature  humidity  rssi   snr
   sensor_01    2025-01-20 10:30    24.5         58        -95    8.5
   sensor_01    2025-01-20 10:45    24.8         59        -93    9.2
   \`\`\`

### Method 2: Using SQL Query Editor

**To run custom queries:**

1. Click "SQL Editor" in the left sidebar
2. Copy and paste this query to see latest readings:

\`\`\`sql
-- Get latest 10 sensor readings
SELECT 
  device_id,
  timestamp,
  soil_moisture,
  temperature,
  humidity,
  rssi,
  snr,
  spreading_factor
FROM sensor_readings
ORDER BY timestamp DESC
LIMIT 10;
\`\`\`

3. Click "Run" to execute

**Other useful queries:**

\`\`\`sql
-- Count total readings per device
SELECT device_id, COUNT(*) as reading_count
FROM sensor_readings
GROUP BY device_id;

-- Get readings from the last 1 hour
SELECT * FROM sensor_readings
WHERE timestamp > NOW() - INTERVAL '1 hour'
ORDER BY timestamp DESC;

-- Find readings with low signal strength
SELECT device_id, timestamp, rssi, snr
FROM sensor_readings
WHERE rssi < -100 OR snr < 5
ORDER BY timestamp DESC;
\`\`\`

### Method 3: Using Your Dashboard

1. Sign up on your CROP LINK dashboard
2. Create a test device (or it will be created automatically)
3. Send test data via the API (see below)
4. Refresh the dashboard to see readings appear in real-time

---

## Send Test Data to Verify Everything Works

### Using `curl` (Terminal/Command Prompt)

\`\`\`bash
curl -X POST https://your-domain.com/api/ingest-sensor-data \
  -H "Content-Type: application/json" \
  -d '{
    "deviceId": "test_sensor_001",
    "timestamp": '$(date +%s)'000,
    "location": "test_field",
    "data": {
      "soil_moisture": {"value": 65, "unit": "%"},
      "temperature": {"value": 24.5, "unit": "°C"},
      "humidity": {"value": 58, "unit": "%"},
      "soil_ph": {"value": 6.8, "unit": "pH"},
      "water_level": {"value": 45, "unit": "cm"},
      "light_intensity": {"value": 8500, "unit": "lux"},
      "battery_voltage": {"value": 4.2, "unit": "V"}
    },
    "lora": {
      "rssi": -95,
      "snr": 8.5,
      "sf": 9,
      "toa": 120
    }
  }'
\`\`\`

### Using Python

\`\`\`python
import requests
import json
from datetime import datetime

url = "https://your-domain.com/api/ingest-sensor-data"

payload = {
    "deviceId": "test_sensor_001",
    "timestamp": int(datetime.now().timestamp() * 1000),
    "location": "test_field",
    "data": {
        "soil_moisture": {"value": 65, "unit": "%"},
        "temperature": {"value": 24.5, "unit": "°C"},
        "humidity": {"value": 58, "unit": "%"},
        "soil_ph": {"value": 6.8, "unit": "pH"},
        "water_level": {"value": 45, "unit": "cm"},
        "light_intensity": {"value": 8500, "unit": "lux"},
        "battery_voltage": {"value": 4.2, "unit": "V"}
    },
    "lora": {
        "rssi": -95,
        "snr": 8.5,
        "sf": 9,
        "toa": 120
    }
}

response = requests.post(url, json=payload)
print(response.json())
\`\`\`

---

## Real-Time Monitoring

### Enable Real-Time Updates in Supabase

1. Go to Supabase Dashboard
2. Click "Database" → "Replication"
3. Make sure "sensor_readings" table has replication enabled
4. Your dashboard will now show live updates as data arrives

### Check Last Update Time

In the dashboard, look for "Last Update" timestamp. It shows when the latest sensor reading was received from your device.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| No tables appear in Supabase | Run the SQL scripts from `SETUP_GUIDE.md` |
| Data not appearing after sending | Check the API endpoint logs in Vercel |
| Can't access Supabase | Verify your environment variables are set in Vercel |
| Real-time not working | Enable replication for sensor_readings table |
| Can't see device data | Make sure your device's `device_id` matches in API call |

---

## What Each Column Means

### sensor_readings Table Details

| Column | Type | Meaning |
|--------|------|---------|
| `device_id` | text | Unique identifier for your IoT device |
| `timestamp` | timestamp | When the reading was collected (UTC) |
| `soil_moisture` | number | % of moisture in soil (0-100%) |
| `temperature` | number | Temperature in Celsius |
| `humidity` | number | Relative humidity (0-100%) |
| `soil_ph` | number | Soil acidity level (0-14) |
| `water_level` | number | Water level in cm or inches |
| `light_intensity` | number | Light level in lux |
| `battery_voltage` | number | Device battery voltage in volts |
| `rssi` | number | Signal strength (-120 to 0 dBm) |
| `snr` | number | Signal-to-noise ratio (dB) |
| `spreading_factor` | number | LoRa SF7-SF12 |
| `time_on_air` | number | Transmission duration in milliseconds |

---

## Next Steps

1. ✅ Verify tables exist in Supabase
2. ✅ Send test data and confirm it appears
3. ✅ Check dashboard displays data in real-time
4. ✅ Configure alert thresholds for your sensors
5. ✅ Deploy gateway hardware to start collecting real data
