package br.com.fight.service;

import br.com.fight.dto.AlunoDTO;
import br.com.fight.dto.AtualizarAluosDTO;
import br.com.fight.dto.BuscarAlunosDTO;
import br.com.fight.entity.Aluno;
import br.com.fight.excessoes.AlunoNaoEncontrado;
import br.com.fight.repository.AlunoRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AlunoService {

    private final AlunoRepository alunoRepository;
    private final ModelMapper modelMapper;

    public AlunoDTO salvarAluno(AlunoDTO alunoDTO){
        var aluno = modelMapper.map(alunoDTO, Aluno.class);
        var alunoSalvo = alunoRepository.save(aluno);
        return modelMapper.map(alunoSalvo, AlunoDTO.class);
    }

    public List<BuscarAlunosDTO> buscarAlunos(){
        return alunoRepository.findAll().stream()
                .map(alunos -> modelMapper.map(alunos, BuscarAlunosDTO.class)).toList();
    }

    public BuscarAlunosDTO buscarAlunoPorId(Long id){
        var aluno = alunoRepository.findById(id).orElseThrow(()-> new AlunoNaoEncontrado("Aluno não encontrado !"));
        return modelMapper.map(aluno, BuscarAlunosDTO.class);
    }

    public BuscarAlunosDTO buscarPorCpf(String cpf){
        var aluno = alunoRepository.findBycpf(cpf);
        return modelMapper.map(aluno, BuscarAlunosDTO.class);
    }

    @Transactional
    public AtualizarAluosDTO atualizarAlunos(Long id, AtualizarAluosDTO atualizarAluosDTO){
        var aluno = alunoRepository.findById(id).orElseThrow(()-> new AlunoNaoEncontrado("Aluno não encontrado !"));
        modelMapper.map(atualizarAluosDTO,aluno);
        var alunoAtualizado = alunoRepository.save(aluno);
        return modelMapper.map(alunoAtualizado, AtualizarAluosDTO.class);
    }

    public void excluirAluno(Long id){
        var aluno = alunoRepository.findById(id).orElseThrow(()-> new AlunoNaoEncontrado("Aluno não encontrado !"));
        alunoRepository.delete(aluno);
    }
}
