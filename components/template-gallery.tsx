"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Search,
  FileText,
  Calendar,
  Shield,
  MoreHorizontal,
  Copy,
  Lock,
  Archive,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Users,
  Database,
  Settings,
  BarChart,
  Globe,
} from "lucide-react"

interface Template {
  id: string
  name: string
  description: string
  category: string
  icon: React.ReactNode
  status: "Published" | "Draft"
  questions: number
  lastModified: string
}

interface TemplateGalleryProps {
  onSelectTemplate: (template: Template) => void
  onCreateCustom: () => void
}

export function TemplateGallery({ onSelectTemplate, onCreateCustom }: TemplateGalleryProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const [activeTab, setActiveTab] = useState<"templates" | "archive">("templates")
  const itemsPerPage = 8

  const templates: Template[] = [
    {
      id: "1",
      name: "EPRA - Ranjeet -Gaurav2",
      description: "Enterprise risk assessment template",
      category: "Risk Assessment",
      icon: <Shield className="h-8 w-8 text-green-600" />,
      status: "Published",
      questions: 15,
      lastModified: "2 days ago",
    },
    {
      id: "2",
      name: "Data Mapping Evergreen Assessment",
      description: "Comprehensive data mapping assessment",
      category: "Data Assessment",
      icon: <FileText className="h-8 w-8 text-blue-600" />,
      status: "Published",
      questions: 23,
      lastModified: "1 week ago",
    },
    {
      id: "3",
      name: "Walmart EPRA 2.0 (Draft)",
      description: "Updated enterprise privacy risk assessment",
      category: "Risk Assessment",
      icon: <Shield className="h-8 w-8 text-orange-600" />,
      status: "Draft",
      questions: 8,
      lastModified: "3 days ago",
    },
    {
      id: "4",
      name: "Asset Decomm Pending Deletion or Migration",
      description: "Asset decommissioning workflow template",
      category: "Asset Management",
      icon: <Calendar className="h-8 w-8 text-purple-600" />,
      status: "Published",
      questions: 12,
      lastModified: "5 days ago",
    },
    {
      id: "5",
      name: "Employee Onboarding Survey",
      description: "Comprehensive new employee feedback form",
      category: "HR Assessment",
      icon: <Users className="h-8 w-8 text-indigo-600" />,
      status: "Published",
      questions: 18,
      lastModified: "1 day ago",
    },
    {
      id: "6",
      name: "Database Security Audit",
      description: "Security assessment for database systems",
      category: "Security Assessment",
      icon: <Database className="h-8 w-8 text-red-600" />,
      status: "Draft",
      questions: 25,
      lastModified: "4 days ago",
    },
    {
      id: "7",
      name: "System Configuration Review",
      description: "Technical system configuration assessment",
      category: "Technical Assessment",
      icon: <Settings className="h-8 w-8 text-gray-600" />,
      status: "Published",
      questions: 14,
      lastModified: "6 days ago",
    },
    {
      id: "8",
      name: "Performance Analytics Template",
      description: "Employee performance evaluation form",
      category: "HR Assessment",
      icon: <BarChart className="h-8 w-8 text-yellow-600" />,
      status: "Published",
      questions: 20,
      lastModified: "1 week ago",
    },
    {
      id: "9",
      name: "Global Compliance Check",
      description: "International compliance assessment template",
      category: "Compliance",
      icon: <Globe className="h-8 w-8 text-teal-600" />,
      status: "Draft",
      questions: 30,
      lastModified: "2 weeks ago",
    },
    {
      id: "10",
      name: "Vendor Risk Assessment",
      description: "Third-party vendor evaluation template",
      category: "Risk Assessment",
      icon: <Shield className="h-8 w-8 text-emerald-600" />,
      status: "Published",
      questions: 22,
      lastModified: "3 days ago",
    },
  ]

  const categories = [
    "All",
    "Risk Assessment",
    "Data Assessment",
    "Asset Management",
    "HR Assessment",
    "Security Assessment",
    "Technical Assessment",
    "Compliance",
  ]

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleTemplateAction = (action: string, template: Template, e: React.MouseEvent) => {
    e.stopPropagation()
    console.log(`[v0] Template action: ${action} on template: ${template.name}`)

    switch (action) {
      case "copy":
        // Handle copy published template
        break
      case "lock":
        // Handle lock template
        break
      case "archive":
        // Handle archive template
        break
      case "export":
        // Handle export published template
        break
    }
  }

  const totalItems = filteredTemplates.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentTemplates = filteredTemplates.slice(startIndex, endIndex)

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)))
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Templates</h1>
            <p className="text-muted-foreground mt-1">Choose from existing templates or create a custom one</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 items-end sm:items-center">
            {/* Theme Toggle Button */}
            <ThemeToggle />
            <Button variant="outline" onClick={() => onSelectTemplate(templates[0])} className="w-full sm:w-auto">
              Choose From Gallery
            </Button>
            <Button onClick={onCreateCustom} className="bg-green-600 hover:bg-green-700 w-full sm:w-auto">
              Create Custom Template
            </Button>
          </div>
        </div>

        {/* Tabs for Templates and Archive */}
        <div className="border-b">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab("templates")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "templates"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Templates
            </button>
            <button
              onClick={() => setActiveTab("archive")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "archive"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Archive
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {currentTemplates.map((template) => (
            <Card
              key={template.id}
              className="cursor-pointer hover:shadow-lg transition-all duration-200 border hover:border-primary/20 group"
              onClick={() => onSelectTemplate(template)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    {template.icon}
                    <Badge
                      variant={template.status === "Published" ? "default" : "secondary"}
                      className={
                        template.status === "Published"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                          : ""
                      }
                    >
                      {template.status}
                    </Badge>
                  </div>
                  {/* Template action menu */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem onClick={(e) => handleTemplateAction("copy", template, e)}>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy Published
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => handleTemplateAction("lock", template, e)}>
                        <Lock className="mr-2 h-4 w-4" />
                        Lock Template
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => handleTemplateAction("archive", template, e)}>
                        <Archive className="mr-2 h-4 w-4" />
                        Archive Template
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => handleTemplateAction("export", template, e)}>
                        <Download className="mr-2 h-4 w-4" />
                        Export Published Template
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardTitle className="text-lg leading-tight text-balance">{template.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm mb-4 text-pretty">{template.description}</CardDescription>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{template.questions} questions</span>
                  <span>{template.lastModified}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} - {Math.min(endIndex, totalItems)} of {totalItems} templates
          </div>
          {totalPages > 1 && (
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => goToPage(1)} disabled={currentPage === 1}>
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              {/* Page numbers */}
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum
                  if (totalPages <= 5) {
                    pageNum = i + 1
                  } else if (currentPage <= 3) {
                    pageNum = i + 1
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i
                  } else {
                    pageNum = currentPage - 2 + i
                  }

                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? "default" : "outline"}
                      size="sm"
                      onClick={() => goToPage(pageNum)}
                      className="w-8 h-8 p-0"
                    >
                      {pageNum}
                    </Button>
                  )
                })}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => goToPage(totalPages)}
                disabled={currentPage === totalPages}
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
