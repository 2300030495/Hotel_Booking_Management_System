
package com.hotel.booking.controller;

import com.hotel.booking.dto.BookingRequest;
import com.hotel.booking.dto.BookingResponse;
import com.hotel.booking.entity.BookingStatus;
import com.hotel.booking.service.BookingService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    // Create a new booking.
    @PostMapping
    public ResponseEntity<BookingResponse> createBooking(
            @Valid @RequestBody BookingRequest request,
            HttpServletRequest httpRequest) {

        Long customerId = (Long) httpRequest.getAttribute("userId");

        BookingResponse response =
                bookingService.createBooking(request, customerId);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Get all bookings belonging to the logged-in customer.
    @GetMapping("/my-bookings")
    public ResponseEntity<List<BookingResponse>> getMyBookings(
            HttpServletRequest httpRequest) {

        Long customerId = (Long) httpRequest.getAttribute("userId");

        List<BookingResponse> bookings =
                bookingService.getCustomerBookings(customerId);

        return ResponseEntity.ok(bookings);
    }

    // Get booking details using booking reference.
    @GetMapping("/reference/{reference}")
    public ResponseEntity<BookingResponse> getBookingByReference(
            @PathVariable String reference,
            HttpServletRequest httpRequest) {

        Long customerId = (Long) httpRequest.getAttribute("userId");

        BookingResponse booking =
                bookingService.getBookingByReference(reference);

        boolean isAdmin = httpRequest.isUserInRole("ADMIN");

        if (!isAdmin && !booking.getCustomerId().equals(customerId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(booking);
    }

    // Cancel a booking belonging to the logged-in customer.
    @PatchMapping("/reference/{reference}/cancel")
    public ResponseEntity<BookingResponse> cancelBooking(
            @PathVariable String reference,
            HttpServletRequest httpRequest) {

        Long customerId = (Long) httpRequest.getAttribute("userId");

        BookingResponse response =
                bookingService.cancelBooking(reference, customerId);

        return ResponseEntity.ok(response);
    }

    // ADMIN: View all bookings.
    @GetMapping("/admin/all")
    public ResponseEntity<List<BookingResponse>> getAllBookings() {

        return ResponseEntity.ok(
                bookingService.getAllBookings()
        );
    }

    // ADMIN: View bookings by status.
    @GetMapping("/admin/status/{status}")
    public ResponseEntity<List<BookingResponse>> getBookingsByStatus(
            @PathVariable BookingStatus status) {

        return ResponseEntity.ok(
                bookingService.getBookingsByStatus(status)
        );
    }

        // ADMIN: Confirm a pending booking.
    @PatchMapping("/admin/{reference}/confirm")
    public ResponseEntity<BookingResponse> confirmBooking(
            @PathVariable String reference) {

        return ResponseEntity.ok(
                bookingService.confirmBooking(reference)
        );
    }

    // ADMIN: Cancel a pending or confirmed booking.
    @PatchMapping("/admin/{reference}/cancel")
    public ResponseEntity<BookingResponse> adminCancelBooking(
            @PathVariable String reference) {

        return ResponseEntity.ok(
                bookingService.adminCancelBooking(reference)
        );
    }
}

