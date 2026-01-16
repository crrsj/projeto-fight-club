package br.com.fight.dto;

import br.com.fight.entity.Matricula;
import br.com.fight.entity.Modalidade;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
public class BuscarAlunosDTO {
    private Long id;
    private String nome;
    private LocalDate dataNascimento;
    private String telefone;
    private String email;
    private List<Modalidade> modalidades;
    private List<Matricula>nmatriculas;
}
