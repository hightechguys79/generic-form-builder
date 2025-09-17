"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  Upload,
  X,
  Bold,
  Italic,
  Underline,
  List,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Plus,
  Trash2,
  Star,
} from "lucide-react"
import type { FormField } from "@/types/form"

interface AdvancedQuestionBuilderProps {
  field?: FormField
  onSave: (field: FormField) => void
  onCancel: () => void
}

export function AdvancedQuestionBuilder({ field, onSave, onCancel }: AdvancedQuestionBuilderProps) {
  const [questionData, setQuestionData] = useState<Partial<FormField>>({
    id: field?.id || "",
    type: field?.type || "text",
    label: field?.label || "",
    friendlyName: field?.friendlyName || "",
    description: field?.description || "",
    required: field?.required || false,
    attachmentsAllowed: field?.attachmentsAllowed || false,
    attachmentRequired: field?.attachmentRequired || false,
    commentsAllowed: field?.commentsAllowed || false,
    questionHint: field?.questionHint || false,
    allowNotSure: field?.allowNotSure || false,
    allowNotApplicable: field?.allowNotApplicable || false,
    allowJustification: field?.allowJustification || false,
    options: field?.options || [],
    maxRating: field?.maxRating || 5,
    acceptedFileTypes: field?.acceptedFileTypes || [".pdf", ".doc", ".docx", ".jpg", ".png"],
    minValue: field?.minValue || 0,
    maxValue: field?.maxValue || 100,
    step: field?.step || 1,
    placeholder: field?.placeholder || "",
    ...field,
  })

  const addOption = () => {
    const newOptions = [
      ...(questionData.options || []),
      {
        id: `option_${Date.now()}`,
        label: "",
        value: "",
      },
    ]
    setQuestionData({ ...questionData, options: newOptions })
  }

  const updateOption = (index: number, field: "label" | "value", value: string) => {
    const newOptions = [...(questionData.options || [])]
    newOptions[index] = { ...newOptions[index], [field]: value }
    setQuestionData({ ...questionData, options: newOptions })
  }

  const removeOption = (index: number) => {
    const newOptions = (questionData.options || []).filter((_, i) => i !== index)
    setQuestionData({ ...questionData, options: newOptions })
  }

  const handleSave = () => {
    onSave({
      ...questionData,
      id: questionData.id || `field_${Date.now()}`,
    } as FormField)
  }

  const handleSaveAndNew = () => {
    handleSave()
    // Reset form for new question
    setQuestionData({
      id: "",
      type: "text",
      label: "",
      friendlyName: "",
      description: "",
      required: false,
      attachmentsAllowed: false,
      attachmentRequired: false,
      commentsAllowed: false,
      questionHint: false,
      allowNotSure: false,
      allowNotApplicable: false,
      allowJustification: false,
      options: [],
      maxRating: 5,
      acceptedFileTypes: [".pdf", ".doc", ".docx", ".jpg", ".png"],
      minValue: 0,
      maxValue: 100,
      step: 1,
      placeholder: "",
    })
  }

  const supportsOptions = questionData.type === "multichoice" || questionData.type === "radio"
  const supportsRating = questionData.type === "rating"
  const supportsFileUpload = questionData.type === "file"
  const supportsRange = questionData.type === "range"
  const supportsNumericConfig = questionData.type === "number" || questionData.type === "range"

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-6xl h-[90vh] flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between flex-shrink-0 border-b">
          <CardTitle>Question Builder</CardTitle>
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>

        <CardContent className="flex flex-1 overflow-hidden p-0">
          {/* Left Panel - Configuration */}
          <div className="w-1/2 p-6 space-y-6 overflow-y-auto border-r">
            {/* Question Type */}
            <div className="space-y-2">
              <Label>Question Type</Label>
              <Select
                value={questionData.type}
                onValueChange={(value) => setQuestionData({ ...questionData, type: value as any })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="text">Text</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="phone">Phone</SelectItem>
                  <SelectItem value="number">Number</SelectItem>
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="time">Time</SelectItem>
                  <SelectItem value="yesno">Yes/No</SelectItem>
                  <SelectItem value="radio">Radio Button</SelectItem>
                  <SelectItem value="multichoice">MultiChoice</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="file">File Upload</SelectItem>
                  <SelectItem value="address">Address</SelectItem>
                  <SelectItem value="range">Range</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Basic Field Configuration */}
            {(questionData.type === "text" ||
              questionData.type === "email" ||
              questionData.type === "phone" ||
              questionData.type === "address") && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Field Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Placeholder Text</Label>
                    <Input
                      placeholder="Enter placeholder text..."
                      value={questionData.placeholder || ""}
                      onChange={(e) => setQuestionData({ ...questionData, placeholder: e.target.value })}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Numeric Configuration */}
            {supportsNumericConfig && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Numeric Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Min Value</Label>
                      <Input
                        type="number"
                        value={questionData.minValue || 0}
                        onChange={(e) => setQuestionData({ ...questionData, minValue: Number(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Max Value</Label>
                      <Input
                        type="number"
                        value={questionData.maxValue || 100}
                        onChange={(e) => setQuestionData({ ...questionData, maxValue: Number(e.target.value) })}
                      />
                    </div>
                  </div>
                  {questionData.type === "range" && (
                    <div className="space-y-2">
                      <Label>Step</Label>
                      <Input
                        type="number"
                        value={questionData.step || 1}
                        onChange={(e) => setQuestionData({ ...questionData, step: Number(e.target.value) })}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Rating Configuration */}
            {supportsRating && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Rating Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Maximum Rating</Label>
                    <Select
                      value={String(questionData.maxRating || 5)}
                      onValueChange={(value) => setQuestionData({ ...questionData, maxRating: Number(value) })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3">3 Stars</SelectItem>
                        <SelectItem value="5">5 Stars</SelectItem>
                        <SelectItem value="10">10 Stars</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* File Upload Configuration */}
            {supportsFileUpload && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">File Upload Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Accepted File Types</Label>
                    <Input
                      placeholder=".pdf, .doc, .docx, .jpg, .png"
                      value={questionData.acceptedFileTypes?.join(", ") || ""}
                      onChange={(e) =>
                        setQuestionData({
                          ...questionData,
                          acceptedFileTypes: e.target.value.split(",").map((type) => type.trim()),
                        })
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Question Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Question Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Answer Required</Label>
                  <Switch
                    checked={questionData.required}
                    onCheckedChange={(checked) => setQuestionData({ ...questionData, required: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Attachments Allowed</Label>
                  <Switch
                    checked={questionData.attachmentsAllowed}
                    onCheckedChange={(checked) => setQuestionData({ ...questionData, attachmentsAllowed: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Attachment Required</Label>
                  <Switch
                    checked={questionData.attachmentRequired}
                    onCheckedChange={(checked) => setQuestionData({ ...questionData, attachmentRequired: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Comments Allowed</Label>
                  <Switch
                    checked={questionData.commentsAllowed}
                    onCheckedChange={(checked) => setQuestionData({ ...questionData, commentsAllowed: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Question Hint</Label>
                  <Switch
                    checked={questionData.questionHint}
                    onCheckedChange={(checked) => setQuestionData({ ...questionData, questionHint: checked })}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Response Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Response Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="allowNotSure"
                    checked={questionData.allowNotSure}
                    onCheckedChange={(checked) =>
                      setQuestionData({ ...questionData, allowNotSure: checked as boolean })
                    }
                  />
                  <Label htmlFor="allowNotSure">Allow Not Sure</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="allowNotApplicable"
                    checked={questionData.allowNotApplicable}
                    onCheckedChange={(checked) =>
                      setQuestionData({ ...questionData, allowNotApplicable: checked as boolean })
                    }
                  />
                  <Label htmlFor="allowNotApplicable">Allow Not Applicable</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="allowJustification"
                    checked={questionData.allowJustification}
                    onCheckedChange={(checked) =>
                      setQuestionData({ ...questionData, allowJustification: checked as boolean })
                    }
                  />
                  <Label htmlFor="allowJustification">Allow Justification</Label>
                </div>
              </CardContent>
            </Card>

            {/* Answer Options */}
            {supportsOptions && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-base">Answer Options</CardTitle>
                  <Button onClick={addOption} size="sm" variant="outline">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Option
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  {questionData.options?.map((option, index) => (
                    <div key={option.id || index} className="flex gap-2 items-center">
                      <div className="flex-1 space-y-2">
                        <Input
                          placeholder="Option label"
                          value={option.label || ""}
                          onChange={(e) => updateOption(index, "label", e.target.value)}
                        />
                        <Input
                          placeholder="Option value (optional)"
                          value={option.value || ""}
                          onChange={(e) => updateOption(index, "value", e.target.value)}
                        />
                      </div>
                      <Button
                        onClick={() => removeOption(index)}
                        size="sm"
                        variant="ghost"
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  {(!questionData.options || questionData.options.length === 0) && (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No options added yet. Click "Add Option" to create answer choices.
                    </p>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Add Supporting Attachments */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Add Supporting Attachments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Drop attachment or click to browse</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Preview */}
          <div className="w-1/2 p-6 overflow-y-auto">
            <Tabs defaultValue="build" className="h-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="build">Build</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
              </TabsList>

              <TabsContent value="build" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label>Question *</Label>
                  <Textarea
                    placeholder="Enter your question here..."
                    value={questionData.label || ""}
                    onChange={(e) => setQuestionData({ ...questionData, label: e.target.value })}
                    className="min-h-[80px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Friendly Name</Label>
                  <Input
                    placeholder="Enter friendly name..."
                    value={questionData.friendlyName || ""}
                    onChange={(e) => setQuestionData({ ...questionData, friendlyName: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <div className="border rounded-md">
                    <div className="flex items-center gap-1 p-2 border-b bg-muted/50">
                      <Button variant="ghost" size="sm">
                        <Bold className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Italic className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Underline className="h-4 w-4" />
                      </Button>
                      <Separator orientation="vertical" className="h-4" />
                      <Button variant="ghost" size="sm">
                        <List className="h-4 w-4" />
                      </Button>
                      <Separator orientation="vertical" className="h-4" />
                      <Button variant="ghost" size="sm">
                        <AlignLeft className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <AlignCenter className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <AlignRight className="h-4 w-4" />
                      </Button>
                    </div>
                    <Textarea
                      placeholder="Enter description..."
                      value={questionData.description || ""}
                      onChange={(e) => setQuestionData({ ...questionData, description: e.target.value })}
                      className="border-0 min-h-[120px] resize-none"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="preview" className="mt-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <Label className="text-base font-medium">{questionData.label || "Question Preview"}</Label>
                        {questionData.required && <span className="text-red-500 ml-1">*</span>}
                      </div>
                      {questionData.description && (
                        <p className="text-sm text-muted-foreground">{questionData.description}</p>
                      )}

                      {questionData.type === "text" && (
                        <Input placeholder={questionData.placeholder || "Enter your answer..."} />
                      )}
                      {questionData.type === "email" && (
                        <Input type="email" placeholder={questionData.placeholder || "Enter email address..."} />
                      )}
                      {questionData.type === "phone" && (
                        <Input type="tel" placeholder={questionData.placeholder || "Enter phone number..."} />
                      )}
                      {questionData.type === "number" && (
                        <Input
                          type="number"
                          placeholder={questionData.placeholder || "Enter a number..."}
                          min={questionData.minValue}
                          max={questionData.maxValue}
                        />
                      )}
                      {questionData.type === "date" && <Input type="date" />}
                      {questionData.type === "time" && <Input type="time" />}
                      {questionData.type === "address" && (
                        <Textarea placeholder={questionData.placeholder || "Enter full address..."} />
                      )}

                      {questionData.type === "range" && (
                        <div className="space-y-2">
                          <input
                            type="range"
                            min={questionData.minValue}
                            max={questionData.maxValue}
                            step={questionData.step}
                            className="w-full"
                          />
                          <div className="flex justify-between text-sm text-muted-foreground">
                            <span>{questionData.minValue}</span>
                            <span>{questionData.maxValue}</span>
                          </div>
                        </div>
                      )}

                      {questionData.type === "rating" && (
                        <div className="flex gap-1">
                          {Array.from({ length: questionData.maxRating || 5 }).map((_, index) => (
                            <Star
                              key={index}
                              className="h-6 w-6 text-muted-foreground hover:text-yellow-400 cursor-pointer"
                            />
                          ))}
                        </div>
                      )}

                      {questionData.type === "file" && (
                        <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                          <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">Drop files here or click to browse</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Accepted: {questionData.acceptedFileTypes?.join(", ")}
                          </p>
                        </div>
                      )}

                      {questionData.type === "multichoice" && (
                        <div className="space-y-2">
                          {questionData.options?.map((option, index) => (
                            <div key={option.id || index} className="flex items-center space-x-2">
                              <Checkbox id={`option-${index}`} />
                              <Label htmlFor={`option-${index}`}>{option.label || `Option ${index + 1}`}</Label>
                            </div>
                          ))}
                          {(!questionData.options || questionData.options.length === 0) && (
                            <p className="text-sm text-muted-foreground">No options configured</p>
                          )}
                        </div>
                      )}

                      {questionData.type === "radio" && (
                        <div className="space-y-2">
                          {questionData.options?.map((option, index) => (
                            <div key={option.id || index} className="flex items-center space-x-2">
                              <input type="radio" name="radio-preview" id={`radio-${index}`} className="h-4 w-4" />
                              <Label htmlFor={`radio-${index}`}>{option.label || `Option ${index + 1}`}</Label>
                            </div>
                          ))}
                          {(!questionData.options || questionData.options.length === 0) && (
                            <p className="text-sm text-muted-foreground">No options configured</p>
                          )}
                        </div>
                      )}

                      {questionData.type === "yesno" && (
                        <div className="flex gap-4">
                          <Button variant="outline">Yes</Button>
                          <Button variant="outline">No</Button>
                          {questionData.allowNotSure && <Button variant="outline">Not Sure</Button>}
                          {questionData.allowNotApplicable && <Button variant="outline">N/A</Button>}
                        </div>
                      )}

                      {questionData.allowJustification && (
                        <div className="mt-4">
                          <Label className="text-sm">Justification</Label>
                          <Textarea placeholder="Provide justification..." className="mt-1" />
                        </div>
                      )}

                      {questionData.commentsAllowed && (
                        <div className="mt-4">
                          <Label className="text-sm">Comments</Label>
                          <Textarea placeholder="Add comments..." className="mt-1" />
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>

        <div className="flex justify-end gap-2 p-6 border-t bg-background flex-shrink-0">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={handleSaveAndNew} variant="secondary">
            Save and Add New
          </Button>
          <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
            Save
          </Button>
        </div>
      </Card>
    </div>
  )
}
