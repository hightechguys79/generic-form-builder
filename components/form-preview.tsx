"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import type { FormConfig, FormField } from "./form-builder"
import { MultiStepNavigator } from "./multi-step-navigator"
import { ChevronLeft, ChevronRight, Send, Eye } from "lucide-react"

interface FormPreviewProps {
  formConfig: FormConfig
}

export function FormPreview({ formConfig }: FormPreviewProps) {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [completedSections, setCompletedSections] = useState<number[]>([])

  const currentSection = formConfig.sections[currentSectionIndex]
  const isLastSection = currentSectionIndex === formConfig.sections.length - 1
  const isFirstSection = currentSectionIndex === 0

  useEffect(() => {
    setFormData({})
    setErrors({})
    setCurrentSectionIndex(0)
    setCompletedSections([])
  }, [formConfig])

  const updateFormData = (fieldId: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [fieldId]: value,
    }))

    if (errors[fieldId]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[fieldId]
        return newErrors
      })
    }
  }

  const validateField = (field: FormField): string | null => {
    const value = formData[field.id]

    if (field.required && (!value || (Array.isArray(value) && value.length === 0))) {
      return `${field.label} is required`
    }

    if (field.validation && value) {
      if (field.type === "number") {
        const numValue = Number(value)
        if (field.validation.min !== undefined && numValue < field.validation.min) {
          return `${field.label} must be at least ${field.validation.min}`
        }
        if (field.validation.max !== undefined && numValue > field.validation.max) {
          return `${field.label} must be at most ${field.validation.max}`
        }
      }

      if (field.validation.pattern && typeof value === "string") {
        const regex = new RegExp(field.validation.pattern)
        if (!regex.test(value)) {
          return `${field.label} format is invalid`
        }
      }
    }

    return null
  }

  const shouldShowField = (field: FormField): boolean => {
    if (field.advancedConditionalLogic?.enabled) {
      const { rules, action } = field.advancedConditionalLogic

      if (rules.length === 0) return true

      let result = true
      let currentOperator: "AND" | "OR" | undefined

      for (let i = 0; i < rules.length; i++) {
        const rule = rules[i]
        const dependentValue = formData[rule.fieldId]
        const ruleResult = evaluateRule(rule, dependentValue)

        if (i === 0) {
          result = ruleResult
        } else {
          if (currentOperator === "AND") {
            result = result && ruleResult
          } else if (currentOperator === "OR") {
            result = result || ruleResult
          }
        }

        currentOperator = rule.operator
      }

      return action === "show" ? result : !result
    }

    if (!field.conditionalLogic?.dependsOn) return true

    const dependentValue = formData[field.conditionalLogic.dependsOn]
    const targetValue = field.conditionalLogic.value

    if (!dependentValue || !targetValue) return false

    switch (field.conditionalLogic.condition) {
      case "equals":
        return dependentValue === targetValue
      case "not_equals":
        return dependentValue !== targetValue
      case "contains":
        return String(dependentValue).toLowerCase().includes(targetValue.toLowerCase())
      default:
        return true
    }
  }

  const evaluateRule = (rule: any, value: any): boolean => {
    if (!value && !["is_empty", "is_not_empty"].includes(rule.condition)) return false

    switch (rule.condition) {
      case "equals":
        return value === rule.value
      case "not_equals":
        return value !== rule.value
      case "contains":
        return String(value)
          .toLowerCase()
          .includes(rule.value?.toLowerCase() || "")
      case "greater_than":
        return Number(value) > Number(rule.value)
      case "less_than":
        return Number(value) < Number(rule.value)
      case "is_empty":
        return !value || (Array.isArray(value) && value.length === 0)
      case "is_not_empty":
        return value && (!Array.isArray(value) || value.length > 0)
      default:
        return true
    }
  }

  const validateCurrentSection = (): boolean => {
    const visibleFields = currentSection.fields.filter(shouldShowField)
    const sectionErrors: Record<string, string> = {}

    visibleFields.forEach((field) => {
      const error = validateField(field)
      if (error) {
        sectionErrors[field.id] = error
      }
    })

    setErrors(sectionErrors)
    return Object.keys(sectionErrors).length === 0
  }

  const handleNext = () => {
    if (validateCurrentSection()) {
      if (!completedSections.includes(currentSectionIndex)) {
        setCompletedSections((prev) => [...prev, currentSectionIndex])
      }
      setCurrentSectionIndex((prev) => Math.min(prev + 1, formConfig.sections.length - 1))
    }
  }

  const handlePrevious = () => {
    setCurrentSectionIndex((prev) => Math.max(prev - 1, 0))
  }

  const handleSectionChange = (sectionIndex: number) => {
    setCurrentSectionIndex(sectionIndex)
  }

  const handleSubmit = () => {
    if (validateCurrentSection()) {
      console.log("Form submitted:", formData)
      alert("Form submitted successfully!")
    }
  }

  const renderField = (field: FormField) => {
    if (!shouldShowField(field)) return null

    const value = formData[field.id]
    const error = errors[field.id]

    const fieldProps = {
      id: field.id,
      required: field.required,
      className: error ? "border-destructive" : "",
    }

    const getOptionLabel = (option: any): string => {
      return typeof option === "string" ? option : option?.label || option?.value || String(option)
    }

    const getOptionValue = (option: any): string => {
      return typeof option === "string" ? option : option?.value || option?.id || option?.label || String(option)
    }

    let fieldElement: React.ReactNode

    switch (field.type) {
      case "text":
      case "email":
      case "number":
        fieldElement = (
          <Input
            {...fieldProps}
            type={field.type}
            placeholder={field.placeholder}
            value={value || ""}
            onChange={(e) => updateFormData(field.id, e.target.value)}
          />
        )
        break

      case "textarea":
        fieldElement = (
          <Textarea
            {...fieldProps}
            placeholder={field.placeholder}
            value={value || ""}
            onChange={(e) => updateFormData(field.id, e.target.value)}
          />
        )
        break

      case "date":
        fieldElement = (
          <Input
            {...fieldProps}
            type="date"
            value={value || ""}
            onChange={(e) => updateFormData(field.id, e.target.value)}
          />
        )
        break

      case "select":
        fieldElement = (
          <Select value={value || ""} onValueChange={(val) => updateFormData(field.id, val)}>
            <SelectTrigger className={error ? "border-destructive" : ""}>
              <SelectValue placeholder={field.placeholder || "Select an option"} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option, index) => (
                <SelectItem key={index} value={getOptionValue(option)}>
                  {getOptionLabel(option)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )
        break

      case "radio":
        fieldElement = (
          <RadioGroup value={value || ""} onValueChange={(val) => updateFormData(field.id, val)}>
            {field.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={getOptionValue(option)} id={`${field.id}-${index}`} />
                <Label htmlFor={`${field.id}-${index}`}>{getOptionLabel(option)}</Label>
              </div>
            ))}
          </RadioGroup>
        )
        break

      case "checkbox":
        fieldElement = (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Checkbox
                  id={`${field.id}-${index}`}
                  checked={(value || []).includes(getOptionValue(option))}
                  onCheckedChange={(checked) => {
                    const currentValues = value || []
                    const optionValue = getOptionValue(option)
                    if (checked) {
                      updateFormData(field.id, [...currentValues, optionValue])
                    } else {
                      updateFormData(
                        field.id,
                        currentValues.filter((v: string) => v !== optionValue),
                      )
                    }
                  }}
                />
                <Label htmlFor={`${field.id}-${index}`}>{getOptionLabel(option)}</Label>
              </div>
            ))}
          </div>
        )
        break

      case "yesno":
        fieldElement = (
          <div className="flex gap-4">
            <Button variant={value === "yes" ? "default" : "outline"} onClick={() => updateFormData(field.id, "yes")}>
              Yes
            </Button>
            <Button variant={value === "no" ? "default" : "outline"} onClick={() => updateFormData(field.id, "no")}>
              No
            </Button>
            {field.allowNotSure && (
              <Button
                variant={value === "not_sure" ? "default" : "outline"}
                onClick={() => updateFormData(field.id, "not_sure")}
              >
                Not Sure
              </Button>
            )}
            {field.allowNotApplicable && (
              <Button
                variant={value === "not_applicable" ? "default" : "outline"}
                onClick={() => updateFormData(field.id, "not_applicable")}
              >
                N/A
              </Button>
            )}
          </div>
        )
        break

      case "multichoice":
        fieldElement = (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Checkbox
                  id={`${field.id}-${index}`}
                  checked={(value || []).includes(getOptionValue(option))}
                  onCheckedChange={(checked) => {
                    const currentValues = value || []
                    const optionValue = getOptionValue(option)
                    if (checked) {
                      updateFormData(field.id, [...currentValues, optionValue])
                    } else {
                      updateFormData(
                        field.id,
                        currentValues.filter((v: string) => v !== optionValue),
                      )
                    }
                  }}
                />
                <Label htmlFor={`${field.id}-${index}`}>{getOptionLabel(option)}</Label>
              </div>
            ))}
          </div>
        )
        break

      default:
        fieldElement = (
          <Input
            {...fieldProps}
            placeholder={field.placeholder}
            value={value || ""}
            onChange={(e) => updateFormData(field.id, e.target.value)}
          />
        )
    }

    return (
      <div key={field.id} className="space-y-2">
        <Label htmlFor={field.id} className="text-sm font-medium">
          {field.label}
          {field.required && <span className="text-destructive ml-1">*</span>}
          {(field.conditionalLogic || field.advancedConditionalLogic) && (
            <Badge variant="outline" className="ml-2 text-xs">
              Conditional
            </Badge>
          )}
        </Label>
        {field.description && <p className="text-sm text-muted-foreground">{field.description}</p>}
        {fieldElement}
        {error && <p className="text-sm text-destructive">{error}</p>}
        {field.allowJustification && value && (
          <div className="mt-2">
            <Label className="text-sm text-muted-foreground">Justification</Label>
            <Textarea
              placeholder="Provide justification for your answer..."
              value={formData[`${field.id}_justification`] || ""}
              onChange={(e) => updateFormData(`${field.id}_justification`, e.target.value)}
              className="mt-1"
            />
          </div>
        )}
        {field.commentsAllowed && (
          <div className="mt-2">
            <Label className="text-sm text-muted-foreground">Comments</Label>
            <Textarea
              placeholder="Add any additional comments..."
              value={formData[`${field.id}_comments`] || ""}
              onChange={(e) => updateFormData(`${field.id}_comments`, e.target.value)}
              className="mt-1"
            />
          </div>
        )}
      </div>
    )
  }

  const visibleFields = currentSection?.fields.filter(shouldShowField) || []

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="p-6 border-b border-border bg-card">
        <div className="flex items-center gap-2 mb-2">
          <Eye className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-card-foreground">Form Preview</h2>
        </div>
        <p className="text-sm text-muted-foreground">This is how your form will appear to users</p>
      </div>

      {formConfig.type === "multi-step" && formConfig.sections.length > 1 && (
        <MultiStepNavigator
          steps={formConfig.sections.map((section) => ({
            id: section.id,
            title: section.title,
            fields: section.fields,
          }))}
          currentStep={currentSectionIndex}
          completedSteps={completedSections}
          onStepChange={handleSectionChange}
        />
      )}

      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-2xl mx-auto">
          <Card className="p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-card-foreground mb-2">{formConfig.title}</h1>
              <p className="text-muted-foreground">{formConfig.description}</p>
            </div>

            {formConfig.type === "multi-step" && formConfig.sections.length > 1 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">
                    Section {currentSectionIndex + 1} of {formConfig.sections.length}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {Math.round(((currentSectionIndex + 1) / formConfig.sections.length) * 100)}% Complete
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentSectionIndex + 1) / formConfig.sections.length) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {formConfig.type === "multi-step" && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-card-foreground">{currentSection?.title}</h2>
                {currentSection?.description && (
                  <p className="text-muted-foreground mt-1">{currentSection.description}</p>
                )}
              </div>
            )}

            <div className="space-y-6">
              {visibleFields.length > 0 ? (
                visibleFields.map(renderField)
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No fields to display in this section</p>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
              {formConfig.type === "multi-step" ? (
                <>
                  <Button variant="outline" onClick={handlePrevious} disabled={isFirstSection}>
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Previous
                  </Button>

                  {isLastSection ? (
                    <Button onClick={handleSubmit}>
                      <Send className="w-4 h-4 mr-1" />
                      Submit
                    </Button>
                  ) : (
                    <Button onClick={handleNext}>
                      Next
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  )}
                </>
              ) : (
                <div className="w-full flex justify-end">
                  <Button onClick={handleSubmit}>
                    <Send className="w-4 h-4 mr-1" />
                    Submit
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
