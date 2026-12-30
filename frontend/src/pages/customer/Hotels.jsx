
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Hotel, MapPin, Star, ArrowLeft, Loader2 } from "lucide-react";
import hotelService from "../../services/hotelService";

function Hotels() {
    const navigate = useNavigate();

    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHotels = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await hotelService.getAllHotels();

                const hotelList = Array.isArray(response)
                    ? response
                    : response?.data || [];

                setHotels(hotelList.filter((hotel) => hotel.active !== false));
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load hotels. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchHotels();
    }, []);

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
                    <Hotel size={25} />
                    Available Hotels
                </h2>
            </header>

            <main className="listing-content">
                <div className="listing-heading">
                    <h1>Explore Our Hotels</h1>
                    <p>Find a comfortable stay for your next journey.</p>
                </div>

                {loading && (
                    <div className="loading-message">
                        <Loader2 className="spin" size={28} />
                        Loading hotels...
                    </div>
                )}

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                {!loading && !error && hotels.length === 0 && (
                    <div className="empty-message">
                        No hotels are currently available.
                    </div>
                )}

                {!loading && hotels.length > 0 && (
                    <div className="hotel-grid">
                        {hotels.map((hotel) => (
                            <article className="hotel-card" key={hotel.id}>
                                <div className="hotel-card-image">
                                    <Hotel size={48} />
                                </div>

                                <div className="hotel-card-content">
                                    <div className="hotel-title-row">
                                        <h3>
                                            {hotel.name || hotel.hotelName || "Hotel"}
                                        </h3>

                                        <span className="hotel-rating">
                                            <Star size={15} />
                                            {hotel.rating ?? "N/A"}
                                        </span>
                                    </div>

                                    <p className="hotel-location">
                                        <MapPin size={16} />
                                        {[
                                            hotel.address,
                                            hotel.city,
                                            hotel.state,
                                        ]
                                            .filter(Boolean)
                                            .join(", ") || "Location not available"}
                                    </p>

                                    <p className="hotel-description">
                                        {hotel.description ||
                                            "Enjoy a comfortable stay with our hotel facilities."}
                                    </p>

                                    <button
                                        className="primary-button"
                                        onClick={() =>
                                            navigate(`/customer/hotels/${hotel.id}/rooms`)
                                        }
                                    >
                                        View Rooms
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

export default Hotels;
