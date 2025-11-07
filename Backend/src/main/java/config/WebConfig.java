package com.cb.ecommerce.c_and_b_platform.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig {

    /**
     * Configures CORS (Cross-Origin Resource Sharing) for the application.
     * This tells the backend (localhost:8080) to trust
     * requests coming from the frontend (localhost:5173).
     */
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                // Apply these rules to all API endpoints
                registry.addMapping("/api/**")

                        // IMPORTANT: Change this if your React app runs on a different port
                        .allowedOrigins("http://localhost:3000")

                        // Allow all necessary HTTP methods
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")

                        // Allow all headers (like Content-Type, Authorization)
                        .allowedHeaders("*")

                        // Allow credentials (like cookies or auth tokens)
                        .allowCredentials(true);
            }
        };
    }
}