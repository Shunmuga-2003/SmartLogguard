package com.smartlogguard.repository;

import com.smartlogguard.model.AnomalyAlert;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AnomalyAlertRepository extends JpaRepository<AnomalyAlert,Long>{
    List<AnomalyAlert> findTop20ByOrderByDetectedAtDesc();
    List<AnomalyAlert> findByServiceName(String serviceName);
    Long countBySeverity(String severity);
}
