"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { AlertTriangle, CheckCircle, TrendingUp, TrendingDown, Settings } from 'lucide-react'
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface Site {
  id: number
  name: string
  address: string
  program: string[]
  type: string
  municipality: string
  population: number
  status: string
  lat: number
  lng: number
}

interface Municipality {
  id: number
  name: string
  population: number
  tier: string
  region: string
}

interface ComplianceResult {
  municipality: string
  program: string
  required: number
  actual: number
  shortfall: number
  excess: number
  complianceRate: number
  status: "compliant" | "shortfall" | "excess"
}

interface ComplianceAnalysisProps {
  sites: Site[]
  municipalities: Municipality[]
}

export default function ComplianceAnalysis({ sites, municipalities }: ComplianceAnalysisProps) {
  const [selectedProgram, setSelectedProgram] = useState("all")
  const [applyAdjacentLogic, setApplyAdjacentLogic] = useState(true)
  const [applyEventOffsets, setApplyEventOffsets] = useState(true)
  const [complianceResults, setComplianceResults] = useState<ComplianceResult[]>([])

  const programs = ["Paint", "Lighting", "Solvents", "Pesticides"]

  // Calculate compliance requirements based on regulatory logic
  const calculateRequirements = (population: number, program: string) => {
    switch (program) {
      case "Paint":
        if (population >= 5000 && population <= 500000) {
          return Math.ceil(population / 40000)
        } else if (population > 500000) {
          return 13 + Math.ceil((population - 500000) / 150000)
        }
        return population >= 1000 ? 1 : 0

      case "Solvents":
      case "Pesticides":
        if (population >= 10000 && population <= 500000) {
          return Math.ceil(population / 250000)
        } else if (population > 500000) {
          return 2 + Math.ceil((population - 500000) / 300000)
        }
        return population >= 1000 ? 1 : 0

      case "Lighting":
        if (population >= 1000 && population <= 500000) {
          return Math.ceil(population / 15000)
        } else if (population > 500000) {
          return 34 + Math.ceil((population - 500000) / 50000)
        }
        return 0

      default:
        return 0
    }
  }

  useEffect(() => {
    const results: ComplianceResult[] = []

    municipalities.forEach((municipality) => {
      programs.forEach((program) => {
        const required = calculateRequirements(municipality.population, program)
        const municipalitySites = sites.filter(
          site => site.municipality === municipality.name && 
          site.program.includes(program) && 
          site.status === "Active"
        )
        
        const actual = municipalitySites.length
        const shortfall = Math.max(0, required - actual)
        const excess = Math.max(0, actual - required)
        const complianceRate = required > 0 ? (actual / required) * 100 : 100

        let status: "compliant" | "shortfall" | "excess" = "compliant"
        if (shortfall > 0) status = "shortfall"
        else if (excess > 0) status = "excess"

        results.push({
          municipality: municipality.name,
          program,
          required,
          actual,
          shortfall,
          excess,
          complianceRate,
          status
        })
      })
    })

    setComplianceResults(results)
  }, [sites, municipalities, applyAdjacentLogic, applyEventOffsets])

  const filteredResults = selectedProgram === "all" 
    ? complianceResults 
    : complianceResults.filter(r => r.program === selectedProgram)

  const summaryStats = {
    totalCompliant: filteredResults.filter(r => r.status === "compliant").length,
    totalShortfalls: filteredResults.filter(r => r.status === "shortfall").length,
    totalExcesses: filteredResults.filter(r => r.status === "excess").length,
    totalShortfallSites: filteredResults.reduce((sum, r) => sum + r.shortfall, 0),
    totalExcessSites: filteredResults.reduce((sum, r) => sum + r.excess, 0)
  }

  const chartData = municipalities.map(municipality => {
    const municipalityResults = filteredResults.filter(r => r.municipality === municipality.name)
    const totalRequired = municipalityResults.reduce((sum, r) => sum + r.required, 0)
    const totalActual = municipalityResults.reduce((sum, r) => sum + r.actual, 0)
    const complianceRate = totalRequired > 0 ? (totalActual / totalRequired) * 100 : 100

    return {
      municipality: municipality.name,
      required: totalRequired,
      actual: totalActual,
      complianceRate,
      status: complianceRate >= 100 ? "compliant" : "shortfall"
    }
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "compliant": return "bg-green-100 text-green-800 border-green-200"
      case "shortfall": return "bg-red-100 text-red-800 border-red-200"
      case "excess": return "bg-blue-100 text-blue-800 border-blue-200"
      default: return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Compliance Analysis</CardTitle>
              <CardDescription>
                Assess regulatory compliance for HSP and EEE collection sites
              </CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <Label htmlFor="adjacent-logic">Adjacent Logic</Label>
                <Switch
                  id="adjacent-logic"
                  checked={applyAdjacentLogic}
                  onCheckedChange={setApplyAdjacentLogic}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Label htmlFor="event-offsets">Event Offsets</Label>
                <Switch
                  id="event-offsets"
                  checked={applyEventOffsets}
                  onCheckedChange={setApplyEventOffsets}
                />
              </div>
              <Select value={selectedProgram} onValueChange={setSelectedProgram}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Select program" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Programs</SelectItem>
                  {programs.map((program) => (
                    <SelectItem key={program} value={program}>{program}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliant</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{summaryStats.totalCompliant}</div>
            <p className="text-xs text-muted-foreground">
              Municipality-program combinations
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Shortfalls</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{summaryStats.totalShortfalls}</div>
            <p className="text-xs text-muted-foreground">
              Need {summaryStats.totalShortfallSites} more sites
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Excesses</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{summaryStats.totalExcesses}</div>
            <p className="text-xs text-muted-foreground">
              {summaryStats.totalExcessSites} sites available
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Rate</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((summaryStats.totalCompliant / filteredResults.length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Compliance rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sites</CardTitle>
            <div className="h-4 w-4 bg-gray-400 rounded-full" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {filteredResults.reduce((sum, r) => sum + r.actual, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Active collection sites
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Compliance by Municipality</CardTitle>
          <CardDescription>
            Required vs actual sites for {selectedProgram === "all" ? "all programs" : selectedProgram}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              required: {
                label: "Required",
                color: "hsl(var(--chart-1))",
              },
              actual: {
                label: "Actual",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="municipality" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="required" fill="var(--color-required)" name="Required" />
                <Bar dataKey="actual" fill="var(--color-actual)" name="Actual" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Detailed Results Table */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Compliance Results</CardTitle>
          <CardDescription>
            Municipality-level compliance analysis for {selectedProgram === "all" ? "all programs" : selectedProgram}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Municipality</TableHead>
                <TableHead>Program</TableHead>
                <TableHead>Required</TableHead>
                <TableHead>Actual</TableHead>
                <TableHead>Shortfall</TableHead>
                <TableHead>Excess</TableHead>
                <TableHead>Compliance Rate</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredResults.map((result, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{result.municipality}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{result.program}</Badge>
                  </TableCell>
                  <TableCell>{result.required}</TableCell>
                  <TableCell>{result.actual}</TableCell>
                  <TableCell>
                    {result.shortfall > 0 && (
                      <span className="text-red-600 font-medium">{result.shortfall}</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {result.excess > 0 && (
                      <span className="text-blue-600 font-medium">{result.excess}</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={Math.min(result.complianceRate, 100)} className="w-16" />
                      <span className="text-sm">{Math.round(result.complianceRate)}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(result.status)}>
                      {result.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
