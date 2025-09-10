"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Shield, AlertTriangle, TrendingUp, Eye, Target } from 'lucide-react'

export default function RiskAssessment() {
  const riskMatrix = [
    { area: "Underground Operations", likelihood: 4, consequence: 4, riskScore: 16, level: "High", controls: 8, residualRisk: 8 },
    { area: "Tailings Management", likelihood: 3, consequence: 5, riskScore: 15, level: "High", controls: 6, residualRisk: 6 },
    { area: "Processing Plant", likelihood: 3, consequence: 3, riskScore: 9, level: "Medium", controls: 5, residualRisk: 4 },
    { area: "Surface Operations", likelihood: 2, consequence: 3, riskScore: 6, level: "Medium", controls: 4, residualRisk: 3 },
    { area: "Administration", likelihood: 1, consequence: 2, riskScore: 2, level: "Low", controls: 2, residualRisk: 1 }
  ]

  const criticalRisks = [
    {
      id: "RISK-001",
      hazard: "Ground instability - Underground",
      consequence: "Fatality, equipment damage",
      likelihood: "Possible",
      riskLevel: "High",
      controls: ["Ground support systems", "Geological monitoring", "Restricted access zones"],
      status: "Active monitoring",
      lastReview: "2024-01-10",
      nextReview: "2024-02-10"
    },
    {
      id: "RISK-002", 
      hazard: "Tailings dam failure",
      consequence: "Environmental catastrophe",
      likelihood: "Unlikely",
      riskLevel: "High",
      controls: ["Daily inspections", "Piezometer monitoring", "Emergency response plan"],
      status: "Under control",
      lastReview: "2024-01-08",
      nextReview: "2024-02-08"
    },
    {
      id: "RISK-003",
      hazard: "Dust exposure - Processing",
      consequence: "Occupational lung disease",
      likelihood: "Likely",
      riskLevel: "Medium",
      controls: ["Dust suppression", "PPE requirements", "Health monitoring"],
      status: "Controlled",
      lastReview: "2024-01-12",
      nextReview: "2024-02-12"
    }
  ]

  const getRiskBadge = (level: string) => {
    switch (level) {
      case "High":
        return <Badge variant="destructive">High Risk</Badge>
      case "Medium":
        return <Badge className="bg-orange-100 text-orange-800">Medium Risk</Badge>
      case "Low":
        return <Badge className="bg-green-100 text-green-800">Low Risk</Badge>
      default:
        return <Badge variant="secondary">{level}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Risk Assessment & Management</h2>
        <p className="text-muted-foreground">Systematic identification and control of operational risks</p>
      </div>

      {/* Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Risk Areas</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">2</div>
            <p className="text-xs text-muted-foreground">Require immediate attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Medium Risk Areas</CardTitle>
            <Eye className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">2</div>
            <p className="text-xs text-muted-foreground">Regular monitoring</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Control Effectiveness</CardTitle>
            <Shield className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">85%</div>
            <p className="text-xs text-muted-foreground">Average effectiveness</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Reviews Due</CardTitle>
            <Target className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">3</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Matrix */}
        <Card>
          <CardHeader>
            <CardTitle>Risk Assessment Matrix</CardTitle>
            <CardDescription>Risk levels by operational area</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Area</TableHead>
                    <TableHead>Likelihood</TableHead>
                    <TableHead>Consequence</TableHead>
                    <TableHead>Risk Score</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Residual Risk</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {riskMatrix.map((risk, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{risk.area}</TableCell>
                      <TableCell>{risk.likelihood}</TableCell>
                      <TableCell>{risk.consequence}</TableCell>
                      <TableCell className="font-bold">{risk.riskScore}</TableCell>
                      <TableCell>{getRiskBadge(risk.level)}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Progress value={(risk.residualRisk / risk.riskScore) * 100} className="w-16 h-2" />
                          <span className="text-xs">{risk.residualRisk}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Risk Control Effectiveness */}
        <Card>
          <CardHeader>
            <CardTitle>Control Effectiveness</CardTitle>
            <CardDescription>Effectiveness of risk control measures</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {riskMatrix.map((risk, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-sm">{risk.area}</span>
                    <span className="text-sm">{Math.round(((risk.riskScore - risk.residualRisk) / risk.riskScore) * 100)}%</span>
                  </div>
                  <Progress value={((risk.riskScore - risk.residualRisk) / risk.riskScore) * 100} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{risk.controls} controls active</span>
                    <span>Risk reduced from {risk.riskScore} to {risk.residualRisk}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Critical Risks */}
      <Card>
        <CardHeader>
          <CardTitle>Critical Risk Register</CardTitle>
          <CardDescription>High-priority risks requiring active management</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {criticalRisks.map((risk, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium">{risk.id}</span>
                      {getRiskBadge(risk.riskLevel)}
                    </div>
                    <h4 className="font-medium text-gray-900">{risk.hazard}</h4>
                    <p className="text-sm text-gray-600">Potential consequence: {risk.consequence}</p>
                  </div>
                  <Badge variant="outline">{risk.likelihood}</Badge>
                </div>
                
                <div className="mb-3">
                  <span className="text-sm font-medium text-gray-700">Control Measures:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {risk.controls.map((control, controlIndex) => (
                      <Badge key={controlIndex} variant="outline" className="text-xs">
                        {control}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
                  <div>
                    <span className="text-gray-500">Status:</span>
                    <p className="font-medium">{risk.status}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Last Review:</span>
                    <p className="font-medium">{risk.lastReview}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Next Review:</span>
                    <p className="font-medium">{risk.nextReview}</p>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">Update Controls</Button>
                  <Button size="sm">Review Risk</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
