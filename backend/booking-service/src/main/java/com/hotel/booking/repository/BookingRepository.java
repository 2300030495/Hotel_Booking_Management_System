
package com.hotel.booking.repository;

import com.hotel.booking.entity.Booking;
import com.hotel.booking.entity.BookingStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    // Find a booking using its unique reference.
    Optional<Booking> findByBookingReference(String bookingReference);

    // Get all bookings belonging to a customer.
    List<Booking> findByCustomerIdOrderByCreatedAtDesc(Long customerId);

    // Get bookings for a particular room.
    List<Booking> findByRoomId(Long roomId);

    // Get bookings by status.
    List<Booking> findByStatus(BookingStatus status);

    // Check overlapping reservations for a room.
    @Query("""
        SELECT COUNT(b) > 0
        FROM Booking b
        WHERE b.roomId = :roomId
        AND b.status IN :statuses
        AND b.checkInDate < :checkOutDate
        AND b.checkOutDate > :checkInDate
    """)
    boolean existsOverlappingBooking(
        @Param("roomId") Long roomId,
        @Param("checkInDate") LocalDate checkInDate,
        @Param("checkOutDate") LocalDate checkOutDate,
        @Param("statuses") List<BookingStatus> statuses
    );

    // Find bookings for a customer by status.
    List<Booking> findByCustomerIdAndStatus(
        Long customerId,
        BookingStatus status
    );
}
