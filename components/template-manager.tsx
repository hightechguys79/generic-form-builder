"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Save, Upload, Download, Eye, Copy } from "lucide-react"
import type { FormConfig } from "./form-builder"

export interface Template {
  id: string
  name: string
  description: string
  category: string
  author: string
  createdAt: string
  updatedAt: string
  isPublished: boolean
  usageCount: number
  formConfig: FormConfig
  tags: string[]
}

interface TemplateManagerProps {
  currentForm: FormConfig
  onLoadTemplate: (template: Template) => void
  onSaveTemplate: (template: Omit<Template, "id" | "createdAt" | "updatedAt">) => void
}

export function TemplateManager({ currentForm, onLoadTemplate, onSaveTemplate }: TemplateManagerProps) {
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [showTemplateLibrary, setShowTemplateLibrary] = useState(false)
  const [templateName, setTemplateName] = useState("")
  const [templateDescription, setTemplateDescription] = useState("")
  const [templateCategory, setTemplateCategory] = useState("General")
  const [templateTags, setTemplateTags] = useState("")

  // Mock templates for demonstration
  const [templates] = useState<Template[]>([
    {
      id: "1",
      name: "Employee Onboarding",
      description: "Complete employee onboarding questionnaire with conditional sections",
      category: "HR",
      author: "HR Team",
      createdAt: "2024-01-15",
      updatedAt: "2024-01-20",
      isPublished: true,
      usageCount: 45,
      formConfig: currentForm,
      tags: ["hr", "onboarding", "employee"],
    },
    {
      id: "2",
      name: "Customer Feedback Survey",
      description: "Multi-step customer satisfaction survey with conditional logic",
      category: "Marketing",
      author: "Marketing Team",
      createdAt: "2024-01-10",
      updatedAt: "2024-01-18",
      isPublished: true,
      usageCount: 128,
      formConfig: currentForm,
      tags: ["feedback", "customer", "survey"],
    },
  ])

  const handleSaveTemplate = () => {
    const template: Omit<Template, "id" | "createdAt" | "updatedAt"> = {
      name: templateName,
      description: templateDescription,
      category: templateCategory,
      author: "Current User",
      isPublished: false,
      usageCount: 0,
      formConfig: currentForm,
      tags: templateTags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    }

    onSaveTemplate(template)
    setShowSaveDialog(false)
    setTemplateName("")
    setTemplateDescription("")
    setTemplateCategory("General")
    setTemplateTags("")
  }

  const exportTemplate = () => {
    const dataStr = JSON.stringify(currentForm, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${currentForm.title.replace(/\s+/g, "_")}_template.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={() => setShowSaveDialog(true)}>
        <Save className="w-4 h-4 mr-2" />
        Save Template
      </Button>

      <Button variant="outline" size="sm" onClick={() => setShowTemplateLibrary(true)}>
        <Upload className="w-4 h-4 mr-2" />
        Load Template
      </Button>

      <Button variant="outline" size="sm" onClick={exportTemplate}>
        <Download className="w-4 h-4 mr-2" />
        Export
      </Button>

      {/* Save Template Dialog */}
      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Save Template</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="template-name">Template Name</Label>
              <Input
                id="template-name"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="Enter template name"
              />
            </div>
            <div>
              <Label htmlFor="template-description">Description</Label>
              <Textarea
                id="template-description"
                value={templateDescription}
                onChange={(e) => setTemplateDescription(e.target.value)}
                placeholder="Describe what this template is for"
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="template-category">Category</Label>
              <Input
                id="template-category"
                value={templateCategory}
                onChange={(e) => setTemplateCategory(e.target.value)}
                placeholder="e.g., HR, Marketing, Survey"
              />
            </div>
            <div>
              <Label htmlFor="template-tags">Tags (comma-separated)</Label>
              <Input
                id="template-tags"
                value={templateTags}
                onChange={(e) => setTemplateTags(e.target.value)}
                placeholder="e.g., survey, feedback, onboarding"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSaveDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveTemplate} disabled={!templateName.trim()}>
              Save Template
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Template Library Dialog */}
      <Dialog open={showTemplateLibrary} onOpenChange={setShowTemplateLibrary}>
        <DialogContent className="sm:max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Template Library</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {templates.map((template) => (
              <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{template.name}</CardTitle>
                      <CardDescription className="text-sm mt-1">{template.description}</CardDescription>
                    </div>
                    <Badge variant={template.isPublished ? "default" : "secondary"}>
                      {template.isPublished ? "Published" : "Draft"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-1 mb-3">
                    {template.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <span>By {template.author}</span>
                    <span>{template.usageCount} uses</span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => {
                        onLoadTemplate(template)
                        setShowTemplateLibrary(false)
                      }}
                      className="flex-1"
                    >
                      <Copy className="w-3 h-3 mr-1" />
                      Use Template
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
