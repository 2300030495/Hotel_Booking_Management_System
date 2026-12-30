
package com.hotel.auth.dto;

public record LoginResponse(
        String message,
        String token,
        String tokenType,
        Long userId,
        String fullName,
        String email,
        String role
) {
}
