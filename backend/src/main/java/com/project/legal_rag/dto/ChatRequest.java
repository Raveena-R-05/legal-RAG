package com.project.legal_rag.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ChatRequest {
    @NotBlank(message = "Question cannot be blank")
    private String question;
    private String documentName;
}
