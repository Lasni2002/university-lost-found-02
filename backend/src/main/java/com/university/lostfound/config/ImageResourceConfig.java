
package com.university.lostfound.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@Configuration
public class ImageResourceConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(
            ResourceHandlerRegistry registry
    ) {

        Path uploadPath = Paths.get(
                "uploads", "items"
        ).toAbsolutePath().normalize();

        try {
            Files.createDirectories(uploadPath);
        } catch (IOException e) {
            throw new IllegalStateException(
                    "Cannot create image upload directory", e
            );
        }

        String location = uploadPath.toUri().toString();

        if (!location.endsWith("/")) {
            location += "/";
        }

        registry
                .addResourceHandler("/uploads/items/**")
                .addResourceLocations(location);

        System.out.println(
                "Image upload folder: " + uploadPath
        );
    }
}
