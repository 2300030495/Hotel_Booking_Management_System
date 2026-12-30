
const express = require("express");
const {
    createProxyMiddleware,
    fixRequestBody
} = require("http-proxy-middleware");

const serviceUrls = require("../config/serviceUrls");

const router = express.Router();

router.use(
    "/",
    createProxyMiddleware({
        target: serviceUrls.bookingService,
        changeOrigin: true,

        pathRewrite: (path) => {
            return `/api/bookings${path === "/" ? "" : path}`;
        },

        on: {
            proxyReq: fixRequestBody,

            error: (err, req, res) => {
                console.error("BookingService Proxy Error:", err.message);

                if (!res.headersSent) {
                    res.status(502).json({
                        success: false,
                        message: "BookingService is currently unavailable"
                    });
                }
            }
        }
    })
);

module.exports = router;
