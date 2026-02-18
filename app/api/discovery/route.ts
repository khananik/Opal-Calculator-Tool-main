import { NextResponse } from 'next/server'

/**
 * Discovery endpoint for Opal Tools Management Service
 * Returns function definitions in Opal-compatible format
 */
export async function GET(): Promise<NextResponse> {
  const discovery = {
    functions: [
      {
        name: 'calculator',
        description: 'Performs verified arithmetic operations on arrays of numbers. Returns deterministic results from code execution, not LLM prediction. Use this for all aggregations, sums, averages, and percentage calculations.',
        parameters: [
          {
            name: 'operation',
            type: 'string',
            description: "The mathematical operation to perform. enum: ['sum', 'average', 'weighted_average', 'percentage', 'delta', 'delta_percent']",
            required: true
          },
          {
            name: 'values',
            type: 'array',
            description: 'Array of numeric values to operate on (required for sum, average, weighted_average)',
            required: false
          },
          {
            name: 'weights',
            type: 'array',
            description: 'Array of weights for weighted_average operation (must match values length)',
            required: false
          },
          {
            name: 'numerator',
            type: 'number',
            description: 'Numerator for for percentage, ratio, and rate_per_k operations',
            required: false
          },
          {
            name: 'denominator',
            type: 'number',
            description: 'Denominator for percentage, ratio, and rate_per_k operations',
            required: false
          },
          {
            name: 'current',
            type: 'number',
            description: 'Current value for delta calculations',
            required: false
          },
          {
            name: 'previous',
            type: 'number',
            description: 'Previous value for delta calculations',
            required: false
          },
          {
            name: 'decimals',
            type: 'integer',
            description: 'Decimal precision for result (default: 4)',
            required: false
          }
        ],
        endpoint: '/calculator',
        http_method: 'POST'
      }
    ]
  }

  return NextResponse.json(discovery)
}
