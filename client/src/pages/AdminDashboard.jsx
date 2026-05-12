import Navbar from "../components/Navbar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function AdminDashboard() {

  const data = [
    { month: "Jan", fraud: 12 },
    { month: "Feb", fraud: 18 },
    { month: "Mar", fraud: 9 },
    { month: "Apr", fraud: 22 },
    { month: "May", fraud: 31 },
  ];

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-950 text-white p-8">

        <h1 className="text-4xl font-bold text-blue-500 mb-8">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h2 className="text-gray-400">Total Claims</h2>
            <p className="text-4xl font-bold mt-3">245</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h2 className="text-gray-400">Fraud Detected</h2>
            <p className="text-4xl font-bold mt-3 text-red-400">31</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h2 className="text-gray-400">Approved Claims</h2>
            <p className="text-4xl font-bold mt-3 text-green-400">
              180
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h2 className="text-gray-400">Pending Reviews</h2>
            <p className="text-4xl font-bold mt-3 text-yellow-400">
              34
            </p>
          </div>

        </div>

        <div className="bg-gray-900 mt-10 p-6 rounded-2xl border border-gray-800">

          <h2 className="text-2xl font-bold mb-4 text-blue-400">
            Recent Fraud Alerts
          </h2>

          <div className="space-y-4">

            <div className="bg-gray-800 p-4 rounded-lg flex justify-between">
              <span>Claim #FS1021 flagged as HIGH RISK</span>
              <span className="text-red-400 font-semibold">91%</span>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg flex justify-between">
              <span>Claim #FS1044 flagged as MEDIUM RISK</span>
              <span className="text-yellow-400 font-semibold">63%</span>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg flex justify-between">
              <span>Claim #FS1088 flagged as LOW RISK</span>
              <span className="text-green-400 font-semibold">18%</span>
            </div>

          </div>
        </div>

        <div className="bg-gray-900 mt-10 p-6 rounded-2xl border border-gray-800">

          <h2 className="text-2xl font-bold mb-6 text-blue-400">
            Monthly Fraud Trends
          </h2>

          <div className="h-72">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={data}>

                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />

                <Bar dataKey="fraud" />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>
    </>
  );
}

export default AdminDashboard;