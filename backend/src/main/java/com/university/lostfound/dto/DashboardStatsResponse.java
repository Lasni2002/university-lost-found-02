package com.university.lostfound.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardStatsResponse {
    private long myLostItems;
    private long myFoundItems;
    private long activeClaims;
    private long recoveredItems;
}