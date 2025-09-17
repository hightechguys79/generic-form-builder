"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  X,
  FileText,
  Edit,
  Trophy,
  Code,
  Settings,
  Copyright,
  Monitor,
  Mail,
  AlertTriangle,
  Hammer,
  Home,
  Info,
  Lock,
  Smartphone,
  ShoppingCart,
  Star,
  ThumbsUp,
} from "lucide-react"

interface TemplateCreationModalProps {
  isOpen: boolean
  onClose: () => void
  onCreateTemplate: (templateData: any) => void
}

export function TemplateCreationModal({ isOpen, onClose, onCreateTemplate }: TemplateCreationModalProps) {
  const [templateData, setTemplateData] = useState({
    name: "",
    language: "English (U.S.)",
    description: "",
    icon: "FileText",
  })

  const icons = [
    { name: "FileText", icon: FileText, color: "text-green-600" },
    { name: "Edit", icon: Edit, color: "text-blue-600" },
    { name: "Trophy", icon: Trophy, color: "text-yellow-600" },
    { name: "Code", icon: Code, color: "text-purple-600" },
    { name: "Settings", icon: Settings, color: "text-gray-600" },
    { name: "Copyright", icon: Copyright, color: "text-red-600" },
    { name: "Monitor", icon: Monitor, color: "text-indigo-600" },
    { name: "Mail", icon: Mail, color: "text-blue-500" },
    { name: "AlertTriangle", icon: AlertTriangle, color: "text-orange-600" },
    { name: "Hammer", icon: Hammer, color: "text-gray-700" },
    { name: "Home", icon: Home, color: "text-green-500" },
    { name: "Info", icon: Info, color: "text-blue-400" },
    { name: "Lock", icon: Lock, color: "text-red-500" },
    { name: "Smartphone", icon: Smartphone, color: "text-gray-800" },
    { name: "ShoppingCart", icon: ShoppingCart, color: "text-orange-500" },
    { name: "Star", icon: Star, color: "text-yellow-500" },
    { name: "ThumbsUp", icon: ThumbsUp, color: "text-green-400" },
  ]

  const handleCreate = () => {
    if (templateData.name.trim()) {
      onCreateTemplate(templateData)
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Create Template</DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">
              Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              value={templateData.name}
              onChange={(e) => setTemplateData({ ...templateData, name: e.target.value })}
              placeholder="Enter template name"
            />
          </div>

          {/* Language */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Template Language</Label>
            <Select
              value={templateData.language}
              onValueChange={(value) => setTemplateData({ ...templateData, language: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="English (U.S.)">English (U.S.)</SelectItem>
                <SelectItem value="English (U.K.)">English (U.K.)</SelectItem>
                <SelectItem value="Spanish">Spanish</SelectItem>
                <SelectItem value="French">French</SelectItem>
                <SelectItem value="German">German</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Description
            </Label>
            <Textarea
              id="description"
              value={templateData.description}
              onChange={(e) => setTemplateData({ ...templateData, description: e.target.value })}
              placeholder="Enter template description"
              rows={3}
            />
          </div>

          {/* Icon Selection */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Template Icon</Label>
            <div className="grid grid-cols-8 gap-2 p-3 border rounded-lg bg-gray-50">
              {icons.map((iconItem) => {
                const IconComponent = iconItem.icon
                return (
                  <button
                    key={iconItem.name}
                    type="button"
                    onClick={() => setTemplateData({ ...templateData, icon: iconItem.name })}
                    className={`p-2 rounded-md transition-colors ${
                      templateData.icon === iconItem.name
                        ? "bg-green-100 border-2 border-green-500"
                        : "hover:bg-gray-100 border-2 border-transparent"
                    }`}
                  >
                    <IconComponent className={`h-5 w-5 ${iconItem.color}`} />
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleCreate}
            disabled={!templateData.name.trim()}
            className="bg-green-600 hover:bg-green-700"
          >
            Create Template
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
