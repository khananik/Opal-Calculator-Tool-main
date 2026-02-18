import { CalculatorRequest, Operation } from './types'

export interface ValidationResult {
  valid: boolean
  error?: string
}

const VALID_OPERATIONS: Operation[] = [
  'sum',
  'average',
  'weighted_average',
  'percentage',
  'delta',
  'delta_percent',
  'ratio',
  'rate_per_k'
]

/**
 * Check if a value is a valid number (not NaN or Infinity)
 */
function isValidNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value) && isFinite(value)
}

/**
 * Validate an array of numbers
 */
function validateNumberArray(arr: unknown[], fieldName: string): ValidationResult {
  for (let i = 0; i < arr.length; i++) {
    if (!isValidNumber(arr[i])) {
      return {
        valid: false,
        error: `invalid numeric value in ${fieldName} at index ${i} (NaN or Infinity)`,
      }
    }
  }
  return { valid: true }
}

/**
 * Validate calculator request
 */
export function validateRequest(request: CalculatorRequest): ValidationResult {
  // Check operation is valid
  if (!request.operation || !VALID_OPERATIONS.includes(request.operation)) {
    return {
      valid: false,
      error: `invalid operation: must be one of ${VALID_OPERATIONS.join(', ')}`,
    }
  }

  const { operation, values, weights, numerator, denominator, current, previous } = request

  // Validate based on operation type
  switch (operation) {
    case 'sum':
    case 'average': {
      if (!values || !Array.isArray(values)) {
        return { valid: false, error: 'values array is required for this operation' }
      }
      if (values.length === 0) {
        return { valid: false, error: 'values array cannot be empty' }
      }
      const arrayValidation = validateNumberArray(values, 'values')
      if (!arrayValidation.valid) return arrayValidation
      break
    }

    case 'weighted_average': {
      if (!values || !Array.isArray(values)) {
        return { valid: false, error: 'values array is required for weighted_average' }
      }
      if (!weights || !Array.isArray(weights)) {
        return { valid: false, error: 'weights array is required for weighted_average' }
      }
      if (values.length === 0) {
        return { valid: false, error: 'values array cannot be empty' }
      }
      if (weights.length !== values.length) {
        return {
          valid: false,
          error: `weights array length (${weights.length}) does not match values array length (${values.length})`,
        }
      }
      const valuesValidation = validateNumberArray(values, 'values')
      if (!valuesValidation.valid) return valuesValidation
      const weightsValidation = validateNumberArray(weights, 'weights')
      if (!weightsValidation.valid) return weightsValidation

      // Check for zero total weight
      const totalWeight = weights.reduce((acc, w) => acc + w, 0)
      if (totalWeight === 0) {
        return { valid: false, error: 'total weight cannot be zero' }
      }
      break
    }

    case 'percentage': {
      if (!isValidNumber(numerator)) {
        return { valid: false, error: 'numerator is required and must be a valid number' }
      }
      if (!isValidNumber(denominator)) {
        return { valid: false, error: 'denominator is required and must be a valid number' }
      }
      if (denominator === 0) {
        return { valid: false, error: 'division by zero' }
      }
      break
    }

    case 'delta': {
      if (!isValidNumber(current)) {
        return { valid: false, error: 'current is required and must be a valid number' }
      }
      if (!isValidNumber(previous)) {
        return { valid: false, error: 'previous is required and must be a valid number' }
      }
      break
    }

    case 'ratio':
    case 'rate_per_k': {
      if (!isValidNumber(numerator)) {
        return { valid: false, error: 'numerator is required and must be a valid number' }
      }
      if (!isValidNumber(denominator)) {
        return { valid: false, error: 'denominator is required and must be a valid number' }
      }
      if (denominator === 0) {
        return { valid: false, error: 'division by zero' }
      }
      break
    }

    case 'delta_percent': {
      if (!isValidNumber(current)) {
        return { valid: false, error: 'current is required and must be a valid number' }
      }
      if (!isValidNumber(previous)) {
        return { valid: false, error: 'previous is required and must be a valid number' }
      }
      if (previous === 0) {
        return { valid: false, error: 'division by zero (previous cannot be 0 for delta_percent)' }
      }
      break
    }
  }

  // Validate decimals if provided
  if (request.decimals !== undefined) {
    if (!Number.isInteger(request.decimals) || request.decimals < 0 || request.decimals > 15) {
      return { valid: false, error: 'decimals must be an integer between 0 and 15' }
    }
  }

  return { valid: true }
}
