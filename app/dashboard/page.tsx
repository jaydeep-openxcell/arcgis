"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, AlertTriangle, CheckCircle, FileText, Upload } from 'lucide-react'
import MapView from "@/components/map-view"
import SiteManagement from "@/components/site-management"
import ComplianceAnalysis from "@/components/compliance-analysis"
import ReallocationTools from "@/components/reallocation-tools"
import ReportsExport from "@/components/reports-export"
import UserMenu from "@/components/user-menu"
import AuthGuard from "@/components/auth-guard"

export default function Dashboard() {
  const [sites, setSites] = useState([])
  const [municipalities, setMunicipalities] = useState([])
  const [complianceData, setComplianceData] = useState(null)

  // Mock data initialization
  useEffect(() => {
    // Initialize with sample data
    const sampleSites = [
      {
        id: 1,
        name: "Toronto Municipal Depot",
        address: "123 Main St, Toronto, ON",
        program: ["Paint", "Lighting"],
        type: "Municipal Depot",
        municipality: "Toronto",
        population: 2794356,
        status: "Active",
        lat: 43.6532,
        lng: -79.3832
      },
      {
        id: 2,
        name: "Mississauga R2R Site",
        address: "456 Oak Ave, Mississauga, ON",
        program: ["Solvents"],
        type: "Return to Retail",
        municipality: "Mississauga",
        population: 717961,
        status: "Active",
        lat: 43.5890,
        lng: -79.6441
      },
      {
        id: 3,
        name: "Hamilton Collection Event",
        address: "789 Pine St, Hamilton, ON",
        program: ["Paint", "Pesticides"],
        type: "Event",
        municipality: "Hamilton",
        population: 536917,
        status: "Scheduled",
        lat: 43.2557,
        lng: -79.8711
      }
    ]

    const sampleMunicipalities = [
      { id: 1, name: "Toronto", population: 2794356, tier: "Single", region: "GTA" },
      { id: 2, name: "Mississauga", population: 717961, tier: "Lower", region: "Peel" },
      { id: 3, name: "Hamilton", population: 536917, tier: "Single", region: "Hamilton" }
    ]

    setSites(sampleSites)
    setMunicipalities(sampleMunicipalities)
    
    // Calculate compliance data
    calculateCompliance(sampleSites, sampleMunicipalities)
  }, [])

  const calculateCompliance = (sitesData, municipalitiesData) => {
    const compliance = {
      totalSites: sitesData.length,
      compliantMunicipalities: 2,
      totalMunicipalities: municipalitiesData.length,
      shortfalls: 5,
      excesses: 2
    }
    setComplianceData(compliance)
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <header className="border-b bg-white">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">ArcGIS Compliance Tool</h1>
                <p className="text-gray-600">Ontario HSP & EEE Collection Site Assessment</p>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  Phase 1 - Ontario
                </Badge>
                <Button variant="outline" size="sm">
                  <Upload className="w-4 h-4 mr-2" />
                  Import Data
                </Button>
                <UserMenu />
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-6">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Sites</CardTitle>
                <MapPin className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{complianceData?.totalSites || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Across {complianceData?.totalMunicipalities || 0} municipalities
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {complianceData ? Math.round((complianceData.compliantMunicipalities / complianceData.totalMunicipalities) * 100) : 0}%
                </div>
                <p className="text-xs text-muted-foreground">
                  {complianceData?.compliantMunicipalities || 0} of {complianceData?.totalMunicipalities || 0} compliant
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Shortfalls</CardTitle>
                <AlertTriangle className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{complianceData?.shortfalls || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Sites needed for compliance
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Excesses</CardTitle>
                <FileText className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{complianceData?.excesses || 0}</div>
                <p className="text-xs text-muted-foreground">
                  Available for reallocation
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="map" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="map">Map View</TabsTrigger>
              <TabsTrigger value="sites">Site Management</TabsTrigger>
              <TabsTrigger value="compliance">Compliance Analysis</TabsTrigger>
              <TabsTrigger value="reallocation">Reallocation</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="map" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Interactive Map</CardTitle>
                  <CardDescription>
                    View collection sites, municipal boundaries, and compliance status
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <MapView sites={sites} municipalities={municipalities} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sites" className="space-y-6">
              <SiteManagement sites={sites} setSites={setSites} />
            </TabsContent>

            <TabsContent value="compliance" className="space-y-6">
              <ComplianceAnalysis sites={sites} municipalities={municipalities} />
            </TabsContent>

            <TabsContent value="reallocation" className="space-y-6">
              <ReallocationTools sites={sites} municipalities={municipalities} />
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <ReportsExport sites={sites} municipalities={municipalities} complianceData={complianceData} />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </AuthGuard>
  )
}
