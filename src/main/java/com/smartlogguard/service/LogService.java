package com.smartlogguard.service;
import com.smartlogguard.dto.LogEntryDTO;
import com.smartlogguard.model.LogEntry;
import com.smartlogguard.repository.LogEntryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
@RequiredArgsConstructor
@Slf4j
public class LogService {
    private final LogEntryRepository logEntryRepository;
    public void saveLog(LogEntryDTO logEntryDTO){
        LogEntry entry=LogEntry.builder().
                serviceName(logEntryDTO.getServiceName())
                .logLevel(logEntryDTO.getLogLevel())
                .message(logEntryDTO.getMessage())
                .responseTimeMs(logEntryDTO.getResponseTimeMs())
                .errorCount(logEntryDTO.getErrorCount())
                .warnCount(logEntryDTO.getWarnCount())
                .errorRate(logEntryDTO.getErrorRate())
                .build();
        logEntryRepository.save(entry);
        log.info("Log saved for service:{}",logEntryDTO.getServiceName());
    }
    @Cacheable(value = "recentLogs")
    public List<LogEntry> getRecentLogs(){
        return logEntryRepository.findTop50ByOrderByTimestampDesc();
    }
    public List<LogEntry> getLogsByService(String serviceName){
        return logEntryRepository.findByServiceName(serviceName);
    }
}
