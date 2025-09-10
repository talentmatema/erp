"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Camera, MapPin, Clock, User, FileText } from 'lucide-react'

export default function IncidentReporting() {
  const [formData, setFormData] = useState({
    incidentType: "",
    severity: "",
    location: "",
    description: "",
    immediateActions: "",
    witnesses: "",
    injuries: false,
    environmentalImpact: false,
    equipmentDamage: false
  })

  const incidentTypes = [
    "Safety Incident",
    "Near Miss",
    "Environmental Incident",
    "Health Incident",
    "Security Incident",
    "Equipment Failure",
    "Process Deviation"
  ]

  const severityLevels = [
    { value: "1", label: "Catastrophic", description: "Fatality or permanent disability" },
    { value: "2", label: "Major", description: "Lost time injury or significant environmental impact" },
    { value: "3", label: "Moderate", description: "Medical treatment required" },
    { value: "4", label: "Minor", description: "First aid treatment only" },
    { value: "5", label: "Negligible", description: "No injury or minimal impact" }
  ]

  const locations = [
    "Underground Level 1",
    "Underground Level 2", 
    "Underground Level 3",
    "Processing Plant",
    "Tailings Dam",
    "Administration Building",
    "Maintenance Workshop",
    "Surface Operations",
    "Access Roads",
    "Accommodation Facility"
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Incident reported:", formData)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-lg p-6 text-white">
        <div className="flex items-center space-x-4">
          <AlertTriangle className="w-8 h-8" />
          <div>
            <h2 className="text-2xl font-bold">Incident Reporting System</h2>
            <p className="text-red-100">Report safety, health, and environmental incidents immediately</p>
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-700 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Emergency Contacts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <div className="font-medium">Emergency Services</div>
              <div className="text-red-600 font-bold">911 / Emergency Radio Channel 1</div>
            </div>
            <div>
              <div className="font-medium">Mine Control Room</div>
              <div className="text-red-600 font-bold">Ext. 2000 / Radio Channel 2</div>
            </div>
            <div>
              <div className="font-medium">SHE Manager</div>
              <div className="text-red-600 font-bold">Ext. 2100 / Mobile: +1-555-0199</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Reporting Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Incident Report Form</CardTitle>
            <CardDescription>Complete all required fields. Report immediately for critical incidents.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="reporter">Reporter Name *</Label>
                  <Input id="reporter" placeholder="Your full name" required />
                </div>
                <div>
                  <Label htmlFor="employeeId">Employee ID *</Label>
                  <Input id="employeeId" placeholder="Employee ID" required />
                </div>
                <div>
                  <Label htmlFor="department">Department *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mining">Mining Operations</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="environmental">Environmental</SelectItem>
                      <SelectItem value="security">Security</SelectItem>
                      <SelectItem value="administration">Administration</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="shift">Shift *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select shift" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="day">Day Shift (06:00-18:00)</SelectItem>
                      <SelectItem value="night">Night Shift (18:00-06:00)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Incident Details */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="incidentType">Incident Type *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select incident type" />
                    </SelectTrigger>
                    <SelectContent>
                      {incidentTypes.map(type => (
                        <SelectItem key={type} value={type.toLowerCase().replace(' ', '-')}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Severity Level *</Label>
                  <RadioGroup className="mt-2">
                    {severityLevels.map(level => (
                      <div key={level.value} className="flex items-start space-x-2 p-3 border rounded-lg">
                        <RadioGroupItem value={level.value} id={level.value} />
                        <div className="flex-1">
                          <Label htmlFor={level.value} className="font-medium cursor-pointer">
                            Level {level.value}: {level.label}
                          </Label>
                          <p className="text-sm text-muted-foreground">{level.description}</p>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div>
                  <Label htmlFor="location">Location *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map(location => (
                        <SelectItem key={location} value={location.toLowerCase().replace(' ', '-')}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="incidentDate">Date of Incident *</Label>
                    <Input id="incidentDate" type="date" required />
                  </div>
                  <div>
                    <Label htmlFor="incidentTime">Time of Incident *</Label>
                    <Input id="incidentTime" type="time" required />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">Detailed Description *</Label>
                <Textarea 
                  id="description" 
                  placeholder="Describe what happened, including sequence of events, conditions, and contributing factors..."
                  className="min-h-32"
                  required
                />
              </div>

              {/* Impact Assessment */}
              <div>
                <Label>Impact Assessment</Label>
                <div className="mt-2 space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="injuries" />
                    <Label htmlFor="injuries">Personal injury occurred</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="environmental" />
                    <Label htmlFor="environmental">Environmental impact</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="equipment" />
                    <Label htmlFor="equipment">Equipment damage</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="production" />
                    <Label htmlFor="production">Production impact</Label>
                  </div>
                </div>
              </div>

              {/* Immediate Actions */}
              <div>
                <Label htmlFor="immediateActions">Immediate Actions Taken</Label>
                <Textarea 
                  id="immediateActions" 
                  placeholder="Describe immediate actions taken to secure the area, provide first aid, contain environmental impact, etc."
                  className="min-h-24"
                />
              </div>

              {/* Witnesses */}
              <div>
                <Label htmlFor="witnesses">Witnesses</Label>
                <Textarea 
                  id="witnesses" 
                  placeholder="List names and contact details of witnesses"
                  className="min-h-20"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex space-x-4">
                <Button type="submit" className="bg-red-600 hover:bg-red-700">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Submit Incident Report
                </Button>
                <Button type="button" variant="outline">
                  Save as Draft
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Reporting Guidelines */}
        <Card>
          <CardHeader>
            <CardTitle>Reporting Guidelines</CardTitle>
            <CardDescription>Important information for incident reporting</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-medium text-red-800 mb-2">Critical Incidents</h4>
              <p className="text-sm text-red-700">
                Report immediately by phone/radio before completing this form for:
              </p>
              <ul className="text-sm text-red-700 mt-2 space-y-1">
                <li>• Fatalities or serious injuries</li>
                <li>• Environmental spills</li>
                <li>• Structural failures</li>
                <li>• Gas emissions</li>
                <li>• Equipment fires</li>
              </ul>
            </div>

            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <h4 className="font-medium text-orange-800 mb-2">Near Miss Reporting</h4>
              <p className="text-sm text-orange-700">
                Report all near misses - they help prevent future incidents. No blame culture applies.
              </p>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">Timeline Requirements</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Critical: Immediate notification</li>
                <li>• Major: Within 2 hours</li>
                <li>• Minor: Within 24 hours</li>
                <li>• Near Miss: Within 48 hours</li>
              </ul>
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-medium text-green-800 mb-2">Support Available</h4>
              <p className="text-sm text-green-700">
                Employee Assistance Program available 24/7 for counseling and support.
              </p>
              <p className="text-sm text-green-700 font-medium mt-1">
                Call: 1-800-SUPPORT
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
