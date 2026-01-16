package br.com.fight.dto;

import br.com.fight.entity.Aluno;
import br.com.fight.entity.Professor;
import br.com.fight.enums.TipoModalidade;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Data
public class ModalidadeDTO {

    private Long id;
    private TipoModalidade tipoModalidade;
    private Aluno aluno;
    private List<Professor> professores;
}
