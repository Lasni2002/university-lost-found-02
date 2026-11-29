package com.university.lostfound.repository;

import com.university.lostfound.entity.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ItemRepository extends JpaRepository<Item, Long> {
    List<Item> findByType(String type);
    List<Item> findByCategory(String category);
    List<Item> findByColor(String color);
    List<Item> findByTypeAndCategory(String type, String category);
    List<Item> findByTypeAndColor(String type, String color);
    List<Item> findByCategoryAndColor(String category, String color);
    List<Item> findByTypeAndCategoryAndColor(String type, String category, String color);
}