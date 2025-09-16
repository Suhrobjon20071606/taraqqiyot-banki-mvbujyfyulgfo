import React, { useState } from "react";

export default function App() {
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products") || "[]")
  );
  const [form, setForm] = useState({ name: "", price: "", images: [] });

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files).slice(0, 10);
    const readers = files.map(
      (file) =>
        new Promise((res) => {
          const reader = new FileReader();
          reader.onload = () => res(reader.result);
          reader.readAsDataURL(file);
        })
    );
    Promise.all(readers).then((imgs) =>
      setForm({ ...form, images: imgs })
    );
  };

  const addProduct = () => {
    if (!form.name || !form.price || form.images.length === 0) return alert("Barcha maydonlarni to'ldiring!");
    const newProducts = [...products, form];
    setProducts(newProducts);
    localStorage.setItem("products", JSON.stringify(newProducts));
    setForm({ name: "", price: "", images: [] });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-purple-600 text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">SUHROB MARKET</h1>
        <div>📞 +998 20 000 7516</div>
      </header>

      <main className="p-4 max-w-5xl mx-auto">
        <div className="bg-white p-4 rounded shadow mb-6">
          <h2 className="text-lg font-semibold mb-2">Mahsulot qo'shish</h2>
          <input
            className="border p-2 w-full mb-2"
            placeholder="Mahsulot nomi"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="border p-2 w-full mb-2"
            placeholder="Narxi"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <input
            className="border p-2 w-full mb-2"
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
          />
          <button
            onClick={addProduct}
            className="bg-purple-600 text-white px-4 py-2 rounded"
          >
            + Qo'shish
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {products.map((p, i) => (
            <div key={i} className="bg-white rounded shadow overflow-hidden">
              <img src={p.images[0]} alt={p.name} className="w-full h-48 object-cover" />
              <div className="p-2">
                <h3 className="font-bold">{p.name}</h3>
                <p className="text-purple-600">{p.price} so'm</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-gray-200 p-4 text-center text-sm">
        SUHROB MARKET © 2025 | 📞 +998 20 000 7516
      </footer>
    </div>
  );
}
