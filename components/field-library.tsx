"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import type { FormField } from "./form-builder"
import { Type, AlignLeft, List, CheckCircle, Circle, Mail, Hash, Calendar } from "lucide-react"

interface FieldType {
  type: FormField["type"]
  label: string
  icon: React.ReactNode
  description: string
}

const fieldTypes: FieldType[] = [
  {
    type: "text",
    label: "Text Input",
    icon: <Type className="w-4 h-4" />,
    description: "Single line text input",
  },
  {
    type: "textarea",
    label: "Textarea",
    icon: <AlignLeft className="w-4 h-4" />,
    description: "Multi-line text input",
  },
  {
    type: "select",
    label: "Dropdown",
    icon: <List className="w-4 h-4" />,
    description: "Select from options",
  },
  {
    type: "radio",
    label: "Radio Buttons",
    icon: <Circle className="w-4 h-4" />,
    description: "Choose one option",
  },
  {
    type: "checkbox",
    label: "Checkboxes",
    icon: <CheckCircle className="w-4 h-4" />,
    description: "Choose multiple options",
  },
  {
    type: "email",
    label: "Email",
    icon: <Mail className="w-4 h-4" />,
    description: "Email address input",
  },
  {
    type: "number",
    label: "Number",
    icon: <Hash className="w-4 h-4" />,
    description: "Numeric input",
  },
  {
    type: "date",
    label: "Date",
    icon: <Calendar className="w-4 h-4" />,
    description: "Date picker",
  },
]

interface FieldLibraryProps {
  onAddField: (field: Omit<FormField, "id">) => void
}

export function FieldLibrary({ onAddField }: FieldLibraryProps) {
  const handleDragStart = (e: React.DragEvent, fieldType: FieldType) => {
    e.dataTransfer.setData(
      "application/json",
      JSON.stringify({
        type: fieldType.type,
        label: fieldType.label,
        placeholder: `Enter ${fieldType.label.toLowerCase()}...`,
        required: false,
        options: ["radio", "checkbox", "select"].includes(fieldType.type)
          ? ["Option 1", "Option 2", "Option 3"]
          : undefined,
      }),
    )
  }

  const handleClick = (fieldType: FieldType) => {
    onAddField({
      type: fieldType.type,
      label: fieldType.label,
      placeholder: `Enter ${fieldType.label.toLowerCase()}...`,
      required: false,
      options: ["radio", "checkbox", "select"].includes(fieldType.type)
        ? ["Option 1", "Option 2", "Option 3"]
        : undefined,
    })
  }

  return (
    <div>
      <h3 className="text-sm font-medium mb-3 text-card-foreground">Field Types</h3>
      <div className="space-y-2">
        {fieldTypes.map((fieldType) => (
          <Card
            key={fieldType.type}
            className="p-3 cursor-grab hover:shadow-md transition-shadow field-item"
            draggable
            onDragStart={(e) => handleDragStart(e, fieldType)}
            onClick={() => handleClick(fieldType)}
          >
            <div className="flex items-start gap-3">
              <div className="text-primary mt-0.5">{fieldType.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-card-foreground">{fieldType.label}</div>
                <div className="text-xs text-muted-foreground mt-1">{fieldType.description}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
