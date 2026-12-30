
package com.hotel.hotel.controller;

import com.hotel.hotel.entity.Hotel;
import com.hotel.hotel.service.HotelService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hotels")
public class HotelController {

    private final HotelService hotelService;

    public HotelController(HotelService hotelService) {
        this.hotelService = hotelService;
    }

    // CREATE HOTEL
    @PostMapping
    public ResponseEntity<Hotel> createHotel(
            @Valid @RequestBody Hotel hotel) {

        Hotel savedHotel = hotelService.createHotel(hotel);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedHotel);
    }

    // GET ALL HOTELS
    @GetMapping
    public ResponseEntity<List<Hotel>> getAllHotels() {

        return ResponseEntity.ok(
                hotelService.getAllHotels()
        );
    }

    // GET HOTEL BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Hotel> getHotelById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                hotelService.getHotelById(id)
        );
    }

    // SEARCH HOTELS BY CITY
    @GetMapping("/search")
    public ResponseEntity<List<Hotel>> getHotelsByCity(
            @RequestParam String city) {

        return ResponseEntity.ok(
                hotelService.getHotelsByCity(city)
        );
    }

    // GET ACTIVE HOTELS
    @GetMapping("/active")
    public ResponseEntity<List<Hotel>> getActiveHotels() {

        return ResponseEntity.ok(
                hotelService.getActiveHotels()
        );
    }

    // UPDATE HOTEL
    @PutMapping("/{id}")
    public ResponseEntity<Hotel> updateHotel(
            @PathVariable Long id,
            @Valid @RequestBody Hotel hotel) {

        return ResponseEntity.ok(
                hotelService.updateHotel(id, hotel)
        );
    }

    // DELETE HOTEL
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteHotel(
            @PathVariable Long id) {

        hotelService.deleteHotel(id);

        return ResponseEntity.ok(
                "Hotel deleted successfully"
        );
    }
}
