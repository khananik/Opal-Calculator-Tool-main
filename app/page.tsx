export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Opal Calculator Tool
          </h1>
          <p className="text-xl text-gray-600">
            Deterministic calculator API for Opal AI - eliminates LLM calculation drift
          </p>
        </div>

        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">API Endpoint</h2>
          <code className="block bg-gray-100 p-4 rounded text-sm">
            POST /api/calculator
          </code>
        </div>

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
                <tr>
                  <td className="px-4 py-3 text-sm font-mono">sum</td>
                  <td className="px-4 py-3 text-sm">values: number[]</td>
                  <td className="px-4 py-3 text-sm font-mono">sum(values)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm font-mono">average</td>
                  <td className="px-4 py-3 text-sm">values: number[]</td>
                  <td className="px-4 py-3 text-sm font-mono">sum(values) / count</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm font-mono">weighted_average</td>
                  <td className="px-4 py-3 text-sm">values, weights: number[]</td>
                  <td className="px-4 py-3 text-sm font-mono">sum(v*w) / sum(w)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm font-mono">percentage</td>
                  <td className="px-4 py-3 text-sm">numerator, denominator</td>
                  <td className="px-4 py-3 text-sm font-mono">(num / denom) * 100</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm font-mono">delta</td>
                  <td className="px-4 py-3 text-sm">current, previous</td>
                  <td className="px-4 py-3 text-sm font-mono">current - previous</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm font-mono">delta_percent</td>
                  <td className="px-4 py-3 text-sm">current, previous</td>
                  <td className="px-4 py-3 text-sm font-mono">((cur - prev) / prev) * 100</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Example Request</h2>
          <pre className="bg-gray-900 text-green-400 p-4 rounded text-sm overflow-x-auto">
{`curl -X POST https://your-domain/api/calculator \\
  -H "Content-Type: application/json" \\
  -d '{
    "operation": "sum",
    "values": [15654.0143, 13203.1859, 9404.49, 11278.0373, 10851.528, 13984.838, 9029.4422],
    "decimals": 4
  }'`}
          </pre>
        </div>

        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Example Response</h2>
          <pre className="bg-gray-900 text-green-400 p-4 rounded text-sm overflow-x-auto">
{`{
  "success": true,
  "result": 83405.5357,
  "operation": "sum",
  "input_count": 7,
  "equation": "15654.0143 + 13203.1859 + 9404.49 + 11278.0373 + 10851.528 + 13984.838 + 9029.4422 = 83405.5357",
  "verified": true
}`}
          </pre>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Error Response</h2>
          <pre className="bg-gray-900 text-red-400 p-4 rounded text-sm overflow-x-auto">
{`{
  "success": false,
  "error": "values array cannot be empty",
  "operation": "sum",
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
