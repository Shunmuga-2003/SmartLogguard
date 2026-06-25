package com.smartlogguard.dto;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnomalyAlertDTO {
    private Long id;
    private String serviceName;
    private Double anomalyScore;
    private String severity;
    private String description;
    private LocalDateTime detectedAt;
}
