"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, ChevronDown, ChevronRight, MoreHorizontal, Star } from "lucide-react"
import type { FormField, FormSection } from "@/types/form"

interface HierarchicalFormCanvasProps {
  sections: FormSection[]
  onAddSection: () => void
  onAddQuestion: (sectionId: string) => void
  onEditQuestion: (question: FormField) => void
  onDropQuestionType?: (sectionId: string, questionType: string) => void
}

export function HierarchicalFormCanvas({
  sections,
  onAddSection,
  onAddQuestion,
  onEditQuestion,
  onDropQuestionType,
}: HierarchicalFormCanvasProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["welcome"]))
  const [dragOverSection, setDragOverSection] = useState<string | null>(null)

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId)
    } else {
      newExpanded.add(sectionId)
    }
    setExpandedSections(newExpanded)
  }

  const handleDragOver = (e: React.DragEvent, sectionId: string) => {
    e.preventDefault()
    setDragOverSection(sectionId)
    console.log("[v0] Drag over section:", sectionId)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOverSection(null)
  }

  const handleDrop = (e: React.DragEvent, sectionId: string) => {
    e.preventDefault()
    setDragOverSection(null)

    const questionType = e.dataTransfer.getData("text/plain")
    console.log("[v0] Dropped question type:", questionType, "in section:", sectionId)

    if (questionType && onDropQuestionType) {
      onDropQuestionType(sectionId, questionType)
    }
  }

  return (
    <div className="flex-1 p-6 bg-muted/30">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Welcome Section */}
        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="font-medium">Welcome</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => toggleSection("welcome")}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dynamic Sections */}
        {sections.map((section, index) => (
          <Card key={section.id} className="border-l-4 border-l-blue-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">{index + 1}</span>
                  <span className="font-medium">{section.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => toggleSection(section.id)}>
                    {expandedSections.has(section.id) ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {expandedSections.has(section.id) && (
                <div className="space-y-3 ml-6">
                  {/* Existing Questions */}
                  {section.fields?.map((field, fieldIndex) => (
                    <Card
                      key={field.id}
                      className="border-dashed cursor-pointer hover:bg-muted/50"
                      onClick={() => onEditQuestion(field)}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">
                            {index + 1}.{fieldIndex + 1}
                          </span>
                          <span className="text-sm">{field.label}</span>
                          <Button variant="ghost" size="sm" className="ml-auto">
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {/* Add Question Area - Enhanced with drag and drop */}
                  <Card
                    className={`border-dashed border-2 transition-colors ${
                      dragOverSection === section.id ? "border-primary bg-primary/10" : "border-muted-foreground/25"
                    }`}
                    onDragOver={(e) => handleDragOver(e, section.id)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, section.id)}
                  >
                    <CardContent className="p-6">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground mb-3">
                          Drag in a question tile from the left, or click to
                        </p>
                        <Button variant="outline" onClick={() => onAddQuestion(section.id)}>
                          Create a Question
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>
        ))}

        {/* Add Section */}
        <Card className="border-dashed border-2 border-muted-foreground/25">
          <CardContent className="p-6">
            <div className="text-center">
              <Button variant="outline" onClick={onAddSection}>
                <Plus className="h-4 w-4 mr-2" />
                Add Section
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
