// app/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  age: string;
  desc: string;
  color: string;
};

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "t1",
    name: "Rocket Racer",
    price: 24,
    age: "6+",
    desc: "High-speed pull-back racer with neon decals.",
    color: "linear-gradient(90deg,#ff7a7a,#ffb86b)",
  },
  {
    id: "t2",
    name: "Puzzle Castle",
    price: 35,
    age: "8+",
    desc: "Buildable castle puzzle with 120 pieces.",
    color: "linear-gradient(90deg,#7ae7ff,#7ad1ff)",
  },
  {
    id: "t3",
    name: "Dino Buddy",
    price: 18,
    age: "3+",
    desc: "Soft plush dino with light-up chest.",
    color: "linear-gradient(90deg,#b7ff7a,#7affc8)",
  },
  {
    id: "t4",
    name: "Space Blocks",
    price: 29,
    age: "4+",
    desc: "Stackable magnetic blocks with glow pieces.",
    color: "linear-gradient(90deg,#caa0ff,#8fb3ff)",
  },
  {
    id: "t5",
    name: "Mini Drum",
    price: 14,
    age: "2+",
    desc: "Portable drum set for little musicians.",
    color: "linear-gradient(90deg,#ffd56b,#ff9ecb)",
  },
  {
    id: "t6",
    name: "Coding Bot",
    price: 49,
    age: "10+",
    desc: "Intro robotics kit—simple blocks & sensors.",
    color: "linear-gradient(90deg,#7afcff,#7ab6ff)",
  },
];

export default function ToysStore() {
  const [products] = useState<Product[]>(SAMPLE_PRODUCTS);
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [showCart, setShowCart] = useState(false);

  const filtered = useMemo(
    () =>
      products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.desc.toLowerCase().includes(query.toLowerCase())
      ),
    [products, query]
  );

  useEffect(() => {
    // simple persistence (session)
    const raw = sessionStorage.getItem("toy_cart");
    if (raw) setCart(JSON.parse(raw));
  }, []);

  useEffect(() => {
    sessionStorage.setItem("toy_cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(id: string) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }

  function removeFromCart(id: string) {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  }

  function changeQty(id: string, qty: number) {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) => ({ ...prev, [id]: qty }));
  }

  const cartItems = useMemo(
    () =>
      Object.entries(cart).map(([id, qty]) => {
        const p = products.find((x) => x.id === id)!;
        return { ...p, qty, total: p.price * qty };
      }),
    [cart, products]
  );

  const subtotal = cartItems.reduce((s, it) => s + it.total, 0);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 header-shadow">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <div style={{ width: 44, height: 44, borderRadius: 10, background: "linear-gradient(90deg,#06b6d4,#06d6a0)" }} className="flex items-center justify-center text-white font-bold">AA</div>
            <div>
              <div className="text-lg font-extrabold">Ali Ahmad Toys</div>
              <div className="subtitle">Quality toys • Fast shipping</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              aria-label="Search toys"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search toys, e.g. rocket, dino..."
              className="px-3 py-2 rounded-md border border-gray-200"
            />
            <button className="btn btn-ghost" onClick={() => { setQuery(""); }}>
              Clear
            </button>
            <button
              className="btn btn-primary"
              onClick={() => setShowCart((s) => !s)}
              aria-label="Toggle cart"
            >
              🧸 Cart ({Object.values(cart).reduce((a, b) => a + b, 0)})
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container py-12">
        <div className="card p-8 flex flex-col md:flex-row items-center gap-8 fade-in">
          <div style={{ flex: 1 }}>
            <h1 className="text-3xl md:text-4xl font-extrabold">Welcome to Ali Ahmad Toys</h1>
            <p className="subtitle mt-3">Hand-picked toys for curious minds — safe, fun & educational.</p>
            <div className="mt-6 flex gap-3">
              <button className="btn btn-primary" onClick={() => window.scrollTo({ top: 800, behavior: "smooth" })}>
                Shop Now
              </button>
              <button className="btn" onClick={() => alert("Contact us at ali@example.com")}>Contact</button>
            </div>
          </div>

          <div style={{ width: 220, height: 180, borderRadius: 16, background: "linear-gradient(90deg,#f97316,#f43f5e)" }} className="flex items-center justify-center text-white font-bold text-lg">
            Best Sellers
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="container pb-20">
        <h2 className="text-2xl font-bold mb-4">Featured Toys</h2>

        <div className="grid-3">
          {filtered.map((p) => (
            <article key={p.id} className="card fade-in" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ height: 140, borderRadius: 12, background: p.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#092" }}>
                {/* SVG placeholder toy icon */}
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="12" cy="8" r="3" fill="white" opacity="0.9" />
                  <rect x="6" y="13" width="12" height="6" rx="2" fill="white" opacity="0.9" />
                </svg>
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3 style={{ margin: 0 }}>{p.name}</h3>
                  <div className="badge">{p.age}</div>
                </div>
                <p className="subtitle" style={{ marginTop: 6 }}>{p.desc}</p>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
                <div>
                  <div className="price">${p.price.toFixed(2)}</div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn" onClick={() => addToCart(p.id)}>Add</button>
                  <button className="btn" onClick={() => alert(`${p.name}\n\n${p.desc}`)}>View</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Cart Drawer */}
      {showCart && (
        <aside className="cart-drawer fade-in" role="dialog" aria-label="Cart">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <strong>🧸 Your Cart</strong>
            <button className="btn" onClick={() => setShowCart(false)}>Close</button>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty">Your cart is empty — add some toys!</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {cartItems.map((it) => (
                <div key={it.id} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ width: 56, height: 44, borderRadius: 8, background: it.color }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div style={{ fontWeight: 700 }}>{it.name}</div>
                      <div>${it.price.toFixed(2)}</div>
                    </div>
                    <div style={{ display: "flex", gap: 8, marginTop: 6, alignItems: "center" }}>
                      <button className="btn" onClick={() => changeQty(it.id, it.qty - 1)}>-</button>
                      <div style={{ minWidth: 28, textAlign: "center" }}>{it.qty}</div>
                      <button className="btn" onClick={() => changeQty(it.id, it.qty + 1)}>+</button>
                      <button style={{ marginLeft: "auto" }} className="btn" onClick={() => removeFromCart(it.id)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}

              <div style={{ borderTop: "1px solid rgba(0,0,0,0.06)", paddingTop: 8, marginTop: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                  <button className="btn btn-primary" onClick={() => alert("Checkout placeholder — integrate payment gateway.")}>
                    Checkout
                  </button>
                  <button className="btn" onClick={() => { setCart({}); alert("Cart cleared"); }}>
                    Clear
                  </button>
                </div>
              </div>
            </div>
          )}
        </aside>
      )}
    </main>
  );
}
