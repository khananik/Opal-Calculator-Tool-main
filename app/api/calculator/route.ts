import { NextRequest, NextResponse } from 'next/server'
import {
  CalculatorRequest,
  CalculatorResponse,
  validateRequest,
  sum,
  average,
  weightedAverage,
  percentage,
  delta,
  deltaPercent,
  ratio,
  ratePerK,
} from '@/lib/calculator'

export async function POST(request: NextRequest): Promise<NextResponse<CalculatorResponse>> {
  try {
    const rawBody = await request.json()
    const body = (rawBody.parameters || rawBody) as CalculatorRequest
    
  console.log('Received body:', JSON.stringify(body))
  console.log('Operation value:', body.operation)
  console.log('Operation type:', typeof body.operation)

    // Validate the request
    const validation = validateRequest(body)
    if (!validation.valid) {
      return NextResponse.json({
        success: false,
        error: validation.error!,
        operation: body.operation || 'unknown' as any,
        verified: false,
      }, { status: 400 })
    }

    const decimals = body.decimals ?? 4

    // Execute the operation
    let result
    switch (body.operation) {
      case 'sum':
        result = sum(body.values!, decimals)
        break
      case 'average':
        result = average(body.values!, decimals)
        break
      case 'weighted_average':
        result = weightedAverage(body.values!, body.weights!, decimals)
        break
      case 'percentage':
        result = percentage(body.numerator!, body.denominator!, decimals)
        break
      case 'delta':
        result = delta(body.current!, body.previous!, decimals)
        break
      case 'delta_percent':
        result = deltaPercent(body.current!, body.previous!, decimals)
        break
      case 'ratio':
        result = ratio(body.numerator!, body.denominator!, decimals)
        break
      case 'rate_per_k':
        result = ratePerK(body.numerator!, body.denominator!, decimals)
        break

      default:
        return NextResponse.json({
          success: false,
          error: 'unknown operation',
          operation: body.operation,
          verified: false,
        }, { status: 400 })
    }

    // Return success response
    const response: CalculatorResponse = {
      success: true,
      result: result.result,
      operation: body.operation,
      equation: result.equation,
      verified: true,
    }

    if (result.inputCount !== undefined) {
      response.input_count = result.inputCount
    }

    return NextResponse.json(response)

  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'internal server error',
      operation: 'unknown' as any,
      verified: false,
    }, { status: 500 })
  }
}

// Health check endpoint
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    status: 'ok',
    tool: 'opal-calculator',
    version: '1.0.0',
    operations: ['sum', 'average', 'weighted_average', 'percentage', 'delta', 'delta_percent', 'ratio', 'rate_per_k'],
  })
}
