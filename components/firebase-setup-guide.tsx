"use client"

import { sensorPayloadSchema, esp32SendingCode } from "@/lib/firebase"
import { Copy, Check } from "lucide-react"
import { useState } from "react"

export default function FirebaseSetupGuide() {
  const [copied, setCopied] = useState<string | null>(null)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="space-y-6">
      <div className="card p-8">
        <h2 className="text-2xl font-bold text-primary dark:text-primary-light mb-6">Firebase Setup Guide</h2>

        <div className="space-y-4 mb-8">
          {sensorPayloadSchema.setupInstructions &&
            Object.entries(sensorPayloadSchema.setupInstructions).map(([key, instruction]) => (
              <div key={key} className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-primary dark:bg-primary-light text-white rounded-full flex items-center justify-center font-semibold">
                  {key.split(/\D+/)[0]}
                </div>
                <div>
                  <p className="text-text-primary dark:text-dark-text-primary">{instruction}</p>
                </div>
              </div>
            ))}
        </div>

        <div className="bg-secondary-light dark:bg-dark-background-tertiary p-6 rounded-lg mb-8">
          <h3 className="font-semibold text-primary dark:text-primary-light mb-4">Database URL Pattern</h3>
          <p className="text-text-secondary dark:text-dark-text-secondary text-sm font-mono">
            https://your-project-id.firebaseio.com
          </p>
        </div>
      </div>

      <div className="card p-8">
        <h3 className="text-xl font-bold text-primary dark:text-primary-light mb-4">Database Structure</h3>
        <div className="bg-background dark:bg-dark-background-secondary p-4 rounded-lg overflow-x-auto">
          <pre className="text-xs text-text-secondary dark:text-dark-text-secondary font-mono">
            {JSON.stringify(sensorPayloadSchema.structure.example, null, 2)}
          </pre>
        </div>
      </div>

      <div className="card p-8">
        <h3 className="text-xl font-bold text-primary dark:text-primary-light mb-4">ESP32/Arduino Code Example</h3>
        <div className="relative">
          <button
            onClick={() => copyToClipboard(esp32SendingCode, "arduino")}
            className="absolute top-2 right-2 p-2 hover:bg-background-secondary dark:hover:bg-dark-background-secondary rounded transition-colors"
            title="Copy code"
          >
            {copied === "arduino" ? <Check size={18} className="text-success" /> : <Copy size={18} />}
          </button>
          <pre className="bg-background dark:bg-dark-background-secondary p-4 rounded-lg overflow-x-auto text-xs text-text-secondary dark:text-dark-text-secondary font-mono">
            {esp32SendingCode}
          </pre>
        </div>
      </div>
    </div>
  )
}
