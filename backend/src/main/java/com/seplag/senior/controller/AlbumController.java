package com.seplag.senior.controller;

import com.seplag.senior.model.Album;
import com.seplag.senior.repository.AlbumRepository;
import com.seplag.senior.service.FileStorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/v1/albuns")
@RequiredArgsConstructor
public class AlbumController {

    private final AlbumRepository repository;
    private final FileStorageService fileService;

    @GetMapping("/artista/{artistaId}")
    public ResponseEntity<Page<Album>> listarPorArtista(@PathVariable Long artistaId, Pageable pageable) {
        return ResponseEntity.ok(repository.findByArtistaId(artistaId, pageable));
    }

    @PostMapping("/upload")
    public ResponseEntity<String> uploadCapa(@RequestParam("file") MultipartFile file) {
        String fileName = fileService.uploadFile(file);
        return ResponseEntity.ok(fileName);
    }
}