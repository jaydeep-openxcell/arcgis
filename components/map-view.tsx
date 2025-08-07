"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Layers, Filter, Download } from 'lucide-react'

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

interface MapViewProps {
  sites: Site[]
  municipalities: Municipality[]
}

export default function MapView({ sites, municipalities }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // In a real implementation, this would initialize Leaflet or ArcGIS map
    // For now, we'll show a placeholder with site information
  }, [sites])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-green-100 text-green-800 border-green-200"
      case "Scheduled": return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Inactive": return "bg-red-100 text-red-800 border-red-200"
      default: return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Municipal Depot": return "bg-blue-100 text-blue-800 border-blue-200"
      case "Return to Retail": return "bg-purple-100 text-purple-800 border-purple-200"
      case "Event": return "bg-orange-100 text-orange-800 border-orange-200"
      default: return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Map Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Layers className="w-4 h-4 mr-2" />
            Layers
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export Map
        </Button>
      </div>

      {/* Map Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Placeholder */}
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-0">
              <div 
                ref={mapRef}
                className="h-[600px] bg-gradient-to-br from-blue-50 to-green-50 rounded-lg flex items-center justify-center relative overflow-hidden"
              >
                {/* Map placeholder with site markers */}
                <div className="absolute inset-0 bg-gray-100 opacity-20"></div>
                <div className="text-center z-10">
                  <div className="text-lg font-semibold text-gray-700 mb-2">Interactive Map View</div>
                  <div className="text-sm text-gray-600 mb-4">
                    ArcGIS integration would display collection sites and municipal boundaries here
                  </div>
                  
                  {/* Sample site markers */}
                  <div className="absolute top-20 left-20 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
                  <div className="absolute top-32 right-32 w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg"></div>
                  <div className="absolute bottom-24 left-1/3 w-4 h-4 bg-orange-500 rounded-full border-2 border-white shadow-lg"></div>
                  
                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg text-left">
                    <div className="text-xs font-semibold mb-2">Legend</div>
                    <div className="flex items-center gap-2 text-xs mb-1">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span>Municipal Depot</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs mb-1">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span>Return to Retail</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <span>Collection Event</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Site Information Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Collection Sites</CardTitle>
              <CardDescription>
                {sites.length} sites across Ontario
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {sites.map((site) => (
                <div key={site.id} className="border rounded-lg p-3 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-sm">{site.name}</h4>
                      <p className="text-xs text-gray-600">{site.address}</p>
                    </div>
                    <Badge variant="outline" className={getStatusColor(site.status)}>
                      {site.status}
                    </Badge>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="outline" className={getTypeColor(site.type)}>
                      {site.type}
                    </Badge>
                    {site.program.map((prog) => (
                      <Badge key={prog} variant="secondary" className="text-xs">
                        {prog}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="text-xs text-gray-600">
                    <div>Municipality: {site.municipality}</div>
                    <div>Population: {site.population.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Municipalities</CardTitle>
              <CardDescription>
                {municipalities.length} municipalities tracked
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {municipalities.map((municipality) => (
                <div key={municipality.id} className="border rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-sm">{municipality.name}</h4>
                    <Badge variant="outline">
                      {municipality.tier} Tier
                    </Badge>
                  </div>
                  <div className="text-xs text-gray-600">
                    <div>Population: {municipality.population.toLocaleString()}</div>
                    <div>Region: {municipality.region}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
