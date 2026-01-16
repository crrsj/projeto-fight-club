package br.com.fight.dto;

import br.com.fight.entity.Aluno;
import br.com.fight.enums.MeioPagamento;
import br.com.fight.enums.StatusMatricula;
import br.com.fight.enums.TipoPagamento;
import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MatriculaDTO {
    private Long id;
   @NotNull(message = "não pode estar em branco !")
    private LocalDate dataMatricula;
    private TipoPagamento tipoPagamento;
    private String demaisPagamentos;
    private MeioPagamento meioPagamento;
    @NotNull(message = "não pode ser nulo")
    private Double valor;
    private StatusMatricula status;
    private String obs;
    private Aluno aluno;
}
