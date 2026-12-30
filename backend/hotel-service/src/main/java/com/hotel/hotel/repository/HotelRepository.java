
package com.hotel.hotel.repository;

import com.hotel.hotel.entity.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface HotelRepository extends JpaRepository<Hotel, Long> {

    List<Hotel> findByCityIgnoreCase(String city);

    List<Hotel> findByActiveTrue();

    List<Hotel> findByCityIgnoreCaseAndActiveTrue(String city);

    boolean existsByNameIgnoreCaseAndCityIgnoreCase(
            String name,
            String city
    );
}
