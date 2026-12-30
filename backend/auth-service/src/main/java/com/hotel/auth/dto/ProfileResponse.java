
package com.hotel.auth.dto;

public record ProfileResponse(
        String message,
        String email,
        String role
) {
}
