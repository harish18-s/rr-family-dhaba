
import { useMemo, useState } from 'react'
import './App.css'

const foods = [
  { id: 1, name: 'Chicken Dum Biryani', price: 180, type: 'Non-Veg', category: 'Biryani', available: true, image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500' },
  { id: 2, name: 'Chicken Curry', price: 160, type: 'Non-Veg', category: 'Chicken', available: true, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
  { id: 3, name: 'Paneer Butter Masala', price: 150, type: 'Veg', category: 'Veg Curries', available: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
  { id: 4, name: 'Veg Biryani', price: 130, type: 'Veg', category: 'Biryani', available: true, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500' },
  { id: 5, name: 'Butter Naan', price: 40, type: 'Veg', category: 'Breads', available: true, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500' },
  { id: 6, name: 'Tandoori Chicken', price: 220, type: 'Non-Veg', category: 'Chicken', available: true, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
  { id: 7, name: 'Veg Meals', price: 120, type: 'Veg', category: 'Meals', available: true, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500' },
  { id: 8, name: 'Chicken 65', price: 190, type: 'Non-Veg', category: 'Starters', available: false, image: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=500' },
  { id: 9, name: 'Gobi Manchurian', price: 120, type: 'Veg', category: 'Starters', available: true, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500' },
  { id: 10, name: 'Mutton Biryani', price: 260, type: 'Non-Veg', category: 'Biryani', available: true, image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500' }
]

const categories = ['All Menu', 'Biryani', 'Chicken', 'Starters', 'Veg Curries', 'Meals', 'Breads']

function App() {
  const [foodType, setFoodType] = useState('All')
  const [category, setCategory] = useState('All Menu')
  const [sort, setSort] = useState('default')
  const [availability, setAvailability] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])
  const [payment, setPayment] = useState('COD')
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' })
  const [orderPlaced, setOrderPlaced] = useState(false)

  const filteredFoods = useMemo(() => {
    let result = foods.filter(food => {
      const typeMatch = foodType === 'All' || food.type === foodType
      const categoryMatch = category === 'All Menu' || food.category === category
      const availabilityMatch = availability === 'All' ||
        (availability === 'Available' ? food.available : !food.available)
      const searchMatch = food.name.toLowerCase().includes(search.toLowerCase())
      return typeMatch && categoryMatch && availabilityMatch && searchMatch
    })

    if (sort === 'low') result.sort((a, b) => a.price - b.price)
    if (sort === 'high') result.sort((a, b) => b.price - a.price)

    return result
  }, [foodType, category, sort, availability, search])

  const addToCart = food => {
    setCart(old => {
      const found = old.find(item => item.id === food.id)
      return found
        ? old.map(item => item.id === food.id ? { ...item, qty: item.qty + 1 } : item)
        : [...old, { ...food, qty: 1 }]
    })
  }

  const changeQty = (id, amount) => {
    setCart(old => old.map(item =>
      item.id === id ? { ...item, qty: item.qty + amount } : item
    ).filter(item => item.qty > 0))
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0)

  const placeOrder = event => {
    event.preventDefault()
    if (!cart.length) return
    setOrderPlaced(true)
  }

  return (
    <div className="website">
      <header className="navbar">
        <a href="#home" className="logo">
          <strong>RR</strong>
          <span>FAMILY DHABA</span>
        </a>
        <nav>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#billing">Billing</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#billing" className="cart-button">My Cart ({itemCount})</a>
      </header>

      <section className="hero" id="home">
        <div>
          <p className="eyebrow">WELCOME TO RR FAMILY DHABA</p>
          <h1>Good Food.<br /><span>Great Memories.</span></h1>
          <p>Fresh food, authentic flavours and a warm family atmosphere.</p>
          <a href="#menu" className="main-btn">Explore Our Menu →</a>
          <div className="hero-stats">
            <div><strong>100%</strong><span>Fresh Food</span></div>
            <div><strong>Family</strong><span>Friendly Place</span></div>
            <div><strong>Quality</strong><span>Ingredients</span></div>
          </div>
        </div>
        <div className="hero-art">
          <span>🍛</span>
          <p>MADE WITH LOVE ❤️</p>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <div className="section-heading">
          <p className="eyebrow">FRESH & DELICIOUS</p>
          <h2>Explore Our Menu</h2>
          <p>Choose your favourite dishes from our kitchen.</p>
        </div>

        <div className="food-type-tabs">
          {['All', 'Veg', 'Non-Veg'].map(type => (
            <button key={type}
              className={foodType === type ? 'active' : ''}
              onClick={() => setFoodType(type)}>
              {type === 'Veg' ? '🟢 ' : type === 'Non-Veg' ? '🔴 ' : ''}
              {type === 'All' ? 'All Food' : type}
            </button>
          ))}
        </div>

        <div className="menu-layout">
          <aside className="sidebar">
            <h3>Menu Categories</h3>
            {categories.map(item => (
              <button key={item}
                className={category === item ? 'selected' : ''}
                onClick={() => setCategory(item)}>
                {item}
                <span>›</span>
              </button>
            ))}

            <h3 className="filter-title">Availability</h3>
            {['All', 'Available', 'Sold Out'].map(item => (
              <label className="filter-option" key={item}>
                <input type="radio" checked={availability === item}
                  onChange={() => setAvailability(item)} />
                {item}
              </label>
            ))}
          </aside>

          <div className="menu-content">
            <div className="menu-toolbar">
              <input
                className="search-box"
                placeholder="Search food..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <select value={sort} onChange={e => setSort(e.target.value)}>
                <option value="default">Sort: Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>

            <p className="result-count">{filteredFoods.length} dishes found</p>

            <div className="menu-grid">
              {filteredFoods.map(food => (
                <article className="menu-card" key={food.id}>
                  <div className="photo-wrap">
                    <img src={food.image} alt={food.name} />
                    <span className={food.type === 'Veg' ? 'veg-tag' : 'nonveg-tag'}>
                      {food.type === 'Veg' ? '🟢 Veg' : '🔴 Non-Veg'}
                    </span>
                    {!food.available && <div className="sold-overlay">SOLD OUT</div>}
                  </div>
                  <div className="food-details">
                    <span className="category-label">{food.category}</span>
                    <h3>{food.name}</h3>
                    <div className="food-bottom">
                      <strong>₹{food.price}</strong>
                      <button disabled={!food.available} onClick={() => addToCart(food)}>
                        {food.available ? '+ Add' : 'Unavailable'}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredFoods.length === 0 && (
              <p className="empty-message">No dishes found. Try another filter.</p>
            )}
          </div>
        </div>
      </section>

      <section className="billing-section" id="billing">
        <div className="section-heading">
          <p className="eyebrow">YOUR ORDER</p>
          <h2>Checkout & Billing</h2>
          <p>Review your items and enter delivery details.</p>
        </div>

        {orderPlaced ? (
          <div className="success-box">
            <div className="success-icon">✓</div>
            <h2>Thank You, {customer.name}!</h2>
            <p>Your demo order has been received on this screen.</p>
            <h3>Estimated delivery: 35–45 minutes</h3>
            <p>Payment method: {payment}</p>
            <p className="demo-note">Demo only: no real order notification or payment has been sent.</p>
            <button className="main-btn" onClick={() => {
              setCart([])
              setOrderPlaced(false)
              setCustomer({ name: '', phone: '', address: '' })
            }}>Place Another Order</button>
          </div>
        ) : (
          <div className="billing-layout">
            <div className="bill-card">
              <h3>Order Summary</h3>
              {cart.length === 0 ? (
                <p className="empty-message">Your cart is empty. Add dishes from the menu.</p>
              ) : cart.map(item => (
                <div className="bill-item" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <p>₹{item.price} × {item.qty}</p>
                  </div>
                  <div className="quantity">
                    <button type="button" onClick={() => changeQty(item.id, -1)}>−</button>
                    <strong>{item.qty}</strong>
                    <button type="button" onClick={() => changeQty(item.id, 1)}>+</button>
                  </div>
                </div>
              ))}
              <div className="bill-total">
                <span>Subtotal</span><strong>₹{total}</strong>
              </div>
              <div className="bill-total">
                <span>Delivery charge</span><strong>₹0</strong>
              </div>
              <div className="grand-total">
                <span>Total Amount</span><strong>₹{total}</strong>
              </div>
            </div>

            <form className="customer-card" onSubmit={placeOrder}>
              <h3>Customer Details</h3>
              <label>Customer Name</label>
              <input required placeholder="Enter your full name"
                value={customer.name}
                onChange={e => setCustomer({ ...customer, name: e.target.value })} />

              <label>Mobile Number</label>
              <input required type="tel" pattern="[0-9]{10}"
                placeholder="10-digit mobile number"
                value={customer.phone}
                onChange={e => setCustomer({ ...customer, phone: e.target.value })} />

              <label>Delivery Address</label>
              <textarea required placeholder="House number, street, area, city"
                value={customer.address}
                onChange={e => setCustomer({ ...customer, address: e.target.value })} />

              <h3>Payment Method</h3>
              <label className="payment-choice">
                <input type="radio" checked={payment === 'COD'}
                  onChange={() => setPayment('COD')} />
                Cash on Delivery
              </label>
              <label className="payment-choice">
                <input type="radio" checked={payment === 'UPI'}
                  onChange={() => setPayment('UPI')} />
                UPI Payment
              </label>

              {payment === 'UPI' && (
                <p className="demo-note">UPI payment gateway setup is required before accepting real payments.</p>
              )}

              <div className="delivery-estimate">
                🕒 Estimated delivery: 35–45 minutes
              </div>
              <button className="place-order" type="submit" disabled={!cart.length}>
                Place Demo Order · ₹{total}
              </button>
              <p className="secure-note">Your details are used for this demo checkout.</p>
            </form>
          </div>
        )}
      </section>

      <footer id="contact">
        <h2>RR FAMILY DHABA</h2>
        <p>Good Food • Great Memories • Happy Families</p>
        <small>© 2026 RR Family Dhaba. All rights reserved.</small>
      </footer>
    </div>
  )
}

export default App
