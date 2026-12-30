
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
    CalendarDays,
    Users,
    IndianRupee,
    ArrowLeft,
    CheckCircle,
} from "lucide-react";
import bookingService from "../../services/bookingService";

function BookingForm() {
    const { roomId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const room = location.state?.room;
    const hotelId = location.state?.hotelId || room?.hotelId;

    const getToday = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };

    const [formData, setFormData] = useState({
        checkInDate: "",
        checkOutDate: "",
        numberOfGuests: 1,
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(null);

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const calculateNights = () => {
        if (!formData.checkInDate || !formData.checkOutDate) {
            return 0;
        }

        const checkIn = new Date(`${formData.checkInDate}T00:00:00`);
        const checkOut = new Date(`${formData.checkOutDate}T00:00:00`);

        return Math.max(
            0,
            Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24))
        );
    };

    const nights = calculateNights();
    const totalAmount = nights * Number(room?.pricePerNight || 0);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!room || !hotelId) {
            setError("Room details are unavailable. Please select a room again.");
            return;
        }

        if (formData.checkOutDate <= formData.checkInDate) {
            setError("Check-out date must be after check-in date.");
            return;
        }

        if (
            Number(formData.numberOfGuests) >
            Number(room.capacity)
        ) {
            setError(`This room can accommodate up to ${room.capacity} guests.`);
            return;
        }

        try {
            setLoading(true);

            const bookingData = {
                hotelId: Number(hotelId),
                roomId: Number(roomId),
                checkInDate: formData.checkInDate,
                checkOutDate: formData.checkOutDate,
                numberOfGuests: Number(formData.numberOfGuests),
            };

            const response = await bookingService.createBooking(bookingData);

            setSuccess(response);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create booking. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="auth-page">
                <div className="auth-card booking-success">
                    <CheckCircle size={55} />
                    <h1>Booking Created!</h1>
                    <p>Your reservation has been submitted successfully.</p>

                    <div className="booking-reference">
                        Booking Reference:
                        <strong>{success.bookingReference}</strong>
                    </div>

                    <p>
                        Status: <strong>{success.status}</strong>
                    </p>

                    <button
                        className="auth-button"
                        onClick={() => navigate("/customer/bookings")}
                    >
                        View My Bookings
                    </button>

                    <button
                        className="back-button"
                        onClick={() => navigate("/customer/dashboard")}
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    if (!room) {
        return (
            <div className="listing-page">
                <div className="empty-message">
                    Room details are unavailable. Please select a room again.
                    <button
                        className="primary-button"
                        onClick={() => navigate("/customer/hotels")}
                    >
                        Explore Hotels
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="listing-page">
            <header className="listing-header">
                <button
                    className="back-button"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

                <h2>Complete Your Booking</h2>
            </header>

            <main className="booking-content">
                <div className="booking-form-card">
                    <h1>Reservation Details</h1>
                    <p>Enter your stay details to reserve this room.</p>

                    <div className="selected-room">
                        <h3>Room {room.roomNumber}</h3>
                        <p>{room.roomType}</p>
                        <p>
                            <Users size={16} />
                            {room.capacity} guests maximum
                        </p>
                        <h3>
                            <IndianRupee size={18} />
                            {Number(room.pricePerNight).toLocaleString("en-IN")}
                            / night
                        </h3>
                    </div>

                    {error && (
                        <div className="error-message">{error}</div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <label>Check-in Date</label>
                        <div className="input-group">
                            <CalendarDays size={19} />
                            <input
                                type="date"
                                name="checkInDate"
                                min={getToday()}
                                value={formData.checkInDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <label>Check-out Date</label>
                        <div className="input-group">
                            <CalendarDays size={19} />
                            <input
                                type="date"
                                name="checkOutDate"
                                min={formData.checkInDate || getToday()}
                                value={formData.checkOutDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <label>Number of Guests</label>
                        <div className="input-group">
                            <Users size={19} />
                            <input
                                type="number"
                                name="numberOfGuests"
                                min="1"
                                max={room.capacity}
                                value={formData.numberOfGuests}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="booking-total">
                            <span>Total Nights</span>
                            <strong>{nights}</strong>

                            <span>Total Amount</span>
                            <strong>
                                ₹{totalAmount.toLocaleString("en-IN")}
                            </strong>
                        </div>

                        <button
                            type="submit"
                            className="auth-button"
                            disabled={loading}
                        >
                            {loading ? "Creating Booking..." : "Confirm Booking"}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
}

export default BookingForm;
