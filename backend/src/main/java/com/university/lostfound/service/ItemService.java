package com.university.lostfound.service;

import com.university.lostfound.dto.ItemRequest;
import com.university.lostfound.entity.Item;
import com.university.lostfound.entity.User;
import com.university.lostfound.repository.ItemRepository;
import com.university.lostfound.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ItemService {

    private final ItemRepository itemRepository;
    private final UserRepository userRepository;


    public Item addItem(ItemRequest request, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        Item item = Item.builder()
                .user(user)
                .type(request.getType())
                .name(request.getName())
                .category(request.getCategory())
                .description(request.getDescription())
                .brand(request.getBrand())
                .color(request.getColor())
                .itemDate(request.getItemDate())
                .location(request.getLocation())
                .imageUrl(request.getImageUrl())
                .build();

        return itemRepository.save(item);
    }


    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }

    public List<Item> getFilteredItems(String type, String category, String color) {
        if (type != null && !type.isEmpty() && category != null && !category.isEmpty() && color != null && !color.isEmpty()) {
            return itemRepository.findByTypeAndCategoryAndColor(type, category, color);
        } else if (type != null && !type.isEmpty() && category != null && !category.isEmpty()) {
            return itemRepository.findByTypeAndCategory(type, category);
        } else if (type != null && !type.isEmpty() && color != null && !color.isEmpty()) {
            return itemRepository.findByTypeAndColor(type, color);
        } else if (category != null && !category.isEmpty() && color != null && !color.isEmpty()) {
            return itemRepository.findByCategoryAndColor(category, color);
        } else if (type != null && !type.isEmpty()) {
            return itemRepository.findByType(type);
        } else if (category != null && !category.isEmpty()) {
            return itemRepository.findByCategory(category);
        } else if (color != null && !color.isEmpty()) {
            return itemRepository.findByColor(color);
        }
        return itemRepository.findAll();
    }


    public Item getItemById(Long id) {
        return itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found!"));
    }

    public void deleteItem(Long id) {
        if (!itemRepository.existsById(id)) {
            throw new RuntimeException("Item not found!");
        }
        itemRepository.deleteById(id);
    }
    
    public Item updateItem(Long id, ItemRequest request) {
        Item item = itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found!"));

        item.setName(request.getName());
        item.setCategory(request.getCategory());
        item.setDescription(request.getDescription());
        item.setBrand(request.getBrand());
        item.setColor(request.getColor());
        item.setItemDate(request.getItemDate());
        item.setLocation(request.getLocation());
        item.setImageUrl(request.getImageUrl());

        return itemRepository.save(item);
    }
}