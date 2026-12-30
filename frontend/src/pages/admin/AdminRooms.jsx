
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    BedDouble,
    Plus,
    Pencil,
    Trash2,
    ArrowLeft,
    X,
    Loader2,
    MapPin,
    Users,
} from "lucide-react";

import roomService from "../../services/roomService";
import hotelService from "../../services/hotelService";

const initialForm = {
    hotelId: "",
    roomNumber: "",
    roomType: "SINGLE",
    pricePerNight: "",
    capacity: 1,
    status: "AVAILABLE",
};

function AdminRooms() {
    const navigate = useNavigate();

    const [hotels, setHotels] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [selectedHotel, setSelectedHotel] = useState("");
    const [formData, setFormData] = useState(initialForm);

    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const loadHotels = async () => {
            try {
                setLoading(true);
                const data = await hotelService.getAllHotels();
                const hotelList = Array.isArray(data)
                    ? data
                    : data?.data || [];

                const activeHotels = hotelList.filter(
                    (hotel) => hotel.active !== false
                );

                setHotels(activeHotels);

                if (activeHotels.length > 0) {
                    setSelectedHotel(String(activeHotels[0].id));
                }
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load hotels."
                );
            } finally {
                setLoading(false);
            }
        };

        loadHotels();
    }, []);

    useEffect(() => {
        if (!selectedHotel) {
            setRooms([]);
            return;
        }

        const loadRooms = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await roomService.getRoomsByHotel(
                    selectedHotel
                );

                setRooms(Array.isArray(data) ? data : data?.data || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load rooms."
                );
                setRooms([]);
            } finally {
                setLoading(false);
            }
        };

        loadRooms();
    }, [selectedHotel]);

    const refreshRooms = async () => {
        if (!selectedHotel) return;

        const data = await roomService.getRoomsByHotel(selectedHotel);
        setRooms(Array.isArray(data) ? data : data?.data || []);
    };

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const openAddForm = () => {
        setEditingId(null);
        setFormData({
            ...initialForm,
            hotelId: selectedHotel,
        });
        setError("");
        setSuccess("");
        setShowForm(true);
    };

    const openEditForm = (room) => {
        setEditingId(room.id);

        setFormData({
            hotelId: String(room.hotelId),
            roomNumber: room.roomNumber || "",
            roomType: room.roomType || "SINGLE",
            pricePerNight: room.pricePerNight ?? "",
            capacity: room.capacity ?? 1,
            status: room.status || "AVAILABLE",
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

        const roomData = {
            hotelId: Number(formData.hotelId),
            roomNumber: formData.roomNumber.trim(),
            roomType: formData.roomType,
            pricePerNight: Number(formData.pricePerNight),
            capacity: Number(formData.capacity),
            status: formData.status,
        };

        try {
            if (editingId) {
                await roomService.updateRoom(editingId, roomData);
                setSuccess("Room updated successfully!");
            } else {
                await roomService.createRoom(roomData);
                setSuccess("Room created successfully!");
            }

            setShowForm(false);
            setEditingId(null);
            setFormData(initialForm);

            await refreshRooms();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save room details."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleStatusChange = async (room, status) => {
        try {
            setError("");
            setSuccess("");

            await roomService.updateRoomStatus(room.id, status);

            setSuccess(
                `Room ${room.roomNumber} status changed to ${status}.`
            );

            await refreshRooms();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update room status."
            );
        }
    };

    const handleDelete = async (room) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete room ${room.roomNumber}?`
        );

        if (!confirmed) return;

        try {
            setError("");
            setSuccess("");

            await roomService.deleteRoom(room.id);

            setSuccess("Room deleted successfully!");
            await refreshRooms();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete room."
            );
        }
    };

    const selectedHotelDetails = hotels.find(
        (hotel) => String(hotel.id) === selectedHotel
    );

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
                    <BedDouble size={25} />
                    Room Management
                </h2>
            </header>

            <main className="listing-content">
                <div className="admin-page-heading">
                    <div className="listing-heading">
                        <h1>Manage Rooms</h1>
                        <p>
                            Add, update and manage hotel room availability.
                        </p>
                    </div>

                    <button
                        className="primary-button"
                        onClick={openAddForm}
                        disabled={!selectedHotel}
                    >
                        <Plus size={18} />
                        Add New Room
                    </button>
                </div>

                {error && (
                    <div className="error-message">{error}</div>
                )}

                {success && (
                    <div className="success-message">{success}</div>
                )}

                <div className="admin-form-card">
                    <label htmlFor="hotel-filter">
                        Select Hotel
                    </label>

                    <select
                        id="hotel-filter"
                        value={selectedHotel}
                        onChange={(event) => {
                            setSelectedHotel(event.target.value);
                            setShowForm(false);
                            setSuccess("");
                            setError("");
                        }}
                    >
                        {hotels.length === 0 && (
                            <option value="">No active hotels available</option>
                        )}

                        {hotels.map((hotel) => (
                            <option key={hotel.id} value={hotel.id}>
                                {hotel.name} — {hotel.city}
                            </option>
                        ))}
                    </select>

                    {selectedHotelDetails && (
                        <p className="hotel-location">
                            <MapPin size={16} />
                            {selectedHotelDetails.address},{" "}
                            {selectedHotelDetails.city},{" "}
                            {selectedHotelDetails.country}
                        </p>
                    )}
                </div>

                {showForm && (
                    <div className="admin-form-card">
                        <div className="form-card-heading">
                            <h2>
                                {editingId ? "Edit Room" : "Add New Room"}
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
                                    <label>Hotel *</label>
                                    <select
                                        name="hotelId"
                                        value={formData.hotelId}
                                        onChange={handleChange}
                                        required
                                    >
                                        {hotels.map((hotel) => (
                                            <option
                                                key={hotel.id}
                                                value={hotel.id}
                                            >
                                                {hotel.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label>Room Number *</label>
                                    <input
                                        name="roomNumber"
                                        value={formData.roomNumber}
                                        onChange={handleChange}
                                        placeholder="Example: 104"
                                        maxLength={20}
                                        required
                                    />
                                </div>

                                <div>
                                    <label>Room Type *</label>
                                    <select
                                        name="roomType"
                                        value={formData.roomType}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="SINGLE">Single</option>
                                        <option value="DOUBLE">Double</option>
                                        <option value="DELUXE">Deluxe</option>
                                        <option value="SUITE">Suite</option>
                                    </select>
                                </div>

                                <div>
                                    <label>Price Per Night (₹) *</label>
                                    <input
                                        type="number"
                                        name="pricePerNight"
                                        value={formData.pricePerNight}
                                        onChange={handleChange}
                                        min="1"
                                        step="0.01"
                                        required
                                    />
                                </div>

                                <div>
                                    <label>Guest Capacity *</label>
                                    <input
                                        type="number"
                                        name="capacity"
                                        value={formData.capacity}
                                        onChange={handleChange}
                                        min="1"
                                        required
                                    />
                                </div>

                                <div>
                                    <label>Room Status *</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="AVAILABLE">
                                            Available
                                        </option>
                                        <option value="MAINTENANCE">
                                            Maintenance
                                        </option>
                                        <option value="INACTIVE">
                                            Inactive
                                        </option>
                                    </select>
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
                                          ? "Update Room"
                                          : "Create Room"}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {loading && (
                    <div className="loading-message">
                        <Loader2 size={28} className="spin" />
                        Loading rooms...
                    </div>
                )}

                {!loading && hotels.length === 0 && (
                    <div className="empty-message">
                        <BedDouble size={42} />
                        <h3>No active hotels found</h3>
                        <p>Create an active hotel before adding rooms.</p>
                    </div>
                )}

                {!loading && hotels.length > 0 && rooms.length === 0 && (
                    <div className="empty-message">
                        <BedDouble size={42} />
                        <h3>No rooms found</h3>
                        <p>Add the first room for this hotel.</p>
                    </div>
                )}

                {!loading && rooms.length > 0 && (
                    <div className="admin-hotels-grid">
                        {rooms.map((room) => (
                            <article
                                className="admin-hotel-card"
                                key={room.id}
                            >
                                <div className="admin-hotel-card-heading">
                                    <div className="admin-hotel-icon">
                                        <BedDouble size={27} />
                                    </div>

                                    <span
                                        className={`status-badge ${
                                            room.status === "AVAILABLE"
                                                ? "confirmed"
                                                : room.status === "MAINTENANCE"
                                                  ? "pending"
                                                  : "cancelled"
                                        }`}
                                    >
                                        {room.status}
                                    </span>
                                </div>

                                <h3>Room {room.roomNumber}</h3>

                                <p>
                                    Room Type: {room.roomType}
                                </p>

                                <p>
                                    <Users size={16} />
                                    Capacity: {room.capacity} guests
                                </p>

                                <p>
                                    <strong>
                                        ₹{Number(room.pricePerNight).toLocaleString(
                                            "en-IN"
                                        )}
                                    </strong>{" "}
                                    / night
                                </p>

                                <div className="room-status-control">
                                    <label htmlFor={`status-${room.id}`}>
                                        Change Status
                                    </label>

                                    <select
                                        id={`status-${room.id}`}
                                        value={room.status}
                                        onChange={(event) =>
                                            handleStatusChange(
                                                room,
                                                event.target.value
                                            )
                                        }
                                    >
                                        <option value="AVAILABLE">
                                            Available
                                        </option>
                                        <option value="MAINTENANCE">
                                            Maintenance
                                        </option>
                                        <option value="INACTIVE">
                                            Inactive
                                        </option>
                                    </select>
                                </div>

                                <div className="admin-card-actions">
                                    <button
                                        className="edit-button"
                                        onClick={() => openEditForm(room)}
                                    >
                                        <Pencil size={16} />
                                        Edit
                                    </button>

                                    <button
                                        className="cancel-button"
                                        onClick={() => handleDelete(room)}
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

export default AdminRooms;
