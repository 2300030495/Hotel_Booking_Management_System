
package com.hotel.room.client;

import org.springframework.http.client.JdkClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.HttpClientErrorException;

import java.net.http.HttpClient;
import java.time.Duration;

@Component
public class HotelClient {

    private final RestClient restClient;

    public HotelClient() {

        HttpClient httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build();

        JdkClientHttpRequestFactory requestFactory =
                new JdkClientHttpRequestFactory(httpClient);

        requestFactory.setReadTimeout(Duration.ofSeconds(5));

        this.restClient = RestClient.builder()
                .baseUrl("http://localhost:8082")
                .requestFactory(requestFactory)
                .build();
    }

    public void validateHotel(Long hotelId) {

        try {

            HotelResponse hotel = restClient.get()
                    .uri("/api/hotels/{id}", hotelId)
                    .retrieve()
                    .body(HotelResponse.class);

            if (hotel == null || !hotel.active()) {
                throw new IllegalArgumentException(
                        "Hotel does not exist or is inactive: " + hotelId
                );
            }

        } catch (HttpClientErrorException.NotFound ex) {

            throw new IllegalArgumentException(
                    "Hotel not found with ID: " + hotelId
            );

        } catch (HttpClientErrorException ex) {

            throw new IllegalStateException(
                    "HotelService rejected the validation request."
            );

        } catch (RestClientException ex) {

            throw new IllegalStateException(
                    "Unable to communicate with HotelService."
            );
        }
    }

    public record HotelResponse(
            Long id,
            String name,
            String city,
            String country,
            boolean active
    ) {
    }
}
