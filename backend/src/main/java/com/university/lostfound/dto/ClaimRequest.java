package com.university.lostfound.dto;

import lombok.Data;

@Data
public class ClaimRequest {
    private Long itemId;
    private Long claimantId;
    private String explanation;
    private String identifyingDetails;
}