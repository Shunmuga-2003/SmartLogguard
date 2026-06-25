package com.smartlogguard.service;

import com.smartlogguard.dto.MLPredictRequest;
import com.smartlogguard.dto.MLPredictResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.parameters.P;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
@Service
@Slf4j
public class MLClientService {
    private final WebClient webClient;
    public MLClientService(@Value("${ml.service.url}") String mlServiceUrl){
        this.webClient=WebClient.create(mlServiceUrl);
    }
    public MLPredictResponse predict(MLPredictRequest request){
        try{
            MLPredictResponse response=webClient.post()
                    .uri("/predict")
                    .bodyValue(request)
                    .retrieve()
                    .bodyToMono(MLPredictResponse.class)
                    .block();
            log.info("ML prediction-score:{} isAnomaly:{}",response.getScore(),response.getIsAnomaly());
            return response;
        }
        catch(Exception e){
            log.error("ML Service call failed:{}",e.getMessage());
            return new MLPredictResponse(0.0,false);
        }
    }
}
