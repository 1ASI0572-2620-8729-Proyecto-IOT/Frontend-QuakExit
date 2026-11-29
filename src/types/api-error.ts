export type ApiFieldError = {
  field: string
  message: string
}

export type ApiErrorShape = {
  status: number
  message: string
  fieldErrors?: ApiFieldError[]
  invalidRows?: number[]
}

export class ApiError extends Error {
  status: number
  fieldErrors?: ApiFieldError[]
  invalidRows?: number[]

  constructor({ status, message, fieldErrors, invalidRows }: ApiErrorShape) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
    this.invalidRows = invalidRows
  }
}
