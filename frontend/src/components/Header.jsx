import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Header = ({ title }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="border-b border-black p-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-black">{title}</h1>
          {user && (
            <p className="text-sm text-black mt-1">
              Welcome, {user.name} ({user.role})
            </p>
          )}
        </div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 border border-black text-black hover:bg-black hover:text-white transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
