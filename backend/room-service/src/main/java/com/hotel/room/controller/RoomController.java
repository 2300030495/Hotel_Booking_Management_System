
package com.hotel.room.controller;

import com.hotel.room.entity.Room;
import com.hotel.room.entity.RoomStatus;
import com.hotel.room.service.RoomService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rooms")
public class RoomController {

    private final RoomService roomService;

    public RoomController(RoomService roomService) {
        this.roomService = roomService;
    }

    // Create a new room
    @PostMapping
    public ResponseEntity<Room> createRoom(
            @Valid @RequestBody Room room) {

        Room createdRoom = roomService.createRoom(room);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdRoom);
    }

    // Get all active and available rooms
    @GetMapping
    public ResponseEntity<List<Room>> getAllRooms() {

        List<Room> rooms = roomService.getAllRooms();

        return ResponseEntity.ok(rooms);
    }

    // Get room by ID
    @GetMapping("/{id}")
    public ResponseEntity<Room> getRoomById(
            @PathVariable Long id) {

        Room room = roomService.getRoomById(id);

        return ResponseEntity.ok(room);
    }

    // Get all active rooms belonging to a hotel
    @GetMapping("/hotel/{hotelId}")
    public ResponseEntity<List<Room>> getRoomsByHotel(
            @PathVariable Long hotelId) {

        List<Room> rooms = roomService.getRoomsByHotel(hotelId);

        return ResponseEntity.ok(rooms);
    }

    // Get available rooms belonging to a hotel
    @GetMapping("/hotel/{hotelId}/available")
    public ResponseEntity<List<Room>> getAvailableRoomsByHotel(
            @PathVariable Long hotelId) {

        List<Room> rooms =
                roomService.getAvailableRoomsByHotel(hotelId);

        return ResponseEntity.ok(rooms);
    }

    // Update room details
    @PutMapping("/{id}")
    public ResponseEntity<Room> updateRoom(
            @PathVariable Long id,
            @Valid @RequestBody Room room) {

        Room updatedRoom = roomService.updateRoom(id, room);

        return ResponseEntity.ok(updatedRoom);
    }

    // Update room status
    @PatchMapping("/{id}/status")
    public ResponseEntity<Room> updateRoomStatus(
            @PathVariable Long id,
            @RequestParam RoomStatus status) {

        Room updatedRoom =
                roomService.updateRoomStatus(id, status);

        return ResponseEntity.ok(updatedRoom);
    }

    // Soft delete a room
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRoom(
            @PathVariable Long id) {

        roomService.deleteRoom(id);

        return ResponseEntity.noContent().build();
    }
}
