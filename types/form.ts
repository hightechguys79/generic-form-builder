export type ConditionalRule = {}

export interface FormOption {
  id: string
  label: string
  value: string
}

export interface FormField {
  id: string
  type: "text" | "email" | "number" | "select" | "radio" | "checkbox" | "textarea" | "date" | "yesno" | "multichoice"
  label: string
  friendlyName?: string
  description?: string
  placeholder?: string
  required?: boolean
  options?: string[] | FormOption[]
  validation?: {
    min?: number
    max?: number
    pattern?: string
    message?: string
  }
  conditionalLogic?: ConditionalRule[]
  attachmentsAllowed?: boolean
  attachmentRequired?: boolean
  commentsAllowed?: boolean
  questionHint?: boolean
  allowNotSure?: boolean
  allowNotApplicable?: boolean
  allowJustification?: boolean
}

export interface FormSection {
  id: string
  title: string
  description?: string
  fields: FormField[]
  conditionalLogic?: ConditionalRule[]
}
