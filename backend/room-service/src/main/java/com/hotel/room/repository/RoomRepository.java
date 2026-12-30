
package com.hotel.room.repository;

import com.hotel.room.entity.Room;
import com.hotel.room.entity.RoomStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {

    // Find all rooms belonging to a hotel
    List<Room> findByHotelId(Long hotelId);

    // Find active rooms belonging to a hotel
    List<Room> findByHotelIdAndActiveTrue(Long hotelId);

    // Find rooms by hotel and status
    List<Room> findByHotelIdAndStatus(
            Long hotelId,
            RoomStatus status
    );

    // Find active rooms by status
    List<Room> findByStatusAndActiveTrue(RoomStatus status);

    // Find available rooms in a particular hotel
    List<Room> findByHotelIdAndStatusAndActiveTrue(
            Long hotelId,
            RoomStatus status
    );

    // Check duplicate room numbers within a hotel
    boolean existsByHotelIdAndRoomNumberIgnoreCase(
            Long hotelId,
            String roomNumber
    );

    // Find a room using hotel ID and room number
    List<Room> findByHotelIdAndRoomNumberIgnoreCase(
            Long hotelId,
            String roomNumber
    );
}
