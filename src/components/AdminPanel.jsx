import React, { useEffect, useState } from "react";

function AdminPanel({ products, setProducts }) {
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
  });

  const [orders, setOrders] = useState(() => {
    const stored = localStorage.getItem("orders");
    return stored ? JSON.parse(stored) : [];
  });

  const [ratings, setRatings] = useState(() => {
    const stored = localStorage.getItem("ratings");
    return stored ? JSON.parse(stored) : {};
  });

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === "orders") {
        const updated = JSON.parse(e.newValue);
        setOrders(updated || []);
      }
      if (e.key === "ratings") {
        const updatedRatings = JSON.parse(e.newValue);
        setRatings(updatedRatings || {});
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const addProduct = (e) => {
    e.preventDefault();
    const { name, price, category, image } = newProduct;
    if (!name || !price || !category || !image) {
      alert("Lütfen tüm alanları doldurun.");
      return;
    }

    const id = products.length > 0 ? products[products.length - 1].id + 1 : 1;
    const updated = [...products, { id, ...newProduct }];
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
    setNewProduct({ name: "", price: "", category: "", image: "" });
  };

  const removeProduct = (id) => {
    if (window.confirm("Ürünü silmek istediğinize emin misiniz?")) {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      localStorage.setItem("products", JSON.stringify(updated));
    }
  };

  const removeOrder = (id) => {
    if (window.confirm("Bu siparişi silmek istiyor musunuz?")) {
      const updatedOrders = orders.filter((o) => o.id !== id);
      setOrders(updatedOrders);
      localStorage.setItem("orders", JSON.stringify(updatedOrders));
    }
  };

  return (
    <div className="p-4 bg-muted dark:bg-zinc-900 min-h-screen transition-colors duration-300">
      <h1 className="text-3xl font-bold mb-6 text-primary dark:text-white font-poppins">
        Admin Panel
      </h1>

      {/* Ürün Ekleme Formu */}
      <form
        onSubmit={addProduct}
        className="mb-8 grid gap-4 grid-cols-1 sm:grid-cols-2 bg-white dark:bg-zinc-800 p-4 rounded shadow"
      >
        <input
          type="text"
          placeholder="Ürün adı"
          value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
          className="border p-2 rounded dark:bg-zinc-700 dark:text-white"
        />
        <input
          type="number"
          placeholder="Fiyat"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })}
          className="border p-2 rounded dark:bg-zinc-700 dark:text-white"
        />
        <select
          value={newProduct.category}
          onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
          className="border p-2 rounded dark:bg-zinc-700 dark:text-white"
        >
          <option value="">Kategori Seç</option>
          <option value="Yemek">Yemek</option>
          <option value="İçecek">İçecek</option>
          <option value="Tatlı">Tatlı</option>
        </select>
        <input
          type="text"
          placeholder="Görsel URL (örn: /images/pizza.jpg)"
          value={newProduct.image}
          onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
          className="border p-2 rounded sm:col-span-2 dark:bg-zinc-700 dark:text-white"
        />
        <button
          type="submit"
          className="sm:col-span-2 bg-primary text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Ürün Ekle
        </button>
      </form>

      {/* Ürün Listesi */}
      <div className="overflow-x-auto mb-10">
        <table className="w-full border text-left bg-white dark:bg-zinc-800 shadow rounded">
          <thead>
            <tr className="bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-gray-200">
              <th className="p-3">Görsel</th>
              <th className="p-3">Ad</th>
              <th className="p-3">Fiyat</th>
              <th className="p-3">Kategori</th>
              <th className="p-3">Puan</th>
              <th className="p-3">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t hover:bg-gray-50 dark:hover:bg-zinc-700">
                <td className="p-3">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-14 h-14 object-cover rounded border"
                  />
                </td>
                <td className="p-3 text-gray-800 dark:text-white">{p.name}</td>
                <td className="p-3 text-gray-700 dark:text-gray-300">{p.price}₺</td>
                <td className="p-3 text-gray-600 dark:text-gray-400">{p.category}</td>
                <td className="p-3 text-yellow-500">
                  {ratings[p.id] ? `${ratings[p.id]} ★` : "Oy yok"}
                </td>
                <td className="p-3">
                  <button
                    onClick={() => removeProduct(p.id)}
                    className="text-red-600 hover:underline"
                  >
                    Sil
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Siparişler Tablosu */}
      <h2 className="text-xl font-bold mt-10 mb-3 text-primary dark:text-white">
        📋 Siparişler
      </h2>
      {orders.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Henüz sipariş yok.</p>
      ) : (
        <table className="w-full border text-left mb-6 bg-white dark:bg-zinc-800 shadow rounded">
          <thead className="bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-gray-200">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Ürünler</th>
              <th className="p-3">Tarih</th>
              <th className="p-3">Toplam</th>
              <th className="p-3">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, i) => (
              <tr key={order.id} className="border-t hover:bg-gray-50 dark:hover:bg-zinc-700">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{order.items.map((item) => item.name).join(", ")}</td>
                <td className="p-3">{order.date}</td>
                <td className="p-3">
                  {order.items.reduce((sum, item) => sum + item.price, 0)}₺
                </td>
                <td className="p-3">
                  <button
                    onClick={() => removeOrder(order.id)}
                    className="text-red-600 hover:underline text-sm"
                  >
                    Sil
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminPanel;
