package br.com.fight.controller;


import br.com.fight.dto.AtualizarMatriculaDTO;
import br.com.fight.dto.MatriculaDTO;
import br.com.fight.service.MatriculaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@RequestMapping("/api/matriculas")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class MatriculaController {

    private final MatriculaService matriculaService;


    @PostMapping("/{alunoId}")
    public ResponseEntity<MatriculaDTO>salvarMatricula(@PathVariable Long alunoId, @RequestBody @Valid MatriculaDTO matriculaDTO){
        var matricula = matriculaService.salvarMatricula(alunoId,matriculaDTO);
        var uri = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}")
                .buildAndExpand(matricula.getId()).toUri();
        return ResponseEntity.created(uri).body(matricula);
    }

    @GetMapping
    public ResponseEntity<Page<MatriculaDTO>>listarMatriculas(Pageable pageable){
      Page<MatriculaDTO>matricula = matriculaService.listarMatriculas(pageable);
      return ResponseEntity.ok(matricula);
    }


    @GetMapping("/{id}")
    public ResponseEntity<MatriculaDTO>buscarMatriculaPorId(@PathVariable Long id){
        return ResponseEntity.ok(matriculaService.buscarMatriculaPorId(id));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<MatriculaDTO>atualizarMatriculas(@PathVariable Long id,@RequestBody @Valid AtualizarMatriculaDTO matriculaDTO ){
        return ResponseEntity.ok(matriculaService.atualizarMatricula(id, matriculaDTO));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void>excluirMatricula(@PathVariable Long id){
        matriculaService.excluirMatricula(id);
        return ResponseEntity.noContent().build();
    }
}
