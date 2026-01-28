package com.reviuth;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main entry point for the Reviuth Backend Application.
 * 
 * This is a Spring Boot 3 application targeting Java 21 that provides
 * the backend API for the Reviuth Trust Verification Platform.
 */
@SpringBootApplication
public class ReviuthApplication {

    public static void main(String[] args) {
        SpringApplication.run(ReviuthApplication.class, args);
    }
}
