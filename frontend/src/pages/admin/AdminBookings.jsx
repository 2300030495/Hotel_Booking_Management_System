
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ClipboardList,
    CalendarDays,
    IndianRupee,
    ArrowLeft,
    Loader2,
    CheckCircle,
    XCircle,
    RefreshCw,
} from "lucide-react";
import bookingService from "../../services/bookingService";

function AdminBookings() {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [processing, setProcessing] = useState("");

    const fetchBookings = async (status = statusFilter) => {
        try {
            setLoading(true);
            setError("");

            const response =
                status === "ALL"
                    ? await bookingService.getAllBookings()
                    : await bookingService.getBookingsByStatus(status);

            const bookingList = Array.isArray(response)
                ? response
                : response?.data || [];

            setBookings(bookingList);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load bookings."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings(statusFilter);
    }, [statusFilter]);

    const handleConfirm = async (reference) => {
        try {
            setProcessing(reference);
            setError("");

            await bookingService.confirmBooking(reference);
            await fetchBookings(statusFilter);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to confirm booking."
            );
        } finally {
            setProcessing("");
        }
    };

    const handleCancel = async (reference) => {
        const confirmed = window.confirm(
            `Cancel booking ${reference}?`
        );

        if (!confirmed) return;

        try {
            setProcessing(reference);
            setError("");

            await bookingService.adminCancelBooking(reference);
            await fetchBookings(statusFilter);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to cancel booking."
            );
        } finally {
            setProcessing("");
        }
    };

    return (
        <div className="listing-page">
            <header className="listing-header">
                <button
                    className="back-button"
                    onClick={() => navigate("/admin/dashboard")}
                >
                    <ArrowLeft size={18} />
                    Dashboard
                </button>

                <h2>
                    <ClipboardList size={25} />
                    Booking Management
                </h2>
            </header>

            <main className="listing-content">
                <div className="listing-heading">
                    <h1>Manage Reservations</h1>
                    <p>Review, confirm, and cancel customer bookings.</p>
                </div>

                <div className="admin-filter">
                    <label htmlFor="statusFilter">Filter by status:</label>

                    <select
                        id="statusFilter"
                        value={statusFilter}
                        onChange={(event) =>
                            setStatusFilter(event.target.value)
                        }
                    >
                        <option value="ALL">All Bookings</option>
                        <option value="PENDING">Pending</option>
                        <option value="CONFIRMED">Confirmed</option>
                        <option value="CANCELLED">Cancelled</option>
                        <option value="CHECKED_IN">Checked In</option>
                        <option value="CHECKED_OUT">Checked Out</option>
                    </select>

                    <button
                        className="refresh-button"
                        onClick={() => fetchBookings(statusFilter)}
                        disabled={loading}
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>
                </div>

                {error && (
                    <div className="error-message">{error}</div>
                )}

                {loading && (
                    <div className="loading-message">
                        <Loader2 className="spin" size={28} />
                        Loading bookings...
                    </div>
                )}

                {!loading && bookings.length === 0 && !error && (
                    <div className="empty-message">
                        No bookings found for this status.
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
                                        <h3>Customer ID: {booking.customerId}</h3>
                                    </div>

                                    <span
                                        className={`status-badge ${booking.status?.toLowerCase()}`}
                                    >
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="booking-details">
                                    <p>Hotel ID: {booking.hotelId}</p>
                                    <p>Room ID: {booking.roomId}</p>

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

                                {booking.status === "PENDING" && (
                                    <div className="booking-actions">
                                        <button
                                            className="confirm-button"
                                            onClick={() =>
                                                handleConfirm(booking.bookingReference)
                                            }
                                            disabled={processing === booking.bookingReference}
                                        >
                                            <CheckCircle size={17} />
                                            Confirm
                                        </button>

                                        <button
                                            className="cancel-button"
                                            onClick={() =>
                                                handleCancel(booking.bookingReference)
                                            }
                                            disabled={processing === booking.bookingReference}
                                        >
                                            <XCircle size={17} />
                                            Cancel
                                        </button>
                                    </div>
                                )}

                                {booking.status === "CONFIRMED" && (
                                    <button
                                        className="cancel-button"
                                        onClick={() =>
                                            handleCancel(booking.bookingReference)
                                        }
                                        disabled={processing === booking.bookingReference}
                                    >
                                        <XCircle size={17} />
                                        Cancel Booking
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

export default AdminBookings;
