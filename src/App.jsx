import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MenuOrder from "./components/MenuOrder";
import AdminRoute from "./components/AdminRoute";
import Header from "./components/Header";

// 🔄 Sayfa yenilince localStorage'dan ürünleri çek
const getInitialProducts = () => {
  const stored = localStorage.getItem("products");
  if (stored) return JSON.parse(stored);
  return [
    { id: 1, name: "Pizza", price: 60, category: "Yemek", image: "/images/pizza.jpg" },
    { id: 2, name: "Tavuklu Pilav", price: 45, category: "Yemek", image: "/images/pilav.jpg" },
    { id: 3, name: "Köfte Menü", price: 70, category: "Yemek", image: "/images/kofte.jpg" },
    { id: 4, name: "Ayran", price: 10, category: "İçecek", image: "/images/ayran.jpg" },
    { id: 5, name: "Kola", price: 15, category: "İçecek", image: "/images/kola.jpg" },
    { id: 6, name: "Limonata", price: 18, category: "İçecek", image: "/images/limonata.jpg" },
    { id: 7, name: "Baklava", price: 35, category: "Tatlı", image: "/images/baklava.jpg" },
    { id: 8, name: "Sütlaç", price: 25, category: "Tatlı", image: "/images/sutlac.jpg" },
    { id: 9, name: "Magnolia", price: 28, category: "Tatlı", image: "/images/magnolia.jpg" },
  ];
};

function AppWrapper() {
  const [products, setProducts] = useState(getInitialProducts);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  return (
    <Router>
      <div className="min-h-screen bg-muted dark:bg-dark text-gray-800 dark:text-white transition-colors duration-300 font-poppins">
        <Header />
        <Routes>
          <Route path="/" element={<MenuOrder products={products} />} />
          <Route
            path="/admin"
            element={<AdminRoute products={products} setProducts={setProducts} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default AppWrapper;
