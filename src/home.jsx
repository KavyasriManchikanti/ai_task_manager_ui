import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
          <h1 className="text-2xl font-bold text-blue-600">
            AI Task Manager
          </h1>

          <div className="space-x-4">
            <Link
              to="/login"
              className="text-gray-700"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex flex-col items-center justify-center text-center h-[80vh]">
        <h1 className="text-5xl font-bold mb-4">
          AI-Powered Task Management
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          Organize tasks, track progress,
          and generate smart task details
          using AI.
        </p>

        <div className="space-x-4">
          <Link
            to="/register"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="border px-6 py-3 rounded-lg"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;