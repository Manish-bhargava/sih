import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Shield, Clock, MapPin, AlertTriangle } from "lucide-react"

export default function SafetyScoreSection() {
  return (
    <section className="py-12 bg-muted/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Your Safety Score</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our advanced algorithms analyze multiple factors to provide you with a comprehensive safety assessment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Overall Safety</CardTitle>
                <Shield className="h-5 w-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">87%</div>
              <div className="text-xs text-muted-foreground">+2.1% from last week</div>
              <Progress value={87} className="h-2 mt-4" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Response Time</CardTitle>
                <Clock className="h-5 w-5 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">92%</div>
              <div className="text-xs text-muted-foreground">+5.3% from last week</div>
              <Progress value={92} className="h-2 mt-4" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Location Safety</CardTitle>
                <MapPin className="h-5 w-5 text-green-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">94%</div>
              <div className="text-xs text-muted-foreground">+1.2% from last week</div>
              <Progress value={94} className="h-2 mt-4" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Threat Level</CardTitle>
                <AlertTriangle className="h-5 w-5 text-yellow-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">Low</div>
              <div className="text-xs text-muted-foreground">No active threats detected</div>
              <Progress value={15} className="h-2 mt-4" />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
