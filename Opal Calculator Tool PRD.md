# Opal Calculator Tool

A deterministic calculator tool for Opal AI that eliminates LLM calculation drift by moving arithmetic operations out of the language model and into code execution.

## Status

**Ready to Build** using the Opal Custom Provider (OCP) SDK

## Problem Statement

Opal's aggregator workflows suffer from **calculation drift** where the LLM produces 7-12% errors in arithmetic operations. This occurs because:

| Step | Status | Description |
|------|--------|-------------|
| Read source data | Works | LLM correctly extracts data from inputs |
| Build trace arrays | Works | Copy operations function properly |
| Compute final KPIs | **Fails** | 7-12% calculation errors |
| Validation gates | **Fails** | LLM cannot reliably compare numbers |

**Root Cause:** LLMs predict tokens, not execute logic. No amount of prompt engineering can make an LLM reliably do arithmetic - they pattern-match rather than compute.

## Solution

A **deterministic calculator tool** that:
- Receives numeric arrays and operation type from the LLM
- Executes calculations in code (Python)
- Returns verified results with full audit trail
- Enables the LLM to do what it's good at (reading, extracting, formatting) while code does what it's good at (math)

### Workflow Comparison

**Current (Failing):**
```
Data Fetching -> Aggregator Agent -> LLM calculates [X] -> LLM validates [X] -> Output
```

**Proposed (Deterministic):**
```
Data Fetching -> Aggregator Agent -> LLM extracts arrays -> Calculator Tool [✓] -> Output
```

## Tool Specification

### Tool Definition

```json
{
  "name": "calculator",
  "description": "Performs verified arithmetic operations on arrays of numbers. Returns deterministic results from code execution, not LLM prediction. Use this for all aggregations, sums, averages, and percentage calculations.",
  "parameters": {
    "operation": {
      "type": "string",
      "enum": ["sum", "average", "weighted_average", "percentage", "delta", "delta_percent"],
      "required": true,
      "description": "The mathematical operation to perform"
    },
    "values": {
      "type": "array",
      "items": { "type": "number" },
      "required": true,
      "description": "Array of numeric values to operate on"
    },
    "weights": {
      "type": "array",
      "items": { "type": "number" },
      "required": false,
      "description": "Array of weights for weighted_average operation (must match values length)"
    },
    "numerator": {
      "type": "number",
      "required": false,
      "description": "Numerator for percentage operation"
    },
    "denominator": {
      "type": "number",
      "required": false,
      "description": "Denominator for percentage operation"
    },
    "current": {
      "type": "number",
      "required": false,
      "description": "Current value for delta calculations"
    },
    "previous": {
      "type": "number",
      "required": false,
      "description": "Previous value for delta calculations"
    },
    "decimals": {
      "type": "integer",
      "default": 4,
      "description": "Decimal precision for result"
    }
  }
}
```

### Supported Operations

| Operation | Input | Formula | Example |
|-----------|-------|---------|---------|
| `sum` | `values: [a,b,c,...]` | `sum(values)` | `[15654, 13203, 9404]` -> `38261` |
| `average` | `values: [a,b,c,...]` | `sum(values) / count` | `[100, 200, 300]` -> `200` |
| `weighted_average` | `values, weights` | `sum(v*w) / sum(w)` | `values: [150, 140], weights: [1000, 2000]` -> `143.33` |
| `percentage` | `numerator, denominator` | `(num / denom) * 100` | `55255, 190223` -> `29.05` |
| `delta` | `current, previous` | `current - previous` | `190223, 185000` -> `5223` |
| `delta_percent` | `current, previous` | `((cur - prev) / prev) * 100` | `190223, 185000` -> `2.82%` |

### Response Schema

**Success Response:**
```json
{
  "success": true,
  "result": 83405.5358,
  "operation": "sum",
  "input_count": 7,
  "equation": "15654.0143 + 13203.1859 + 9404.49 + 11278.0373 + 10851.528 + 13984.838 + 9029.4422 = 83405.5358",
  "verified": true
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "weights array length (5) does not match values array length (7)",
  "operation": "weighted_average",
  "verified": false
}
```

## Technical Requirements

### Functional Requirements

1. **FR-1:** Support all six arithmetic operations (sum, average, weighted_average, percentage, delta, delta_percent)
2. **FR-2:** Accept arrays of arbitrary length for sum/average operations
3. **FR-3:** Validate input parameters before calculation (e.g., weights length matches values length)
4. **FR-4:** Return human-readable equation string for audit trail
5. **FR-5:** Support configurable decimal precision (default: 4)
6. **FR-6:** Return verification flag indicating successful code execution

### Non-Functional Requirements

1. **NFR-1:** Deterministic - same inputs always produce same outputs
2. **NFR-2:** Handle edge cases gracefully (empty arrays, division by zero, precision limits)
3. **NFR-3:** Response time < 100ms for typical operations
4. **NFR-4:** Compatible with Opal OCP SDK interface

### Edge Cases to Handle

| Case | Expected Behavior |
|------|-------------------|
| Empty values array | Return error: "values array cannot be empty" |
| Division by zero | Return error: "division by zero" |
| Mismatched weights/values length | Return error with lengths specified |
| Non-numeric input | Return error: "invalid numeric value" |
| Extremely large numbers | Use Python's arbitrary precision when needed |
| NaN/Infinity in input | Return error: "invalid numeric value (NaN or Infinity)" |

## Implementation

### Technology Stack

- **Language:** Python 3.9+
- **SDK:** `optimizely_opal_opal_tools_sdk` (OCP SDK)
- **Dependencies:** Standard library only (no numpy required for basic arithmetic)

### Project Structure

```
opal-calculator-tool/
├── README.md
├── requirements.txt
├── setup.py
├── src/
│   └── calculator/
│       ├── __init__.py
│       ├── tool.py          # Main tool implementation
│       ├── operations.py    # Arithmetic operations
│       └── validation.py    # Input validation
└── tests/
    ├── __init__.py
    ├── test_operations.py
    └── test_tool.py
```

### Integration with Opal Agent

After deployment, agents must:

1. Add `calculator` to `enabled_tools`:
```json
"enabled_tools": [
  "read_file_content",
  "write_content_to_file",
  "calculator"
]
```

2. Replace calculation steps in prompts:
```
# Old (fails):
A_focus_sessions = sum_list(trace_A_focus_sessions)

# New (deterministic):
CALL TOOL: calculator
- operation: "sum"
- values: trace_A_focus_sessions
- decimals: 0
-> result

A_focus_sessions = result.result
If !result.verified: HARD_ERROR("Calculator verification failed")
```

3. Remove manual validation gates (calculator's `verified: true` is sufficient)

## Expected Outcomes

| Metric | Current | With Calculator |
|--------|---------|-----------------|
| Sessions sum accuracy | 3% error | Exact |
| Revenue sum accuracy | 7% error | Exact |
| Validation effectiveness | Fails silently | Deterministic |
| Prompt complexity | 500+ lines | ~200 lines |
| Trust in output | Manual verification | Safe for downstream |

## Development Phases

### Phase 1: Core Implementation
- [ ] Set up project structure with OCP SDK
- [ ] Implement six arithmetic operations
- [ ] Add input validation
- [ ] Implement response formatting with equation strings

### Phase 2: Testing
- [ ] Unit tests for all operations
- [ ] Edge case testing
- [ ] Integration tests with mock Opal requests

### Phase 3: Deployment
- [ ] Deploy to Opal instance
- [ ] Test with UNICEF's actual GA4 data
- [ ] Document usage for agent builders

### Phase 4: Agent Integration
- [ ] Update Aggregator agent to use calculator
- [ ] Remove redundant validation gates
- [ ] Verify end-to-end accuracy

## Related Documents

| Document | Purpose |
|----------|---------|
| Calculator-Tool-Solution-Design.pdf | Original solution design with error analysis |
| optimizely_opal_opal_tools_sdk | OCP SDK for building custom tools |

## Authors

- Josh (Engineering)
- Alex Wald (Product)

## License

Internal - Optimizely
