package com.smartlogguard.dto;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MLPredictRequest {
    private Double errorRate;
    private Double avgResponseTime;
    private Integer errorCount;
    private Integer warnCount;
    private Integer logVolume;
}
