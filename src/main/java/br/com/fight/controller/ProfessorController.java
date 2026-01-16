package br.com.fight.controller;


import br.com.fight.dto.ProfessorDTO;
import br.com.fight.service.ProfessorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@RequestMapping("/api/professores")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ProfessorController {

    private final ProfessorService professorService;

    @PostMapping("/{modalidadeId}")
    public ResponseEntity<ProfessorDTO>salvarProfessor(@PathVariable Long modalidadeId, @Valid @RequestBody ProfessorDTO professorDTO){
        var professor = professorService.salvarProfessor(modalidadeId,professorDTO);
        var uri = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}")
                .buildAndExpand(professor.getId()).toUri();
        return ResponseEntity.created(uri).body(professor);
    }

    @GetMapping
    public ResponseEntity<Page<ProfessorDTO>>listarProfessores(Pageable pageable){
        Page<ProfessorDTO>professor = professorService.listarProfessores(pageable);
        return ResponseEntity.ok(professor);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProfessorDTO>buscarProfessorPorId(@PathVariable Long id){
        return ResponseEntity.ok(professorService.buscarProfessorPorId(id));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<ProfessorDTO>atualizarProfessores(@PathVariable Long id, @Valid @RequestBody ProfessorDTO professorDTO){
        return ResponseEntity.ok(professorService.atualizarProfessor(id, professorDTO));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void>excluirProfessor(@PathVariable Long id){
        professorService.excluirProfessor(id);
        return ResponseEntity.noContent().build();
    }
}
