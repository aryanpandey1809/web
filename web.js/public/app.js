import React, { useState } from "react";

/* Sample products - replace images with your real images in /public or external URLs */
const sampleProducts = [
  { id: 1, title: "Luxe Wooden Sofa", price: 12999, img: "https://images.unsplash.com/photo-1549187774-b4fbdc1f27a8?auto=format&fit=crop&w=1200&q=80", category: "Sofas", rating: 4.6 },
  { id: 2, title: "Minimalist Bedframe", price: 8999, img: "https://images.unsplash.com/photo-1533743983669-94fa0d6b8a3f?auto=format&fit=crop&w=1200&q=80", category: "Bedroom", rating: 4.4 },
  { id: 3, title: "Scandi Dining Table", price: 6999, img: "https://images.unsplash.com/photo-1582582494702-2aeb8e4f1a79?auto=format&fit=crop&w=1200&q=80", category: "Dining", rating: 4.3 },
  { id: 4, title: "Accent Armchair", price: 4999, img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80", category: "Living", rating: 4.5 },
];

function currencyFormat(n) {
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function App(){
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const categories = ["All","Sofas","Bedroom","Dining","Living"];

  const filtered = sampleProducts.filter(p =>
    (category === "All" || p.category === category) &&
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  function addToCart(product){
    setCart(prev=>{
      const ex = prev.find(i=>i.id===product.id);
      if(ex) return prev.map(i=> i.id===product.id ? {...i, qty: i.qty+1} : i);
      return [...prev, {...product, qty:1}];
    });
    setShowCart(true);
  }

  function changeQty(id, delta){
    setCart(prev => prev.map(i => i.id===id ? {...i, qty: Math.max(1, i.qty+delta)} : i));
  }

  function removeFromCart(id){
    setCart(prev => prev.filter(i => i.id !== id));
  }

  const subtotal = cart.reduce((s,i)=> s + i.price * i.qty, 0);

  return (
    <div className="min-h-screen text-gray-900">
      {/* Header */}
      <header className="bg-woodbloomDark text-[#EAD1BB]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-serifDisplay font-bold">woodbloom</div>
          <nav className="hidden md:flex gap-8 text-sm font-semibold">
            <a className="hover:underline underline-offset-4">Home</a>
            <a className="hover:underline underline-offset-4">About</a>
            <a className="hover:underline underline-offset-4">Services</a>
            <a className="hover:underline underline-offset-4">Testimonials</a>
            <a className="hover:underline underline-offset-4">Contact</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search furniture..."
                className="px-3 py-2 rounded-md text-sm"
              />
            </div>

            <button onClick={()=>setShowCart(prev=>!prev)} className="relative px-3 py-2 border rounded-md bg-white/5">
              🛒
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {cart.reduce((a,b)=>a+b.qty,0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-cover bg-center" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1505691723518-36a1c4a20a0b?auto=format&fit=crop&w=1600&q=80)'}}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-4xl mx-auto px-6 py-32 text-center">
          <div className="inline-block bg-white rounded-2xl p-10 hero-card">
            <h1 className="text-4xl md:text-5xl font-serifDisplay font-bold mb-3 text-gray-900">Elegance in Every Corner</h1>
            <div className="w-16 h-1 bg-woodbloomAccent mx-auto my-3"></div>
            <p className="text-lg text-gray-700">Craft Furniture That Elevates Your Space</p>
          </div>
        </div>
      </section>

      {/* Shop section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">Shop</h2>
          <div className="flex gap-3">
            {categories.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)} className={`px-4 py-2 rounded-md text-sm ${category===cat ? 'bg-woodbloomAccent text-white' : 'border'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(product => (
            <article key={product.id} className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
              <img src={product.img} alt={product.title} className="w-full h-56 object-cover" />
              <div className="p-5">
                <div className="flex justify-between items-start">
                  <h3 className="font-medium text-lg">{product.title}</h3>
                  <div className="text-yellow-600">★ {product.rating}</div>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="text-orange-600 font-semibold">{currencyFormat(product.price)}</div>
                </div>
                <div className="mt-4 flex gap-3">
                  <button onClick={() => addToCart(product)} className="flex-1 bg-woodbloomAccent text-white py-2 rounded-md">Add to Cart</button>
                  <button className="px-4 py-2 border rounded-md">View</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-bold mb-4">CONTACT</h2>
            <p className="mb-2">Banstal Road, Meerganj, Ara, Bihar 802301, India</p>
            <p className="mb-2">📞 +91-9204696961</p>
            <p className="mb-2">✉️ aryanpandey1159@gmail.com</p>
            <p className="mb-6">🕒 Mon-Fri - 06:00-18:00</p>
            <p className="mb-6 text-gray-600">Woodbloom offers premium-quality timber and expertly crafted furniture, known for durability and refined finishes.</p>

            <div className="rounded overflow-hidden shadow">
              <iframe
                title="map"
                width="100%"
                height="260"
                frameBorder="0"
                src="https://www.google.com/maps?q=Banstal+Road+Ara&output=embed"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <form className="bg-white p-6 shadow rounded-lg" onSubmit={(e)=>{ e.preventDefault(); alert('Message sent (demo)'); }}>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input required type="text" placeholder="Name" className="border p-3 rounded" />
              <input required type="text" placeholder="Phone" className="border p-3 rounded" />
            </div>
            <input required type="email" placeholder="Email address" className="border p-3 rounded w-full mb-4" />
            <textarea required placeholder="Message" rows="4" className="border p-3 rounded w-full mb-4"></textarea>
            <button type="submit" className="w-full bg-woodbloomAccent text-white py-3 rounded font-semibold">CONTACT US</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-6">
          <div>
            <div className="text-2xl font-bold">woodbloom</div>
            <p className="mt-3 text-gray-600 text-sm">Premium furniture with fast delivery and easy returns.</p>
          </div>
          <div>
            <div className="font-semibold">Customer Service</div>
            <ul className="mt-3 text-sm text-gray-600 space-y-2">
              <li>Help Center</li>
              <li>Returns</li>
              <li>Delivery</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Subscribe</div>
            <div className="mt-3 flex gap-2">
              <input placeholder="Email address" className="px-3 py-2 border rounded-md" />
              <button className="px-4 py-2 bg-woodbloomAccent text-white rounded-md">Subscribe</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Cart Drawer */}
      <div className={`fixed right-6 bottom-6 z-50 transition-transform ${showCart ? 'translate-y-0' : 'translate-y-6'}`}>
        <div className="w-96 bg-white rounded-2xl shadow-lg p-4">
          <div className="flex items-center justify-between">
            <div className="text-lg font-semibold">Your cart</div>
            <div className="text-sm text-gray-500">{cart.length} items</div>
          </div>

          <div className="mt-3 max-h-56 overflow-auto">
            {cart.length === 0 && <div className="text-sm text-gray-500">Cart is empty. Add some pieces!</div>}
            {cart.map(item => (
              <div key={item.id} className="flex items-center gap-3 py-3 border-b">
                <img src={item.img} className="w-16 h-16 object-cover rounded-md" alt="" />
                <div className="flex-1">
                  <div className="text-sm font-medium">{item.title}</div>
                  <div className="text-sm text-gray-500">{currencyFormat(item.price)}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => changeQty(item.id, -1)} className="px-2 py-1 border rounded">-</button>
                    <div className="px-3">{item.qty}</div>
                    <button onClick={() => changeQty(item.id, 1)} className="px-2 py-1 border rounded">+</button>
                    <button onClick={() => removeFromCart(item.id)} className="ml-4 text-sm text-red-600">Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-gray-600">Subtotal <div className="font-semibold">{currencyFormat(subtotal)}</div></div>
            <div className="mt-3 flex gap-3">
              <button onClick={() => alert('Proceed to payment (demo)')} className="flex-1 px-4 py-2 bg-woodbloomAccent text-white rounded-md">Pay now</button>
              <button onClick={() => setShowCart(false)} className="px-4 py-2 border rounded-md">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
