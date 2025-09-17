"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import type { FormField, FormStep } from "./form-builder"
import { FieldEditor } from "./field-editor"
import { Trash2, Edit3, GripVertical, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

interface FormCanvasProps {
  step: FormStep
  onUpdateField: (fieldId: string, updates: Partial<FormField>) => void
  onRemoveField: (fieldId: string) => void
  onReorderFields: (startIndex: number, endIndex: number) => void
  onAddField: (field: Omit<FormField, "id">) => void
}

export function FormCanvas({ step, onUpdateField, onRemoveField, onReorderFields, onAddField }: FormCanvasProps) {
  const [editingField, setEditingField] = useState<string | null>(null)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const fieldData = e.dataTransfer.getData("application/json")

    if (fieldData) {
      try {
        const field = JSON.parse(fieldData)
        onAddField(field)
      } catch (error) {
        console.error("Error parsing dropped field:", error)
      }
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleFieldDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleFieldDragEnd = () => {
    setDraggedIndex(null)
  }

  const handleFieldDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()
    e.stopPropagation()

    if (draggedIndex !== null && draggedIndex !== dropIndex) {
      onReorderFields(draggedIndex, dropIndex)
    }
    setDraggedIndex(null)
  }

  const renderFieldPreview = (field: FormField) => {
    const baseProps = {
      placeholder: field.placeholder,
      required: field.required,
      disabled: true,
    }

    switch (field.type) {
      case "text":
      case "email":
      case "number":
        return <Input {...baseProps} type={field.type} />

      case "textarea":
        return <Textarea {...baseProps} />

      case "date":
        return <Input {...baseProps} type="date" />

      case "select":
        return (
          <select
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
            disabled
          >
            <option>{field.placeholder || "Select an option"}</option>
            {field.options?.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        )

      case "radio":
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input type="radio" disabled className="h-4 w-4" />
                <label className="text-sm">{option}</label>
              </div>
            ))}
          </div>
        )

      case "checkbox":
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input type="checkbox" disabled className="h-4 w-4" />
                <label className="text-sm">{option}</label>
              </div>
            ))}
          </div>
        )

      default:
        return <Input {...baseProps} />
    }
  }

  return (
    <div className="h-full flex">
      {/* Canvas Area */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-2">{step?.title}</h3>
            <p className="text-sm text-muted-foreground">
              {step?.fields.length === 0
                ? "Drag fields from the sidebar or drop them here to start building your form"
                : `${step.fields.length} field${step.fields.length !== 1 ? "s" : ""} in this step`}
            </p>
          </div>

          {step?.fields.length === 0 ? (
            <div className="drop-zone" onDrop={handleDrop} onDragOver={handleDragOver}>
              <div className="text-center">
                <Plus className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Drop fields here to add them to your form</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {step.fields.map((field, index) => (
                <Card
                  key={field.id}
                  className={cn(
                    "p-4 transition-all duration-200 hover:shadow-md",
                    draggedIndex === index && "opacity-50",
                  )}
                  draggable
                  onDragStart={(e) => handleFieldDragStart(e, index)}
                  onDragEnd={handleFieldDragEnd}
                  onDrop={(e) => handleFieldDrop(e, index)}
                  onDragOver={handleDragOver}
                >
                  <div className="flex items-start gap-3">
                    <div className="cursor-grab text-muted-foreground hover:text-foreground">
                      <GripVertical className="w-4 h-4" />
                    </div>

                    <div className="flex-1 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Label className="text-sm font-medium">
                            {field.label}
                            {field.required && <span className="text-destructive">*</span>}
                          </Label>
                          <Badge variant="secondary" className="text-xs">
                            {field.type}
                          </Badge>
                          {field.conditionalLogic && (
                            <Badge variant="outline" className="text-xs">
                              Conditional
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" onClick={() => setEditingField(field.id)}>
                            <Edit3 className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => onRemoveField(field.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {renderFieldPreview(field)}
                        {field.validation && <p className="text-xs text-muted-foreground">Validation rules applied</p>}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}

              {/* Drop zone at the end */}
              <div className="drop-zone mt-4" onDrop={handleDrop} onDragOver={handleDragOver}>
                <div className="text-center">
                  <Plus className="w-6 h-6 mx-auto mb-1 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">Drop more fields here</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Field Editor Sidebar */}
      {editingField && (
        <div className="w-80 border-l border-border bg-card">
          <FieldEditor
            field={step.fields.find((f) => f.id === editingField)!}
            onUpdate={(updates) => onUpdateField(editingField, updates)}
            onClose={() => setEditingField(null)}
            availableFields={step.fields.filter((f) => f.id !== editingField)}
          />
        </div>
      )}
    </div>
  )
}
