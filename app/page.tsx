const OPERATIONS = [
  {
    name: 'sum',
    input: 'values: number[]',
    formula: 'sum(values)',
    exampleRequest: {
      operation: 'sum',
      values: [15654.0143, 13203.1859, 9404.49, 11278.0373, 10851.528, 13984.838, 9029.4422],
      decimals: 4,
    },
    exampleResult: {
      success: true,
      result: 83405.5357,
      operation: 'sum',
      input_count: 7,
      equation: '15654.0143 + 13203.1859 + 9404.49 + 11278.0373 + 10851.528 + 13984.838 + 9029.4422 = 83405.5357',
      verified: true,
    },
  },
  {
    name: 'average',
    input: 'values: number[]',
    formula: 'sum(values) / count',
    exampleRequest: { operation: 'average', values: [100, 200, 300], decimals: 2 },
    exampleResult: { success: true, result: 200, operation: 'average', input_count: 3, equation: '(100 + 200 + 300) / 3 = 200', verified: true },
  },
  {
    name: 'weighted_average',
    input: 'values, weights: number[]',
    formula: 'sum(v*w) / sum(w)',
    exampleRequest: { operation: 'weighted_average', values: [150, 140], weights: [1000, 2000], decimals: 2 },
    exampleResult: { success: true, result: 143.33, operation: 'weighted_average', input_count: 2, equation: '(150*1000 + 140*2000) / (1000 + 2000) = 143.33', verified: true },
  },
  {
    name: 'percentage',
    input: 'numerator, denominator',
    formula: '(num / denom) * 100',
    exampleRequest: { operation: 'percentage', numerator: 55255, denominator: 190223, decimals: 2 },
    exampleResult: { success: true, result: 29.05, operation: 'percentage', equation: '(55255 / 190223) * 100 = 29.05', verified: true },
  },
  {
    name: 'delta',
    input: 'current, previous',
    formula: 'current - previous',
    exampleRequest: { operation: 'delta', current: 190223, previous: 185000, decimals: 2 },
    exampleResult: { success: true, result: 5223, operation: 'delta', equation: '190223 - 185000 = 5223', verified: true },
  },
  {
    name: 'delta_percent',
    input: 'current, previous',
    formula: '((cur - prev) / prev) * 100',
    exampleRequest: { operation: 'delta_percent', current: 190223, previous: 185000, decimals: 2 },
    exampleResult: { success: true, result: 2.82, operation: 'delta_percent', equation: '((190223 - 185000) / 185000) * 100 = 2.82', verified: true },
  },
  {
    name: 'ratio',
    input: 'numerator, denominator',
    formula: 'numerator / denominator',
    exampleRequest: { operation: 'ratio', numerator: 120, denominator: 8, decimals: 2 },
    exampleResult: { success: true, result: 15, operation: 'ratio', equation: '120 / 8 = 15', verified: true },
  },
  {
    name: 'rate_per_k',
    input: 'numerator, denominator',
    formula: '(numerator / denominator) * 1000',
    exampleRequest: { operation: 'rate_per_k', numerator: 50, denominator: 2, decimals: 2 },
    exampleResult: { success: true, result: 25000, operation: 'rate_per_k', equation: '(50 / 2) × 1000 = 25000', verified: true },
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Opal Calculator Tool</h1>
          <p className="text-xl text-gray-600">
            Deterministic calculator API for Opal AI - eliminates LLM calculation drift
          </p>
        </div>

        {/* API Endpoint */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">API Endpoint</h2>
          <code className="block bg-gray-100 p-4 rounded text-sm">POST /api/calculator</code>
        </div>

        {/* Supported Operations */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Supported Operations</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Operation</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Input</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Formula</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {OPERATIONS.map((op) => (
                  <tr key={op.name}>
                    <td className="px-4 py-3 text-sm font-mono">{op.name}</td>
                    <td className="px-4 py-3 text-sm">{op.input}</td>
                    <td className="px-4 py-3 text-sm font-mono">{op.formula}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Example Requests & Responses */}
        {OPERATIONS.filter((op) => op.exampleRequest && op.exampleResult).map((op) => (
          <div key={op.name} className="mb-8">
            <div className="bg-white shadow rounded-lg p-6 mb-4">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">{op.name} Example Request</h2>
              <pre className="bg-gray-900 text-green-400 p-4 rounded text-sm overflow-x-auto">
                {JSON.stringify(op.exampleRequest, null, 2)}
              </pre>
            </div>
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">{op.name} Example Response</h2>
              <pre className="bg-gray-900 text-green-400 p-4 rounded text-sm overflow-x-auto">
                {JSON.stringify(op.exampleResult, null, 2)}
              </pre>
            </div>
          </div>
        ))}

        {/* Error Response */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Error Response</h2>
          <pre className="bg-gray-900 text-red-400 p-4 rounded text-sm overflow-x-auto">
            {`{
  "success": false,
  "error": "division by zero",
  "operation": "ratio",
  "verified": false
}`}
          </pre>
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Built for Optimizely Opal AI</p>
        </div>
      </div>
    </main>
  )
}
