
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Hotel,
    Plus,
    Pencil,
    Trash2,
    ArrowLeft,
    X,
    MapPin,
    Loader2,
} from "lucide-react";
import hotelService from "../../services/hotelService";

const initialForm = {
    name: "",
    city: "",
    country: "",
    address: "",
    description: "",
    rating: 0,
    active: true,
};

function AdminHotels() {
    const navigate = useNavigate();

    const [hotels, setHotels] = useState([]);
    const [formData, setFormData] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchHotels = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await hotelService.getAllHotels();
            setHotels(Array.isArray(data) ? data : data?.data || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load hotels."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHotels();
    }, []);

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]:
                type === "checkbox"
                    ? checked
                    : name === "rating"
                      ? Number(value)
                      : value,
        }));
    };

    const openAddForm = () => {
        setEditingId(null);
        setFormData(initialForm);
        setError("");
        setSuccess("");
        setShowForm(true);
    };

    const openEditForm = (hotel) => {
        setEditingId(hotel.id);

        setFormData({
            name: hotel.name || "",
            city: hotel.city || "",
            country: hotel.country || "",
            address: hotel.address || "",
            description: hotel.description || "",
            rating: hotel.rating ?? 0,
            active: hotel.active ?? true,
        });

        setError("");
        setSuccess("");
        setShowForm(true);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError("");
        setSuccess("");

        try {
            if (editingId) {
                await hotelService.updateHotel(editingId, formData);
                setSuccess("Hotel updated successfully!");
            } else {
                await hotelService.createHotel(formData);
                setSuccess("Hotel created successfully!");
            }

            setShowForm(false);
            setEditingId(null);
            setFormData(initialForm);

            await fetchHotels();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save hotel details."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (hotel) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${hotel.name}?`
        );

        if (!confirmed) return;

        try {
            setError("");
            setSuccess("");

            await hotelService.deleteHotel(hotel.id);

            setSuccess("Hotel deleted successfully!");
            await fetchHotels();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete hotel."
            );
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
                    <Hotel size={25} />
                    Hotel Management
                </h2>
            </header>

            <main className="listing-content">
                <div className="admin-page-heading">
                    <div className="listing-heading">
                        <h1>Manage Hotels</h1>
                        <p>Add, update, and manage hotel information.</p>
                    </div>

                    <button
                        className="primary-button"
                        onClick={openAddForm}
                    >
                        <Plus size={18} />
                        Add New Hotel
                    </button>
                </div>

                {error && (
                    <div className="error-message">{error}</div>
                )}

                {success && (
                    <div className="success-message">{success}</div>
                )}

                {showForm && (
                    <div className="admin-form-card">
                        <div className="form-card-heading">
                            <h2>
                                {editingId ? "Edit Hotel" : "Add New Hotel"}
                            </h2>

                            <button
                                type="button"
                                className="icon-button"
                                onClick={() => setShowForm(false)}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="admin-form-grid">
                                <div>
                                    <label>Hotel Name *</label>
                                    <input
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        maxLength={150}
                                        required
                                    />
                                </div>

                                <div>
                                    <label>City *</label>
                                    <input
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        maxLength={100}
                                        required
                                    />
                                </div>

                                <div>
                                    <label>Country *</label>
                                    <input
                                        name="country"
                                        value={formData.country}
                                        onChange={handleChange}
                                        maxLength={100}
                                        required
                                    />
                                </div>

                                <div>
                                    <label>Rating (0–5)</label>
                                    <input
                                        type="number"
                                        name="rating"
                                        min="0"
                                        max="5"
                                        step="0.1"
                                        value={formData.rating}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="full-width">
                                    <label>Address *</label>
                                    <input
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        maxLength={255}
                                        required
                                    />
                                </div>

                                <div className="full-width">
                                    <label>Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        maxLength={1000}
                                        rows="4"
                                    />
                                </div>

                                <div className="full-width checkbox-field">
                                    <label>
                                        <input
                                            type="checkbox"
                                            name="active"
                                            checked={formData.active}
                                            onChange={handleChange}
                                        />
                                        Active Hotel
                                    </label>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button
                                    type="button"
                                    className="back-button"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="primary-button"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingId
                                          ? "Update Hotel"
                                          : "Create Hotel"}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {loading && (
                    <div className="loading-message">
                        <Loader2 size={28} className="spin" />
                        Loading hotels...
                    </div>
                )}

                {!loading && hotels.length === 0 && (
                    <div className="empty-message">
                        <Hotel size={42} />
                        <h3>No hotels found</h3>
                        <p>Add your first hotel to get started.</p>
                    </div>
                )}

                {!loading && hotels.length > 0 && (
                    <div className="admin-hotels-grid">
                        {hotels.map((hotel) => (
                            <article className="admin-hotel-card" key={hotel.id}>
                                <div className="admin-hotel-card-heading">
                                    <div className="admin-hotel-icon">
                                        <Hotel size={27} />
                                    </div>

                                    <span
                                        className={`status-badge ${
                                            hotel.active ? "confirmed" : "cancelled"
                                        }`}
                                    >
                                        {hotel.active ? "ACTIVE" : "INACTIVE"}
                                    </span>
                                </div>

                                <h3>{hotel.name}</h3>

                                <p className="hotel-location">
                                    <MapPin size={16} />
                                    {hotel.city}, {hotel.country}
                                </p>

                                <p>{hotel.address}</p>

                                <p>Rating: {hotel.rating ?? 0} / 5</p>

                                <div className="admin-card-actions">
                                    <button
                                        className="edit-button"
                                        onClick={() => openEditForm(hotel)}
                                    >
                                        <Pencil size={16} />
                                        Edit
                                    </button>

                                    <button
                                        className="cancel-button"
                                        onClick={() => handleDelete(hotel)}
                                    >
                                        <Trash2 size={16} />
                                        Delete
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

export default AdminHotels;
