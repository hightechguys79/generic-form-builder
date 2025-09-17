"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { QuestionTypesPanel } from "./question-types-panel"
import { HierarchicalFormCanvas } from "./hierarchical-form-canvas"
import { AdvancedQuestionBuilder } from "./advanced-question-builder"
import { FormPreview } from "./form-preview"
import { FormSettings } from "./form-settings"
import { Eye, Settings, Layers } from "lucide-react"
import { TemplateManager, type Template } from "./template-manager"
import { QuestionFlowNavigator } from "./question-flow-navigator"
import { Input } from "@/components/ui/input"

export interface FormField {
  id: string
  type:
    | "text"
    | "textarea"
    | "select"
    | "radio"
    | "checkbox"
    | "email"
    | "number"
    | "date"
    | "yesno"
    | "multichoice"
    | "phone"
    | "rating"
    | "file"
    | "address"
    | "time"
    | "range"
  label: string
  friendlyName?: string
  description?: string
  placeholder?: string
  required?: boolean
  options?: string[]
  validation?: {
    min?: number
    max?: number
    pattern?: string
    message?: string
  }
  conditionalLogic?: {
    dependsOn?: string
    condition?: "equals" | "not_equals" | "contains"
    value?: string
  }
  advancedConditionalLogic?: {
    enabled: boolean
    rules: Array<{
      id: string
      fieldId: string
      condition: "equals" | "not_equals" | "contains" | "greater_than" | "less_than" | "is_empty" | "is_not_empty"
      value?: string
      operator?: "AND" | "OR"
    }>
    action: "show" | "hide" | "require" | "optional"
  }
  attachmentsAllowed?: boolean
  attachmentRequired?: boolean
  commentsAllowed?: boolean
  questionHint?: boolean
  allowNotSure?: boolean
  allowNotApplicable?: boolean
  allowJustification?: boolean
  maxRating?: number
  acceptedFileTypes?: string[]
  minValue?: number
  maxValue?: number
  step?: number
}

export interface FormSection {
  id: string
  title: string
  description?: string
  fields: FormField[]
  conditionalLogic?: any[]
}

export interface FormConfig {
  title: string
  description: string
  type: "single" | "multi-step"
  sections: FormSection[]
  currentSection: number
}

export function FormBuilder() {
  const [formConfig, setFormConfig] = useState<FormConfig>({
    title: "Untitled Form",
    description: "Form description",
    type: "single",
    sections: [
      {
        id: "basic-info",
        title: "Basic Information",
        description: "General information section",
        fields: [],
      },
    ],
    currentSection: 0,
  })

  const [activeTab, setActiveTab] = useState("builder")
  const [showQuestionBuilder, setShowQuestionBuilder] = useState(false)
  const [editingField, setEditingField] = useState<FormField | undefined>()
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [tempTitle, setTempTitle] = useState(formConfig.title)

  const handleDragStart = (questionType: string) => {
    console.log("[v0] Drag started for question type:", questionType)
  }

  const handleDropQuestionType = (sectionId: string, questionType: string) => {
    console.log("[v0] Creating question of type:", questionType, "in section:", sectionId)

    // Create a new field based on the question type
    const newField: Omit<FormField, "id"> = {
      type: questionType as FormField["type"],
      label: `New ${questionType} Question`,
      friendlyName: `${questionType}_question`,
      description: "",
      required: false,
      ...(questionType === "multichoice" && { options: ["Option 1", "Option 2", "Option 3"] }),
      ...(questionType === "radio" && { options: ["Option A", "Option B", "Option C", "Option D"] }),
      ...(questionType === "yesno" && {
        allowNotSure: false,
        allowNotApplicable: false,
        allowJustification: false,
      }),
      ...(questionType === "text" && { placeholder: "Enter your answer..." }),
      ...(questionType === "email" && { placeholder: "Enter email address..." }),
      ...(questionType === "phone" && { placeholder: "Enter phone number..." }),
      ...(questionType === "number" && { placeholder: "Enter a number..." }),
      ...(questionType === "date" && { placeholder: "Select a date" }),
      ...(questionType === "time" && { placeholder: "Select a time" }),
      ...(questionType === "rating" && { maxRating: 5 }),
      ...(questionType === "file" && { acceptedFileTypes: [".pdf", ".doc", ".docx", ".jpg", ".png"] }),
      ...(questionType === "range" && { minValue: 0, maxValue: 100, step: 1 }),
      ...(questionType === "address" && { placeholder: "Enter full address..." }),
    }

    // Add the field to the specific section
    const fieldWithId: FormField = {
      ...newField,
      id: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    }

    setFormConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId ? { ...section, fields: [...section.fields, fieldWithId] } : section,
      ),
    }))

    // Automatically open the question builder for customization
    setEditingField(fieldWithId)
    setShowQuestionBuilder(true)
  }

  const addField = (field: Omit<FormField, "id">) => {
    const newField: FormField = {
      ...field,
      id: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    }

    setFormConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((section, index) =>
        index === prev.currentSection ? { ...section, fields: [...section.fields, newField] } : section,
      ),
    }))
  }

  const updateField = (fieldId: string, updates: Partial<FormField>) => {
    setFormConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((section) => ({
        ...section,
        fields: section.fields.map((field) => (field.id === fieldId ? { ...field, ...updates } : field)),
      })),
    }))
  }

  const removeField = (fieldId: string) => {
    setFormConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((section) => ({
        ...section,
        fields: section.fields.filter((field) => field.id !== fieldId),
      })),
    }))
  }

  const reorderFields = (sectionIndex: number, startIndex: number, endIndex: number) => {
    setFormConfig((prev) => {
      const newSections = [...prev.sections]
      const [removed] = newSections[sectionIndex].fields.splice(startIndex, 1)
      newSections[sectionIndex].fields.splice(endIndex, 0, removed)
      return { ...prev, sections: newSections }
    })
  }

  const addSection = () => {
    const newSection: FormSection = {
      id: `section-${Date.now()}`,
      title: `Section ${formConfig.sections.length + 1}`,
      description: "New section description",
      fields: [],
    }

    setFormConfig((prev) => ({
      ...prev,
      sections: [...prev.sections, newSection],
    }))
  }

  const addQuestion = (sectionId: string) => {
    setEditingField(undefined)
    setShowQuestionBuilder(true)
  }

  const editQuestion = (field: FormField) => {
    setEditingField(field)
    setShowQuestionBuilder(true)
  }

  const saveQuestion = (field: FormField) => {
    if (editingField) {
      setFormConfig((prev) => ({
        ...prev,
        sections: prev.sections.map((section) => ({
          ...section,
          fields: section.fields.map((f) => (f.id === field.id ? field : f)),
        })),
      }))
    } else {
      addField(field)
    }
    setShowQuestionBuilder(false)
    setEditingField(undefined)
  }

  const handleLoadTemplate = (template: Template) => {
    setFormConfig(template.formConfig)
    setActiveTab("builder")
  }

  const handleSaveTemplate = (template: Omit<Template, "id" | "createdAt" | "updatedAt">) => {
    console.log("[v0] Saving template:", template)
    // Here you would typically save to a database or API
    alert("Template saved successfully!")
  }

  const handlePublishTemplate = () => {
    console.log("[v0] Publishing template:", formConfig)
    // Here you would typically publish to a template library
    alert("Template published successfully!")
  }

  const handleTitleSave = () => {
    setFormConfig((prev) => ({ ...prev, title: tempTitle }))
    setIsEditingTitle(false)
  }

  const handleTitleCancel = () => {
    setTempTitle(formConfig.title)
    setIsEditingTitle(false)
  }

  const currentSection = formConfig.sections[formConfig.currentSection]

  return (
    <div className="flex h-screen bg-background">
      <QuestionTypesPanel onDragStart={handleDragStart} />

      <div className="flex-1 flex flex-col">
        <div className="border-b border-border bg-card px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              {isEditingTitle ? (
                <div className="flex items-center gap-2">
                  <Input
                    value={tempTitle}
                    onChange={(e) => setTempTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleTitleSave()
                      if (e.key === "Escape") handleTitleCancel()
                    }}
                    onBlur={handleTitleSave}
                    className="text-lg font-semibold"
                    autoFocus
                  />
                </div>
              ) : (
                <h2
                  className="text-lg font-semibold text-card-foreground cursor-pointer hover:text-primary transition-colors"
                  onClick={() => {
                    setIsEditingTitle(true)
                    setTempTitle(formConfig.title)
                  }}
                  title="Click to edit form title"
                >
                  {formConfig.title}
                </h2>
              )}
              <p className="text-sm text-muted-foreground">
                {currentSection?.title} • {currentSection?.fields.length} fields
              </p>
            </div>

            <div className="flex items-center gap-4">
              <TemplateManager
                currentForm={formConfig}
                onLoadTemplate={handleLoadTemplate}
                onSaveTemplate={handleSaveTemplate}
              />

              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                  <TabsTrigger value="builder" className="flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    Builder
                  </TabsTrigger>
                  <TabsTrigger value="preview" className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    Preview
                  </TabsTrigger>
                  <TabsTrigger value="settings" className="flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    Settings
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </div>

        <QuestionFlowNavigator
          formConfig={formConfig}
          onUpdateConfig={setFormConfig}
          onAddQuestion={addQuestion}
          onPublishTemplate={handlePublishTemplate}
        />

        <div className="flex-1 overflow-hidden">
          <Tabs value={activeTab} className="h-full">
            <TabsContent value="builder" className="h-full m-0">
              <HierarchicalFormCanvas
                sections={formConfig.sections}
                onAddSection={addSection}
                onAddQuestion={addQuestion}
                onEditQuestion={editQuestion}
                onDropQuestionType={handleDropQuestionType}
              />
            </TabsContent>

            <TabsContent value="preview" className="h-full m-0">
              <FormPreview formConfig={formConfig} />
            </TabsContent>

            <TabsContent value="settings" className="h-full m-0">
              <FormSettings formConfig={formConfig} onUpdateConfig={setFormConfig} />
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {showQuestionBuilder && (
        <AdvancedQuestionBuilder
          field={editingField}
          onSave={saveQuestion}
          onCancel={() => {
            setShowQuestionBuilder(false)
            setEditingField(undefined)
          }}
        />
      )}
    </div>
  )
}
