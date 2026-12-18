"use client";

import { useState, useEffect } from "react";

interface LoginGateProps {
  children: React.ReactNode;
}

const VALID_USERNAME = "admin";
const VALID_PASSWORD = "tontrack123";

export default function LoginGate({ children }: LoginGateProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("tontrack_auth");
    if (saved === "true") {
      setIsAuthenticated(true);
    }
    setIsChecking(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === VALID_USERNAME && password === VALID_PASSWORD) {
      localStorage.setItem("tontrack_auth", "true");
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Username atau password salah!");
    }
  };

  if (isChecking) {
    return (
      <div className="min-h-screen bg-[#11111b] flex items-center justify-center text-gray-400 text-sm">
        Memuat aplikasi...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#11111b] flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-[#1e1e2e] border border-purple-500/30 rounded-xl p-6 shadow-2xl">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white tracking-wide">
              Tontrack Dashboard
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Silakan masuk untuk mengakses checklist
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                required
                className="w-full px-3 py-2 rounded-lg bg-[#11111b] border border-gray-700 text-white text-sm focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                required
                className="w-full px-3 py-2 rounded-lg bg-[#11111b] border border-gray-700 text-white text-sm focus:outline-none focus:border-purple-500"
              />
            </div>

            {error && (
              <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-md px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm transition cursor-pointer"
            >
              Masuk
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}