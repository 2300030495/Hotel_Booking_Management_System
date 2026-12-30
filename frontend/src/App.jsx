
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";

// Public pages
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Customer pages
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import Hotels from "./pages/customer/Hotels";
import Rooms from "./pages/customer/Rooms";
import BookingForm from "./pages/customer/BookingForm";
import MyBookings from "./pages/customer/MyBookings";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminHotels from "./pages/admin/AdminHotels";
import AdminRooms from "./pages/admin/AdminRooms";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    {/* Public routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Customer-only routes */}
                    <Route element={<ProtectedRoute allowedRoles={["CUSTOMER"]} />}>
                        <Route
                            path="/customer/dashboard"
                            element={<CustomerDashboard />}
                        />
                        <Route
                            path="/customer/hotels"
                            element={<Hotels />}
                        />
                        <Route
                            path="/customer/hotels/:hotelId/rooms"
                            element={<Rooms />}
                        />
                        <Route
                            path="/customer/book/:roomId"
                            element={<BookingForm />}
                        />
                        <Route
                            path="/customer/bookings"
                            element={<MyBookings />}
                        />
                    </Route>

                    {/* Admin-only routes */}
                    <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
                        <Route
                            path="/admin/dashboard"
                            element={<AdminDashboard />}
                        />
                        <Route
                            path="/admin/hotels"
                            element={<AdminHotels />}
                        />
                        <Route
                            path="/admin/bookings"
                            element={<AdminBookings />}
                        />
                        <Route
                            path="/admin/rooms"
                            element={<AdminRooms />}
                        />
                    </Route>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
