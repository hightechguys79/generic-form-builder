"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import type { FormField } from "./form-builder"
import { Plus, Trash2, GitBranch, AlertCircle } from "lucide-react"

export interface ConditionalRule {
  id: string
  fieldId: string
  condition: "equals" | "not_equals" | "contains" | "greater_than" | "less_than" | "is_empty" | "is_not_empty"
  value?: string
  operator?: "AND" | "OR"
}

export interface ConditionalLogic {
  enabled: boolean
  rules: ConditionalRule[]
  action: "show" | "hide" | "require" | "optional"
}

interface ConditionalLogicBuilderProps {
  field: FormField
  availableFields: FormField[]
  onUpdate: (logic: ConditionalLogic | undefined) => void
  initialLogic?: ConditionalLogic
}

export function ConditionalLogicBuilder({
  field,
  availableFields,
  onUpdate,
  initialLogic,
}: ConditionalLogicBuilderProps) {
  const [logic, setLogic] = useState<ConditionalLogic>(
    initialLogic || {
      enabled: false,
      rules: [],
      action: "show",
    },
  )

  const updateLogic = (updates: Partial<ConditionalLogic>) => {
    const newLogic = { ...logic, ...updates }
    setLogic(newLogic)
    onUpdate(newLogic.enabled ? newLogic : undefined)
  }

  const addRule = () => {
    const newRule: ConditionalRule = {
      id: `rule-${Date.now()}`,
      fieldId: "",
      condition: "equals",
      value: "",
      operator: logic.rules.length > 0 ? "AND" : undefined,
    }

    updateLogic({
      rules: [...logic.rules, newRule],
    })
  }

  const updateRule = (ruleId: string, updates: Partial<ConditionalRule>) => {
    updateLogic({
      rules: logic.rules.map((rule) => (rule.id === ruleId ? { ...rule, ...updates } : rule)),
    })
  }

  const removeRule = (ruleId: string) => {
    const newRules = logic.rules.filter((rule) => rule.id !== ruleId)
    // Remove operator from first rule if it exists
    if (newRules.length > 0 && newRules[0].operator) {
      newRules[0] = { ...newRules[0], operator: undefined }
    }

    updateLogic({ rules: newRules })
  }

  const getFieldOptions = (fieldId: string) => {
    const targetField = availableFields.find((f) => f.id === fieldId)
    return targetField?.options || []
  }

  const getConditionOptions = (fieldId: string) => {
    const targetField = availableFields.find((f) => f.id === fieldId)
    if (!targetField) return []

    const baseConditions = [
      { value: "equals", label: "Equals" },
      { value: "not_equals", label: "Not equals" },
      { value: "is_empty", label: "Is empty" },
      { value: "is_not_empty", label: "Is not empty" },
    ]

    if (["text", "textarea", "email"].includes(targetField.type)) {
      baseConditions.push({ value: "contains", label: "Contains" })
    }

    if (["number", "date"].includes(targetField.type)) {
      baseConditions.push({ value: "greater_than", label: "Greater than" }, { value: "less_than", label: "Less than" })
    }

    return baseConditions
  }

  const needsValue = (condition: string) => {
    return !["is_empty", "is_not_empty"].includes(condition)
  }

  const validateRules = () => {
    return logic.rules.every((rule) => {
      if (!rule.fieldId) return false
      if (needsValue(rule.condition) && !rule.value) return false
      return true
    })
  }

  const isValid = !logic.enabled || (logic.rules.length > 0 && validateRules())

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-primary" />
          <h4 className="font-medium text-card-foreground">Conditional Logic</h4>
          {!isValid && <AlertCircle className="w-4 h-4 text-destructive" />}
        </div>

        <div className="flex items-center gap-2">
          <Label htmlFor="enable-logic" className="text-sm">
            Enable
          </Label>
          <input
            id="enable-logic"
            type="checkbox"
            checked={logic.enabled}
            onChange={(e) => updateLogic({ enabled: e.target.checked })}
            className="h-4 w-4"
          />
        </div>
      </div>

      {logic.enabled && (
        <div className="space-y-4">
          {/* Action Selection */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Action</Label>
            <Select
              value={logic.action}
              onValueChange={(value: "show" | "hide" | "require" | "optional") => updateLogic({ action: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="show">Show field</SelectItem>
                <SelectItem value="hide">Hide field</SelectItem>
                <SelectItem value="require">Make required</SelectItem>
                <SelectItem value="optional">Make optional</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Rules */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <Label className="text-sm font-medium">When conditions</Label>
              <Button variant="outline" size="sm" onClick={addRule}>
                <Plus className="w-4 h-4 mr-1" />
                Add Rule
              </Button>
            </div>

            {logic.rules.length === 0 ? (
              <div className="text-center py-4 text-muted-foreground text-sm">
                No rules defined. Add a rule to get started.
              </div>
            ) : (
              <div className="space-y-3">
                {logic.rules.map((rule, index) => (
                  <div key={rule.id} className="space-y-2">
                    {/* Operator for subsequent rules */}
                    {index > 0 && (
                      <div className="flex justify-center">
                        <Select
                          value={rule.operator || "AND"}
                          onValueChange={(value: "AND" | "OR") => updateRule(rule.id, { operator: value })}
                        >
                          <SelectTrigger className="w-20">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="AND">AND</SelectItem>
                            <SelectItem value="OR">OR</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    <Card className="p-3 bg-muted/50">
                      <div className="flex items-center gap-2">
                        {/* Field Selection */}
                        <div className="flex-1">
                          <Select
                            value={rule.fieldId}
                            onValueChange={(value) =>
                              updateRule(rule.id, {
                                fieldId: value,
                                condition: "equals",
                                value: "",
                              })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select field" />
                            </SelectTrigger>
                            <SelectContent>
                              {availableFields.map((availableField) => (
                                <SelectItem key={availableField.id} value={availableField.id}>
                                  {availableField.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Condition Selection */}
                        {rule.fieldId && (
                          <div className="flex-1">
                            <Select
                              value={rule.condition}
                              onValueChange={(value: ConditionalRule["condition"]) =>
                                updateRule(rule.id, { condition: value, value: "" })
                              }
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {getConditionOptions(rule.fieldId).map((option) => (
                                  <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        )}

                        {/* Value Input */}
                        {rule.fieldId && needsValue(rule.condition) && (
                          <div className="flex-1">
                            {getFieldOptions(rule.fieldId).length > 0 ? (
                              <Select
                                value={rule.value || ""}
                                onValueChange={(value) => updateRule(rule.id, { value })}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select value" />
                                </SelectTrigger>
                                <SelectContent>
                                  {getFieldOptions(rule.fieldId).map((option) => (
                                    <SelectItem key={option} value={option}>
                                      {option}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            ) : (
                              <Input
                                value={rule.value || ""}
                                onChange={(e) => updateRule(rule.id, { value: e.target.value })}
                                placeholder="Enter value"
                              />
                            )}
                          </div>
                        )}

                        {/* Remove Button */}
                        <Button variant="ghost" size="sm" onClick={() => removeRule(rule.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Validation Message */}
          {!isValid && (
            <div className="flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="w-4 h-4" />
              Please complete all rule configurations
            </div>
          )}

          {/* Preview */}
          {logic.rules.length > 0 && isValid && (
            <div className="mt-4 p-3 bg-muted rounded-lg">
              <Label className="text-sm font-medium mb-2 block">Logic Preview</Label>
              <div className="text-sm text-muted-foreground">
                <Badge variant="outline" className="mr-2">
                  {logic.action.charAt(0).toUpperCase() + logic.action.slice(1)}
                </Badge>
                this field when:
                <div className="mt-1 ml-4">
                  {logic.rules.map((rule, index) => {
                    const targetField = availableFields.find((f) => f.id === rule.fieldId)
                    return (
                      <div key={rule.id} className="flex items-center gap-1">
                        {index > 0 && (
                          <Badge variant="secondary" className="text-xs mr-1">
                            {rule.operator}
                          </Badge>
                        )}
                        <span className="font-medium">{targetField?.label}</span>
                        <span>{getConditionOptions(rule.fieldId).find((c) => c.value === rule.condition)?.label}</span>
                        {needsValue(rule.condition) && (
                          <Badge variant="outline" className="text-xs">
                            "{rule.value}"
                          </Badge>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  )
}
