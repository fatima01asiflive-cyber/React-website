import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSlide, setActiveSlide] = useState(0);
    const [showForm, setShowForm] = useState(false);

    // Stable seed for random images
    const [imageSeed] = useState(() => new Date().getTime());

    const slides = [
        `https://picsum.photos/1400/800?random=${imageSeed + 1}`,
        `https://picsum.photos/1400/800?random=${imageSeed + 2}`,
        `https://picsum.photos/1400/800?random=${imageSeed + 3}`,
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [slides.length]);

    const handleSubmit = () => {
        alert("Message Sent Successfully ✅");
        setShowForm(false); // Close modal after submit
    };

    const destinations = [
        { name: "Santorini", price: "$1299", desc: "Beautiful sunsets and whitewashed buildings." },
        { name: "Kyoto", price: "$1099", desc: "Historic temples and serene gardens." },
        { name: "Bali", price: "$999", desc: "Tropical beaches and vibrant culture." },
    ];

    return (
        <div className="app">
            {/* Navbar */}
            <nav className="navbar">
                <h1 className="logo">
                    Voy<span>age</span>
                </h1>

                <div className={`nav-links ${menuOpen ? "open" : ""}`}>
                    <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
                    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                    <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
                    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
                </div>

                <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
                    <span className="hamburger"></span>
                    <span className="hamburger"></span>
                    <span className="hamburger"></span>
                </button>
            </nav>

            {/* Hero Section */}
            <section id="home" className="hero">
                {slides.map((img, i) => (
                    <div
                        key={i}
                        className={`slide ${i === activeSlide ? "active" : ""}`}
                        style={{ backgroundImage: `url(${img})` }}
                    >
                        <div className="hero-overlay">
                            <h1>Wander Further</h1>
                            <p>Discover amazing destinations and create unforgettable memories.</p>

                            <div className="buttons">
                                <button
                                    onClick={() => window.scrollTo({ top: 800, behavior: "smooth" })}
                                >
                                    Explore Trips
                                </button>

                                <button onClick={() => setShowForm(true)}>Plan Journey</button>
                            </div>
                        </div>
                    </div>
                ))}
            </section>

            {/* Modal for Plan Journey Form */}
            {showForm && (
                <div className="modal-backdrop" onClick={() => setShowForm(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h2>Plan Your Journey</h2>
                        <div className="contact">
                            <input placeholder="Name" />
                            <input placeholder="Email" />
                            <input placeholder="Destination" />
                            <input type="date" />
                            <input type="date" />
                            <textarea placeholder="Special Requests"></textarea>
                            <button onClick={handleSubmit}>Submit Plan</button>
                        </div>
                        <button className="close-btn" onClick={() => setShowForm(false)}>
                            ✕
                        </button>
                    </div>
                </div>
            )}

            {/* Featured Destinations */}
            <section className="section">
                <h2>Featured Destinations</h2>
                <div className="grid">
                    {destinations.map((place, i) => (
                        <div className="card destination-card" key={i}>
                            <div className="image-container">
                                <img
                                    src={`https://picsum.photos/400/250?random=${imageSeed + i}`}
                                    alt={place.name}
                                />
                                <div className="overlay">
                                    <p>{place.desc}</p>
                                </div>
                            </div>
                            <h3>{place.name}</h3>
                            <p>{place.price}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Team Section */}
            <section id="about" className="section dark">
                <h2>Meet Our Team</h2>
                <div className="grid">
                    <div className="card team-card">
                        <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Ali Khan" />
                        <h3>Ali Khan</h3>
                        <p>Travel Expert</p>
                        <p className="team-desc">10+ years of experience creating unforgettable trips worldwide.</p>
                    </div>

                    <div className="card team-card">
                        <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Fatima Noor" />
                        <h3>Fatima Noor</h3>
                        <p>Tour Planner</p>
                        <p className="team-desc">Specializes in luxury tours with personal touches.</p>
                    </div>

                    <div className="card team-card">
                        <img src="https://randomuser.me/api/portraits/men/55.jpg" alt="Ahmed Raza" />
                        <h3>Ahmed Raza</h3>
                        <p>Customer Support</p>
                        <p className="team-desc">Ensures fast and helpful customer service.</p>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section id="services" className="section">
                <h2>Our Services</h2>
                <div className="grid">
                    <div className="card service-card">
                        <img src={`https://picsum.photos/400/250?random=${imageSeed + 10}`} alt="Travel Safety" />
                        <h3>Travel Safety</h3>
                        <p>Ensuring safe and secure trips.</p>
                    </div>

                    <div className="card service-card">
                        <img src={`https://picsum.photos/400/250?random=${imageSeed + 11}`} alt="Booking" />
                        <h3>Booking</h3>
                        <p>Easy hotel, flight, and tour booking.</p>
                    </div>

                    <div className="card service-card">
                        <img src={`https://picsum.photos/400/250?random=${imageSeed + 12}`} alt="Transfers" />
                        <h3>Transfers</h3>
                        <p>Comfortable airport transfers.</p>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="section dark">
                <h2>Contact Us</h2>
                <div className="contact">
                    <input placeholder="Name" />
                    <input placeholder="Email" />
                    <textarea placeholder="Message"></textarea>
                    <button onClick={handleSubmit}>Send Message</button>
                </div>
            </section>
        </div>
    );
}

export default App;
