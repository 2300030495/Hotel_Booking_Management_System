
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ClipboardList,
    CalendarDays,
    IndianRupee,
    ArrowLeft,
    Loader2,
    XCircle,
} from "lucide-react";
import bookingService from "../../services/bookingService";

function MyBookings() {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [cancelling, setCancelling] = useState("");

    const fetchBookings = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await bookingService.getMyBookings();

            const bookingList = Array.isArray(response)
                ? response
                : response?.data || [];

            setBookings(bookingList);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load your bookings."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleCancel = async (reference) => {
        const confirmed = window.confirm(
            `Are you sure you want to cancel booking ${reference}?`
        );

        if (!confirmed) return;

        try {
            setCancelling(reference);
            setError("");

            await bookingService.cancelBooking(reference);

            await fetchBookings();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to cancel this booking."
            );
        } finally {
            setCancelling("");
        }
    };

    const canCancel = (status) =>
        status === "PENDING" || status === "CONFIRMED";

    return (
        <div className="listing-page">
            <header className="listing-header">
                <button
                    className="back-button"
                    onClick={() => navigate("/customer/dashboard")}
                >
                    <ArrowLeft size={18} />
                    Dashboard
                </button>

                <h2>
                    <ClipboardList size={25} />
                    My Bookings
                </h2>
            </header>

            <main className="listing-content">
                <div className="listing-heading">
                    <h1>Your Reservations</h1>
                    <p>View and manage your hotel bookings.</p>
                </div>

                {loading && (
                    <div className="loading-message">
                        <Loader2 className="spin" size={28} />
                        Loading your bookings...
                    </div>
                )}

                {error && (
                    <div className="error-message">{error}</div>
                )}

                {!loading && bookings.length === 0 && !error && (
                    <div className="empty-message">
                        <ClipboardList size={42} />
                        <h3>No bookings found</h3>
                        <p>You haven't made any reservations yet.</p>

                        <button
                            className="primary-button"
                            onClick={() => navigate("/customer/hotels")}
                        >
                            Explore Hotels
                        </button>
                    </div>
                )}

                {!loading && bookings.length > 0 && (
                    <div className="bookings-list">
                        {bookings.map((booking) => (
                            <article
                                className="booking-card"
                                key={booking.id}
                            >
                                <div className="booking-card-header">
                                    <div>
                                        <span className="booking-reference">
                                            {booking.bookingReference}
                                        </span>
                                        <h3>Hotel Reservation</h3>
                                    </div>

                                    <span
                                        className={`status-badge ${booking.status?.toLowerCase()}`}
                                    >
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="booking-details">
                                    <p>
                                        <CalendarDays size={17} />
                                        Check-in: {booking.checkInDate}
                                    </p>

                                    <p>
                                        <CalendarDays size={17} />
                                        Check-out: {booking.checkOutDate}
                                    </p>

                                    <p>
                                        Guests: {booking.numberOfGuests}
                                    </p>

                                    <p>
                                        <IndianRupee size={17} />
                                        Total: ₹
                                        {Number(booking.totalAmount).toLocaleString("en-IN")}
                                    </p>
                                </div>

                                {canCancel(booking.status) && (
                                    <button
                                        className="cancel-button"
                                        onClick={() =>
                                            handleCancel(booking.bookingReference)
                                        }
                                        disabled={
                                            cancelling === booking.bookingReference
                                        }
                                    >
                                        <XCircle size={17} />
                                        {cancelling === booking.bookingReference
                                            ? "Cancelling..."
                                            : "Cancel Booking"}
                                    </button>
                                )}
                            </article>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default MyBookings;
