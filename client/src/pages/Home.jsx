import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-4">
        
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-bold text-blue-500 mb-4"
        >
          FraudShield AI 🚀
        </motion.h1>

        <p className="text-gray-300 text-lg">
          Advanced Fraudulent Insurance Claim Detection System
        </p>

        <Link
          to="/submit-claim"
          className="mt-8 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-lg font-semibold transition"
        >
          Get Started
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gray-900 p-6 rounded-2xl border border-gray-800 w-72"
          >
            <h2 className="text-2xl font-bold text-blue-400 mb-3">
              AI Detection
            </h2>

            <p className="text-gray-400">
              Detect fraudulent insurance claims using advanced machine learning algorithms.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="bg-gray-900 p-6 rounded-2xl border border-gray-800 w-72"
          >
            <h2 className="text-2xl font-bold text-blue-400 mb-3">
              Real-Time Analysis
            </h2>

            <p className="text-gray-400">
              Analyze claims instantly with fraud probability and risk scoring.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="bg-gray-900 p-6 rounded-2xl border border-gray-800 w-72"
          >
            <h2 className="text-2xl font-bold text-blue-400 mb-3">
              Secure Dashboard
            </h2>

            <p className="text-gray-400">
              Manage claims, reports, and fraud alerts from a secure admin dashboard.
            </p>
          </motion.div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;