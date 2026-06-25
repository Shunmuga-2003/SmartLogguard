package com.smartlogguard.controller;

import com.smartlogguard.dto.LogEntryDTO;
import com.smartlogguard.kafka.LogProducer;
import com.smartlogguard.model.LogEntry;
import com.smartlogguard.service.LogService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

@RestController
@RequestMapping("/api/logs")
@RequiredArgsConstructor
@Slf4j
public class LogController {
    private final LogService logService;
    private final LogProducer logProducer;
    private final ObjectMapper objectMapper;

    @GetMapping("/recent")
    public ResponseEntity<List<LogEntry>> getRecentLogs(){
        return ResponseEntity.ok(logService.getRecentLogs());
    }
    @GetMapping("/service/{serviceName}")
    public ResponseEntity<List<LogEntry>> getByService(
            @PathVariable String serviceName) {
        return ResponseEntity.ok(logService.getLogsByService(serviceName));
    }
    @PostMapping("/send")
    public ResponseEntity<String> sendLog(@RequestBody LogEntryDTO dto){
        try{
            String json=objectMapper.writeValueAsString(dto);
            logProducer.sendLog(json);
            return ResponseEntity.ok("Log sent to Kafka");
        }
        catch (Exception e) {
            log.error("Failed to send log: {}", e.getMessage());
            return ResponseEntity.internalServerError()
                    .body("Failed: " + e.getMessage());
        }
    }
}
