import React from "react";

export default function Navbar({ user, onLogout, onBack, activeGroupCode }) {
  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <div className="font-bold text-lg cursor-pointer">
        GroupApp
      </div>

      <div className="flex gap-4 items-center">
        {activeGroupCode && (
          <button
            onClick={onBack}
            className="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500 transition"
          >
            Back
          </button>
        )}

        {user && (
          <>
            <span className="font-medium">{user.username}</span>
            <button
              onClick={onLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
