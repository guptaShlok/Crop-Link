"use client"

import ScrollAnimationWrapper from "./scroll-animation-wrapper"

export default function FeaturesSection() {
  const features = [
    {
      title: "10-15 km Range",
      description: "LoRa-based long-range communication without cellular dependency. Reach remote farms with ease.",
    },
    {
      title: "Solar Powered",
      description: "MPPT-based charging ensures maintenance-free, year-round operation in remote locations.",
    },
    {
      title: "Multi-Sensor Support",
      description: "Monitor soil moisture, temperature, humidity, pH, water level, light, and battery status.",
    },
    {
      title: "Real-Time Dashboards",
      description: "Cloud-integrated monitoring with real-time alerts and historical data visualization.",
    },
    {
      title: "Low Power Consumption",
      description: "Sleep modes and efficient transmission protocols ensure extended battery life.",
    },
    {
      title: "Scalable Architecture",
      description: "Single gateway supports unlimited sensor nodes. Easy to expand your monitoring network.",
    },
  ]

  return (
    <section id="features" className="py-24 px-4 bg-background/50">
      <div className="max-w-7xl mx-auto">
        <ScrollAnimationWrapper className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Purpose-Built Features
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Designed specifically for agricultural monitoring in areas without reliable cellular connectivity.
          </p>
        </ScrollAnimationWrapper>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <ScrollAnimationWrapper
              key={idx}
              className="group p-6 rounded-xl border border-border bg-card/50 backdrop-blur hover:bg-card/80 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <span className="text-lg font-bold text-primary">{idx + 1}</span>
              </div>
              <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                {feature.description}
              </p>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
