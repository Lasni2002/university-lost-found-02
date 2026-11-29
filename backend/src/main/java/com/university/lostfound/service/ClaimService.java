package com.university.lostfound.service;

import com.university.lostfound.dto.ClaimRequest;
import com.university.lostfound.entity.Claim;
import com.university.lostfound.entity.Item;
import com.university.lostfound.entity.User;
import com.university.lostfound.repository.ClaimRepository;
import com.university.lostfound.repository.ItemRepository;
import com.university.lostfound.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ClaimService {

    private final ClaimRepository claimRepository;
    private final ItemRepository itemRepository;
    private final UserRepository userRepository;

    public Claim submitClaim(ClaimRequest request) {
        Item item = itemRepository.findById(request.getItemId())
                .orElseThrow(() -> new RuntimeException("Item not found!"));

        User claimant = userRepository.findById(request.getClaimantId())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        Claim claim = Claim.builder()
                .item(item)
                .claimant(claimant)
                .explanation(request.getExplanation())
                .identifyingDetails(request.getIdentifyingDetails())
                .status("PENDING")
                .build();

        return claimRepository.save(claim);
    }

    public List<Claim> getPendingClaims() {
        return claimRepository.findByStatus("PENDING");
    }

    public Claim approveClaim(Long claimId, Long adminId) {
        Claim claim = claimRepository.findById(claimId)
                .orElseThrow(() -> new RuntimeException("Claim not found!"));

        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found!"));

        claim.setStatus("APPROVED");
        claim.setReviewedBy(admin);


        Item item = claim.getItem();
        item.setStatus("RETURNED");
        itemRepository.save(item);

        return claimRepository.save(claim);
    }

    public Claim rejectClaim(Long claimId, Long adminId) {
        Claim claim = claimRepository.findById(claimId)
                .orElseThrow(() -> new RuntimeException("Claim not found!"));

        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found!"));

        claim.setStatus("REJECTED");
        claim.setReviewedBy(admin);

        return claimRepository.save(claim);
    }
}