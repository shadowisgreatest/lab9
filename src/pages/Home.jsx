import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="glass-panel" style={{ padding: '2rem' }}>
            <section className="hero">
                <h1>Welcome to Wonderland</h1>
                <p>
                    Discover a magical world of toys, games, and endless imagination.
                    We believe in the power of play to spark creativity and joy in every child's life.
                </p>
                <Link to="/shop" className="btn">
                    <ShoppingBag size={20} />
                    Start Exploring
                    <ArrowRight size={20} />
                </Link>
            </section>

            <section style={{ display: 'flex', gap: '2rem', marginTop: '3rem' }}>
                <div className="glass-panel" style={{ flex: 1, padding: '2rem', textAlign: 'center' }}>
                    <h3>🎨 Creative Play</h3>
                    <p>Unleash creativity with our hand-picked selection of arts, crafts, and imagination-building toys.</p>
                </div>
                <div className="glass-panel" style={{ flex: 1, padding: '2rem', textAlign: 'center' }}>
                    <h3>🧩 Puzzle Masters</h3>
                    <p>Challenge young minds with complex puzzles, brain teasers, and educational building sets.</p>
                </div>
                <div className="glass-panel" style={{ flex: 1, padding: '2rem', textAlign: 'center' }}>
                    <h3>🚀 Action & Adventure</h3>
                    <p>Embark on thrilling adventures with figures, playsets, and outdoor exploration gear.</p>
                </div>
            </section>
        </div>
    );
}

export default Home;
