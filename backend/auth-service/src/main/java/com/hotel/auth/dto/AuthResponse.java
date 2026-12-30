
package com.hotel.auth.dto;

public record AuthResponse(
        String message,
        Long userId,
        String fullName,
        String email,
        String role
) {
}
