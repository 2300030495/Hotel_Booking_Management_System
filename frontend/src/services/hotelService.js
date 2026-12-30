
import api from "./api";

const hotelService = {
    // Get all hotels
    getAllHotels: async () => {
        const response = await api.get("/api/hotels");
        return response.data;
    },

    // Get hotel by ID
    getHotelById: async (hotelId) => {
        const response = await api.get(`/api/hotels/${hotelId}`);
        return response.data;
    },

    // Search hotels by city
    searchHotels: async (city) => {
        const response = await api.get("/api/hotels/search", {
            params: { city },
        });
        return response.data;
    },

    // Get active hotels
    getActiveHotels: async () => {
        const response = await api.get("/api/hotels/active");
        return response.data;
    },

    // Admin: Create hotel
    createHotel: async (hotelData) => {
        const response = await api.post("/api/hotels", hotelData);
        return response.data;
    },

    // Admin: Update hotel
    updateHotel: async (hotelId, hotelData) => {
        const response = await api.put(
            `/api/hotels/${hotelId}`,
            hotelData
        );
        return response.data;
    },

    // Admin: Delete hotel
    deleteHotel: async (hotelId) => {
        const response = await api.delete(`/api/hotels/${hotelId}`);
        return response.data;
    },
};

export default hotelService;
