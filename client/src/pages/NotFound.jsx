import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col justify-center items-center">

      <h1 className="text-8xl font-bold text-blue-500">
        404
      </h1>

      <p className="text-2xl text-gray-400 mt-4">
        Page Not Found
      </p>

      <Link
        to="/"
        className="mt-8 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition"
      >
        Go Back Home
      </Link>

    </div>
  );
}

export default NotFound;