"use client"

import { useState } from "react"
import { TemplateGallery } from "@/components/template-gallery"
import { TemplateCreationModal } from "@/components/template-creation-modal"
import { TemplateBuilderTabs } from "@/components/template-builder-tabs"

type ViewState = "gallery" | "builder"

interface Template {
  id: string
  name: string
  description: string
  category: string
  icon: string
  status: "Published" | "Draft"
  questions: number
  lastModified: string
  language: string
}

export default function Home() {
  const [currentView, setCurrentView] = useState<ViewState>("gallery")
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [currentTemplate, setCurrentTemplate] = useState<Template | null>(null)

  const handleSelectTemplate = (template: Template) => {
    setCurrentTemplate(template)
    setCurrentView("builder")
  }

  const handleCreateCustom = () => {
    setShowCreateModal(true)
  }

  const handleCreateTemplate = (templateData: any) => {
    const newTemplate: Template = {
      id: Date.now().toString(),
      name: templateData.name,
      description: templateData.description,
      category: "Custom",
      icon: templateData.icon,
      status: "Draft",
      questions: 0,
      lastModified: "Just now",
      language: templateData.language,
    }
    setCurrentTemplate(newTemplate)
    setCurrentView("builder")
    setShowCreateModal(false)
  }

  const handleBackToGallery = () => {
    setCurrentView("gallery")
    setCurrentTemplate(null)
  }

  const handleSave = () => {
    console.log("[v0] Saving template:", currentTemplate?.name)
    // TODO: Implement save functionality
  }

  const handlePublish = () => {
    console.log("[v0] Publishing template:", currentTemplate?.name)
    // TODO: Implement publish functionality
  }

  const handleDiscardDraft = () => {
    console.log("[v0] Discarding draft:", currentTemplate?.name)
    handleBackToGallery()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {currentView === "gallery" && (
        <div className="p-6">
          <TemplateGallery onSelectTemplate={handleSelectTemplate} onCreateCustom={handleCreateCustom} />
        </div>
      )}

      {currentView === "builder" && currentTemplate && (
        <TemplateBuilderTabs
          template={currentTemplate}
          onBack={handleBackToGallery}
          onSave={handleSave}
          onPublish={handlePublish}
          onDiscardDraft={handleDiscardDraft}
        />
      )}

      <TemplateCreationModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateTemplate={handleCreateTemplate}
      />
    </div>
  )
}
