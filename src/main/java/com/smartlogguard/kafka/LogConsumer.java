package com.smartlogguard.kafka;

import com.smartlogguard.dto.LogEntryDTO;
import com.smartlogguard.dto.MLPredictRequest;
import com.smartlogguard.dto.MLPredictResponse;
import com.smartlogguard.service.AlertService;
import com.smartlogguard.service.LogService;
import com.smartlogguard.service.MLClientService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

@Component
@RequiredArgsConstructor
@Slf4j
public class LogConsumer {
    private final LogService logService;
    private final MLClientService mlClientService;
    private final AlertService alertService;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "raw-logs", groupId = "smartlogguard-group")
    public void consumeLog(String message) {
        try {
            LogEntryDTO dto = objectMapper.readValue(message, LogEntryDTO.class);
            log.info("Received log from: {}", dto.getServiceName());

            // Save log to MySQL
            logService.saveLog(dto);

            // Call Python ML service
            MLPredictRequest request = MLPredictRequest.builder()
                    .errorRate(dto.getErrorRate())
                    .avgResponseTime(dto.getResponseTimeMs())
                    .errorCount(dto.getErrorCount())
                    .warnCount(dto.getWarnCount())
                    .logVolume(10)
                    .build();

            MLPredictResponse prediction = mlClientService.predict(request);

            // If anomaly detected — save alert + push WebSocket
            if (Boolean.TRUE.equals(prediction.getIsAnomaly())) {
                log.warn("Anomaly detected in: {} score: {}",
                        dto.getServiceName(), prediction.getScore());
                alertService.createAndBroadcastAlert(dto, prediction);
            }

        } catch (Exception e) {
            log.error("Error processing log message: {}", e.getMessage());
        }
    }
}
