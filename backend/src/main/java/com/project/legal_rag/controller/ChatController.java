package com.project.legal_rag.controller;

import com.project.legal_rag.dto.*;
import com.project.legal_rag.entity.DocumentChunk;
import com.project.legal_rag.service.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@Slf4j
public class ChatController {

    private final RetrievalService retrievalService;
    private final GeminiService geminiService;

    @PostMapping("/chat")
    public ResponseEntity<?> chat(@Valid @RequestBody ChatRequest request) {
        try {
            List<DocumentChunk> chunks = retrievalService.retrieveTopChunks(
                    request.getQuestion(), request.getDocumentName());

            if (chunks.isEmpty()) {
                return ResponseEntity.ok(ChatResponse.builder()
                        .answer("No documents found. Please upload a legal document first.")
                        .chunksUsed(0).build());
            }

            String context = chunks.stream().map(DocumentChunk::getChunkText)
                    .collect(Collectors.joining("\n\n---\n\n"));

            List<String> sources = chunks.stream()
                    .map(DocumentChunk::getDocumentName).distinct().toList();

            String answer = geminiService.generateAnswer(context, request.getQuestion());

            return ResponseEntity.ok(ChatResponse.builder()
                    .answer(answer).sources(sources).chunksUsed(chunks.size()).build());

        } catch (Exception e) {
            log.error("Chat error: {}", e.getMessage(), e);
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }
}
