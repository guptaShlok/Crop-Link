"use client"

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">System Architecture</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A complete end-to-end solution for reliable agricultural IoT connectivity.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Field Nodes */}
          <div className="group relative animate-in fade-in slide-in-from-left-4 duration-700">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
            <div className="relative p-8 rounded-2xl border border-border bg-card/50 backdrop-blur">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-xl font-bold text-primary">F</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Field Nodes</h3>
              <p className="text-sm text-muted-foreground mb-4">
                ESP32-S3 with LoRa transceiver and comprehensive sensor suite
              </p>
              <ul className="text-xs text-muted-foreground space-y-2">
                <li>8 Integrated sensors</li>
                <li>Solar powered</li>
                <li>433 MHz LoRa</li>
              </ul>
            </div>
          </div>

          {/* Gateway */}
          <div className="group relative animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
            <div className="relative p-8 rounded-2xl border border-border bg-card/50 backdrop-blur md:scale-105 md:z-10">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-xl font-bold text-accent">G</span>
              </div>
              <h3 className="text-xl font-bold mb-3">LoRa Gateway</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Receives and forwards data to cloud with WiFi/cellular connectivity
              </p>
              <ul className="text-xs text-muted-foreground space-y-2">
                <li>10-15 km range</li>
                <li>Internet bridge</li>
                <li>Data relay</li>
              </ul>
            </div>
          </div>

          {/* Cloud */}
          <div className="group relative animate-in fade-in slide-in-from-right-4 duration-700">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
            <div className="relative p-8 rounded-2xl border border-border bg-card/50 backdrop-blur">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-xl font-bold text-primary">C</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Cloud Backend</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Firebase storage and real-time dashboard for farm monitoring
              </p>
              <ul className="text-xs text-muted-foreground space-y-2">
                <li>Real-time updates</li>
                <li>Alert system</li>
                <li>Data analytics</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Connection Flow */}
        <div className="mt-12 p-6 rounded-xl border border-border bg-card/30 backdrop-blur text-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          <p className="text-sm text-muted-foreground">
            <span className="text-primary font-semibold">Field Sensors</span> → LoRa 433MHz →{" "}
            <span className="text-accent font-semibold">Gateway</span> → HTTP API →{" "}
            <span className="text-primary font-semibold">Firebase Cloud</span> → Dashboard
          </p>
        </div>
      </div>
    </section>
  )
}
