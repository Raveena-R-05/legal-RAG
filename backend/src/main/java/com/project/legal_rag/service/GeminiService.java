package com.project.legal_rag.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
@Slf4j
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.base-url}")
    private String baseUrl;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public List<Double> generateEmbedding(String text) {
        try {

            String url = baseUrl + "/models/embedding-001:embedContent?key=" + apiKey;

            Map<String, Object> body = new HashMap<>();
            body.put("model", "models/embedding-001");

            Map<String, Object> content = new HashMap<>();
            content.put("parts", List.of(
                    Map.of("text", text)
            ));

            body.put("content", content);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<Map<String, Object>> request =
                    new HttpEntity<>(body, headers);

            ResponseEntity<String> response =
                    restTemplate.postForEntity(url, request, String.class);

            JsonNode root = objectMapper.readTree(response.getBody());

            List<Double> embedding = new ArrayList<>();

            for (JsonNode value : root.path("embedding").path("values")) {
                embedding.add(value.asDouble());
            }

            return embedding;

        } catch (Exception e) {
            log.error("Embedding error: {}", e.getMessage(), e);
            throw new RuntimeException(
                    "Gemini embedding failed: " + e.getMessage(), e);
        }
    }

    public String generateAnswer(String context, String question) {
        try {

            String url = baseUrl + "/models/gemini-1.5-flash:generateContent?key=" + apiKey;

            String prompt = """
                    You are LawSphere, a professional legal document assistant.
                    Answer ONLY from the context below.
                    If the answer is not present in the context, say:
                    "This information is not found in the uploaded documents."

                    Context:
                    %s

                    Question:
                    %s

                    Answer:
                    """.formatted(context, question);

            Map<String, Object> body = new HashMap<>();

            body.put("contents", List.of(
                    Map.of(
                            "role", "user",
                            "parts", List.of(
                                    Map.of("text", prompt)
                            )
                    )
            ));

            body.put("generationConfig",
                    Map.of(
                            "temperature", 0.2,
                            "maxOutputTokens", 1024
                    )
            );

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            ResponseEntity<String> response =
                    restTemplate.postForEntity(
                            url,
                            new HttpEntity<>(body, headers),
                            String.class
                    );

            JsonNode root = objectMapper.readTree(response.getBody());

            return root.path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText("No answer generated.");

        } catch (Exception e) {
            log.error("Answer generation error: {}", e.getMessage(), e);
            throw new RuntimeException(
                    "Gemini answer failed: " + e.getMessage(), e);
        }
    }
}