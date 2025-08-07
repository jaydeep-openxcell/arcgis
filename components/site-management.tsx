"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Edit, Trash2, Upload, Download } from 'lucide-react'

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

interface SiteManagementProps {
  sites: Site[]
  setSites: (sites: Site[]) => void
}

export default function SiteManagement({ sites, setSites }: SiteManagementProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingSite, setEditingSite] = useState<Site | null>(null)
  const [newSite, setNewSite] = useState({
    name: "",
    address: "",
    program: [] as string[],
    type: "",
    municipality: "",
    population: 0,
    status: "Active",
    lat: 0,
    lng: 0
  })

  const programs = ["Paint", "Lighting", "Solvents", "Pesticides", "PaintShare"]
  const siteTypes = ["Municipal Depot", "Return to Retail", "Event", "Mobile Collection"]
  const statuses = ["Active", "Inactive", "Scheduled", "Pending"]

  const handleAddSite = () => {
    const site: Site = {
      id: Math.max(...sites.map(s => s.id), 0) + 1,
      ...newSite
    }
    setSites([...sites, site])
    setNewSite({
      name: "",
      address: "",
      program: [],
      type: "",
      municipality: "",
      population: 0,
      status: "Active",
      lat: 0,
      lng: 0
    })
    setIsAddDialogOpen(false)
  }

  const handleEditSite = (site: Site) => {
    setEditingSite(site)
    setNewSite({ ...site })
  }

  const handleUpdateSite = () => {
    if (editingSite) {
      setSites(sites.map(s => s.id === editingSite.id ? { ...newSite, id: editingSite.id } : s))
      setEditingSite(null)
      setNewSite({
        name: "",
        address: "",
        program: [],
        type: "",
        municipality: "",
        population: 0,
        status: "Active",
        lat: 0,
        lng: 0
      })
    }
  }

  const handleDeleteSite = (id: number) => {
    setSites(sites.filter(s => s.id !== id))
  }

  const handleProgramChange = (program: string, checked: boolean) => {
    if (checked) {
      setNewSite({ ...newSite, program: [...newSite.program, program] })
    } else {
      setNewSite({ ...newSite, program: newSite.program.filter(p => p !== program) })
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-green-100 text-green-800 border-green-200"
      case "Scheduled": return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Inactive": return "bg-red-100 text-red-800 border-red-200"
      case "Pending": return "bg-blue-100 text-blue-800 border-blue-200"
      default: return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Site Management</CardTitle>
              <CardDescription>
                Manage collection sites, import data, and maintain site information
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Import CSV
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Site
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add New Collection Site</DialogTitle>
                    <DialogDescription>
                      Enter the details for the new collection site
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Site Name</Label>
                      <Input
                        id="name"
                        value={newSite.name}
                        onChange={(e) => setNewSite({ ...newSite, name: e.target.value })}
                        placeholder="Enter site name"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="type">Site Type</Label>
                      <Select value={newSite.type} onValueChange={(value) => setNewSite({ ...newSite, type: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select site type" />
                        </SelectTrigger>
                        <SelectContent>
                          {siteTypes.map((type) => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="col-span-2 space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        value={newSite.address}
                        onChange={(e) => setNewSite({ ...newSite, address: e.target.value })}
                        placeholder="Enter full address"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="municipality">Municipality</Label>
                      <Input
                        id="municipality"
                        value={newSite.municipality}
                        onChange={(e) => setNewSite({ ...newSite, municipality: e.target.value })}
                        placeholder="Enter municipality"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="population">Population Served</Label>
                      <Input
                        id="population"
                        type="number"
                        value={newSite.population}
                        onChange={(e) => setNewSite({ ...newSite, population: parseInt(e.target.value) || 0 })}
                        placeholder="Enter population"
                      />
                    </div>
                    
                    <div className="col-span-2 space-y-2">
                      <Label>Programs</Label>
                      <div className="flex flex-wrap gap-3">
                        {programs.map((program) => (
                          <div key={program} className="flex items-center space-x-2">
                            <Checkbox
                              id={program}
                              checked={newSite.program.includes(program)}
                              onCheckedChange={(checked) => handleProgramChange(program, checked as boolean)}
                            />
                            <Label htmlFor={program} className="text-sm">{program}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="status">Status</Label>
                      <Select value={newSite.status} onValueChange={(value) => setNewSite({ ...newSite, status: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          {statuses.map((status) => (
                            <SelectItem key={status} value={status}>{status}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddSite}>
                      Add Site
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Sites Table */}
      <Card>
        <CardHeader>
          <CardTitle>Collection Sites ({sites.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Site Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Municipality</TableHead>
                <TableHead>Programs</TableHead>
                <TableHead>Population</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sites.map((site) => (
                <TableRow key={site.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{site.name}</div>
                      <div className="text-sm text-gray-600">{site.address}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{site.type}</Badge>
                  </TableCell>
                  <TableCell>{site.municipality}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {site.program.map((prog) => (
                        <Badge key={prog} variant="secondary" className="text-xs">
                          {prog}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>{site.population.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(site.status)}>
                      {site.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditSite(site)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteSite(site.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={!!editingSite} onOpenChange={() => setEditingSite(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Collection Site</DialogTitle>
            <DialogDescription>
              Update the details for this collection site
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Site Name</Label>
              <Input
                id="edit-name"
                value={newSite.name}
                onChange={(e) => setNewSite({ ...newSite, name: e.target.value })}
                placeholder="Enter site name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="edit-type">Site Type</Label>
              <Select value={newSite.type} onValueChange={(value) => setNewSite({ ...newSite, type: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select site type" />
                </SelectTrigger>
                <SelectContent>
                  {siteTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="col-span-2 space-y-2">
              <Label htmlFor="edit-address">Address</Label>
              <Input
                id="edit-address"
                value={newSite.address}
                onChange={(e) => setNewSite({ ...newSite, address: e.target.value })}
                placeholder="Enter full address"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="edit-municipality">Municipality</Label>
              <Input
                id="edit-municipality"
                value={newSite.municipality}
                onChange={(e) => setNewSite({ ...newSite, municipality: e.target.value })}
                placeholder="Enter municipality"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="edit-population">Population Served</Label>
              <Input
                id="edit-population"
                type="number"
                value={newSite.population}
                onChange={(e) => setNewSite({ ...newSite, population: parseInt(e.target.value) || 0 })}
                placeholder="Enter population"
              />
            </div>
            
            <div className="col-span-2 space-y-2">
              <Label>Programs</Label>
              <div className="flex flex-wrap gap-3">
                {programs.map((program) => (
                  <div key={program} className="flex items-center space-x-2">
                    <Checkbox
                      id={`edit-${program}`}
                      checked={newSite.program.includes(program)}
                      onCheckedChange={(checked) => handleProgramChange(program, checked as boolean)}
                    />
                    <Label htmlFor={`edit-${program}`} className="text-sm">{program}</Label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="edit-status">Status</Label>
              <Select value={newSite.status} onValueChange={(value) => setNewSite({ ...newSite, status: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingSite(null)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateSite}>
              Update Site
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
