package com.project.legal_rag.repository;

import com.project.legal_rag.entity.DocumentChunk;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface DocumentChunkRepository extends JpaRepository<DocumentChunk, Long> {

    List<DocumentChunk> findByDocumentName(String documentName);

    @Query("SELECT DISTINCT d.documentName FROM DocumentChunk d")
    List<String> findDistinctDocumentNames();
}
