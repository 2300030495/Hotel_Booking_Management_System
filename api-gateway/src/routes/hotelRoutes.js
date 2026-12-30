
const express = require("express");

const {
    createProxyMiddleware,
    fixRequestBody
} = require("http-proxy-middleware");

const serviceUrls = require("../config/serviceUrls");

const router = express.Router();

// Forward hotel requests to HotelService
router.use(
    "/",
    createProxyMiddleware({
        target: serviceUrls.hotelService,
        changeOrigin: true,

        pathRewrite: (path) => {
            return `/api/hotels${path === "/" ? "" : path}`;
        },

        on: {
            proxyReq: fixRequestBody,

            error: (err, req, res) => {
                console.error("HotelService Proxy Error:", err.message);

                if (!res.headersSent) {
                    res.status(502).json({
                        success: false,
                        message: "HotelService is currently unavailable"
                    });
                }
            }
        }
    })
);

module.exports = router;
