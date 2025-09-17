"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Plus, Check, AlertCircle } from "lucide-react"
import type { FormConfig, FormSection } from "./form-builder"

interface QuestionFlowNavigatorProps {
  formConfig: FormConfig
  onUpdateConfig: (config: FormConfig) => void
  onAddQuestion: (sectionId: string) => void
  onPublishTemplate: () => void
}

export function QuestionFlowNavigator({
  formConfig,
  onUpdateConfig,
  onAddQuestion,
  onPublishTemplate,
}: QuestionFlowNavigatorProps) {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0)

  const currentSection = formConfig.sections[currentSectionIndex]
  const totalQuestions = formConfig.sections.reduce((sum, section) => sum + section.fields.length, 0)
  const completedQuestions = formConfig.sections.reduce(
    (sum, section) => sum + section.fields.filter((field) => field.label && field.type).length,
    0,
  )
  const progress = totalQuestions > 0 ? (completedQuestions / totalQuestions) * 100 : 0

  const goToNextSection = () => {
    if (currentSectionIndex < formConfig.sections.length - 1) {
      const newIndex = currentSectionIndex + 1
      setCurrentSectionIndex(newIndex)
      onUpdateConfig({
        ...formConfig,
        currentSection: newIndex,
      })
    }
  }

  const goToPreviousSection = () => {
    if (currentSectionIndex > 0) {
      const newIndex = currentSectionIndex - 1
      setCurrentSectionIndex(newIndex)
      onUpdateConfig({
        ...formConfig,
        currentSection: newIndex,
      })
    }
  }

  const addNewSection = () => {
    const newSection: FormSection = {
      id: `section-${Date.now()}`,
      title: `Section ${formConfig.sections.length + 1}`,
      description: "New section description",
      fields: [],
    }

    const newSections = [...formConfig.sections, newSection]
    const newIndex = newSections.length - 1

    onUpdateConfig({
      ...formConfig,
      sections: newSections,
      currentSection: newIndex,
    })
    setCurrentSectionIndex(newIndex)
  }

  const isReadyToPublish = formConfig.sections.every(
    (section) => section.fields.length > 0 && section.fields.every((field) => field.label && field.type),
  )

  return (
    <div className="border-b border-border bg-card px-6 py-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div>
            <h3 className="font-semibold text-card-foreground">Question Flow</h3>
            <p className="text-sm text-muted-foreground">
              Section {currentSectionIndex + 1} of {formConfig.sections.length} • {totalQuestions} total questions
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Progress value={progress} className="w-32" />
            <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => onAddQuestion(currentSection.id)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Question
          </Button>

          <Button variant="outline" size="sm" onClick={addNewSection}>
            <Plus className="w-4 h-4 mr-2" />
            Add Section
          </Button>

          <Button onClick={onPublishTemplate} disabled={!isReadyToPublish} className="bg-green-600 hover:bg-green-700">
            {isReadyToPublish ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Publish Template
              </>
            ) : (
              <>
                <AlertCircle className="w-4 h-4 mr-2" />
                Complete to Publish
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={goToPreviousSection} disabled={currentSectionIndex === 0}>
            <ChevronLeft className="w-4 h-4 mr-1" />
            Previous
          </Button>

          <div className="flex items-center gap-2">
            <Badge variant="secondary">{currentSection.title}</Badge>
            <span className="text-sm text-muted-foreground">{currentSection.fields.length} questions</span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={goToNextSection}
            disabled={currentSectionIndex === formConfig.sections.length - 1}
          >
            Next
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="flex gap-1">
          {formConfig.sections.map((section, index) => (
            <button
              key={section.id}
              onClick={() => {
                setCurrentSectionIndex(index)
                onUpdateConfig({ ...formConfig, currentSection: index })
              }}
              className={`w-8 h-2 rounded-full transition-colors ${
                index === currentSectionIndex ? "bg-primary" : section.fields.length > 0 ? "bg-green-500" : "bg-muted"
              }`}
              title={`${section.title} (${section.fields.length} questions)`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
