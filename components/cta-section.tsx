"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CTASection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-primary/5 to-accent/5 border-t border-border">
      <div className="max-w-4xl mx-auto text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Connect Your Farm?</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Start monitoring your agricultural IoT devices today. No cellular networks required. Join the agricultural
          revolution in rural India.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/auth/signup">
            <Button size="lg" className="px-8">
              Get Started Free
            </Button>
          </Link>
          <Link href="/auth/login">
            <Button size="lg" variant="outline" className="px-8 bg-transparent">
              Sign In
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 text-sm">
          <div className="p-4 rounded-lg border border-border/50 bg-card/30 backdrop-blur">
            <p className="font-semibold text-primary mb-1">No Setup Required</p>
            <p className="text-muted-foreground">Start monitoring in minutes with our intuitive dashboard</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50 bg-card/30 backdrop-blur">
            <p className="font-semibold text-primary mb-1">Prototype Ready</p>
            <p className="text-muted-foreground">Currently in active development for real-world deployment</p>
          </div>
          <div className="p-4 rounded-lg border border-border/50 bg-card/30 backdrop-blur">
            <p className="font-semibold text-primary mb-1">Future Proof</p>
            <p className="text-muted-foreground">Scalable architecture for unlimited sensor nodes</p>
          </div>
        </div>
      </div>
    </section>
  )
}
