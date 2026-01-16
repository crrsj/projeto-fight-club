package br.com.fight.service;

import br.com.fight.dto.ProfessorDTO;
import br.com.fight.entity.Professor;
import br.com.fight.excessoes.ModalidadeNaoEncontrada;
import br.com.fight.excessoes.ProfessorNaoEncontrado;
import br.com.fight.repository.ModalidadeRepository;
import br.com.fight.repository.ProfessorRepository;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProfessorService {

    private final ProfessorRepository professorRepository;
    private final ModelMapper modelMapper;
    private final ModalidadeRepository modalidadeRepository;

    public ProfessorDTO salvarProfessor(Long modalidadeId,ProfessorDTO professorDTO){
        var modalidade = modalidadeRepository.findById(modalidadeId).orElseThrow(()->new ModalidadeNaoEncontrada("Modalidade não encontrada !"));
        var professor = modelMapper.map(professorDTO, Professor.class);
        professor.setModalidade(modalidade);
        var professorSalvo = professorRepository.save(professor);
        return modelMapper.map(professorSalvo, ProfessorDTO.class);
    }

    public Page<ProfessorDTO>listarProfessores(Pageable pageable){
        return professorRepository.findAll(pageable).map(
                professor -> modelMapper.map(professor, ProfessorDTO.class));
    }

    public ProfessorDTO buscarProfessorPorId(Long id){
        var professor = professorRepository.findById(id).orElseThrow(()->new ProfessorNaoEncontrado("Professor não encontrado !"));
        return modelMapper.map(professor, ProfessorDTO.class);
    }

    public ProfessorDTO atualizarProfessor(Long id,ProfessorDTO professorDTO){
        var professor = professorRepository.findById(id).orElseThrow(()->new ProfessorNaoEncontrado("Professor não encontrado !"));
        modelMapper.map(professorDTO,professor);
        var professorAtual = professorRepository.save(professor);
        return modelMapper.map(professorAtual, ProfessorDTO.class);
    }

    public void excluirProfessor(Long id){
        var professor = professorRepository.findById(id).orElseThrow(()->new ProfessorNaoEncontrado("Professor não encontrado !"));
        professorRepository.delete(professor);
    }
}
