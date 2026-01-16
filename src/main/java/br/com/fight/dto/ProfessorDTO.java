package br.com.fight.dto;

import br.com.fight.entity.Modalidade;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ProfessorDTO {
    private Long id;
    @NotBlank(message = "não pode estar em branco !")
    private String nome;
    @NotBlank(message = "não pode estar em branco !")
    private String telefone;
    @NotBlank(message = "não pode estar em branco !")
    @Email
    private String email;
    private Modalidade modalidade;
}
