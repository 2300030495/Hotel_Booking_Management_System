
package com.hotel.room.service;

import com.hotel.room.client.HotelClient;
import com.hotel.room.entity.Room;
import com.hotel.room.entity.RoomStatus;
import com.hotel.room.repository.RoomRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class RoomService {

    private final RoomRepository roomRepository;
    private final HotelClient hotelClient;

    public RoomService(
            RoomRepository roomRepository,
            HotelClient hotelClient
    ) {
        this.roomRepository = roomRepository;
        this.hotelClient = hotelClient;
    }

    // Create a new room
    public Room createRoom(Room room) {

        if (room.getHotelId() == null || room.getHotelId() <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Valid hotel ID is required"
            );
        }

        // Validate hotel with HotelService
        validateHotel(room.getHotelId());

        if (room.getRoomNumber() == null ||
                room.getRoomNumber().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Room number is required"
            );
        }

        room.setRoomNumber(room.getRoomNumber().trim());

        boolean exists = roomRepository.existsByHotelIdAndRoomNumberIgnoreCase(
                room.getHotelId(),
                room.getRoomNumber()
        );

        if (exists) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Room number already exists in this hotel"
            );
        }

        if (room.getStatus() == null) {
            room.setStatus(RoomStatus.AVAILABLE);
        }

        room.setActive(true);

        return roomRepository.save(room);
    }

    // Get all active available rooms
    @Transactional(readOnly = true)
    public List<Room> getAllRooms() {
        return roomRepository.findByStatusAndActiveTrue(
                RoomStatus.AVAILABLE
        );
    }

    // Get room by ID
    @Transactional(readOnly = true)
    public Room getRoomById(Long id) {

        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Room not found with ID: " + id
                ));

        if (!Boolean.TRUE.equals(room.getActive())) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Room is inactive"
            );
        }

        return room;
    }

    // Get all active rooms belonging to a hotel
    @Transactional(readOnly = true)
    public List<Room> getRoomsByHotel(Long hotelId) {
        return roomRepository.findByHotelIdAndActiveTrue(hotelId);
    }

    // Get available rooms belonging to a hotel
    @Transactional(readOnly = true)
    public List<Room> getAvailableRoomsByHotel(Long hotelId) {
        return roomRepository.findByHotelIdAndStatusAndActiveTrue(
                hotelId,
                RoomStatus.AVAILABLE
        );
    }

    // Update room details
    public Room updateRoom(Long id, Room updatedRoom) {

        Room existingRoom = getRoomById(id);

        if (updatedRoom.getHotelId() == null ||
                updatedRoom.getHotelId() <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Valid hotel ID is required"
            );
        }

        // Validate the destination hotel with HotelService
        validateHotel(updatedRoom.getHotelId());

        if (updatedRoom.getRoomNumber() == null ||
                updatedRoom.getRoomNumber().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Room number is required"
            );
        }

        String newRoomNumber = updatedRoom.getRoomNumber().trim();

        boolean duplicate = roomRepository
                .existsByHotelIdAndRoomNumberIgnoreCase(
                        updatedRoom.getHotelId(),
                        newRoomNumber
                );

        boolean sameRoom = existingRoom.getHotelId()
                .equals(updatedRoom.getHotelId())
                && existingRoom.getRoomNumber()
                .equalsIgnoreCase(newRoomNumber);

        if (duplicate && !sameRoom) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Room number already exists in this hotel"
            );
        }

        existingRoom.setHotelId(updatedRoom.getHotelId());
        existingRoom.setRoomNumber(newRoomNumber);
        existingRoom.setRoomType(updatedRoom.getRoomType());
        existingRoom.setPricePerNight(updatedRoom.getPricePerNight());
        existingRoom.setCapacity(updatedRoom.getCapacity());

        if (updatedRoom.getStatus() != null) {
            existingRoom.setStatus(updatedRoom.getStatus());
        }

        return roomRepository.save(existingRoom);
    }

    // Update room status
    public Room updateRoomStatus(Long id, RoomStatus status) {

        if (status == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Room status is required"
            );
        }

        Room room = getRoomById(id);
        room.setStatus(status);

        return roomRepository.save(room);
    }

    // Soft delete a room
    public void deleteRoom(Long id) {

        Room room = getRoomById(id);

        room.setActive(false);
        room.setStatus(RoomStatus.INACTIVE);

        roomRepository.save(room);
    }

    // Validate hotel existence and active status
    private void validateHotel(Long hotelId) {

        try {
            hotelClient.validateHotel(hotelId);

        } catch (IllegalArgumentException ex) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    ex.getMessage()
            );

        } catch (IllegalStateException ex) {

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    ex.getMessage()
            );
        }
    }
}
