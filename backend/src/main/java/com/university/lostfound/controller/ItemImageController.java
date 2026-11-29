
package com.university.lostfound.controller;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import javax.imageio.ImageIO;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/items")
public class ItemImageController {

    private final Path uploadFolder =
            Paths.get("uploads", "items")
                    .toAbsolutePath()
                    .normalize();

    @PostMapping(
            value = "/upload-image",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<Map<String, String>> uploadImage(
            @RequestParam("file") MultipartFile file
    ) throws IOException {

        // Check image size
        if (file.isEmpty() ||
                file.getSize() > 5 * 1024 * 1024) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "Image must be 5 MB or less.")
            );
        }

        // Check image type
        String contentType = file.getContentType();
        String extension;

        if ("image/jpeg".equals(contentType)) {
            extension = ".jpg";
        } else if ("image/png".equals(contentType)) {
            extension = ".png";
        } else {
            return ResponseEntity.badRequest().body(
                    Map.of("message", "Only JPG and PNG images are allowed.")
            );
        }

        // Validate image
        try (var input = file.getInputStream()) {
            var image = ImageIO.read(input);

            if (image == null ||
                    image.getWidth() > 4096 ||
                    image.getHeight() > 4096) {

                return ResponseEntity.badRequest().body(
                        Map.of("message", "Invalid image.")
                );
            }
        }

        // Create upload folder
        Files.createDirectories(uploadFolder);

        // Generate unique filename
        String filename = UUID.randomUUID() + extension;

        // Save actual image
        Path destination = uploadFolder.resolve(filename);

        try (var input = file.getInputStream()) {
            Files.copy(input, destination);
        }

        // Generate image URL
        String imageUrl = ServletUriComponentsBuilder
                .fromCurrentContextPath()
                .path("/uploads/items/")
                .path(filename)
                .toUriString();

        return ResponseEntity.ok(
                Map.of("imageUrl", imageUrl)
        );
    }
}
