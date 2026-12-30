
package com.hotel.auth.controller;

import com.hotel.auth.dto.AuthResponse;
import com.hotel.auth.dto.LoginRequest;
import com.hotel.auth.dto.LoginResponse;
import com.hotel.auth.dto.ProfileResponse;
import com.hotel.auth.dto.RegisterRequest;

import com.hotel.auth.entity.User;

import com.hotel.auth.service.AuthService;
import com.hotel.auth.service.JwtService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtService jwtService;

    public AuthController(
            AuthService authService,
            JwtService jwtService) {

        this.authService = authService;
        this.jwtService = jwtService;
    }

    // USER REGISTRATION
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> registerUser(
            @Valid @RequestBody RegisterRequest request) {

        User savedUser = authService.registerUser(request);

        AuthResponse response = new AuthResponse(
                "User registered successfully",
                savedUser.getId(),
                savedUser.getFullName(),
                savedUser.getEmail(),
                savedUser.getRole()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // USER LOGIN WITH JWT
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> loginUser(
            @Valid @RequestBody LoginRequest request) {

        // Verify email and password
        User loggedInUser = authService.loginUser(request);

        // Generate JWT token
        String token = jwtService.generateToken(loggedInUser);

        // Prepare login response
        LoginResponse response = new LoginResponse(
                "Login successful",
                token,
                "Bearer",
                loggedInUser.getId(),
                loggedInUser.getFullName(),
                loggedInUser.getEmail(),
                loggedInUser.getRole()
        );

        return ResponseEntity.ok(response);
    }

    // GET AUTHENTICATED USER PROFILE
    @GetMapping("/profile")
    public ResponseEntity<ProfileResponse> getUserProfile(
            Authentication authentication) {

        ProfileResponse response = new ProfileResponse(
                "Profile retrieved successfully",
                authentication.getName(),
                authentication.getAuthorities()
                        .stream()
                        .findFirst()
                        .map(authority -> authority.getAuthority())
                        .orElse("UNKNOWN")
        );

        return ResponseEntity.ok(response);
    }
}
