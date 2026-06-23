package com.project.legal_rag.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.project.legal_rag.entity.DocumentChunk;
import com.project.legal_rag.repository.DocumentChunkRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Slf4j
@RequiredArgsConstructor
public class RetrievalService {

    private final DocumentChunkRepository repository;
    private final SimilarityService similarityService;
    private final GeminiService geminiService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public List<DocumentChunk> retrieveTopChunks(String question, String documentName) {
        List<Double> questionEmbedding = geminiService.generateEmbedding(question);

        List<DocumentChunk> allChunks = (documentName != null && !documentName.isBlank())
                ? repository.findByDocumentName(documentName)
                : repository.findAll();

        if (allChunks.isEmpty()) return Collections.emptyList();

        record Scored(DocumentChunk chunk, double score) {}

        return allChunks.stream()
                .filter(c -> c.getEmbeddingJson() != null)
                .map(c -> {
                    try {
                        List<Double> emb = objectMapper.readValue(c.getEmbeddingJson(), new TypeReference<>() {});
                        return new Scored(c, similarityService.cosineSimilarity(questionEmbedding, emb));
                    } catch (Exception e) {
                        return new Scored(c, 0.0);
                    }
                })
                .sorted(Comparator.comparingDouble(Scored::score).reversed())
                .limit(3)
                .map(Scored::chunk)
                .collect(Collectors.toList());
    }
}
