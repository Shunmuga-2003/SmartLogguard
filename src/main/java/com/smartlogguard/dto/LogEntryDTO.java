package com.smartlogguard.dto;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LogEntryDTO {
    private String serviceName;
    private String logLevel;
    private String message;
    private Double responseTimeMs;
    private Integer errorCount;
    private Integer warnCount;
    private Double errorRate;
}
