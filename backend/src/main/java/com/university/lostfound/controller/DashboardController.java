package com.university.lostfound.controller;

import com.university.lostfound.dto.DashboardStatsResponse;
import com.university.lostfound.entity.Claim;
import com.university.lostfound.entity.Item;
import com.university.lostfound.repository.ClaimRepository;
import com.university.lostfound.repository.ItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final ItemRepository itemRepository;
    private final ClaimRepository claimRepository;

    @GetMapping("/stats/{userId}")
    public ResponseEntity<DashboardStatsResponse> getStats(@PathVariable Long userId) {
        // 1. යූසර්ගේ Lost Items ගාණ
        long myLost = itemRepository.findAll().stream()
                .filter(i -> i.getUser().getUserId().equals(userId) && i.getType().equals("LOST"))
                .count();

        // 2. යූසර්ගේ Found Items ගාණ
        long myFound = itemRepository.findAll().stream()
                .filter(i -> i.getUser().getUserId().equals(userId) && i.getType().equals("FOUND"))
                .count();

        // 3. යූසර්ගේ Active Claims (Pending) ගාණ
        long activeClaims = claimRepository.findAll().stream()
                .filter(c -> c.getClaimant().getUserId().equals(userId) && c.getStatus().equals("PENDING"))
                .count();

        // 4. යූසර් ආපහු අරගත්තු (RETURNED) Items ගාණ
        long recovered = itemRepository.findAll().stream()
                .filter(i -> i.getUser().getUserId().equals(userId) && i.getStatus().equals("RETURNED"))
                .count();

        return ResponseEntity.ok(new DashboardStatsResponse(myLost, myFound, activeClaims, recovered));
    }
}