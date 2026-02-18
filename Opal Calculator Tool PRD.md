# Opal Calculator Tool

A deterministic calculator tool for Opal AI that eliminates LLM calculation drift by moving arithmetic operations out of the language model and into code execution.

---

## Status

**Production Ready – Deterministic TypeScript Implementation**

---

## Problem Statement

Opal's aggregator workflows suffer from **calculation drift** where the LLM produces 7–12% errors in arithmetic operations.

This occurs because:

| Step               | Status  | Description                         |
| ------------------ | ------- | ----------------------------------- |
| Read source data   | Works   | LLM correctly extracts data         |
| Build trace arrays | Works   | Copy operations function            |
| Compute final KPIs | ❌ Fails | 7–12% arithmetic errors             |
| Validation gates   | ❌ Fails | LLM cannot reliably compare numbers |

### Root Cause

LLMs predict tokens — they do **not execute logic**.

No amount of prompt engineering makes arithmetic deterministic.

---

## Solution

A **deterministic calculator service** that:

* Receives numeric arrays and operation type from the LLM
* Executes calculations in code (Node.js / TypeScript)
* Returns verified results with full equation trace
* Separates reasoning (LLM) from computation (code)

---

## Workflow Comparison

### Current (Unreliable)

```
Data Fetching -> Aggregator Agent -> LLM calculates [X] -> LLM validates [X] -> Output
```

### Deterministic (Correct)

```
Data Fetching -> Aggregator Agent -> LLM extracts arrays -> Calculator Tool [✓] -> Output
```

---

# Tool Specification

## Endpoint

```
POST /calculator
```

---

## Tool Definition

```json
{
  "name": "calculator",
  "description": "Performs verified arithmetic operations on numbers. Returns deterministic results from code execution, not LLM prediction.",
  "parameters": {
    "operation": {
      "type": "string",
      "enum": [
        "sum",
        "average",
        "weighted_average",
        "percentage",
        "delta",
        "delta_percent",
        "ratio",
        "rate_per_k"
      ],
      "required": true
    },
    "values": {
      "type": "array",
      "items": { "type": "number" },
      "required": false
    },
    "weights": {
      "type": "array",
      "items": { "type": "number" },
      "required": false
    },
    "numerator": {
      "type": "number",
      "required": false
    },
    "denominator": {
      "type": "number",
      "required": false
    },
    "current": {
      "type": "number",
      "required": false
    },
    "previous": {
      "type": "number",
      "required": false
    },
    "decimals": {
      "type": "integer",
      "default": 4
    }
  }
}
```

---

# Supported Operations

| Operation          | Input                    | Formula            | Example                        |
| ------------------ | ------------------------ | ------------------ | ------------------------------ |
| `sum`              | `values[]`               | Σ values           | `[15654,13203,9404]` → `38261` |
| `average`          | `values[]`               | Σ values / n       | `[100,200,300]` → `200`        |
| `weighted_average` | `values[], weights[]`    | Σ(v×w)/Σw          | → `143.33`                     |
| `percentage`       | `numerator, denominator` | (n/d)×100          | `29.05`                        |
| `delta`            | `current, previous`      | current − previous | `5223`                         |
| `delta_percent`    | `current, previous`      | ((c−p)/p)×100      | `2.82%`                        |
| `ratio`            | `numerator, denominator` | n / d              | `15`                           |
| `rate_per_k`       | `numerator, denominator` | (n/d)×1000         | `12.4`                         |

---

# Response Schema

## Success

```json
{
  "success": true,
  "result": 83405.5358,
  "operation": "sum",
  "input_count": 7,
  "equation": "15654.0143 + 13203.1859 + ... = 83405.5358",
  "verified": true
}
```

## Error

```json
{
  "success": false,
  "error": "division by zero",
  "operation": "ratio",
  "verified": false
}
```

---

# Functional Requirements

1. Support all eight arithmetic operations
2. Deterministic execution
3. Validate inputs before execution
4. Return human-readable equation string
5. Support configurable decimal precision (default: 4)
6. Return `verified: true` on successful execution
7. Return `input_count` for array-based operations

---

# Edge Cases Handled

| Case               | Behavior                               |
| ------------------ | -------------------------------------- |
| Empty values array | Error                                  |
| Division by zero   | Error                                  |
| Mismatched weights | Error                                  |
| NaN / Infinity     | Error                                  |
| Invalid operation  | Error                                  |
| Large numbers      | Safe within JS number precision limits |

---

# Technology Stack

* **Runtime:** Node.js
* **Language:** TypeScript
* **Framework:** Next.js API Route
* **Execution:** Deterministic in-process calculation

---

# Integration with Opal Agent

Replace LLM arithmetic with:

```
CALL TOOL: calculator
- operation: "sum"
- values: trace_array
- decimals: 0
```

Then use:

```
result.result
```

If:

```
!result.verified
```

→ HARD_ERROR

---

# Expected Outcomes

| Metric                 | Before              | After                          |
| ---------------------- | ------------------- | ------------------------------ |
| Aggregation accuracy   | 3–12% drift         | Exact                          |
| Validation reliability | Fails silently      | Deterministic                  |
| Prompt complexity      | High                | Reduced                        |
| Trust level            | Manual verification | Safe for downstream automation |

---

# Deployment

```
npm install
npm run dev
```

Production:

```
npm run build
npm start
```

---

# Authors

Josh Holt (Engineering)
Alex Wald (Product)
Khan Anik Rahman (Onboarding)

---

# License

Internal – Optimizely

---

If you'd like, I can also provide:

* A tighter enterprise version
* A version formatted for internal Confluence
* Or a trimmed public open-source version
