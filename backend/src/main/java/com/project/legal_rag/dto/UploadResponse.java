package com.project.legal_rag.dto;

import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UploadResponse {
    private String message;
    private int chunksStored;
    private String documentName;
    private long totalCharacters;
}
