
import { useNavigate, Link } from "react-router-dom";
import {
    Hotel,
    Users,
    CalendarCheck,
    ClipboardList,
    LogOut,
    ShieldCheck,
    LayoutDashboard,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function AdminDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <div className="dashboard-page">
            <header className="dashboard-header">
                <div className="dashboard-logo">
                    <Hotel size={27} />
                    <h2>StayEase Admin</h2>
                </div>

                <div className="dashboard-user">
                    <ShieldCheck size={20} />
                    <span>{user?.fullName}</span>

                    <button onClick={handleLogout} className="logout-button">
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </header>

            <main className="dashboard-content">
                <div className="welcome-section">
                    <span className="admin-label">
                        <ShieldCheck size={16} />
                        ADMINISTRATOR
                    </span>

                    <h1>Welcome, {user?.fullName}!</h1>

                    <p>
                        Manage hotels, rooms, and customer reservations
                        from your administration dashboard.
                    </p>
                </div>

                <div className="dashboard-cards">
                    <div className="dashboard-card">
                        <div className="dashboard-card-icon">
                            <Hotel size={28} />
                        </div>
                        <h3>Manage Hotels</h3>
                        <p>View and manage hotel information.</p>
                        <Link to="/admin/hotels">
                            Manage Hotels →
                        </Link>
                    </div>

                    <div className="dashboard-card">
                        <div className="dashboard-card-icon">
                            <LayoutDashboard size={28} />
                        </div>
                        <h3>Manage Rooms</h3>
                        <p>Manage room details and availability.</p>
                        <Link to="/admin/rooms">
                            Manage Rooms →
                        </Link>
                    </div>

                    <div className="dashboard-card">
                        <div className="dashboard-card-icon">
                            <ClipboardList size={28} />
                        </div>
                        <h3>All Bookings</h3>
                        <p>Review and manage customer bookings.</p>
                        <Link to="/admin/bookings">
                            View Bookings →
                        </Link>
                    </div>

                    <div className="dashboard-card">
                        <div className="dashboard-card-icon">
                            <CalendarCheck size={28} />
                        </div>
                        <h3>Booking Management</h3>
                        <p>Confirm or cancel reservations.</p>
                        <Link to="/admin/bookings">
                            Manage Reservations →
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;
