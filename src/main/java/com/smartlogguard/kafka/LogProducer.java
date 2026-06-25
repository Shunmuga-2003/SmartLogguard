package com.smartlogguard.kafka;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class LogProducer {
    private final KafkaTemplate<String,String> kafkaTemplate;
    @Value("${app.kafka.topic.raw-logs}")
    private String rawLogsTopic;
    public void sendLog(String logJson){
        kafkaTemplate.send(rawLogsTopic,logJson);
        log.info("Log sent to Kafka topic:{}",rawLogsTopic);
    }
}
