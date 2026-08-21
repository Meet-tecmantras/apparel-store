import { useMemo, useState } from 'react';

const products = [
  { id: 1, name: 'Alpine heavyweight tee', category: 'Tops', price: 42, oldPrice: 52, rating: 4.9, badge: 'Best seller', color: 'Stone', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80', description: 'A structured, heavyweight cotton tee made for everyday rotation.', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 2, name: 'Ridge utility overshirt', category: 'Outerwear', price: 118, rating: 4.8, badge: 'New', color: 'Forest', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80', description: 'Layer-ready utility styling with a relaxed, modern fit.', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 3, name: 'Everyday five-panel cap', category: 'Headwear', price: 34, rating: 4.7, color: 'Black', image: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=800&q=80', description: 'An easy five-panel cap with an adjustable back strap.', sizes: ['One size'] },
  { id: 4, name: 'Relaxed cargo trouser', category: 'Bottoms', price: 88, rating: 4.9, color: 'Khaki', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80', description: 'Relaxed cargo trousers cut from durable, soft-touch twill.', sizes: ['28', '30', '32', '34', '36'] },
  { id: 5, name: 'Cloud knit cardigan', category: 'Knitwear', price: 96, rating: 4.6, badge: 'Limited', color: 'Cream', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80', description: 'A soft knit layer with an effortless dropped-shoulder silhouette.', sizes: ['S', 'M', 'L'] },
  { id: 6, name: 'Studio running short', category: 'Bottoms', price: 54, rating: 4.8, color: 'Slate', image: 'https://images.unsplash.com/photo-1506629905607-d9c297d6a8c8?auto=format&fit=crop&w=800&q=80', description: 'Lightweight shorts designed for movement and downtime.', sizes: ['S', 'M', 'L', 'XL'] }
];
const categories = ['All', 'Tops', 'Outerwear', 'Bottoms', 'Headwear', 'Knitwear'];

function App() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleProducts = useMemo(() => {
    const filtered = products.filter(p => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()));
    return [...filtered].sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : b.rating - a.rating);
  }, [category, query, sort]);

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const addToCart = (product) => {
    setCart(current => { const found = current.find(item => item.id === product.id); return found ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, quantity: 1 }]; });
    setSelected(null); setCartOpen(true);
  };
  const updateQuantity = (id, amount) => setCart(current => current.map(item => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter(item => item.quantity > 0));

  return <div className="app">
    <div className="announcement">Free shipping on orders over $100 <span>·</span> Easy 30-day returns</div>
    <header className="header"><a className="logo" href="#top">NORTHSTAR<span>®</span></a><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button><nav className={menuOpen ? 'nav open' : 'nav'}><a href="#shop" onClick={() => setMenuOpen(false)}>Shop all</a><a href="#shop" onClick={() => setMenuOpen(false)}>New arrivals</a><a href="#story" onClick={() => setMenuOpen(false)}>Our story</a></nav><div className="header-actions"><label className="search"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products" aria-label="Search products"/></label><button className="cart-button" onClick={() => setCartOpen(true)}>Bag <b>{count}</b></button></div></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><p className="eyebrow">The new everyday</p><h1>Made to move<br/><em>with you.</em></h1><p className="hero-text">Thoughtful essentials for wherever the day takes you. Designed in small batches, made to last.</p><a className="button light" href="#shop">Explore collection <span>→</span></a></div><div className="hero-image"><div className="hero-note">SS / 26<br/><small>Field notes</small></div></div></section>
      <section className="trust-row"><span>Designed for daily life</span><span>Natural materials</span><span>Small-batch production</span><span>Built to last</span></section>
      <section className="shop" id="shop"><div className="section-heading"><div><p className="eyebrow">Shop the collection</p><h2>Good things, <em>well made.</em></h2></div><p className="section-intro">From first coffee to last light, find the pieces that feel like you.</p></div><div className="shop-toolbar"><div className="categories">{categories.map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Sort: Featured</option><option value="price-low">Price: Low to high</option><option value="price-high">Price: High to low</option></select></div><div className="product-grid">{visibleProducts.map(product => <article className="product-card" key={product.id}><button className="product-image" onClick={() => setSelected(product)}><img src={product.image} alt={product.name}/>{product.badge && <span className="badge">{product.badge}</span>}<span className="quick-add">Quick add +</span></button><div className="product-info"><div><h3>{product.name}</h3><p>{product.color} · {product.category}</p></div><strong>${product.price}</strong></div><div className="rating">★★★★★ <span>{product.rating}</span></div></article>)}</div>{visibleProducts.length === 0 && <div className="empty-results"><h3>No pieces found.</h3><p>Try another search or browse all of our collection.</p><button onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button></div>}</section>
      <section className="story" id="story"><div className="story-image"></div><div className="story-copy"><p className="eyebrow">Our point of view</p><h2>Less, but <em>better.</em></h2><p>Northstar is a considered wardrobe for a life well lived. We make versatile pieces with honest materials, thoughtful details, and an enduring point of view.</p><a className="text-link" href="#shop">Read our story <span>↗</span></a></div></section>
      <section className="newsletter"><p className="eyebrow">Stay in the loop</p><h2>Good news, no noise.</h2><p>New drops, studio notes, and 10% off your first order.</p><form onSubmit={e => e.preventDefault()}><input type="email" placeholder="Your email address" aria-label="Email address" required/><button className="button dark">Sign me up <span>→</span></button></form></section>
    </main>
    <footer><div className="footer-brand"><a className="logo" href="#top">NORTHSTAR<span>®</span></a><p>Everyday essentials,<br/>elevated.</p></div><div className="footer-links"><div><b>Explore</b><a href="#shop">Shop all</a><a href="#shop">New arrivals</a><a href="#story">Our story</a></div><div><b>Help</b><a href="#top">Shipping & returns</a><a href="#top">Size guide</a><a href="#top">Contact</a></div></div><p className="copyright">© 2026 Northstar Studio</p></footer>
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="modal" onClick={e => e.stopPropagation()}><button className="close" onClick={() => setSelected(null)}>×</button><img src={selected.image} alt={selected.name}/><div className="modal-content"><p className="eyebrow">{selected.category}</p><h2>{selected.name}</h2><strong className="modal-price">${selected.price}</strong><p>{selected.description}</p><label>Choose a size<select><option>{selected.sizes[0]}</option>{selected.sizes.slice(1).map(size => <option key={size}>{size}</option>)}</select></label><button className="button dark full" onClick={() => addToCart(selected)}>Add to bag <span>→</span></button></div></div></div>}
    {cartOpen && <div className="cart-backdrop" onClick={() => setCartOpen(false)}><aside className="cart" onClick={e => e.stopPropagation()}><div className="cart-head"><h2>Your bag <span>({count})</span></h2><button className="close" onClick={() => setCartOpen(false)}>×</button></div>{cart.length === 0 ? <div className="cart-empty"><div>✦</div><h3>Your bag is empty</h3><p>Looks like you haven't found your next favorite yet.</p><button className="button dark" onClick={() => setCartOpen(false)}>Continue shopping</button></div> : <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}><img src={item.image} alt=""/><div><h3>{item.name}</h3><p>${item.price}</p><div className="quantity"><button onClick={() => updateQuantity(item.id, -1)}>−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, 1)}>+</button></div></div></div>)}</div><div className="cart-foot"><div><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="button dark full" onClick={() => alert('Checkout is ready to connect to your payment provider.')}>Checkout <span>→</span></button></div></>}</aside></div>}
  </div>;
}
export default App;
