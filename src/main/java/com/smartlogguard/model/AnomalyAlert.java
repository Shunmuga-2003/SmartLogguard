package com.smartlogguard.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "anomaly_alerts")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnomalyAlert {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String serviceName;
    private Double anomalyScore;
    private String severity;

    @Column(columnDefinition = "TEXT")
    private String description;

    private LocalDateTime detectedAt;

    @PrePersist
    public void prePersist() {
        this.detectedAt = LocalDateTime.now();
    }
}