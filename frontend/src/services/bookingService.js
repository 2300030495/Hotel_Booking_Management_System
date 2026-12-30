
import api from "./api";

const bookingService = {
    // Create a booking
    createBooking: async (bookingData) => {
        const response = await api.post("/api/bookings", bookingData);
        return response.data;
    },

    // Get logged-in customer's bookings
    getMyBookings: async () => {
        const response = await api.get("/api/bookings/my-bookings");
        return response.data;
    },

    // Get booking by reference
    getBookingByReference: async (reference) => {
        const response = await api.get(
            `/api/bookings/reference/${reference}`
        );
        return response.data;
    },

    // Cancel customer's booking
    cancelBooking: async (reference) => {
        const response = await api.patch(
            `/api/bookings/reference/${reference}/cancel`
        );
        return response.data;
    },

    // Admin: Get all bookings
    getAllBookings: async () => {
        const response = await api.get("/api/bookings/admin/all");
        return response.data;
    },

    // Admin: Get bookings by status
    getBookingsByStatus: async (status) => {
        const response = await api.get(
            `/api/bookings/admin/status/${status}`
        );
        return response.data;
    },

    // Admin: Confirm booking
    confirmBooking: async (reference) => {
        const response = await api.patch(
            `/api/bookings/admin/${reference}/confirm`
        );
        return response.data;
    },

    // Admin: Cancel booking
    adminCancelBooking: async (reference) => {
        const response = await api.patch(
            `/api/bookings/admin/${reference}/cancel`
        );
        return response.data;
    },
};

export default bookingService;
