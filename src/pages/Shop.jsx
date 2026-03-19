import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';

const TOYS = [
    { id: 1, name: 'Galactic Starcruiser', price: 49.99, category: 'Building', emoji: '🚀' },
    { id: 2, name: 'Magic Watercolor Set', price: 24.99, category: 'Arts & Crafts', emoji: '🎨' },
    { id: 3, name: 'Dino World Playset', price: 34.99, category: 'Action', emoji: '🦖' },
    { id: 4, name: 'BrainTeaser Cube', price: 14.99, category: 'Puzzles', emoji: '🧩' },
    { id: 5, name: 'Plush Unicorn BFF', price: 29.99, category: 'Plush', emoji: '🦄' },
    { id: 6, name: 'Robot Code-a-Pet', price: 59.99, category: 'Educational', emoji: '🤖' },
];

function Shop({ addToCart }) {
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', ...new Set(TOYS.map(t => t.category))];

    const filteredToys = activeCategory === 'All'
        ? TOYS
        : TOYS.filter(t => t.category === activeCategory);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Shop Wonderland</h1>

                <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={cat === activeCategory ? "btn" : "btn btn-secondary"}
                            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="product-grid">
                {filteredToys.map(toy => (
                    <div key={toy.id} className="glass-panel product-card">
                        <span className="product-category">{toy.category}</span>
                        <div className="product-image">
                            {toy.emoji}
                        </div>
                        <h3 className="product-title">{toy.name}</h3>
                        <div className="product-price">${toy.price.toFixed(2)}</div>
                        <button className="btn" onClick={() => addToCart(toy)} style={{ width: '100%', justifyContent: 'center' }}>
                            <ShoppingCart size={18} />
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Shop;
