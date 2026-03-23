export default function Pricing() {
  return (
    <div className="p-10 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">Pricing</h1>
      <table className="w-full border border-white/10">
        <thead>
          <tr className="bg-white/5">
            <th className="p-3">Service</th>
            <th>Starting</th>
            <th>Range</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-white/10">
            <td className="p-3">Landing Page</td>
            <td>$500</td>
            <td>$500–1500</td>
          </tr>
          <tr className="border-t border-white/10">
            <td className="p-3">Business Website</td>
            <td>$1500</td>
            <td>$1500–5000</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}