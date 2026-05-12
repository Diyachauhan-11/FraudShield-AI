import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/register", form);

      toast.success(res.data.message);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="bg-gray-900 p-10 rounded-2xl shadow-lg w-[420px] border border-gray-800">
          <h1 className="text-4xl font-bold text-center text-blue-500 mb-8">
            Register
          </h1>

          <form onSubmit={handleRegister} className="flex flex-col gap-5">
            <input
              name="name"
              type="text"
              placeholder="Full Name"
              onChange={handleChange}
              className="p-3 rounded-lg bg-gray-800 text-white outline-none border border-gray-700 focus:border-blue-500"
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              onChange={handleChange}
              className="p-3 rounded-lg bg-gray-800 text-white outline-none border border-gray-700 focus:border-blue-500"
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              className="p-3 rounded-lg bg-gray-800 text-white outline-none border border-gray-700 focus:border-blue-500"
            />

            <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
              Create Account
            </button>
          </form>

          <p className="text-gray-400 text-center mt-5">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;