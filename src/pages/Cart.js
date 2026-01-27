import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + (item.price || 0) * item.quantity,
    0
  );

  const handleCheckout = () => {
    navigate('/demo', { state: { cart } });
  };

  if (cart.length === 0) {
    return (
      <section className="section" id="cart">
        <div className="cart-empty">
          <h2>Your enquiry list is empty</h2>
          <p>Add some products to get started with your enquiry!</p>
          <button className="primary" onClick={() => navigate('/products')}>
            Browse Products
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="section" id="cart">
      <div className="cart-container">
        <div className="cart-header">
          <h1>Enquiry List</h1>
          <button className="ghost" onClick={clearCart}>
            Clear All
          </button>
        </div>

        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {item.price && (
                  <p className="cart-item-price">
                    ₹{item.price.toLocaleString('en-IN')} each
                  </p>
                )}
              </div>
              <div className="cart-item-controls">
                <div className="quantity-controls">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-total">
                  ₹{((item.price || 0) * item.quantity).toLocaleString('en-IN')}
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="cart-total">
            <h2>Estimated Total: ₹{total.toLocaleString('en-IN')}</h2>
            <p style={{ marginTop: '8px', fontSize: '0.9rem', color: 'var(--muted)' }}>
              *Final pricing will be provided after site survey
            </p>
          </div>
          <div className="cart-actions">
            <button className="ghost" onClick={() => navigate('/products')}>
              Continue Browsing
            </button>
            <button className="primary" onClick={handleCheckout}>
              Submit Enquiry
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cart;
