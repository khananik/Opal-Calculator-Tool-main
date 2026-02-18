/**
 * Core arithmetic operations for the Opal Calculator Tool.
 * All functions are deterministic and return exact results.
 */

export interface OperationResult {
  result: number
  equation: string
  inputCount?: number
}

/**
 * Round a number to specified decimal places
 */
export function round(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals)
  return Math.round(value * factor) / factor
}

/**
 * Format a number for display in equations
 */
function formatNumber(n: number, decimals: number): string {
  return round(n, decimals).toString()
}

/**
 * Sum all values in an array
 */
export function sum(values: number[], decimals: number = 4): OperationResult {
  const result = values.reduce((acc, val) => acc + val, 0)
  const roundedResult = round(result, decimals)

  const equation = values.map(v => formatNumber(v, decimals)).join(' + ') + ' = ' + formatNumber(roundedResult, decimals)

  return {
    result: roundedResult,
    equation,
    inputCount: values.length,
  }
}

/**
 * Calculate the average of values in an array
 */
export function average(values: number[], decimals: number = 4): OperationResult {
  const total = values.reduce((acc, val) => acc + val, 0)
  const result = total / values.length
  const roundedResult = round(result, decimals)

  const equation = `(${values.map(v => formatNumber(v, decimals)).join(' + ')}) / ${values.length} = ${formatNumber(roundedResult, decimals)}`

  return {
    result: roundedResult,
    equation,
    inputCount: values.length,
  }
}

/**
 * Calculate weighted average: sum(values * weights) / sum(weights)
 */
export function weightedAverage(values: number[], weights: number[], decimals: number = 4): OperationResult {
  let weightedSum = 0
  let totalWeight = 0

  for (let i = 0; i < values.length; i++) {
    weightedSum += values[i] * weights[i]
    totalWeight += weights[i]
  }

  const result = weightedSum / totalWeight
  const roundedResult = round(result, decimals)

  const products = values.map((v, i) => `(${formatNumber(v, decimals)} * ${formatNumber(weights[i], decimals)})`).join(' + ')
  const weightSum = weights.map(w => formatNumber(w, decimals)).join(' + ')
  const equation = `(${products}) / (${weightSum}) = ${formatNumber(roundedResult, decimals)}`

  return {
    result: roundedResult,
    equation,
    inputCount: values.length,
  }
}

/**
 * Calculate percentage: (numerator / denominator) * 100
 */
export function percentage(numerator: number, denominator: number, decimals: number = 4): OperationResult {
  const result = (numerator / denominator) * 100
  const roundedResult = round(result, decimals)

  const equation = `(${formatNumber(numerator, decimals)} / ${formatNumber(denominator, decimals)}) * 100 = ${formatNumber(roundedResult, decimals)}%`

  return {
    result: roundedResult,
    equation,
  }
}

/**
 * Calculate delta: current - previous
 */
export function delta(current: number, previous: number, decimals: number = 4): OperationResult {
  const result = current - previous
  const roundedResult = round(result, decimals)

  const equation = `${formatNumber(current, decimals)} - ${formatNumber(previous, decimals)} = ${formatNumber(roundedResult, decimals)}`

  return {
    result: roundedResult,
    equation,
  }
}

/**
 * Calculate delta percent: ((current - previous) / previous) * 100
 */
export function deltaPercent(current: number, previous: number, decimals: number = 4): OperationResult {
  const result = ((current - previous) / previous) * 100
  const roundedResult = round(result, decimals)

  const equation = `((${formatNumber(current, decimals)} - ${formatNumber(previous, decimals)}) / ${formatNumber(previous, decimals)}) * 100 = ${formatNumber(roundedResult, decimals)}%`

  return {
    result: roundedResult,
    equation,
  }
}

/**
 * Calculate Ratio
 */

export function ratio(
  a: number,
  b: number,
  decimals: number
): OperationResult {
  const result = round(a / b, decimals)
  return {
    result,
    equation: `${a} / ${b} = ${result}`,
  }
}

/**
 * Calculate Rate Per K
 */

export function ratePerK(
  a: number,
  b: number,
  decimals: number
): OperationResult {
  const result = round((a / b) * 1000, decimals)
  return {
    result,
    equation: `(${a} / ${b}) × 1000 = ${result}`,
  }
}

