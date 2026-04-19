import React from "react";

function Landing() {
  const handleLogin = () => {
    window.location.href = "http://localhost:5000/api/auth/google";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center gap-6 w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-4xl">📎</span>
          <h1 className="text-4xl font-bold text-indigo-600">Clipin</h1>
        </div>

        {/* Tagline */}
        <p className="text-gray-500 text-center text-lg">
          Clip it in, find it fast 🚀
        </p>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="flex items-center gap-3 bg-white border border-gray-300 rounded-lg px-6 py-3 shadow-sm hover:shadow-md transition w-full justify-center"
        >
          <img
            src="https://www.google.com/favicon.ico"
            alt="Google"
            className="w-5 h-5"
          />
          <span className="text-gray-700 font-medium">
            Continue with Google
          </span>
        </button>

        {/* Footer */}
        <p className="text-gray-400 text-sm text-center">
          Save links, notes & anything important — all in one place
        </p>
      </div>
    </div>
  );
}

export default Landing;
