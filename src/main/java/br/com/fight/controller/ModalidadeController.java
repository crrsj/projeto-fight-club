package br.com.fight.controller;

import br.com.fight.dto.AtualizarModalidadeDTO;
import br.com.fight.dto.ModalidadeDTO;
import br.com.fight.service.ModalidadeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@RequestMapping("/api/modalidades")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ModalidadeController {

    private final ModalidadeService modalidadeService;

    @PostMapping("/{alunoId}")
    public ResponseEntity<ModalidadeDTO>listarModalidades(@PathVariable Long alunoId, @Valid @RequestBody ModalidadeDTO modalidadeDTO){
        var modalidade = modalidadeService.salvarModalidade(alunoId,modalidadeDTO);
        var uri = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}")
                .buildAndExpand(modalidade.getId()).toUri();
        return ResponseEntity.created(uri).body(modalidade);
    }

    @GetMapping
    public ResponseEntity<Page<ModalidadeDTO>>listarModalidades(Pageable pageable){
        Page<ModalidadeDTO>modalidade = modalidadeService.listarModalidades(pageable);
        return ResponseEntity.ok(modalidade);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ModalidadeDTO>buscarModalidadePorId(@PathVariable Long id){
        return ResponseEntity.ok(modalidadeService.buscarModalidadePorId(id));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<AtualizarModalidadeDTO>atualizarModalidade(@PathVariable Long id, @Valid @RequestBody AtualizarModalidadeDTO modalidadeDTO){
        return ResponseEntity.ok(modalidadeService.atualizarModalidade(id, modalidadeDTO));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void>excluirModalidade(@PathVariable Long id){
        modalidadeService.excluirModalidade(id);
        return ResponseEntity.noContent().build();
    }
}
