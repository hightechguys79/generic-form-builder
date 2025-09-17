"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  FileText,
  Edit,
  Trophy,
  Code,
  Settings,
  Copyright,
  Monitor,
  Mail,
  AlertTriangle,
} from "lucide-react"
import { FormBuilder } from "./form-builder"

interface TemplateBuilderTabsProps {
  template: any
  onBack: () => void
  onSave: () => void
  onPublish: () => void
  onDiscardDraft: () => void
}

export function TemplateBuilderTabs({ template, onBack, onSave, onPublish, onDiscardDraft }: TemplateBuilderTabsProps) {
  const [activeTab, setActiveTab] = useState("builder")

  const iconMap = {
    FileText,
    Edit,
    Trophy,
    Code,
    Settings,
    Copyright,
    Monitor,
    Mail,
    AlertTriangle,
  }

  const IconComponent = iconMap[template.icon as keyof typeof iconMap] || FileText

  const tabs = [
    { id: "details", label: "Details" },
    { id: "builder", label: "Builder" },
    { id: "rules", label: "Rules" },
    { id: "translations", label: "Translations" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-semibold text-gray-900">Template Details</h1>
                <Badge variant="secondary">Draft</Badge>
                <Badge variant="outline">V1</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                <span>Templates</span>
                <span>›</span>
                <span>{template.name}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={onDiscardDraft}>
              Discard Draft
            </Button>
            <Button onClick={onPublish} className="bg-blue-600 hover:bg-blue-700">
              Publish
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 mt-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1">
        {activeTab === "details" && (
          <div className="p-6">
            <div className="max-w-2xl space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-4">Template Information</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <IconComponent className="h-8 w-8 text-green-600" />
                    <div>
                      <h3 className="font-medium">{template.name}</h3>
                      <p className="text-sm text-gray-600">{template.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Language</label>
                      <p className="text-sm text-gray-900">{template.language}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Status</label>
                      <p className="text-sm text-gray-900">Draft</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "builder" && (
          <div className="h-full">
            <FormBuilder />
          </div>
        )}

        {activeTab === "rules" && (
          <div className="p-6">
            <div className="max-w-4xl">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-4">Business Rules</h2>
                <p className="text-gray-600">Configure validation rules and business logic for your template.</p>
                <div className="mt-6 p-8 border-2 border-dashed border-gray-300 rounded-lg text-center">
                  <p className="text-gray-500">No rules configured yet</p>
                  <Button className="mt-3 bg-transparent" variant="outline">
                    Add Rule
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "translations" && (
          <div className="p-6">
            <div className="max-w-4xl">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold mb-4">Translations</h2>
                <p className="text-gray-600">Manage translations for different languages.</p>
                <div className="mt-6 p-8 border-2 border-dashed border-gray-300 rounded-lg text-center">
                  <p className="text-gray-500">No translations available</p>
                  <Button className="mt-3 bg-transparent" variant="outline">
                    Add Translation
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
