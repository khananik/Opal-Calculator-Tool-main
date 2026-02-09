import {
  sum,
  average,
  weightedAverage,
  percentage,
  delta,
  deltaPercent,
  round,
} from '@/lib/calculator/operations'

describe('round', () => {
  it('should round to specified decimal places', () => {
    expect(round(3.14159, 2)).toBe(3.14)
    expect(round(3.14159, 4)).toBe(3.1416)
    expect(round(3.5, 0)).toBe(4)
  })
})

describe('sum', () => {
  it('should sum an array of numbers', () => {
    const result = sum([1, 2, 3, 4, 5], 4)
    expect(result.result).toBe(15)
    expect(result.inputCount).toBe(5)
    expect(result.equation).toBe('1 + 2 + 3 + 4 + 5 = 15')
  })

  it('should handle decimal values', () => {
    const result = sum([15654.0143, 13203.1859, 9404.49], 4)
    expect(result.result).toBe(38261.6902)
    expect(result.inputCount).toBe(3)
  })

  it('should handle single value', () => {
    const result = sum([42], 4)
    expect(result.result).toBe(42)
    expect(result.inputCount).toBe(1)
  })
})

describe('average', () => {
  it('should calculate average of numbers', () => {
    const result = average([100, 200, 300], 4)
    expect(result.result).toBe(200)
    expect(result.inputCount).toBe(3)
  })

  it('should handle decimals', () => {
    const result = average([10, 20, 30, 40], 2)
    expect(result.result).toBe(25)
  })
})

describe('weightedAverage', () => {
  it('should calculate weighted average', () => {
    const result = weightedAverage([150, 140], [1000, 2000], 2)
    expect(result.result).toBe(143.33)
    expect(result.inputCount).toBe(2)
  })

  it('should handle equal weights', () => {
    const result = weightedAverage([10, 20, 30], [1, 1, 1], 4)
    expect(result.result).toBe(20)
  })
})

describe('percentage', () => {
  it('should calculate percentage', () => {
    const result = percentage(55255, 190223, 2)
    expect(result.result).toBe(29.05)
  })

  it('should handle 100%', () => {
    const result = percentage(100, 100, 2)
    expect(result.result).toBe(100)
  })

  it('should handle values over 100%', () => {
    const result = percentage(200, 100, 2)
    expect(result.result).toBe(200)
  })
})

describe('delta', () => {
  it('should calculate positive delta', () => {
    const result = delta(190223, 185000, 4)
    expect(result.result).toBe(5223)
  })

  it('should calculate negative delta', () => {
    const result = delta(100, 150, 4)
    expect(result.result).toBe(-50)
  })
})

describe('deltaPercent', () => {
  it('should calculate positive delta percent', () => {
    const result = deltaPercent(190223, 185000, 2)
    expect(result.result).toBe(2.82)
  })

  it('should calculate negative delta percent', () => {
    const result = deltaPercent(100, 200, 2)
    expect(result.result).toBe(-50)
  })
})
