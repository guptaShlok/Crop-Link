"use client"

import { useState, useEffect } from "react"
import { Settings, Moon, Sun, LogOut } from "lucide-react"
import ExportMenu from "./export-menu"

interface DashboardHeaderProps {
  onConfigClick: () => void
  deviceStatus: "online" | "offline"
  onLogout?: () => void
}

export default function DashboardHeader({ onConfigClick, deviceStatus, onLogout }: DashboardHeaderProps) {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark")
    setIsDark(isDarkMode)
  }, [])

  const toggleTheme = () => {
    const html = document.documentElement
    html.classList.toggle("dark")
    setIsDark(!isDark)
    localStorage.setItem("theme", isDark ? "light" : "dark")
  }

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center hover:shadow-lg transition-shadow duration-300">
            <span className="text-primary-foreground font-bold text-lg">CL</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-primary">CROP LINK</h1>
            <p className="text-xs text-muted-foreground">Agricultural IoT Monitoring</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
              deviceStatus === "online"
                ? "bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900"
                : "bg-neutral-100 dark:bg-neutral-900/20 border border-neutral-200 dark:border-neutral-800"
            }`}
          >
            <div
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                deviceStatus === "online"
                  ? "bg-green-600 dark:bg-green-400 animate-pulse"
                  : "bg-neutral-400 dark:bg-neutral-600"
              }`}
            />
            <span
              className={`text-sm font-medium transition-colors duration-300 ${
                deviceStatus === "online"
                  ? "text-green-700 dark:text-green-300"
                  : "text-neutral-600 dark:text-neutral-400"
              }`}
            >
              {deviceStatus === "online" ? "Online" : "Offline"}
            </span>
          </div>

          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-accent rounded-lg transition-colors duration-200"
            aria-label="Toggle theme"
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-slate-600" />}
          </button>

          <button
            onClick={onConfigClick}
            className="p-2 hover:bg-accent rounded-lg transition-colors duration-200"
            aria-label="Configure thresholds"
            title="Configure sensor thresholds"
          >
            <Settings size={20} />
          </button>

          <ExportMenu />

          {onLogout && (
            <button
              onClick={onLogout}
              className="p-2 hover:bg-destructive/10 rounded-lg transition-colors duration-200"
              aria-label="Logout"
              title="Logout from dashboard"
            >
              <LogOut
                size={20}
                className="text-muted-foreground hover:text-destructive transition-colors duration-200"
              />
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
