package com.smartlogguard.controller;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
@RequiredArgsConstructor
@Slf4j
public class AlertWebSocketController {

    private final SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/test")
    public void handleTest(@Payload String message) {
        log.info("WebSocket test message received: {}", message);
        messagingTemplate.convertAndSend("/topic/alerts",
                "Test alert: " + message);
    }
}
