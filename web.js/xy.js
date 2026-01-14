import React, { useState } from "react";

const sampleProducts = [
  { id: 1, title: "Luxe Wooden Sofa", price: 12999, img: "https://via.placeholder.com/540x360", category: "Sofas", rating: 4.6 },
  { id: 2, title: "Minimalist Bedframe", price: 8999, img: "https://via.placeholder.com/540x360", category: "Bedroom", rating: 4.4 },
  { id: 3, title: "Scandi Dining Table", price: 6999, img: "https://via.placeholder.com/540x360", category: "Dining", rating: 4.3 },
  { id: 4, title: "Accent Armchair", price: 4999, img: "https://via.placeholder.com/540x360", category: "Living", rating: 4.5 },
];

function currencyFormat(n) {
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function WoodbloomEcommerce() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const categories = ["All", "Sofas", "Bedroom", "Dining", "Living"];

  const filtered = sampleProducts.filter(p =>
    (category === "All" || p.category === category) &&
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  function addToCart(product) {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [ ...prev, { ...product, qty: 1 } ];
    });
  }

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Header */}
      <header className="bg-[#1B2421] text-[#EAC7A6] shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="text-2xl font-serif font-bold">woodbloom</div>
          <nav className="flex gap-8 font-semibold">
            {['Home','About','Services','Testimonials','Contact'].map((item) => (
              <button key={item} className="hover:underline hover:underline-offset-8">{item}</button>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-cover bg-center" style={{backgroundImage: 'url(https://via.placeholder.com/1600x700)'}}>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative max-w-4xl mx-auto px-6 py-32 text-center text-white">
          <div className="bg-white text-black rounded-2xl shadow-lg p-10 inline-block">
            <h1 className="text-4xl font-serif font-bold mb-3">Elegance in Every Corner</h1>
            <div className="w-16 h-1 bg-orange-500 mx-auto mb-3"></div>
            <p className="text-lg font-light">Craft Furniture That Elevates Your Space</p>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold">Shop</h2>
          <div className="flex gap-3">
            {categories.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)} className={`px-4 py-2 rounded-md text-sm ${category===cat? 'bg-orange-500 text-white':''}`}>{cat}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(product => (
            <div key={product.id} className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition">
              <img src={product.img} alt={product.title} className="w-full h-56 object-cover" />
              <div className="p-5">
                <h3 className="font-medium text-lg">{product.title}</h3>
                <p className="mt-1 text-orange-600 font-semibold">{currencyFormat(product.price)}</p>
                <button onClick={() => addToCart(product)} className="mt-4 w-full bg-orange-500 text-white py-2 rounded-md">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-bold mb-4">CONTACT</h2>
            <p className="mb-2">Banstal Road, Meerganj, Ara, Bihar 802301, India</p>
            <p className="mb-2">📞 +91-9204696961</p>
            <p className="mb-2">✉️ aryanpandey1159@gmail.com</p>
            <p className="mb-6">🕒 Mon-Fri - 06:00-18:00</p>
            <p className="mb-6 text-gray-600">Woodbloom offers premium-quality timber and expertly crafted furniture, known for durability and refined finishes.</p>
            <iframe title="map" src="https://www.google.com/maps/embed?pb=!1m18!..." width="100%" height="250" style={{border:0}} allowFullScreen="" loading="lazy"></iframe>
          </div>
          <form className="bg-white p-6 shadow rounded-lg">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="Name" className="border p-3 rounded" />
              <input type="text" placeholder="Phone" className="border p-3 rounded" />
            </div>
            <input type="email" placeholder="Email address" className="border p-3 rounded w-full mb-4" />
            <textarea placeholder="Message" rows="4" className="border p-3 rounded w-full mb-4"></textarea>
            <button type="submit" className="w-full bg-orange-500 text-white py-3 rounded font-semibold">CONTACT US</button>
          </form>
        </div>
      </section>
    </div>
  );
}
