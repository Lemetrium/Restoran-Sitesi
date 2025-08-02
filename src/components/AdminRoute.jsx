import React, { useState } from "react";
import AdminPanel from "./AdminPanel";

function AdminRoute({ products, setProducts }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });

  const ADMIN_USERNAME = "admin";
  const ADMIN_PASSWORD = "1234";

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      loginForm.username === ADMIN_USERNAME &&
      loginForm.password === ADMIN_PASSWORD
    ) {
      setIsAuthenticated(true);
    } else {
      alert("Hatalı kullanıcı adı veya şifre.");
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setLoginForm({ username: "", password: "" });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-zinc-900">
        <form
          onSubmit={handleLogin}
          className="bg-white dark:bg-zinc-800 p-8 rounded-lg shadow-md w-80"
        >
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-white">
            Admin Giriş
          </h2>
          <input
            type="text"
            placeholder="Kullanıcı Adı"
            value={loginForm.username}
            onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
            className="w-full mb-4 px-4 py-2 rounded border dark:border-zinc-700 text-gray-800 dark:text-white bg-white dark:bg-zinc-900 placeholder-gray-400 dark:placeholder-zinc-500"
          />
          <input
            type="password"
            placeholder="Şifre"
            value={loginForm.password}
            onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
            className="w-full mb-6 px-4 py-2 rounded border dark:border-zinc-700 text-gray-800 dark:text-white bg-white dark:bg-zinc-900 placeholder-gray-400 dark:placeholder-zinc-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded transition"
          >
            Giriş Yap
          </button>
        </form>
      </div>
    );
  }

  return <AdminPanel products={products} setProducts={setProducts} logout={logout} />;
}

export default AdminRoute;
