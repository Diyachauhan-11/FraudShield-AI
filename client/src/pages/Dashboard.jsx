import Navbar from "../components/Navbar";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("fraudshieldUser"));

  const claims = [
    { id: "FS1001", type: "Vehicle Insurance", amount: "₹45,000", status: "Approved", risk: "Low" },
    { id: "FS1002", type: "Health Insurance", amount: "₹1,20,000", status: "Under Review", risk: "Medium" },
    { id: "FS1003", type: "Vehicle Insurance", amount: "₹2,80,000", status: "Rejected", risk: "High" },
  ];

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-950 text-white p-8">
        <h1 className="text-4xl font-bold text-blue-500 mb-2">
          Welcome, {user?.name || "User"} 👋
        </h1>

        <p className="text-gray-400 mb-8">
          Here is your insurance claim summary.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h2 className="text-gray-400">Total Claims</h2>
            <p className="text-4xl font-bold mt-3">12</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h2 className="text-gray-400">Approved Claims</h2>
            <p className="text-4xl font-bold mt-3 text-green-400">8</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h2 className="text-gray-400">High Risk Claims</h2>
            <p className="text-4xl font-bold mt-3 text-red-400">2</p>
          </div>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
          <h2 className="text-2xl font-bold text-blue-400 mb-5">
            Claim History
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700 text-gray-400">
                  <th className="py-3">Claim ID</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Risk</th>
                </tr>
              </thead>

              <tbody>
                {claims.map((claim) => (
                  <tr key={claim.id} className="border-b border-gray-800">
                    <td className="py-4">{claim.id}</td>
                    <td>{claim.type}</td>
                    <td>{claim.amount}</td>
                    <td>{claim.status}</td>
                    <td
                      className={
                        claim.risk === "High"
                          ? "text-red-400 font-semibold"
                          : claim.risk === "Medium"
                          ? "text-yellow-400 font-semibold"
                          : "text-green-400 font-semibold"
                      }
                    >
                      {claim.risk}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;