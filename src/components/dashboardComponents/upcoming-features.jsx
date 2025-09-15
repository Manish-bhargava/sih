import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Link2, TrendingUp, MessageSquare, FileText } from "lucide-react"

const upcomingFeatures = [
  {
    icon: Link2,
    title: "Blockchain-Based Registration",
    description: "Secure, immutable user registration and identity verification using blockchain technology.",
    status: "Coming Soon",
  },
  {
    icon: TrendingUp,
    title: "Heat Map Generation",
    description: "Visual representation of safety data with interactive heat maps showing risk zones and patterns.",
    status: "In Development",
  },
  {
    icon: MessageSquare,
    title: "Mobile Alert System",
    description: "Automated phone calls and SMS alerts to emergency contacts with recorded voice messages.",
    status: "Coming Soon",
  },
  {
    icon: FileText,
    title: "FIR Generation",
    description: "Automated First Information Report generation for law enforcement integration.",
    status: "Planned",
  },
]

export default function UpcomingFeatures() {
  return (
    <section className="py-20 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            What's Coming Next
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            We're constantly innovating to bring you the most advanced safety features.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {upcomingFeatures.map((feature, index) => (
            <Card key={index} className="border-border relative overflow-hidden">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <feature.icon className="h-10 w-10 text-accent mb-2" />
                  <Badge variant="secondary" className="text-xs">
                    {feature.status}
                  </Badge>
                </div>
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
