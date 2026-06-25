package com.smartlogguard.service;

import com.smartlogguard.dto.AnomalyAlertDTO;
import com.smartlogguard.dto.LogEntryDTO;
import com.smartlogguard.dto.MLPredictResponse;
import com.smartlogguard.model.AnomalyAlert;
import com.smartlogguard.repository.AnomalyAlertRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class AlertService {

    private final AnomalyAlertRepository alertRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @CacheEvict(value = "recentAlerts", allEntries = true)
    public void createAndBroadcastAlert(LogEntryDTO logDto,
                                        MLPredictResponse prediction) {

        // HIGH if score >= 0.85, else MEDIUM
        String severity = prediction.getScore() >= 0.85 ? "HIGH" : "MEDIUM";

        AnomalyAlert alert = AnomalyAlert.builder()
                .serviceName(logDto.getServiceName())
                .anomalyScore(prediction.getScore())
                .severity(severity)
                .description(String.format(
                        "Anomaly detected in %s — score: %.2f, " +
                                "errorRate: %.0f%%, responseTime: %.0fms",
                        logDto.getServiceName(),
                        prediction.getScore(),
                        logDto.getErrorRate() * 100,
                        logDto.getResponseTimeMs()))
                .build();

        AnomalyAlert saved = alertRepository.save(alert);
        log.warn("Alert saved — id: {} service: {} severity: {}",
                saved.getId(), saved.getServiceName(), saved.getSeverity());

        // Push to React dashboard via WebSocket
        AnomalyAlertDTO alertDTO = toDTO(saved);
        messagingTemplate.convertAndSend("/topic/alerts", alertDTO);
        log.info("Alert pushed via WebSocket to /topic/alerts");
    }

    @Cacheable(value = "recentAlerts")
    public List<AnomalyAlert> getRecentAlerts() {
        return alertRepository.findTop20ByOrderByDetectedAtDesc();
    }

    public List<AnomalyAlert> getAlertsByService(String serviceName) {
        return alertRepository.findByServiceName(serviceName);
    }

    public Long getHighSeverityCount() {
        return alertRepository.countBySeverity("HIGH");
    }

    private AnomalyAlertDTO toDTO(AnomalyAlert alert) {
        return AnomalyAlertDTO.builder()
                .id(alert.getId())
                .serviceName(alert.getServiceName())
                .anomalyScore(alert.getAnomalyScore())
                .severity(alert.getSeverity())
                .description(alert.getDescription())
                .detectedAt(alert.getDetectedAt())
                .build();
    }
}
