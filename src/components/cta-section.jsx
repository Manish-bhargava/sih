import { Button } from "@/components/ui/button"
import { ArrowRight, Shield } from "lucide-react"

export default function CTASection() {
  return (
    <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <Shield className="h-16 w-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
            Join Us in Making the World Safer
          </h2>
          <p className="mt-6 text-lg leading-8 opacity-90 text-pretty">
            Experience the future of safety monitoring with our comprehensive platform. Get started today and protect
            what matters most.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-3 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              Contact Sales
            </Button>
          </div>
          <div className="mt-8 text-sm opacity-75">No credit card required • 14-day free trial • Cancel anytime</div>
        </div>
      </div>
    </section>
  )
}

