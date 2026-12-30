
package com.hotel.booking.config;

import com.hotel.booking.service.JwtService;
import io.jsonwebtoken.Claims;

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
import java.util.Date;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final System.Logger logger =
            System.getLogger(JwtAuthenticationFilter.class.getName());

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

        String authorizationHeader = request.getHeader("Authorization");

        if (authorizationHeader == null ||
                !authorizationHeader.startsWith("Bearer ")) {

            logger.log(System.Logger.Level.INFO,
                    "JWT filter: No Bearer token received for " + request.getRequestURI());

            filterChain.doFilter(request, response);
            return;
        }

        String token = authorizationHeader.substring(7);

        try {
            Claims claims = jwtService.extractAllClaims(token);

            if (claims.getExpiration() == null ||
                    !claims.getExpiration().after(new Date())) {

                logger.log(System.Logger.Level.WARNING,
                        "JWT rejected: Token expired or expiration missing");

                filterChain.doFilter(request, response);
                return;
            }

            String email = claims.getSubject();
            Long userId = Long.valueOf(
                    claims.get("userId").toString()
            );
            String role = claims.get("role", String.class);

            if (email == null || role == null) {
                logger.log(System.Logger.Level.WARNING,
                        "JWT rejected: Required claims are missing");

                filterChain.doFilter(request, response);
                return;
            }

            String authority = role.startsWith("ROLE_")
                    ? role
                    : "ROLE_" + role;

            UsernamePasswordAuthenticationToken authentication =
                    new UsernamePasswordAuthenticationToken(
                            email,
                            null,
                            List.of(new SimpleGrantedAuthority(authority))
                    );

            authentication.setDetails(
                    new WebAuthenticationDetailsSource()
                            .buildDetails(request)
            );

            SecurityContextHolder.getContext()
                    .setAuthentication(authentication);

            request.setAttribute("userId", userId);

            logger.log(System.Logger.Level.INFO,
                    "JWT accepted. Authority: " + authority);

        } catch (Exception exception) {

            SecurityContextHolder.clearContext();

            logger.log(System.Logger.Level.ERROR,
                    "JWT validation failed. Exception type: "
                            + exception.getClass().getSimpleName());
        }

        filterChain.doFilter(request, response);
    }
}
