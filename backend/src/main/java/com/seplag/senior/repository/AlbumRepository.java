package com.seplag.senior.repository;

import com.seplag.senior.model.Album;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AlbumRepository extends JpaRepository<Album, Long> {
    // Requisito: Consultar álbuns por artista
    Page<Album> findByArtistaId(Long artistaId, Pageable pageable);
}