package br.com.fight.service;

import br.com.fight.dto.AtualizarMatriculaDTO;
import br.com.fight.dto.MatriculaDTO;
import br.com.fight.entity.Matricula;
import br.com.fight.excessoes.AlunoNaoEncontrado;
import br.com.fight.excessoes.MatriculaNaoEncontrada;
import br.com.fight.repository.AlunoRepository;
import br.com.fight.repository.MatriculaRepository;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MatriculaService {

    private final MatriculaRepository matriculaRepository;
    private final ModelMapper modelMapper;
    private final AlunoRepository alunoRepository;

    public MatriculaDTO salvarMatricula(Long alunoId,MatriculaDTO matriculaDTO){
        var aluno = alunoRepository.findById(alunoId).orElseThrow(()-> new AlunoNaoEncontrado("Aluno não encontrado !"));
        var matricula = modelMapper.map(matriculaDTO, Matricula.class);
        matricula.setAluno(aluno);
        var matriculaAlubo = matriculaRepository.save(matricula);
        return modelMapper.map(matriculaAlubo,MatriculaDTO.class);
    }

    public Page<MatriculaDTO>listarMatriculas(Pageable pageable){
        return matriculaRepository.findAll(pageable).map(
                matricula -> modelMapper.map(matricula, MatriculaDTO.class));
    }

    public MatriculaDTO buscarMatriculaPorId(Long id){
        var matricula = matriculaRepository.findById(id).orElseThrow(()->new MatriculaNaoEncontrada("Matricula não encontrada !"));
        return modelMapper.map(matricula, MatriculaDTO.class);
    }

    public MatriculaDTO atualizarMatricula(Long id, AtualizarMatriculaDTO matriculaDTO){
        var matricula = matriculaRepository.findById(id).orElseThrow(()->new MatriculaNaoEncontrada("Matricula não encontrada !"));
        modelMapper.map(matriculaDTO,matricula);
        var matriculaAtual = matriculaRepository.save(matricula);
        return modelMapper.map(matriculaAtual, MatriculaDTO.class);
    }

    public void excluirMatricula(Long id){
        var matricula = matriculaRepository.findById(id).orElseThrow(()->new MatriculaNaoEncontrada("Matricula não encontrada !"));
        matriculaRepository.delete(matricula);
    }
}
