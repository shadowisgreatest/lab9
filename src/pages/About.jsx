import React from 'react';

function About() {
    return (
        <div className="glass-panel" style={{ padding: '3rem', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ color: 'var(--primary-color)', fontSize: '2.5rem', marginBottom: '2rem' }}>Our Story</h1>

            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                Founded in 2026, <strong>Wonderland Toy Store</strong> began with a simple dream: to create a
                store where imagination knows no bounds. We aren't just selling toys; we're providing the
                tools for the next generation of creators, dreamers, and explorers.
            </p>

            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                Every item in our collection is carefully curated by our team of play experts. We look for
                quality, safety, and most importantly, that special spark of magic that makes a toy truly
                unforgettable.
            </p>

            <div style={{ marginTop: '3rem', padding: '2rem', background: 'rgba(254, 202, 87, 0.2)', borderRadius: '15px' }}>
                <h3 style={{ color: '#2d3436' }}>Our Mission</h3>
                <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: 0 }}>
                    "To bring joy, inspire creativity, and nurture the imagination of children everywhere through
                    the power of play."
                </p>
            </div>
        </div>
    );
}

export default About;
