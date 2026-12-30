
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    BedDouble,
    Users,
    IndianRupee,
    ArrowLeft,
    Loader2,
} from "lucide-react";
import roomService from "../../services/roomService";

function Rooms() {
    const { hotelId } = useParams();
    const navigate = useNavigate();

    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                setLoading(true);
                setError("");

                const response =
                    await roomService.getAvailableRooms(hotelId);

                const roomList = Array.isArray(response)
                    ? response
                    : response?.data || [];

                setRooms(roomList);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load available rooms."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchRooms();
    }, [hotelId]);

    return (
        <div className="listing-page">
            <header className="listing-header">
                <button
                    className="back-button"
                    onClick={() => navigate("/customer/hotels")}
                >
                    <ArrowLeft size={18} />
                    Back to Hotels
                </button>

                <h2>
                    <BedDouble size={25} />
                    Available Rooms
                </h2>
            </header>

            <main className="listing-content">
                <div className="listing-heading">
                    <h1>Choose Your Room</h1>
                    <p>Select a comfortable room for your stay.</p>
                </div>

                {loading && (
                    <div className="loading-message">
                        <Loader2 className="spin" size={28} />
                        Loading available rooms...
                    </div>
                )}

                {error && (
                    <div className="error-message">{error}</div>
                )}

                {!loading && !error && rooms.length === 0 && (
                    <div className="empty-message">
                        No available rooms found for this hotel.
                    </div>
                )}

                {!loading && rooms.length > 0 && (
                    <div className="hotel-grid">
                        {rooms.map((room) => (
                            <article className="hotel-card room-card" key={room.id}>
                                <div className="room-card-image">
                                    <BedDouble size={52} />
                                    <span>{room.roomType}</span>
                                </div>

                                <div className="hotel-card-content">
                                    <h3>Room {room.roomNumber}</h3>

                                    <p className="room-detail">
                                        <Users size={17} />
                                        Capacity: {room.capacity} guests
                                    </p>

                                    <p className="room-price">
                                        <IndianRupee size={19} />
                                        {Number(room.pricePerNight).toLocaleString("en-IN")}
                                        <span>/ night</span>
                                    </p>

                                    <button
                                        className="primary-button"
                                        onClick={() =>
                                            navigate(
                                                `/customer/book/${room.id}`,
                                                {
                                                    state: {
                                                        room,
                                                        hotelId: Number(hotelId),
                                                    },
                                                }
                                            )
                                        }
                                    >
                                        Book This Room
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default Rooms;
