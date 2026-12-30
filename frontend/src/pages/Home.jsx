
import { Link } from "react-router-dom";
import { Hotel, CalendarCheck, ShieldCheck, Search } from "lucide-react";

function Home() {
    return (
        <div className="home-page">
            <header className="home-header">
                <div className="home-logo">
                    <Hotel size={28} />
                    <h2>StayEase</h2>
                </div>

                <nav>
                    <Link to="/login">Login</Link>
                    <Link to="/register" className="nav-register">
                        Register
                    </Link>
                </nav>
            </header>

            <main className="hero-section">
                <div className="hero-content">
                    <span className="hero-tag">
                        YOUR COMFORT, OUR PRIORITY
                    </span>

                    <h1>
                        Find Your Perfect Stay,
                        <span> Every Time.</span>
                    </h1>

                    <p>
                        Discover comfortable rooms, explore hotels,
                        and manage your bookings with ease.
                        Your next memorable stay starts here.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/login" className="primary-button">
                            <Search size={18} />
                            Explore Hotels
                        </Link>

                        <Link to="/register" className="secondary-button">
                            Get Started
                        </Link>
                    </div>

                    <div className="hero-features">
                        <div>
                            <CalendarCheck size={20} />
                            <span>Easy Booking</span>
                        </div>
                        <div>
                            <ShieldCheck size={20} />
                            <span>Secure Reservations</span>
                        </div>
                    </div>
                </div>

                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000"
                        alt="Luxury hotel swimming pool"
                    />
                </div>
            </main>
        </div>
    );
}

export default Home;
