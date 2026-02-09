import { validateRequest } from '@/lib/calculator/validation'
import { CalculatorRequest } from '@/lib/calculator/types'

describe('validateRequest', () => {
  describe('operation validation', () => {
    it('should reject invalid operation', () => {
      const result = validateRequest({ operation: 'invalid' as any })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('invalid operation')
    })

    it('should accept valid operations', () => {
      const operations = ['sum', 'average', 'weighted_average', 'percentage', 'delta', 'delta_percent']
      operations.forEach(op => {
        const request: CalculatorRequest = { operation: op as any, values: [1, 2, 3] }
        if (op === 'percentage') {
          request.numerator = 1
          request.denominator = 2
        }
        if (op === 'delta' || op === 'delta_percent') {
          request.current = 10
          request.previous = 5
        }
        if (op === 'weighted_average') {
          request.weights = [1, 1, 1]
        }
        const result = validateRequest(request)
        expect(result.valid).toBe(true)
      })
    })
  })

  describe('sum validation', () => {
    it('should require values array', () => {
      const result = validateRequest({ operation: 'sum' })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('values array is required')
    })

    it('should reject empty values array', () => {
      const result = validateRequest({ operation: 'sum', values: [] })
      expect(result.valid).toBe(false)
      expect(result.error).toBe('values array cannot be empty')
    })

    it('should reject NaN in values', () => {
      const result = validateRequest({ operation: 'sum', values: [1, NaN, 3] })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('invalid numeric value')
    })

    it('should reject Infinity in values', () => {
      const result = validateRequest({ operation: 'sum', values: [1, Infinity, 3] })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('invalid numeric value')
    })
  })

  describe('weighted_average validation', () => {
    it('should require weights array', () => {
      const result = validateRequest({ operation: 'weighted_average', values: [1, 2] })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('weights array is required')
    })

    it('should reject mismatched lengths', () => {
      const result = validateRequest({
        operation: 'weighted_average',
        values: [1, 2, 3],
        weights: [1, 2],
      })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('does not match')
    })

    it('should reject zero total weight', () => {
      const result = validateRequest({
        operation: 'weighted_average',
        values: [1, 2, 3],
        weights: [0, 0, 0],
      })
      expect(result.valid).toBe(false)
      expect(result.error).toBe('total weight cannot be zero')
    })
  })

  describe('percentage validation', () => {
    it('should require numerator', () => {
      const result = validateRequest({ operation: 'percentage', denominator: 100 })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('numerator is required')
    })

    it('should require denominator', () => {
      const result = validateRequest({ operation: 'percentage', numerator: 50 })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('denominator is required')
    })

    it('should reject division by zero', () => {
      const result = validateRequest({ operation: 'percentage', numerator: 50, denominator: 0 })
      expect(result.valid).toBe(false)
      expect(result.error).toBe('division by zero')
    })
  })

  describe('delta validation', () => {
    it('should require current', () => {
      const result = validateRequest({ operation: 'delta', previous: 100 })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('current is required')
    })

    it('should require previous', () => {
      const result = validateRequest({ operation: 'delta', current: 100 })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('previous is required')
    })
  })

  describe('delta_percent validation', () => {
    it('should reject division by zero', () => {
      const result = validateRequest({ operation: 'delta_percent', current: 100, previous: 0 })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('division by zero')
    })
  })

  describe('decimals validation', () => {
    it('should reject negative decimals', () => {
      const result = validateRequest({ operation: 'sum', values: [1, 2], decimals: -1 })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('decimals must be an integer')
    })

    it('should reject decimals over 15', () => {
      const result = validateRequest({ operation: 'sum', values: [1, 2], decimals: 20 })
      expect(result.valid).toBe(false)
      expect(result.error).toContain('decimals must be an integer')
    })

    it('should accept valid decimals', () => {
      const result = validateRequest({ operation: 'sum', values: [1, 2], decimals: 4 })
      expect(result.valid).toBe(true)
    })
  })
})
