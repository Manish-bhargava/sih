import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, AlertTriangle, Phone, Smartphone, Clock, Moon, Shield, Zap } from "lucide-react"

const features = [
  {
    icon: MapPin,
    title: "Live Map Movement",
    description: "Real-time tracking and monitoring with precise location data and movement patterns analysis.",
  },
  {
    icon: AlertTriangle,
    title: "Anomaly Detection",
    description:
      "Advanced AI-powered detection system that identifies unusual patterns and potential threats instantly.",
  },
  {
    icon: Phone,
    title: "SOS Raise & Resolve",
    description: "One-touch emergency alerts with automated response protocols and resolution tracking.",
  },
  {
    icon: Shield,
    title: "Live Safety Score",
    description: "Dynamic safety assessment based on real-time data, location analysis, and threat intelligence.",
  },
  {
    icon: Clock,
    title: "Tourist Logs with Timestamps",
    description: "Comprehensive activity logging with precise timestamps for complete journey documentation.",
  },
  {
    icon: Smartphone,
    title: "Mobile Alert Interface",
    description: "Instant push notifications and alerts delivered directly to your mobile device interface.",
  },
  {
    icon: Moon,
    title: "Night Safety Score",
    description: "Specialized safety assessment for nighttime activities with enhanced monitoring protocols.",
  },
  {
    icon: Zap,
    title: "Instant Response",
    description: "Lightning-fast emergency response system with automated escalation procedures.",
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Comprehensive Safety Features
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Advanced technology meets intuitive design to deliver unparalleled safety monitoring and protection.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <feature.icon className="h-10 w-10 text-primary mb-2" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
