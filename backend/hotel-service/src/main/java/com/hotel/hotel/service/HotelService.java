
package com.hotel.hotel.service;

import com.hotel.hotel.entity.Hotel;
import com.hotel.hotel.repository.HotelRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class HotelService {

    private final HotelRepository hotelRepository;

    public HotelService(HotelRepository hotelRepository) {
        this.hotelRepository = hotelRepository;
    }

    // CREATE HOTEL
    public Hotel createHotel(Hotel hotel) {

        boolean alreadyExists =
                hotelRepository.existsByNameIgnoreCaseAndCityIgnoreCase(
                        hotel.getName().trim(),
                        hotel.getCity().trim()
                );

        if (alreadyExists) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Hotel with this name already exists in this city"
            );
        }

        hotel.setName(hotel.getName().trim());
        hotel.setCity(hotel.getCity().trim());
        hotel.setCountry(hotel.getCountry().trim());
        hotel.setAddress(hotel.getAddress().trim());

        return hotelRepository.save(hotel);
    }

    // GET ALL HOTELS
    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    // GET HOTEL BY ID
    public Hotel getHotelById(Long id) {
        return hotelRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Hotel not found with ID: " + id
                ));
    }

    // GET HOTELS BY CITY
    public List<Hotel> getHotelsByCity(String city) {

        return hotelRepository.findByCityIgnoreCase(city.trim());
    }

    // GET ACTIVE HOTELS
    public List<Hotel> getActiveHotels() {
        return hotelRepository.findByActiveTrue();
    }

    // UPDATE HOTEL
    public Hotel updateHotel(Long id, Hotel updatedHotel) {

        Hotel existingHotel = getHotelById(id);

        existingHotel.setName(updatedHotel.getName().trim());
        existingHotel.setCity(updatedHotel.getCity().trim());
        existingHotel.setCountry(updatedHotel.getCountry().trim());
        existingHotel.setAddress(updatedHotel.getAddress().trim());
        existingHotel.setDescription(updatedHotel.getDescription());
        existingHotel.setRating(updatedHotel.getRating());

        return hotelRepository.save(existingHotel);
    }

    // DELETE HOTEL
    public void deleteHotel(Long id) {

        Hotel hotel = getHotelById(id);

        hotelRepository.delete(hotel);
    }
}
