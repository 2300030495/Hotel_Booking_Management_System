
const express = require("express");

const {
    createProxyMiddleware,
    fixRequestBody
} = require("http-proxy-middleware");

const serviceUrls = require("../config/serviceUrls");

const router = express.Router();

// Forward room requests to RoomService
router.use(
    "/",
    createProxyMiddleware({
        target: serviceUrls.roomService,
        changeOrigin: true,

        pathRewrite: (path) => {
            return `/api/rooms${path === "/" ? "" : path}`;
        },

        on: {
            proxyReq: fixRequestBody,

            error: (err, req, res) => {
                console.error("RoomService Proxy Error:", err.message);

                if (!res.headersSent) {
                    res.status(502).json({
                        success: false,
                        message: "RoomService is currently unavailable"
                    });
                }
            }
        }
    })
);

module.exports = router;
