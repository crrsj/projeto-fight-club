package br.com.fight.controller;

import br.com.fight.dto.AlunoDTO;
import br.com.fight.dto.AtualizarAluosDTO;
import br.com.fight.dto.BuscarAlunosDTO;
import br.com.fight.repository.AlunoRepository;
import br.com.fight.service.AlunoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.util.List;

@RestController
@RequestMapping("/api/alunos")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AlunoController {

    private final AlunoService alunoService;

    @PostMapping
    public ResponseEntity<AlunoDTO>salvarAluno(@RequestBody @Valid AlunoDTO alunoDTO){
        var aluno = alunoService.salvarAluno(alunoDTO);
        var uri = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}")
                .buildAndExpand(aluno.getId()).toUri();
        return ResponseEntity.created(uri).body(aluno);
    }

    @GetMapping
    public ResponseEntity<List<BuscarAlunosDTO>>listarAlunos(){
        return ResponseEntity.ok(alunoService.buscarAlunos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BuscarAlunosDTO>buscarAlunoPorId(@PathVariable Long id){
        return ResponseEntity.ok(alunoService.buscarAlunoPorId(id));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<AtualizarAluosDTO>atualizarAlunos(@PathVariable Long id,@RequestBody @Valid AtualizarAluosDTO atualizarAluosDTO){
        return ResponseEntity.ok(alunoService.atualizarAlunos(id,atualizarAluosDTO));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void>excluirAluno(@PathVariable Long id){
        alunoService.excluirAluno(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/cpf")
    public ResponseEntity<BuscarAlunosDTO>buscarPorCpf(@RequestParam String cpf){
        return ResponseEntity.ok(alunoService.buscarPorCpf(cpf));
    }
}
