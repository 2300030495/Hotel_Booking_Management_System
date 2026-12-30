
package com.hotel.booking.service;

import com.hotel.booking.client.RoomClient;
import com.hotel.booking.client.RoomClient.RoomResponse;
import com.hotel.booking.dto.BookingRequest;
import com.hotel.booking.dto.BookingResponse;
import com.hotel.booking.entity.Booking;
import com.hotel.booking.entity.BookingStatus;
import com.hotel.booking.repository.BookingRepository;

import jakarta.transaction.Transactional;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Comparator;
import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomClient roomClient;

    public BookingService(
            BookingRepository bookingRepository,
            RoomClient roomClient) {
        this.bookingRepository = bookingRepository;
        this.roomClient = roomClient;
    }

    // Create a new booking.
    @Transactional
    public BookingResponse createBooking(
            BookingRequest request,
            Long customerId) {

        validateBookingDates(
                request.getCheckInDate(),
                request.getCheckOutDate()
        );

        if (customerId == null || customerId <= 0) {
            throw new IllegalArgumentException("Invalid customer ID");
        }

        RoomResponse room = roomClient.getRoomById(request.getRoomId());

        if (!Boolean.TRUE.equals(room.active())) {
            throw new IllegalArgumentException("This room is not active");
        }

        if (!"AVAILABLE".equalsIgnoreCase(room.status())) {
            throw new IllegalArgumentException(
                    "This room is not currently available"
            );
        }

        if (!room.hotelId().equals(request.getHotelId())) {
            throw new IllegalArgumentException(
                    "The selected room does not belong to this hotel"
            );
        }

        if (request.getNumberOfGuests() > room.capacity()) {
            throw new IllegalArgumentException(
                    "Guest count exceeds room capacity"
            );
        }

        List<BookingStatus> blockingStatuses = List.of(
                BookingStatus.PENDING,
                BookingStatus.CONFIRMED,
                BookingStatus.CHECKED_IN
        );

        boolean alreadyBooked =
                bookingRepository.existsOverlappingBooking(
                        request.getRoomId(),
                        request.getCheckInDate(),
                        request.getCheckOutDate(),
                        blockingStatuses
                );

        // Return HTTP 409 Conflict if the room is already booked.
        if (alreadyBooked) {
            throw new IllegalStateException(
                    "This room is already booked for the selected dates"
            );
        }

        long numberOfNights = ChronoUnit.DAYS.between(
                request.getCheckInDate(),
                request.getCheckOutDate()
        );

        BigDecimal pricePerNight = room.pricePerNight();

        BigDecimal totalAmount = pricePerNight.multiply(
                BigDecimal.valueOf(numberOfNights)
        );

        Booking booking = new Booking();

        booking.setCustomerId(customerId);
        booking.setHotelId(request.getHotelId());
        booking.setRoomId(request.getRoomId());
        booking.setCheckInDate(request.getCheckInDate());
        booking.setCheckOutDate(request.getCheckOutDate());
        booking.setNumberOfGuests(request.getNumberOfGuests());
        booking.setPricePerNight(pricePerNight);
        booking.setTotalAmount(totalAmount);
        booking.setStatus(BookingStatus.PENDING);

        Booking savedBooking = bookingRepository.save(booking);

        return convertToResponse(savedBooking);
    }

    // Get all bookings belonging to a customer.
    public List<BookingResponse> getCustomerBookings(Long customerId) {

        return bookingRepository
                .findByCustomerIdOrderByCreatedAtDesc(customerId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get all bookings for Admin.
    public List<BookingResponse> getAllBookings() {

        return bookingRepository.findAll()
                .stream()
                .sorted(
                        Comparator.comparing(
                                Booking::getCreatedAt,
                                Comparator.nullsLast(Comparator.reverseOrder())
                        )
                )
                .map(this::convertToResponse)
                .toList();
    }

    // Get bookings filtered by status for Admin.
    public List<BookingResponse> getBookingsByStatus(
            BookingStatus status) {

        if (status == null) {
            throw new IllegalArgumentException(
                    "Booking status is required"
            );
        }

        return bookingRepository.findByStatus(status)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Confirm a pending booking for Admin.
    @Transactional
    public BookingResponse confirmBooking(String reference) {

        Booking booking = bookingRepository
                .findByBookingReference(reference)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Booking not found: " + reference
                ));

        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new IllegalStateException(
                    "Only pending bookings can be confirmed"
            );
        }

        booking.setStatus(BookingStatus.CONFIRMED);

        Booking confirmedBooking = bookingRepository.save(booking);

        return convertToResponse(confirmedBooking);
    }

    // Cancel a booking by Admin.
    @Transactional
    public BookingResponse adminCancelBooking(String reference) {

        Booking booking = bookingRepository
                .findByBookingReference(reference)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Booking not found: " + reference
                ));

        if (booking.getStatus() != BookingStatus.PENDING
                && booking.getStatus() != BookingStatus.CONFIRMED) {
            throw new IllegalStateException(
                    "Only pending or confirmed bookings can be cancelled"
            );
        }

        booking.setStatus(BookingStatus.CANCELLED);

        Booking cancelledBooking = bookingRepository.save(booking);

        return convertToResponse(cancelledBooking);
    }

    // Get booking details using booking reference.
    public BookingResponse getBookingByReference(String reference) {

        Booking booking = bookingRepository
                .findByBookingReference(reference)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Booking not found: " + reference
                ));

        return convertToResponse(booking);
    }

    // Cancel a booking belonging to the logged-in customer.
    @Transactional
    public BookingResponse cancelBooking(
            String reference,
            Long customerId) {

        if (customerId == null || customerId <= 0) {
            throw new IllegalArgumentException("Invalid customer ID");
        }

        Booking booking = bookingRepository
                .findByBookingReference(reference)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Booking not found: " + reference
                ));

        if (!booking.getCustomerId().equals(customerId)) {
            throw new IllegalArgumentException(
                    "You are not authorized to cancel this booking"
            );
        }

        if (booking.getStatus() != BookingStatus.PENDING
                && booking.getStatus() != BookingStatus.CONFIRMED) {
            throw new IllegalStateException(
                    "Only pending or confirmed bookings can be cancelled"
            );
        }

        booking.setStatus(BookingStatus.CANCELLED);

        Booking cancelledBooking = bookingRepository.save(booking);

        return convertToResponse(cancelledBooking);
    }

    // Validate booking dates.
    private void validateBookingDates(
            LocalDate checkInDate,
            LocalDate checkOutDate) {

        if (checkInDate == null || checkOutDate == null) {
            throw new IllegalArgumentException(
                    "Check-in and check-out dates are required"
            );
        }

        if (!checkInDate.isAfter(LocalDate.now())) {
            throw new IllegalArgumentException(
                    "Check-in date must be in the future"
            );
        }

        if (!checkOutDate.isAfter(checkInDate)) {
            throw new IllegalArgumentException(
                    "Check-out date must be after check-in date"
            );
        }
    }

    // Convert Booking entity into BookingResponse DTO.
    private BookingResponse convertToResponse(Booking booking) {

        BookingResponse response = new BookingResponse();

        response.setId(booking.getId());
        response.setBookingReference(booking.getBookingReference());
        response.setCustomerId(booking.getCustomerId());
        response.setHotelId(booking.getHotelId());
        response.setRoomId(booking.getRoomId());
        response.setCheckInDate(booking.getCheckInDate());
        response.setCheckOutDate(booking.getCheckOutDate());
        response.setNumberOfGuests(booking.getNumberOfGuests());
        response.setPricePerNight(booking.getPricePerNight());
        response.setTotalAmount(booking.getTotalAmount());
        response.setStatus(booking.getStatus());
        response.setCreatedAt(booking.getCreatedAt());

        return response;
    }
}
