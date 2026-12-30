
import api from "./api";

const roomService = {
    getAllRooms: async () => {
        const response = await api.get("/api/rooms");
        return response.data;
    },

    getRoomById: async (roomId) => {
        const response = await api.get(`/api/rooms/${roomId}`);
        return response.data;
    },

    getRoomsByHotel: async (hotelId) => {
        const response = await api.get(`/api/rooms/hotel/${hotelId}`);
        return response.data;
    },

    getAvailableRooms: async (hotelId) => {
        const response = await api.get(`/api/rooms/hotel/${hotelId}/available`);
        return response.data;
    },

    createRoom: async (roomData) => {
        const response = await api.post("/api/rooms", roomData);
        return response.data;
    },

    updateRoom: async (roomId, roomData) => {
        const response = await api.put(`/api/rooms/${roomId}`, roomData);
        return response.data;
    },

    updateRoomStatus: async (roomId, status) => {
        const response = await api.patch(
            `/api/rooms/${roomId}/status`,
            null,
            { params: { status } }
        );
        return response.data;
    },

    deleteRoom: async (roomId) => {
        const response = await api.delete(`/api/rooms/${roomId}`);
        return response.data;
    },
};

export default roomService;
