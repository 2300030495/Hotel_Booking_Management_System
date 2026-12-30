

package com.hotel.auth.service;

import com.hotel.auth.entity.User;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {

    @Value("${jwt.secret}")
    private String secret;

    @Value("${jwt.expiration}")
    private long expiration;

    // Generate the signing key from the Base64 secret
    private SecretKey getSigningKey() {

        byte[] keyBytes = Decoders.BASE64.decode(secret);

        return Keys.hmacShaKeyFor(keyBytes);
    }

    // Generate JWT token for a registered user
    public String generateToken(User user) {

        Date currentDate = new Date();

        Date expirationDate = new Date(
                currentDate.getTime() + expiration
        );

        return Jwts.builder()
                .subject(user.getEmail())
                .claim("userId", user.getId())
                .claim("role", user.getRole())
                .issuedAt(currentDate)
                .expiration(expirationDate)
                .signWith(getSigningKey())
                .compact();
    }

    // Extract all claims from JWT token
    public Claims extractAllClaims(String token) {

        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    // Extract email from JWT token
    public String extractEmail(String token) {

        return extractAllClaims(token).getSubject();
    }

    // Extract user ID from JWT token
    public Long extractUserId(String token) {

        return extractAllClaims(token).get("userId", Long.class);
    }

    // Extract role from JWT token
    public String extractRole(String token) {

        return extractAllClaims(token).get("role", String.class);
    }

    // Check whether the token is expired
    public boolean isTokenExpired(String token) {

        return extractAllClaims(token)
                .getExpiration()
                .before(new Date());
    }
}
