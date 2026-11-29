package com.university.lostfound.controller;

import com.university.lostfound.dto.ClaimRequest;
import com.university.lostfound.entity.Claim;
import com.university.lostfound.service.ClaimService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/claims")
@RequiredArgsConstructor
public class ClaimController {

    private final ClaimService claimService;

    @PostMapping("/submit")
    public ResponseEntity<?> submitClaim(@RequestBody ClaimRequest request) {
        try {
            return ResponseEntity.ok(claimService.submitClaim(request));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/pending")
    public ResponseEntity<List<Claim>> getPendingClaims() {
        return ResponseEntity.ok(claimService.getPendingClaims());
    }


    @PutMapping("/{claimId}/approve")
    public ResponseEntity<?> approveClaim(@PathVariable Long claimId, @RequestParam Long adminId) {
        try {
            return ResponseEntity.ok(claimService.approveClaim(claimId, adminId));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{claimId}/reject")
    public ResponseEntity<?> rejectClaim(@PathVariable Long claimId, @RequestParam Long adminId) {
        try {
            return ResponseEntity.ok(claimService.rejectClaim(claimId, adminId));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}