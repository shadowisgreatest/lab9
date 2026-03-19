import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.name && formData.email && formData.message) {
            setSubmitted(true);
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setSubmitted(false), 5000);
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '3rem', maxWidth: '600px', margin: '0 auto' }}>
            <h1 style={{ color: 'var(--primary-color)', textAlign: 'center', marginBottom: '2rem' }}>Contact Us</h1>

            {submitted && (
                <div className="notification">
                    <CheckCircle size={24} />
                    <span>Thanks for reaching out! Your message fluttered into our inbox. We'll reply soon.</span>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label" htmlFor="name">Your Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-control"
                        placeholder="Alice Liddell"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-control"
                        placeholder="alice@wonderland.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="message">How can we help?</label>
                    <textarea
                        id="message"
                        name="message"
                        className="form-control"
                        placeholder="Write your magical request here..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                    ></textarea>
                </div>

                <button type="submit" className="btn" style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}>
                    <Send size={20} />
                    Send Message
                </button>
            </form>
        </div>
    );
}

export default Contact;
