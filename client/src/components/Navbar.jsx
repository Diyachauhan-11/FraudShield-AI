import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("fraudshieldToken");

  const handleLogout = () => {
    localStorage.removeItem("fraudshieldToken");
    localStorage.removeItem("fraudshieldUser");
    localStorage.removeItem("fraudshieldLoggedIn");

    toast.success("Logged out successfully!");
    navigate("/login");
  };

  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center border-b border-gray-800">
      <h1 className="text-2xl font-bold text-blue-500">
        FraudShield AI
      </h1>

      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-blue-400">Home</Link>

        {token && (
          <>
            <Link to="/dashboard" className="hover:text-blue-400">Dashboard</Link>
            <Link to="/submit-claim" className="hover:text-blue-400">Submit Claim</Link>
            <Link to="/admin" className="hover:text-blue-400">Admin</Link>
          </>
        )}

        {!token ? (
          <>
            <Link to="/login" className="hover:text-blue-400">Login</Link>
            <Link to="/register" className="hover:text-blue-400">Register</Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;