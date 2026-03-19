import React from 'react';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

function Cart({ cartItems, removeFromCart, updateQuantity }) {
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;

    if (cartItems.length === 0) {
        return (
            <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                <ShoppingBag size={64} color="var(--text-muted)" style={{ margin: '0 auto 1.5rem', display: 'block' }} />
                <h2>Your Cart is Empty</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Looks like you haven't added any magical toys yet.</p>
                <Link to="/shop" className="btn">
                    Go Shopping
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Your Shopping Cart</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>

                    {/* Cart Items List */}
                    <div style={{ flex: '1 1 60%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {cartItems.map(item => (
                            <div key={item.id} className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '1.5rem', gap: '1.5rem' }}>

                                <div style={{ fontSize: '3rem', width: '80px', height: '80px', background: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '12px' }}>
                                    {item.emoji}
                                </div>

                                <div style={{ flex: 1 }}>
                                    <h3 style={{ margin: '0 0 0.5rem 0' }}>{item.name}</h3>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.category}</div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.6)', padding: '0.5rem', borderRadius: '50px' }}>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'var(--text-main)' }}
                                    >
                                        <Minus size={18} />
                                    </button>
                                    <span style={{ fontWeight: 'bold', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'var(--text-main)' }}
                                    >
                                        <Plus size={18} />
                                    </button>
                                </div>

                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', width: '80px', textAlign: 'right' }}>
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary-color)', marginLeft: '1rem' }}
                                >
                                    <Trash2 size={22} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Cart Summary */}
                    <div style={{ flex: '1 1 30%', minWidth: '300px' }}>
                        <div className="glass-panel" style={{ padding: '2rem' }}>
                            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>Order Summary</h3>

                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span className="text-muted">Subtotal ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span className="text-muted">Estimated Tax (8%)</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)', fontSize: '1.3rem', fontWeight: '800' }}>
                                <span>Total</span>
                                <span style={{ color: 'var(--primary-color)' }}>${total.toFixed(2)}</span>
                            </div>

                            <button className="btn" style={{ width: '100%', justifyContent: 'center', marginTop: '2rem' }}>
                                Checkout
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Cart;
