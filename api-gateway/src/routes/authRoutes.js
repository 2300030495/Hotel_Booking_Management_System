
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
        target: serviceUrls.authService,
        changeOrigin: true,

        pathRewrite: (path) => {
            return `/api/auth${path === "/" ? "" : path}`;
        },

        on: {
            proxyReq: fixRequestBody,

            error: (err, req, res) => {
                console.error("AuthService Proxy Error:", err.message);

                if (!res.headersSent) {
                    res.status(502).json({
                        success: false,
                        message: "AuthService is currently unavailable"
                    });
                }
            }
        }
    })
);

module.exports = router;
