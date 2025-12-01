// Firebase configuration and utilities
// NOTE: Replace these with your actual Firebase credentials from Firebase Console
// You can find these in: Project Settings → Service Accounts → Firebase Admin SDK

// For development, use environment variables:
// NEXT_PUBLIC_FIREBASE_API_KEY
// NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
// NEXT_PUBLIC_FIREBASE_PROJECT_ID
// NEXT_PUBLIC_FIREBASE_DATABASE_URL

interface FirebaseConfig {
  apiKey: string
  authDomain: string
  projectId: string
  databaseURL: string
}

let firebaseConfig: FirebaseConfig | null = null

if (typeof window !== "undefined") {
  firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
    databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL || "",
  }
}

export const getFirebaseConfig = () => firebaseConfig

export const sensorPayloadSchema = {
  version: "1.0",
  structure: {
    description: "Recommended Firebase Realtime Database structure for CROP LINK IoT data",
    example: {
      devices: {
        sensor_01: {
          meta: {
            deviceName: "Main Field Sensor",
            location: "greenhouse_main",
            hardwareType: "esp32-custom",
            protocolVersion: "v1",
            createdAt: 1701302400000,
          },
          status: {
            online: true,
            lastSeen: 1701302400000,
            signalStrength: -45,
          },
          readings: {
            timestamp_1: {
              deviceId: "sensor_01",
              timestamp: 1701302400000,
              data: {
                soil_moisture: { value: 65, unit: "%" },
                temperature: { value: 24.5, unit: "°C" },
                humidity: { value: 58, unit: "%" },
                soil_ph: { value: 6.8, unit: "pH" },
                water_level: { value: 45, unit: "cm" },
                light_intensity: { value: 8500, unit: "lux" },
                battery_voltage: { value: 4.2, unit: "V" },
                gps: { lat: 28.7041, lng: 77.1025 },
              },
            },
          },
          config: {
            updateInterval: 900000, // 15 minutes in ms
            thresholds: {
              soil_moisture: { min: 30, max: 80 },
              temperature: { min: 15, max: 35 },
              humidity: { min: 30, max: 90 },
            },
          },
        },
      },
    },
  },
  databaseRules: {
    rules: `{
  "rules": {
    "devices": {
      "$device_id": {
        "meta": {
          ".read": true,
          ".write": "auth.uid !== null"
        },
        "status": {
          ".read": true,
          ".write": "root.child('devices').child($device_id).child('meta').child('owner_uid').val() === auth.uid"
        },
        "readings": {
          ".read": true,
          ".write": "root.child('devices').child($device_id).child('meta').child('owner_uid').val() === auth.uid",
          ".indexOn": ["timestamp"]
        },
        "config": {
          ".read": true,
          ".write": "root.child('devices').child($device_id).child('meta').child('owner_uid').val() === auth.uid"
        }
      }
    }
  }
}`,
  },
  setupInstructions: {
    step1: "Go to Firebase Console: https://console.firebase.google.com",
    step2: "Create a new project or select existing one",
    step3: "Enable Realtime Database from left sidebar",
    step4: "Copy the database URL from Database Settings",
    step5: "Add environment variables to your .env.local file",
    step6: "Apply the security rules provided in databaseRules",
    step7: "Start sending data from your ESP32/Arduino device",
  },
}

export const esp32SendingCode = `
// Example Arduino/ESP32 code to send data to Firebase Realtime DB
// Install: Firebase Arduino Client Library for ESP32 by Mobizt

#include <WiFi.h>
#include <Firebase_ESP_Client.h>

// WiFi credentials
#define WIFI_SSID "YOUR_SSID"
#define WIFI_PASSWORD "YOUR_PASSWORD"

// Firebase config
#define API_KEY "YOUR_API_KEY"
#define DATABASE_URL "YOUR_DATABASE_URL"
#define USER_EMAIL "your_email@gmail.com"
#define USER_PASSWORD "your_password"

FirebaseData fbdo;
FirebaseAuth auth;
FirebaseConfig config;

void setup() {
  Serial.begin(115200);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  
  // Wait for WiFi
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.println("\\nWiFi connected!");
  
  // Configure Firebase
  config.api_key = API_KEY;
  config.database_url = DATABASE_URL;
  
  // Authenticate
  if (!Firebase.signUp(&config, &auth, USER_EMAIL, USER_PASSWORD)) {
    Serial.print("signUp Error: ");
    Serial.println(auth.token.error_message.c_str());
  }
  
  Firebase.begin(&config, &auth);
}

void loop() {
  delay(15000); // 15 seconds as per IoT dashboard
  
  // Read sensor values
  float soilMoisture = analogRead(A0) / 4095.0 * 100;
  float temperature = readDHT();
  // ... read other sensors
  
  // Prepare payload
  FirebaseJson json;
  json.set("deviceId", "sensor_01");
  json.set("timestamp", millis());
  json.set("location", "greenhouse_main");
  
  json.set("data/soil_moisture/value", soilMoisture);
  json.set("data/soil_moisture/unit", "%");
  // ... add other sensor readings
  
  // Send to Firebase
  if (Firebase.RTDB.pushJSON(&fbdo, "/devices/sensor_01/readings", &json)) {
    Serial.println("Data sent successfully!");
  } else {
    Serial.println("Send failed: " + fbdo.errorReason());
  }
}
`
