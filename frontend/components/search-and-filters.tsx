"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Search, Filter, X, ChevronDown, ChevronUp } from "lucide-react"

interface FilterState {
  search: string
  domain: string
  location: string
  stipendRange: string
  duration: string
  type: string
}

interface SearchAndFiltersProps {
  onFiltersChange: (filters: FilterState) => void
  resultsCount: number
}

export function SearchAndFilters({ onFiltersChange, resultsCount }: SearchAndFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    domain: "",
    location: "",
    stipendRange: "",
    duration: "",
    type: "",
  })
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const domains = [
    "Technology",
    "Finance",
    "Healthcare",
    "Education",
    "Marketing",
    "Design",
    "Engineering",
    "Research",
    "Consulting",
    "Non-Profit",
    "Media",
    "Government",
  ]

  const locations = [
    "Bangalore, Karnataka",
    "Mumbai, Maharashtra",
    "Delhi, NCR",
    "Pune, Maharashtra",
    "Hyderabad, Telangana",
    "Chennai, Tamil Nadu",
    "Kolkata, West Bengal",
    "Ahmedabad, Gujarat",
    "Remote",
  ]

  const stipendRanges = [
    { label: "Unpaid", value: "0-0" },
    { label: "₹5,000 - ₹15,000", value: "5000-15000" },
    { label: "₹15,000 - ₹25,000", value: "15000-25000" },
    { label: "₹25,000 - ₹35,000", value: "25000-35000" },
    { label: "₹35,000+", value: "35000-999999" },
  ]

  const durations = ["2 months", "3 months", "4 months", "5 months", "6 months", "6+ months"]

  const types = ["Full-time", "Part-time", "Remote", "Hybrid"]

  const updateFilter = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange(newFilters)
  }

  const clearAllFilters = () => {
    const clearedFilters: FilterState = {
      search: "",
      domain: "",
      location: "",
      stipendRange: "",
      duration: "",
      type: "",
    }
    setFilters(clearedFilters)
    onFiltersChange(clearedFilters)
  }

  const getActiveFiltersCount = () => {
    return Object.values(filters).filter((value) => value !== "").length
  }

  const activeFiltersCount = getActiveFiltersCount()

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search internships by title, company, or skills..."
          value={filters.search}
          onChange={(e) => updateFilter("search", e.target.value)}
          className="pl-10 h-12 text-base"
        />
      </div>

      {/* Filter Toggle and Results Count */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Collapsible open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Filter className="h-4 w-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge
                    variant="secondary"
                    className="ml-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                  >
                    {activeFiltersCount}
                  </Badge>
                )}
                {isFiltersOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            </CollapsibleTrigger>
          </Collapsible>

          {activeFiltersCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-muted-foreground">
              <X className="h-4 w-4 mr-1" />
              Clear all
            </Button>
          )}
        </div>

        <p className="text-sm text-muted-foreground">
          {resultsCount} {resultsCount === 1 ? "internship" : "internships"} found
        </p>
      </div>

      {/* Active Filters Display */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {filters.domain && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Domain: {filters.domain}
              <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => updateFilter("domain", "")} />
            </Badge>
          )}
          {filters.location && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Location: {filters.location}
              <X
                className="h-3 w-3 cursor-pointer hover:text-destructive"
                onClick={() => updateFilter("location", "")}
              />
            </Badge>
          )}
          {filters.stipendRange && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Stipend: {stipendRanges.find((r) => r.value === filters.stipendRange)?.label}
              <X
                className="h-3 w-3 cursor-pointer hover:text-destructive"
                onClick={() => updateFilter("stipendRange", "")}
              />
            </Badge>
          )}
          {filters.duration && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Duration: {filters.duration}
              <X
                className="h-3 w-3 cursor-pointer hover:text-destructive"
                onClick={() => updateFilter("duration", "")}
              />
            </Badge>
          )}
          {filters.type && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Type: {filters.type}
              <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => updateFilter("type", "")} />
            </Badge>
          )}
        </div>
      )}

      {/* Collapsible Filters */}
      <Collapsible open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
        <CollapsibleContent>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Filter Options</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Domain Filter */}
                <div className="space-y-2">
                  <Label htmlFor="domain">Domain</Label>
                  <Select value={filters.domain} onValueChange={(value) => updateFilter("domain", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select domain" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Domains</SelectItem>
                      {domains.map((domain) => (
                        <SelectItem key={domain} value={domain}>
                          {domain}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Location Filter */}
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Select value={filters.location} onValueChange={(value) => updateFilter("location", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      {locations.map((location) => (
                        <SelectItem key={location} value={location}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Stipend Range Filter */}
                <div className="space-y-2">
                  <Label htmlFor="stipend">Stipend Range</Label>
                  <Select value={filters.stipendRange} onValueChange={(value) => updateFilter("stipendRange", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any Stipend</SelectItem>
                      {stipendRanges.map((range) => (
                        <SelectItem key={range.value} value={range.value}>
                          {range.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Duration Filter */}
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Select value={filters.duration} onValueChange={(value) => updateFilter("duration", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any Duration</SelectItem>
                      {durations.map((duration) => (
                        <SelectItem key={duration} value={duration}>
                          {duration}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Type Filter */}
                <div className="space-y-2">
                  <Label htmlFor="type">Type</Label>
                  <Select value={filters.type} onValueChange={(value) => updateFilter("type", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {types.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
