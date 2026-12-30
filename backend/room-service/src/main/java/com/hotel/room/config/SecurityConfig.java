
package com.hotel.room.config;

import jakarta.servlet.DispatcherType;

import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(
            JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    // Disable automatic servlet registration.
    // JWT filter runs only inside Spring Security.
    @Bean
    public FilterRegistrationBean<JwtAuthenticationFilter>
            jwtFilterRegistration() {

        FilterRegistrationBean<JwtAuthenticationFilter> registration =
                new FilterRegistrationBean<>();

        registration.setFilter(jwtAuthenticationFilter);
        registration.setEnabled(false);

        return registration;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .formLogin(form -> form.disable())

            .httpBasic(basic -> basic.disable())

            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            .authorizeHttpRequests(auth -> auth

                // Permit internal Spring error dispatch only.
                .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()

                // Public room browsing
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/rooms",
                    "/api/rooms/*",
                    "/api/rooms/hotel/**"
                ).permitAll()

                // ADMIN-only room creation
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/rooms/**"
                ).hasRole("ADMIN")

                // ADMIN-only room updates
                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/rooms/**"
                ).hasRole("ADMIN")

                // ADMIN-only room status updates
                .requestMatchers(
                    HttpMethod.PATCH,
                    "/api/rooms/**"
                ).hasRole("ADMIN")

                // ADMIN-only room deletion
                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/rooms/**"
                ).hasRole("ADMIN")

                // All other requests require authentication
                .anyRequest().authenticated()
            )

            .exceptionHandling(exception -> exception

                .authenticationEntryPoint(
                    (request, response, authException) -> {

                        response.setStatus(
                            HttpStatus.UNAUTHORIZED.value()
                        );

                        response.setContentType("application/json");

                        response.getWriter().write(
                            "{\"error\":\"Unauthorized\","
                            + "\"message\":\"Valid JWT required\"}"
                        );
                    }
                )

                .accessDeniedHandler(
                    (request, response, accessDeniedException) -> {

                        response.setStatus(
                            HttpStatus.FORBIDDEN.value()
                        );

                        response.setContentType("application/json");

                        response.getWriter().write(
                            "{\"error\":\"Forbidden\","
                            + "\"message\":\"ADMIN role required\"}"
                        );
                    }
                )
            )

            .addFilterBefore(
                jwtAuthenticationFilter,
                org.springframework.security.web.authentication
                    .UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}
