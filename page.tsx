'use client';

import { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";

type Product = { id: string; name: string; category: string; price: number; image_url: string; description: string; stock: number; featured?: boolean };
type CartItem = { product: Product; quantity: number };

const demoProducts: Product[] = [
  { id: "demo-1", name: "Aurex Chronograph", category: "Men", price: 3499, image_url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900", description: "A bold everyday statement with a refined finish.", stock: 20, featured: true },
  { id: "demo-2", name: "Classic Goldline", category: "Men", price: 2999, image_url: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900", description: "A timeless two-tone look for every occasion.", stock: 20, featured: true },
  { id: "demo-3", name: "Élan Silver", category: "Women", price: 2799, image_url: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=900", description: "Minimal elegance with a polished silver finish.", stock: 20, featured: true },
  { id: "demo-4", name: "Noir Automatic Style", category: "Men", price: 3999, image_url: "https://images.unsplash.com/photo-1619134778706-7015533a6150?w=900", description: "A sophisticated dark dial with a modern profile.", stock: 20, featured: false }
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>(demoProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [category, setCategory] = useState("All");
  const [checkout, setCheckout] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "" });

  useEffect(() => {
    if (!supabase) return;
    supabase.from("products").select("*").eq("active", true).order("created_at", { ascending: false })
      .then(({ data }) => { if (data && data.length) setProducts(data as Product[]); });
  }, []);

  const filtered = useMemo(() => category === "All" ? products : products.filter(p => p.category === category), [products, category]);
  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const add = (product: Product) => {
    setCart(old => {
      const found = old.find(x => x.product.id === product.id);
      return found ? old.map(x => x.product.id === product.id ? { ...x, quantity: x.quantity + 1 } : x) : [...old, { product, quantity: 1 }];
    });
    setNotice(`${product.name} added to your bag.`);
    setTimeout(() => setNotice(""), 2500);
  };
  const changeQty = (id: string, delta: number) => setCart(old => old.map(x => x.product.id === id ? { ...x, quantity: x.quantity + delta } : x).filter(x => x.quantity > 0));

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!cart.length) return;
    if (!supabase) { setNotice("Connect Supabase first to receive and manage real orders. Setup guide is included in the project."); return; }
    setBusy(true); setNotice("");
    const payload = {
      customer_name: form.name, phone: form.phone, city: form.city, address: form.address,
      items: cart.map(x => ({ product_id: x.product.id, name: x.product.name, price: x.product.price, quantity: x.quantity })),
      total, status: "New", payment_method: "Cash on Delivery"
    };
    const { error } = await supabase.from("orders").insert(payload);
    setBusy(false);
    if (error) { setNotice("Order could not be submitted. Please try again or contact us."); return; }
    setCart([]); setCheckout(false); setForm({ name: "", phone: "", city: "", address: "" });
    setNotice("Thank you! Your order has been received. We will contact you to confirm it.");
  }

  return <main>
    <div className="topbar">FREE DELIVERY ACROSS PAKISTAN · CASH ON DELIVERY</div>
    <header className="nav wrap">
      <a className="brand" href="#"><span className="brand-mark">V</span><span>VELORIA<small>WATCHES</small></span></a>
      <nav><a href="#shop">Shop</a><a href="#story">Our Story</a><a href="#contact">Contact</a></nav>
      <button className="bag" onClick={() => setCheckout(true)}>Bag ({cart.reduce((s,x)=>s+x.quantity,0)})</button>
    </header>

    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">TIMELESS STYLE · EVERY DAY</p>
        <h1>Time,<br/><em>Elevated.</em></h1>
        <p className="hero-copy">A considered collection of watches for him and her. Find the detail that makes every moment yours.</p>
        <a className="gold-btn" href="#shop">EXPLORE THE COLLECTION <span>↗</span></a>
      </div>
      <div className="hero-art"><div className="hero-ring"></div><img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200" alt="Elegant wristwatch"/></div>
      <div className="hero-note">THE ART OF EVERY SECOND <span>—</span> VELORIA</div>
    </section>

    <section className="benefits wrap">
      <div><b>01</b><span>FREE DELIVERY<small>Across Pakistan</small></span></div>
      <div><b>02</b><span>CASH ON DELIVERY<small>Pay when it arrives</small></span></div>
      <div><b>03</b><span>MADE TO IMPRESS<small>Style for every moment</small></span></div>
    </section>

    <section className="shop-section wrap" id="shop">
      <div className="section-head"><div><p className="eyebrow">FIND YOUR SIGNATURE</p><h2>The Collection</h2></div><p>Designed to complement<br/>every version of you.</p></div>
      <div className="filters">{["All","Men","Women"].map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div>
      <div className="products">{filtered.map(p=><article className="product" key={p.id}>
        <div className="product-image"><img src={p.image_url} alt={p.name}/><button onClick={()=>add(p)}>+ ADD TO BAG</button></div>
        <div className="product-meta"><span>{p.category} COLLECTION</span><span>PKR {p.price.toLocaleString("en-PK")}</span></div>
        <h3>{p.name}</h3><p>{p.description}</p>
      </article>)}</div>
      {!supabase && <p className="setup-hint">Preview products are shown. Connect your Supabase project to activate live products, checkout and the admin dashboard.</p>}
    </section>

    <section className="story" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1495856458515-0637185db551?w=1200" alt="Watch craftsmanship"/></div><div><p className="eyebrow">OUR PHILOSOPHY</p><h2>More than a<br/><em>moment.</em></h2><p>At Veloria, we believe the right watch does more than tell time. It brings confidence to the everyday and character to every occasion.</p><a href="#shop" className="text-link">DISCOVER VELORIA ↗</a></div></section>
    <footer id="contact"><div className="footer-brand">VELORIA <span>WATCHES</span></div><p>Time, Elevated.</p><p>Free delivery · Cash on Delivery · Across Pakistan</p><a href="https://www.instagram.com/veloria.watches47/" target="_blank" rel="noreferrer">INSTAGRAM @VELORIA.WATCHES47 ↗</a><small>© {new Date().getFullYear()} Veloria Watches. All rights reserved.</small></footer>

    {notice && <div className="toast">{notice}</div>}
    {checkout && <div className="overlay" onClick={()=>setCheckout(false)}><section className="drawer" onClick={e=>e.stopPropagation()}>
      <button className="close" onClick={()=>setCheckout(false)}>×</button><p className="eyebrow">YOUR SELECTION</p><h2>Your Bag</h2>
      {cart.length===0 ? <p>Your bag is currently empty.</p> : <>
        <div className="cart-lines">{cart.map(x=><div className="cart-line" key={x.product.id}><img src={x.product.image_url} alt=""/><div><b>{x.product.name}</b><small>PKR {x.product.price.toLocaleString("en-PK")}</small><div className="qty"><button onClick={()=>changeQty(x.product.id,-1)}>−</button>{x.quantity}<button onClick={()=>changeQty(x.product.id,1)}>+</button></div></div><b>PKR {(x.product.price*x.quantity).toLocaleString("en-PK")}</b></div>)}</div>
        <div className="total"><span>Subtotal</span><b>PKR {total.toLocaleString("en-PK")}</b></div>
        <p className="cod-note">Cash on Delivery · Free delivery</p>
        <form className="checkout-form" onSubmit={placeOrder}><h3>Delivery details</h3>
          <input required placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
          <input required placeholder="Phone number" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
          <input required placeholder="City" value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/>
          <textarea required placeholder="Complete delivery address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/>
          <button className="gold-btn full" disabled={busy}>{busy?"PLACING ORDER...":`PLACE ORDER · PKR ${total.toLocaleString("en-PK")}`}</button>
        </form>
      </>}
    </section></div>}
  </main>;
}
