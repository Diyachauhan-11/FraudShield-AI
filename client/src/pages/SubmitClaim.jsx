import Loader from "../components/Loader";
import toast from "react-hot-toast";
import { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function SubmitClaim() {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    policyNumber: "",
    claimAmount: "",
    accidentLocation: "",
    description: "",
    document: null,
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    if (e.target.name === "document") {
      setForm({ ...form, document: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const analyzeClaim = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("policyNumber", form.policyNumber);
      formData.append("claimAmount", form.claimAmount);
      formData.append("accidentLocation", form.accidentLocation);
      formData.append("description", form.description);
      formData.append("document", form.document);

      const res = await API.post(
        "/claims/submit",
        formData
      );

      setResult(res.data.claim);

      toast.success(res.data.message);

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Claim submission failed"
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-950 text-white flex justify-center items-center p-8">

        <div className="bg-gray-900 w-full max-w-2xl p-8 rounded-2xl border border-gray-800">

          <h1 className="text-4xl font-bold text-blue-500 mb-8 text-center">
            Submit Insurance Claim
          </h1>

          <form
            onSubmit={analyzeClaim}
            className="flex flex-col gap-5"
          >

            <input
              type="text"
              name="policyNumber"
              placeholder="Policy Number"
              onChange={handleChange}
              className="p-3 rounded-lg bg-gray-800 border border-gray-700 outline-none focus:border-blue-500"
            />

            <input
              type="number"
              name="claimAmount"
              placeholder="Claim Amount"
              onChange={handleChange}
              className="p-3 rounded-lg bg-gray-800 border border-gray-700 outline-none focus:border-blue-500"
            />

            <input
              type="text"
              name="accidentLocation"
              placeholder="Accident Location"
              onChange={handleChange}
              className="p-3 rounded-lg bg-gray-800 border border-gray-700 outline-none focus:border-blue-500"
            />

            <textarea
              name="description"
              placeholder="Describe the incident..."
              rows="5"
              onChange={handleChange}
              className="p-3 rounded-lg bg-gray-800 border border-gray-700 outline-none focus:border-blue-500"
            ></textarea>

            <input
              type="file"
              name="document"
              onChange={handleChange}
              className="bg-gray-800 p-3 rounded-lg border border-gray-700"
            />

            <button className="bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition">
              Analyze Claim
            </button>

          </form>

          {loading && <Loader />}

          {result && (
            <div className="mt-8 bg-gray-800 p-6 rounded-2xl border border-gray-700 text-center">

              <h2 className="text-2xl font-bold text-blue-400 mb-3">
                AI Fraud Analysis Result
              </h2>

              <p className="text-lg">
                Fraud Probability:

                <span className="font-bold ml-2 text-red-400">
                  {result.fraudScore}%
                </span>
              </p>

              <p className="text-3xl font-bold mt-4 text-yellow-400">
                {result.riskLevel}
              </p>

              {result.documentUrl && (
                <a
                  href={result.documentUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 underline mt-4 block"
                >
                  View Uploaded Document
                </a>
              )}

            </div>
          )}

        </div>

      </div>
    </>
  );
}

export default SubmitClaim;