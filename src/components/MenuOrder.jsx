import React, { useEffect, useState } from "react";

const categories = ["Tümü", "Yemek", "İçecek", "Tatlı"];

function MenuOrder({ products }) {
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [orderComplete, setOrderComplete] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(true);

  const [ratingState, setRatingState] = useState(() => {
    const saved = localStorage.getItem("ratings");
    return saved ? JSON.parse(saved) : {};
  });

  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    setOrderComplete(false);
    setIsCartOpen(true); // otomatik aç
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, i) => i !== indexToRemove));
  };

  const getTotal = () => cart.reduce((total, item) => total + item.price, 0);

  const completeOrder = () => {
    if (cart.length === 0) return;

    const newOrder = {
      id: Date.now(),
      items: cart,
      date: new Date().toLocaleString("tr-TR"),
    };

    const existing = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([...existing, newOrder]));

    setCart([]);
    localStorage.removeItem("cart");
    setOrderComplete(true);
    setIsCartOpen(false);
  };

  const handleRating = (productId, score) => {
    const ratings = JSON.parse(localStorage.getItem("ratings")) || {};
    if (ratings[productId]) return alert("Bu ürüne zaten oy verdiniz.");
    const updated = { ...ratings, [productId]: score };
    localStorage.setItem("ratings", JSON.stringify(updated));
    setRatingState(updated);
  };

  const renderStars = (productId) => {
    const currentRating = ratingState[productId] || 0;
    return (
      <div className="flex gap-1 text-yellow-400 text-xl mb-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onClick={() => handleRating(productId, n)}
            className={`${n <= currentRating ? "" : "text-gray-300 dark:text-gray-600"}`}
          >
            ★
          </button>
        ))}
      </div>
    );
  };

  const filteredProducts =
    selectedCategory === "Tümü"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="px-4 sm:px-6 lg:px-8 bg-muted dark:bg-zinc-900 min-h-screen transition-colors duration-300 pb-24">
      <h2 className="text-3xl font-extrabold mb-6 text-primary dark:text-white font-poppins">
        Menü
      </h2>

      {/* Kategoriler */}
      <div className="mb-6 flex gap-3 flex-wrap overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1 rounded-full border font-medium transition ${
              selectedCategory === cat
                ? "bg-primary text-white"
                : "bg-white dark:bg-zinc-800 dark:text-white text-gray-700 hover:bg-gray-100 dark:hover:bg-zinc-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Ürünler */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg overflow-hidden transition-transform transform hover:scale-[1.03] hover:shadow-2xl duration-300"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-52 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">
                {product.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">{product.price}₺</p>
              <p className="text-sm text-gray-400 dark:text-gray-400 mb-2">
                {product.category}
              </p>

              {renderStars(product.id)}

              <button
                onClick={() => addToCart(product)}
                className="w-full mt-3 bg-accent hover:bg-emerald-600 text-white py-2 rounded transition"
              >
                Sepete Ekle
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Sepet Aç Butonu - Sabit */}
      {cart.length > 0 && !isCartOpen && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-4 right-4 z-40 bg-primary text-white px-5 py-3 rounded-full shadow-lg hover:bg-blue-700 transition"
        >
          🛒 Sepeti Aç ({cart.length})
        </button>
      )}

      {/* Sepet Popup */}
      {isCartOpen && cart.length > 0 && (
        <div className="fixed bottom-4 right-4 z-50 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg shadow-lg w-full max-w-sm p-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-bold dark:text-white">🛒 Sepet</h3>
            <button
              onClick={() => setIsCartOpen(false)}
              className="text-gray-400 hover:text-red-500 text-xl"
              title="Kapat"
            >
              ❌
            </button>
          </div>

          <ul className="mb-3 space-y-2 max-h-40 overflow-y-auto">
            {cart.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center border-b pb-1 border-gray-200 dark:border-gray-600"
              >
                <span className="dark:text-white">{item.name}</span>
                <button
                  onClick={() => removeFromCart(index)}
                  className="text-red-500 text-sm hover:underline"
                >
                  Kaldır
                </button>
              </li>
            ))}
          </ul>
          <p className="font-semibold mb-3 dark:text-white">Toplam: {getTotal()}₺</p>
          <button
            onClick={completeOrder}
            className="w-full bg-primary text-white py-2 rounded hover:bg-blue-700"
          >
            Siparişi Tamamla
          </button>
        </div>
      )}

      {orderComplete && (
        <p className="text-green-600 font-medium mt-6 dark:text-green-400">
          Siparişiniz başarıyla alındı! 🎉
        </p>
      )}
    </div>
  );
}

export default MenuOrder;
