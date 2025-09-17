"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import type { FormField } from "./form-builder"
import { X, Plus, Trash2 } from "lucide-react"
import { ConditionalLogicBuilder, type ConditionalLogic } from "./conditional-logic-builder"

interface FieldEditorProps {
  field: FormField
  onUpdate: (updates: Partial<FormField>) => void
  onClose: () => void
  availableFields: FormField[]
}

export function FieldEditor({ field, onUpdate, onClose, availableFields }: FieldEditorProps) {
  const [localField, setLocalField] = useState(field)

  const handleUpdate = (updates: Partial<FormField>) => {
    const newField = { ...localField, ...updates }
    setLocalField(newField)
    onUpdate(updates)
  }

  const addOption = () => {
    const newOptions = [...(localField.options || []), `Option ${(localField.options?.length || 0) + 1}`]
    handleUpdate({ options: newOptions })
  }

  const updateOption = (index: number, value: string) => {
    const newOptions = [...(localField.options || [])]
    newOptions[index] = value
    handleUpdate({ options: newOptions })
  }

  const removeOption = (index: number) => {
    const newOptions = localField.options?.filter((_, i) => i !== index) || []
    handleUpdate({ options: newOptions })
  }

  const handleConditionalLogicUpdate = (logic: ConditionalLogic | undefined) => {
    if (logic) {
      // Convert new conditional logic format to existing format for backward compatibility
      const legacyLogic =
        logic.rules.length > 0
          ? {
              dependsOn: logic.rules[0].fieldId,
              condition: logic.rules[0].condition as "equals" | "not_equals" | "contains",
              value: logic.rules[0].value,
            }
          : undefined

      handleUpdate({
        conditionalLogic: legacyLogic,
        advancedConditionalLogic: logic,
      })
    } else {
      handleUpdate({
        conditionalLogic: undefined,
        advancedConditionalLogic: undefined,
      })
    }
  }

  const hasOptions = ["select", "radio", "checkbox"].includes(localField.type)

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold text-card-foreground">Edit Field</h3>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-6">
        {/* Basic Settings */}
        <Card className="p-4">
          <h4 className="font-medium mb-3 text-card-foreground">Basic Settings</h4>
          <div className="space-y-4">
            <div>
              <Label htmlFor="label">Label</Label>
              <Input
                id="label"
                value={localField.label}
                onChange={(e) => handleUpdate({ label: e.target.value })}
                placeholder="Field label"
              />
            </div>

            <div>
              <Label htmlFor="placeholder">Placeholder</Label>
              <Input
                id="placeholder"
                value={localField.placeholder || ""}
                onChange={(e) => handleUpdate({ placeholder: e.target.value })}
                placeholder="Placeholder text"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="required">Required Field</Label>
              <Switch
                id="required"
                checked={localField.required || false}
                onCheckedChange={(checked) => handleUpdate({ required: checked })}
              />
            </div>
          </div>
        </Card>

        {/* Options (for select, radio, checkbox) */}
        {hasOptions && (
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-card-foreground">Options</h4>
              <Button variant="outline" size="sm" onClick={addOption}>
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
            <div className="space-y-2">
              {localField.options?.map((option, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={option}
                    onChange={(e) => updateOption(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                  />
                  <Button variant="ghost" size="sm" onClick={() => removeOption(index)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Validation */}
        {["text", "textarea", "number"].includes(localField.type) && (
          <Card className="p-4">
            <h4 className="font-medium mb-3 text-card-foreground">Validation</h4>
            <div className="space-y-4">
              {localField.type === "number" && (
                <>
                  <div>
                    <Label htmlFor="min">Minimum Value</Label>
                    <Input
                      id="min"
                      type="number"
                      value={localField.validation?.min || ""}
                      onChange={(e) =>
                        handleUpdate({
                          validation: {
                            ...localField.validation,
                            min: e.target.value ? Number(e.target.value) : undefined,
                          },
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="max">Maximum Value</Label>
                    <Input
                      id="max"
                      type="number"
                      value={localField.validation?.max || ""}
                      onChange={(e) =>
                        handleUpdate({
                          validation: {
                            ...localField.validation,
                            max: e.target.value ? Number(e.target.value) : undefined,
                          },
                        })
                      }
                    />
                  </div>
                </>
              )}

              {["text", "textarea"].includes(localField.type) && (
                <div>
                  <Label htmlFor="pattern">Pattern (Regex)</Label>
                  <Input
                    id="pattern"
                    value={localField.validation?.pattern || ""}
                    onChange={(e) =>
                      handleUpdate({
                        validation: {
                          ...localField.validation,
                          pattern: e.target.value,
                        },
                      })
                    }
                    placeholder="^[A-Za-z]+$"
                  />
                </div>
              )}
            </div>
          </Card>
        )}

        <ConditionalLogicBuilder
          field={localField}
          availableFields={availableFields}
          onUpdate={handleConditionalLogicUpdate}
          initialLogic={(localField as any).advancedConditionalLogic}
        />
      </div>
    </div>
  )
}
