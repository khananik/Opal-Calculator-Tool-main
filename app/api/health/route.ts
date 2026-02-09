import { NextResponse } from 'next/server'

/**
 * Health check endpoint for Opal Tools Management Service
 * Returns service status information
 */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    status: 'healthy',
    service: 'opal-calculator-tool',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  })
}
