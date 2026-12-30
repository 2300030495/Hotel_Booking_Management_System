
require("dotenv").config();

const serviceUrls = {
    authService: process.env.AUTH_SERVICE_URL,
    hotelService: process.env.HOTEL_SERVICE_URL,
    roomService: process.env.ROOM_SERVICE_URL,
    bookingService: process.env.BOOKING_SERVICE_URL
};

module.exports = serviceUrls;
