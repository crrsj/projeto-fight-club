package br.com.fight.service;

import br.com.fight.dto.AtualizarModalidadeDTO;
import br.com.fight.dto.ModalidadeDTO;
import br.com.fight.entity.Modalidade;
import br.com.fight.excessoes.ModalidadeNaoEncontrada;
import br.com.fight.repository.AlunoRepository;
import br.com.fight.repository.ModalidadeRepository;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ModalidadeService {

    private final ModalidadeRepository modalidadeRepository;
    private final ModelMapper modelMapper;
    private final AlunoRepository alunoRepository;

    public ModalidadeDTO salvarModalidade(Long alunoId, ModalidadeDTO modalidadeDTO){
        var aluno = alunoRepository.findById(alunoId).orElseThrow(()->new ModalidadeNaoEncontrada("Modalidade não encontrada !"));
        var modalidade = modelMapper.map(modalidadeDTO, Modalidade.class);
        modalidade.setAluno(aluno);
        var modalidadeSalva = modalidadeRepository.save(modalidade);
        return modelMapper.map(modalidadeSalva, ModalidadeDTO.class);
    }

    public Page<ModalidadeDTO>listarModalidades(Pageable pageable){
        return modalidadeRepository.findAll(pageable).map(
                modalidades -> modelMapper.map(modalidades, ModalidadeDTO.class));
    }

    public ModalidadeDTO buscarModalidadePorId(Long id){
        var modalidade = modalidadeRepository.findById(id).orElseThrow(()->new ModalidadeNaoEncontrada("Modalidade não encontrada !"));
        return modelMapper.map(modalidade, ModalidadeDTO.class);
    }

    public AtualizarModalidadeDTO atualizarModalidade(Long id, AtualizarModalidadeDTO modalidadeDTO){
    var modalidade = modalidadeRepository.findById(id).orElseThrow(()->new ModalidadeNaoEncontrada("Modalidade não encontrada !"));
    modelMapper.map(modalidadeDTO,modalidade);
    var modalidadeAtual = modalidadeRepository.save(modalidade);
    return modelMapper.map(modalidadeAtual, AtualizarModalidadeDTO.class);
    }

    public void excluirModalidade(Long id){
        var modalidade = modalidadeRepository.findById(id).orElseThrow(()->new ModalidadeNaoEncontrada("Modalidade não encontrada !"));
        modalidadeRepository.delete(modalidade);
    }
}
