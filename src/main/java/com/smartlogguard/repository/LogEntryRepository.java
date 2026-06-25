package com.smartlogguard.repository;

import com.smartlogguard.model.LogEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LogEntryRepository extends JpaRepository<LogEntry,Long> {
    List<LogEntry> findTop50ByOrderByTimestampDesc();
    List<LogEntry> findByServiceName(String serviceName);
}
