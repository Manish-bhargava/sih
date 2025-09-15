"use client"

import DashboardHeader from "@/components/dashboardComponents/dashboard-header"
import SafetyScorePanel from "@/components/dashboardComponents/saftey-score-panel"
import MobileAppSimulator from "@/components/dashboardComponents/mobile-app-simulator"
import SafetyAlertsPanel from "@/components/dashboardComponents/saftey-alerts-panel"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardHeader />
      <main className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          <SafetyScorePanel />
          <MobileAppSimulator />
          <SafetyAlertsPanel />
        </div>
      </main>
    </div>
  )
}