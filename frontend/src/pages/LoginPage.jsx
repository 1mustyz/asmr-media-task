import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "../contexts/AuthContext";
import { authAPI } from "../utils/api";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: authAPI.login,
    onSuccess: (data) => {
      login(data.user_info, data.access_token);
      setError("");
      navigate("/");
    },
    onError: (error) => {
      setError(error.response?.data?.detail || "Login failed");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Please enter both username and password");
      return;
    }
    loginMutation.mutate({ username, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-md p-8 border border-black">
        <h2 className="text-2xl font-bold text-black mb-6 text-center">
          Client Portal Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-black text-sm font-medium mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border border-black focus:outline-none focus:border-gray-500"
              placeholder="Enter username"
            />
          </div>

          <div>
            <label className="block text-black text-sm font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-black focus:outline-none focus:border-gray-500"
              placeholder="Enter password"
            />
          </div>

          {error && (
            <div className="text-black bg-gray-100 p-2 border border-black text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full bg-black text-white py-2 px-4 hover:bg-gray-800 disabled:bg-gray-400 transition-colors"
          >
            {loginMutation.isPending ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-6 text-sm text-black border-t border-black pt-4">
          <p className="font-medium mb-2">Sample Credentials:</p>
          <p>Client: client1 / password</p>
          <p>Client: client2 / password</p>
          <p>Admin: admin / password</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
