"use client"
import { Card } from "@/components/ui/card"
import type React from "react"

import {
  Calendar,
  CheckSquare,
  FileText,
  Type,
  ToggleLeft,
  List,
  User,
  Shield,
  Link,
  Package,
  Settings,
  Layers,
  Radio,
  Star,
  Upload,
  Hash,
  Mail,
  Phone,
  MapPin,
  Clock,
  Sliders as Slider,
} from "lucide-react"

const questionTypes = [
  { id: "date", name: "Date", icon: Calendar, description: "Date picker input" },
  { id: "multichoice", name: "MultiChoice", icon: CheckSquare, description: "Multiple choice options" },
  { id: "radio", name: "Radio Button", icon: Radio, description: "Single choice from options" },
  { id: "statement", name: "Statement", icon: FileText, description: "Information display" },
  { id: "text", name: "Text", icon: Type, description: "Text input field" },
  { id: "email", name: "Email", icon: Mail, description: "Email address input" },
  { id: "phone", name: "Phone", icon: Phone, description: "Phone number input" },
  { id: "number", name: "Number", icon: Hash, description: "Numeric input" },
  { id: "yesno", name: "Yes/No", icon: ToggleLeft, description: "Boolean choice" },
  { id: "rating", name: "Rating", icon: Star, description: "Star rating scale" },
  { id: "file", name: "File Upload", icon: Upload, description: "File attachment" },
  { id: "address", name: "Address", icon: MapPin, description: "Address input" },
  { id: "time", name: "Time", icon: Clock, description: "Time picker" },
  { id: "range", name: "Range", icon: Slider, description: "Range slider" },
  { id: "inventory", name: "Inventory", icon: List, description: "Inventory tracking" },
  { id: "personaldata", name: "Personal Data", icon: User, description: "Personal information" },
  { id: "assesscontrol", name: "Assess Control", icon: Shield, description: "Control assessment" },
  { id: "relationship", name: "Relationship", icon: Link, description: "Relationship mapping" },
  { id: "object", name: "Object", icon: Package, description: "Object reference" },
  { id: "attribute", name: "Attribute", icon: Settings, description: "Attribute definition" },
  { id: "controls", name: "Controls", icon: Layers, description: "Control elements" },
]

interface QuestionTypesPanelProps {
  onDragStart: (type: string) => void
}

export function QuestionTypesPanel({ onDragStart }: QuestionTypesPanelProps) {
  const handleDragStart = (e: React.DragEvent, typeId: string) => {
    e.dataTransfer.setData("text/plain", typeId)
    onDragStart(typeId)
    console.log("[v0] Drag started for question type:", typeId)
  }

  return (
    <div className="w-80 bg-background border-r border-border p-4">
      <h3 className="text-lg font-semibold mb-4">Question Types</h3>
      <div className="grid grid-cols-2 gap-3">
        {questionTypes.map((type) => {
          const Icon = type.icon
          return (
            <Card
              key={type.id}
              className="p-3 cursor-grab hover:shadow-md transition-shadow active:cursor-grabbing"
              draggable
              onDragStart={(e) => handleDragStart(e, type.id)}
            >
              <div className="flex flex-col items-center text-center space-y-2">
                <Icon className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium">{type.name}</span>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
