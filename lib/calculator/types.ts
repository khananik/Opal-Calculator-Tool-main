export type Operation =
  | 'sum'
  | 'average'
  | 'weighted_average'
  | 'percentage'
  | 'delta'
  | 'delta_percent'
  | 'ratio'
  | 'rate_per_k'

export interface CalculatorRequest {
  operation: Operation
  values?: number[]
  weights?: number[]
  numerator?: number
  denominator?: number
  current?: number
  previous?: number
  decimals?: number
}

export interface CalculatorSuccessResponse {
  success: true
  result: number
  operation: Operation
  input_count?: number
  equation: string
  verified: true
}

export interface CalculatorErrorResponse {
  success: false
  error: string
  operation: Operation
  verified: false
}

export type CalculatorResponse = CalculatorSuccessResponse | CalculatorErrorResponse
