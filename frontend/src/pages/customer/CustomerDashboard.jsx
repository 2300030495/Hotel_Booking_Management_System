
import { Link } from "react-router-dom";
import {
    Hotel,
    CalendarCheck,
    ClipboardList,
    User,
    LogOut,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function CustomerDashboard() {
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        window.location.href = "/login";
    };

    return (
        <div className="dashboard-page">
            <header className="dashboard-header">
                <div className="dashboard-logo">
                    <Hotel size={27} />
                    <h2>StayEase</h2>
                </div>

                <div className="dashboard-user">
                    <User size={20} />
                    <span>{user?.fullName}</span>

                    <button onClick={handleLogout} className="logout-button">
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </header>

            <main className="dashboard-content">
                <div className="welcome-section">
                    <h1>Welcome, {user?.fullName}!</h1>
                    <p>
                        Manage your hotel reservations and discover
                        your next comfortable stay.
                    </p>
                </div>

                <div className="dashboard-cards">
                    <div className="dashboard-card">
                        <div className="dashboard-card-icon">
                            <Hotel size={28} />
                        </div>
                        <h3>Explore Hotels</h3>
                        <p>Discover hotels and available rooms.</p>
                        <Link to="/customer/hotels">
                            Explore Hotels →
                        </Link>
                    </div>

                    <div className="dashboard-card">
                        <div className="dashboard-card-icon">
                            <CalendarCheck size={28} />
                        </div>
                        <h3>Book a Room</h3>
                        <p>Find a room and make your reservation.</p>
                        <Link to="/customer/hotels">
                            Book Now →
                        </Link>
                    </div>

                    <div className="dashboard-card">
                        <div className="dashboard-card-icon">
                            <ClipboardList size={28} />
                        </div>
                        <h3>My Bookings</h3>
                        <p>View and manage your reservations.</p>
                        <Link to="/customer/bookings">
                            View Bookings →
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default CustomerDashboard;
