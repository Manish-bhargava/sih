import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Shield, Clock, MapPin } from "lucide-react"

export default function SafetyScoreSection() {
  return (
    <section id="safety-score" className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Real-Time Safety Scoring
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Our advanced algorithm analyzes multiple factors to provide you with an accurate, real-time safety
            assessment.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">Current Safety Score</CardTitle>
                  <Badge className="bg-green-100 text-green-800 border-green-200">Excellent</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-4xl font-bold text-primary">92/100</div>
                <Progress value={92} className="h-3" />
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>Location: Safe Zone</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>Time: Day Hours</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-xl">Night Safety Score</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-4xl font-bold text-accent">78/100</div>
                <Progress value={78} className="h-3" />
                <p className="text-sm text-muted-foreground">
                  Enhanced monitoring active during nighttime hours with additional safety protocols.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <CardTitle className="text-base">Threat Level</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">Low</div>
                  <CardDescription className="text-xs">No immediate threats detected</CardDescription>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <CardTitle className="text-base">Trend</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">↗ +5</div>
                  <CardDescription className="text-xs">Improving over last hour</CardDescription>
                </CardContent>
              </Card>
            </div>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg">Scoring Factors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Location Safety</span>
                  <span className="text-sm font-medium">95%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Time of Day</span>
                  <span className="text-sm font-medium">90%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Crowd Density</span>
                  <span className="text-sm font-medium">88%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Weather Conditions</span>
                  <span className="text-sm font-medium">92%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
