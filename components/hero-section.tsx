"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.offsetWidth * window.devicePixelRatio
    canvas.height = canvas.offsetHeight * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    const width = canvas.offsetWidth
    const height = canvas.offsetHeight

    const drawMap = () => {
      ctx.fillStyle = "var(--background)"
      ctx.fillRect(0, 0, width, height)

      ctx.strokeStyle = "var(--border)"
      ctx.lineWidth = 1
      ctx.globalAlpha = 0.1

      const gridSize = 40
      for (let i = 0; i < width; i += gridSize) {
        ctx.beginPath()
        ctx.moveTo(i, 0)
        ctx.lineTo(i, height)
        ctx.stroke()
      }

      for (let i = 0; i < height; i += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, i)
        ctx.lineTo(width, i)
        ctx.stroke()
      }

      ctx.globalAlpha = 1

      const nodes = [
        { x: width * 0.3, y: height * 0.3, label: "Field A", size: 8 },
        { x: width * 0.7, y: height * 0.4, label: "Field B", size: 8 },
        { x: width * 0.5, y: height * 0.7, label: "Gateway", size: 12 },
      ]

      nodes.forEach((node) => {
        ctx.fillStyle = "var(--primary)"
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.size / 2, 0, Math.PI * 2)
        ctx.fill()

        ctx.strokeStyle = "var(--primary)"
        ctx.lineWidth = 1
        ctx.globalAlpha = 0.3
        ctx.beginPath()
        ctx.moveTo(node.x, node.y)
        ctx.lineTo(width * 0.5, height * 0.7)
        ctx.stroke()
        ctx.globalAlpha = 1
      })
    }

    drawMap()

    const handleResize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      drawMap()
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:py-40 bg-gradient-to-b from-background via-background to-primary/5">
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/8 animate-pulse"
        style={{ animationDuration: "4s" }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-700">
          <div className="inline-block">
            <div className="px-4 py-2 bg-gradient-to-r from-primary/15 to-accent/15 border border-primary/30 rounded-full hover:border-primary/50 transition-colors">
              <p className="text-sm font-semibold text-primary">
                {String.fromCharCode(8226)} Long-Range IoT for Rural Agriculture
              </p>
            </div>
          </div>

          <div className="inline-block">
            <div className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-sm font-medium text-primary">Long-Range IoT for Rural Agriculture</p>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-balance">
            Keep Your
            <span className="block bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent animate-gradient">
              Farm Connected
            </span>
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-lg hover:text-foreground transition-colors duration-300">
            CROP LINK uses LoRa technology to bridge the connectivity gap in rural India. Monitor soil moisture,
            temperature, humidity, pH, water levels, and more from remote farms without cellular networks.
          </p>

          <div className="space-y-4 pt-4">
            <div className="flex gap-3 items-start">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="font-medium">10-15 km Range</p>
                <p className="text-sm text-muted-foreground">
                  LoRa-based long-range communication without cellular dependency
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="font-medium">Solar Powered</p>
                <p className="text-sm text-muted-foreground">
                  MPPT-based charging ensures maintenance-free, year-round operation
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="font-medium">Multi-Sensor Support</p>
                <p className="text-sm text-muted-foreground">
                  Soil moisture, temperature, humidity, pH, water level, light, and more
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <div>
                <p className="font-medium">Cloud Integrated</p>
                <p className="text-sm text-muted-foreground">
                  Real-time dashboards and alerts for intelligent farm management
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-6 flex-wrap">
            <Link href="/auth/signup" className="group">
              <Button
                size="lg"
                className="group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300"
              >
                Get Started
              </Button>
            </Link>
            <Link href="#features" className="group">
              <Button
                size="lg"
                variant="outline"
                className="group-hover:bg-primary/5 transition-all duration-300 bg-transparent"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-center animate-in fade-in slide-in-from-right-4 duration-700 delay-200">
          <div className="relative w-full aspect-square">
            <div
              className="absolute inset-0 bg-gradient-to-br from-primary/15 to-accent/15 rounded-2xl blur-3xl opacity-80 animate-pulse"
              style={{ animationDuration: "3s" }}
            />

            <div className="relative grid grid-cols-2 gap-4 p-6">
              <div className="bg-card/60 backdrop-blur border border-border/50 p-4 rounded-xl hover:bg-card/90 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-105 hover:-translate-y-1 cursor-pointer group">
                <p className="text-xs font-semibold text-primary mb-2 group-hover:text-primary/80 transition-colors">
                  RSSI
                </p>
                <p className="text-2xl font-bold group-hover:text-3xl transition-all duration-300">-45</p>
                <p className="text-xs text-muted-foreground">dBm</p>
              </div>
              <div className="bg-card/60 backdrop-blur border border-border/50 p-4 rounded-xl hover:bg-card/90 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-105 hover:-translate-y-1 cursor-pointer group">
                <p className="text-xs font-semibold text-primary mb-2 group-hover:text-primary/80 transition-colors">
                  SNR
                </p>
                <p className="text-2xl font-bold group-hover:text-3xl transition-all duration-300">12.5</p>
                <p className="text-xs text-muted-foreground">dB</p>
              </div>
              <div className="bg-card/60 backdrop-blur border border-border/50 p-4 rounded-xl hover:bg-card/90 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-105 hover:-translate-y-1 cursor-pointer group">
                <p className="text-xs font-semibold text-primary mb-2 group-hover:text-primary/80 transition-colors">
                  Spreading Factor
                </p>
                <p className="text-2xl font-bold group-hover:text-3xl transition-all duration-300">SF9</p>
                <p className="text-xs text-muted-foreground">Optimal</p>
              </div>
              <div className="bg-card/60 backdrop-blur border border-border/50 p-4 rounded-xl hover:bg-card/90 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-105 hover:-translate-y-1 cursor-pointer group">
                <p className="text-xs font-semibold text-primary mb-2 group-hover:text-primary/80 transition-colors">
                  Time on Air
                </p>
                <p className="text-2xl font-bold group-hover:text-3xl transition-all duration-300">120</p>
                <p className="text-xs text-muted-foreground">ms</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
