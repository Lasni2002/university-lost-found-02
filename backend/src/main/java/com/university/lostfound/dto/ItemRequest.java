package com.university.lostfound.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class ItemRequest {
    private String type; // "LOST" or "FOUND"
    private String name;
    private String category;
    private String description;
    private String brand;
    private String color;
    private LocalDate itemDate;
    private String location;
    private String imageUrl;
}