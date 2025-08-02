// src/components/Header.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <header className="bg-white dark:bg-dark text-gray-800 dark:text-white shadow p-4 flex justify-between items-center">
      <h1
        className="text-2xl font-poppins font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        SmartCafe
      </h1>
      <div className="flex gap-4 items-center">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-sm border px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
        <button
          onClick={() => navigate("/admin")}
          className="text-sm bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
        >
          Admin Giriş
        </button>
      </div>
    </header>
  );
}

export default Header;
