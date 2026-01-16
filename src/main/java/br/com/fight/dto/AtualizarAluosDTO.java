package br.com.fight.dto;

import br.com.fight.entity.Matricula;
import br.com.fight.entity.Modalidade;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;


@Data
public class AtualizarAluosDTO {
    private Long id;
    @NotBlank(message = "não pode estar em branco !")
    private String nome;
    @NotNull(message = "não pode estar em branco !")
    private LocalDate dataNascimento;
    @NotBlank(message = "não pode estar em branco !")
    private String telefone;
    @NotBlank(message = "não pode estar em branco !")
    @Email
    private String email;

}
