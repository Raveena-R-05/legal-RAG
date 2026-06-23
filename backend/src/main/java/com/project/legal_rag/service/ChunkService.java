package com.project.legal_rag.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;

@Service
@Slf4j
public class ChunkService {

    @Value("${chunking.chunk-size:500}")
    private int chunkSize;

    @Value("${chunking.overlap:100}")
    private int overlap;

    public List<String> chunk(String text) {
        List<String> chunks = new ArrayList<>();
        if (text == null || text.isBlank()) return chunks;

        String normalized = text.replaceAll("\\s+", " ").trim();
        int length = normalized.length();

        if (length <= chunkSize) {
            chunks.add(normalized);
            return chunks;
        }

        int start = 0;
        int step = chunkSize - overlap;

        while (start < length) {
            int end = Math.min(start + chunkSize, length);
            if (end < length) {
                int lastSpace = normalized.lastIndexOf(' ', end);
                if (lastSpace > start + (chunkSize / 2)) end = lastSpace;
            }
            String chunk = normalized.substring(start, end).trim();
            if (!chunk.isBlank()) chunks.add(chunk);
            start += step;
        }

        log.info("Created {} chunks", chunks.size());
        return chunks;
    }
}
