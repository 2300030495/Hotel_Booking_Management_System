
package com.hotel.room.config;

import com.hotel.room.service.JwtService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    public JwtAuthenticationFilter(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String authorizationHeader =
                request.getHeader("Authorization");

        System.out.println("\n========== JWT FILTER ==========");
        System.out.println("Request: "
                + request.getMethod() + " " + request.getRequestURI());
        System.out.println("Authorization header present: "
                + (authorizationHeader != null));

        if (authorizationHeader == null
                || !authorizationHeader.startsWith("Bearer ")) {

            System.out.println("JWT not provided. Continuing without authentication.");

            filterChain.doFilter(request, response);
            return;
        }

        String token = authorizationHeader.substring(7);

        try {
            boolean validToken = jwtService.isTokenValid(token);

            System.out.println("JWT valid: " + validToken);

            if (!validToken) {
                System.out.println("JWT validation failed.");
                SecurityContextHolder.clearContext();

            } else if (SecurityContextHolder.getContext()
                    .getAuthentication() == null) {

                String email = jwtService.extractEmail(token);
                String role = jwtService.extractRole(token);

                System.out.println("JWT email: " + email);
                System.out.println("JWT role: " + role);

                if (email != null && role != null) {

                    UsernamePasswordAuthenticationToken authentication =
                            new UsernamePasswordAuthenticationToken(
                                    email,
                                    null,
                                    List.of(
                                            new SimpleGrantedAuthority(
                                                    "ROLE_" + role
                                            )
                                    )
                            );

                    authentication.setDetails(
                            new WebAuthenticationDetailsSource()
                                    .buildDetails(request)
                    );

                    SecurityContextHolder.getContext()
                            .setAuthentication(authentication);

                    System.out.println(
                            "JWT AUTHENTICATED USER: " + email
                    );

                    System.out.println(
                            "SECURITY AUTHORITIES: "
                                    + authentication.getAuthorities()
                    );

                } else {
                    System.out.println(
                            "Authentication skipped: email or role is null."
                    );
                }

            } else {
                System.out.println(
                        "Authentication already exists in SecurityContext."
                );
            }

        } catch (Exception exception) {

            System.err.println("JWT AUTHENTICATION ERROR: "
                    + exception.getClass().getSimpleName()
                    + " - " + exception.getMessage());

            SecurityContextHolder.clearContext();
        }

        filterChain.doFilter(request, response);
    }
}
