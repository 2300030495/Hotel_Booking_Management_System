
package com.hotel.booking.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

@Component
public class RoomClient {

    private final RestClient restClient;

    public RoomClient(
            @Value("${services.room-service.url:http://localhost:8083}")
            String roomServiceUrl) {

        this.restClient = RestClient.builder()
                .baseUrl(roomServiceUrl)
                .build();
    }

    public RoomResponse getRoomById(Long roomId) {

        if (roomId == null || roomId <= 0) {
            throw new IllegalArgumentException("Invalid room ID");
        }

        try {

            RoomResponse room = restClient.get()
                    .uri("/api/rooms/{id}", roomId)
                    .retrieve()
                    .onStatus(
                        HttpStatusCode::is4xxClientError,
                        (request, response) -> {
                            if (response.getStatusCode().value() == 404) {
                                throw new IllegalArgumentException(
                                    "Room not found with ID: " + roomId
                                );
                            }

                            throw new IllegalStateException(
                                "RoomService rejected the request with status: "
                                + response.getStatusCode()
                            );
                        }
                    )
                    .body(RoomResponse.class);

            if (room == null) {
                throw new IllegalStateException(
                    "RoomService returned an empty response"
                );
            }

            return room;

        } catch (IllegalArgumentException | IllegalStateException exception) {
            throw exception;

        } catch (RestClientException exception) {
            throw new IllegalStateException(
                "Unable to communicate with RoomService",
                exception
            );
        }
    }

    public record RoomResponse(
        Long id,
        Long hotelId,
        String roomNumber,
        String roomType,
        java.math.BigDecimal pricePerNight,
        Integer capacity,
        String status,
        Boolean active
    ) {}
}
