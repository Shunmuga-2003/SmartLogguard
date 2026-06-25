package com.smartlogguard.controller;

import com.smartlogguard.model.AnomalyAlert;
import com.smartlogguard.service.AlertService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/alerts")
@RequiredArgsConstructor
@Slf4j
public class AlertController {

    private final AlertService alertService;

    @GetMapping("/recent")
    public ResponseEntity<List<AnomalyAlert>> getRecentAlerts() {
        return ResponseEntity.ok(alertService.getRecentAlerts());
    }

    @GetMapping("/service/{serviceName}")
    public ResponseEntity<List<AnomalyAlert>> getByService(
            @PathVariable String serviceName) {
        return ResponseEntity.ok(alertService.getAlertsByService(serviceName));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Long>> getStats() {
        return ResponseEntity.ok(Map.of(
                "highSeverityCount", alertService.getHighSeverityCount()
        ));
    }
}