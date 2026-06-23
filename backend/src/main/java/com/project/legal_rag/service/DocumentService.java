package com.project.legal_rag.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.project.legal_rag.dto.UploadResponse;
import com.project.legal_rag.entity.DocumentChunk;
import com.project.legal_rag.repository.DocumentChunkRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@Service
@Slf4j
@RequiredArgsConstructor
public class DocumentService {

    private final PdfService pdfService;
    private final ChunkService chunkService;
    private final GeminiService geminiService;
    private final DocumentChunkRepository repository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public UploadResponse processUpload(MultipartFile file) throws Exception {
        String documentName = file.getOriginalFilename();
        String rawText = pdfService.extractText(file);

        if (rawText == null || rawText.isBlank()) {
            throw new RuntimeException("No text found in PDF. Make sure the PDF has selectable text.");
        }

        List<String> chunks = chunkService.chunk(rawText);
        int stored = 0;

        for (int i = 0; i < chunks.size(); i++) {
            try {
                List<Double> embedding = geminiService.generateEmbedding(chunks.get(i));
                repository.save(DocumentChunk.builder()
                        .documentName(documentName)
                        .chunkText(chunks.get(i))
                        .embeddingJson(objectMapper.writeValueAsString(embedding))
                        .chunkIndex(i)
                        .build());
                stored++;
                // Avoid Gemini free-tier rate limit (15 req/min)
                if (i % 10 == 9) Thread.sleep(1000);
            } catch (Exception e) {
                log.error("Failed chunk {}: {}", i, e.getMessage());
            }
        }

        return UploadResponse.builder()
                .message("Document uploaded and indexed successfully!")
                .chunksStored(stored)
                .documentName(documentName)
                .totalCharacters(rawText.length())
                .build();
    }

    public List<String> listDocuments() {
        return repository.findDistinctDocumentNames();
    }
}
