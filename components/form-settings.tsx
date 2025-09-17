"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import type { FormConfig, FormStep } from "./form-builder"
import { Settings, Plus, Trash2, Edit3, GripVertical, Save, Download, Upload } from "lucide-react"

interface FormSettingsProps {
  formConfig: FormConfig
  onUpdateConfig: (config: FormConfig) => void
}

export function FormSettings({ formConfig, onUpdateConfig }: FormSettingsProps) {
  const [localConfig, setLocalConfig] = useState(formConfig)
  const [editingStep, setEditingStep] = useState<string | null>(null)

  const updateConfig = (updates: Partial<FormConfig>) => {
    const newConfig = { ...localConfig, ...updates }
    setLocalConfig(newConfig)
    onUpdateConfig(newConfig)
  }

  const addStep = () => {
    const newStep: FormStep = {
      id: `step-${Date.now()}`,
      title: `Step ${localConfig.steps.length + 1}`,
      fields: [],
    }

    updateConfig({
      steps: [...localConfig.steps, newStep],
    })
  }

  const updateStep = (stepId: string, updates: Partial<FormStep>) => {
    updateConfig({
      steps: localConfig.steps.map((step) => (step.id === stepId ? { ...step, ...updates } : step)),
    })
  }

  const removeStep = (stepId: string) => {
    if (localConfig.steps.length <= 1) return

    const newSteps = localConfig.steps.filter((step) => step.id !== stepId)
    updateConfig({
      steps: newSteps,
      currentStep: Math.min(localConfig.currentStep, newSteps.length - 1),
    })
  }

  const reorderSteps = (fromIndex: number, toIndex: number) => {
    const newSteps = [...localConfig.steps]
    const [removed] = newSteps.splice(fromIndex, 1)
    newSteps.splice(toIndex, 0, removed)

    updateConfig({ steps: newSteps })
  }

  const exportForm = () => {
    const dataStr = JSON.stringify(localConfig, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${localConfig.title.replace(/\s+/g, "-").toLowerCase()}-form.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const importForm = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importedConfig = JSON.parse(e.target?.result as string)
        setLocalConfig(importedConfig)
        onUpdateConfig(importedConfig)
      } catch (error) {
        alert("Invalid form configuration file")
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <Settings className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Form Settings</h2>
        </div>

        {/* Basic Form Settings */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-card-foreground">Basic Information</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="form-title">Form Title</Label>
              <Input
                id="form-title"
                value={localConfig.title}
                onChange={(e) => updateConfig({ title: e.target.value })}
                placeholder="Enter form title"
              />
            </div>

            <div>
              <Label htmlFor="form-description">Description</Label>
              <Textarea
                id="form-description"
                value={localConfig.description}
                onChange={(e) => updateConfig({ description: e.target.value })}
                placeholder="Enter form description"
                rows={3}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="multi-step">Multi-Step Form</Label>
                <p className="text-sm text-muted-foreground">
                  Break your form into multiple steps for better user experience
                </p>
              </div>
              <Switch
                id="multi-step"
                checked={localConfig.type === "multi-step"}
                onCheckedChange={(checked) => updateConfig({ type: checked ? "multi-step" : "single" })}
              />
            </div>
          </div>
        </Card>

        {/* Multi-Step Configuration */}
        {localConfig.type === "multi-step" && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-card-foreground">Step Management</h3>
              <Button onClick={addStep} size="sm">
                <Plus className="w-4 h-4 mr-1" />
                Add Step
              </Button>
            </div>

            <div className="space-y-3">
              {localConfig.steps.map((step, index) => (
                <Card key={step.id} className="p-4 bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="cursor-grab text-muted-foreground">
                      <GripVertical className="w-4 h-4" />
                    </div>

                    <div className="flex-1">
                      {editingStep === step.id ? (
                        <div className="flex items-center gap-2">
                          <Input
                            value={step.title}
                            onChange={(e) => updateStep(step.id, { title: e.target.value })}
                            onBlur={() => setEditingStep(null)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") setEditingStep(null)
                            }}
                            autoFocus
                          />
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{step.title}</span>
                          <Badge variant="secondary" className="text-xs">
                            {step.fields.length} fields
                          </Badge>
                          {index === localConfig.currentStep && (
                            <Badge variant="default" className="text-xs">
                              Current
                            </Badge>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" onClick={() => setEditingStep(step.id)}>
                        <Edit3 className="w-4 h-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateConfig({ currentStep: index })}
                        disabled={index === localConfig.currentStep}
                      >
                        Edit
                      </Button>

                      {localConfig.steps.length > 1 && (
                        <Button variant="ghost" size="sm" onClick={() => removeStep(step.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {localConfig.steps.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <p>No steps created yet. Add a step to get started.</p>
              </div>
            )}
          </Card>
        )}

        {/* Form Statistics */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-card-foreground">Form Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{localConfig.steps.length}</div>
              <div className="text-sm text-muted-foreground">
                {localConfig.type === "multi-step" ? "Steps" : "Page"}
              </div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {localConfig.steps.reduce((total, step) => total + step.fields.length, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Fields</div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {localConfig.steps.reduce(
                  (total, step) => total + step.fields.filter((field) => field.required).length,
                  0,
                )}
              </div>
              <div className="text-sm text-muted-foreground">Required Fields</div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {localConfig.steps.reduce(
                  (total, step) =>
                    total +
                    step.fields.filter((field) => field.conditionalLogic || field.advancedConditionalLogic).length,
                  0,
                )}
              </div>
              <div className="text-sm text-muted-foreground">Conditional Fields</div>
            </div>
          </div>
        </Card>

        {/* Import/Export */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-card-foreground">Import/Export</h3>
          <div className="flex gap-4">
            <Button onClick={exportForm} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Form
            </Button>

            <div>
              <input type="file" accept=".json" onChange={importForm} className="hidden" id="import-form" />
              <Button asChild variant="outline">
                <label htmlFor="import-form" className="cursor-pointer">
                  <Upload className="w-4 h-4 mr-2" />
                  Import Form
                </label>
              </Button>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mt-2">
            Export your form configuration to share or backup. Import previously saved forms.
          </p>
        </Card>

        {/* Advanced Settings */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-card-foreground">Advanced Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Show Progress Bar</Label>
                <p className="text-sm text-muted-foreground">Display progress indicator in multi-step forms</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Allow Step Navigation</Label>
                <p className="text-sm text-muted-foreground">Allow users to navigate between completed steps</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Save Progress</Label>
                <p className="text-sm text-muted-foreground">Automatically save user progress locally</p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button>
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  )
}
