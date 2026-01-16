package br.com.fight.dto;

import br.com.fight.entity.Matricula;
import br.com.fight.entity.Modalidade;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.CascadeType;
import jakarta.persistence.OneToMany;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import org.hibernate.validator.constraints.br.CPF;

import java.time.LocalDate;
import java.util.List;

@Data
public class AlunoDTO {

    private Long id;
    @NotBlank(message = "não pode estar em branco !")
    private String nome;
    @NotNull(message = "não pode estar em branco !")
    private LocalDate dataNascimento;
    @CPF
    @NotBlank(message = "não pode estar em branco !")
    private String cpf;
    @NotBlank(message = "não pode estar em branco !")
    private String telefone;
    @NotBlank(message = "não pode estar em branco !")
    @Email
    private String email;
    private List<Modalidade> modalidades;
    private List<Matricula>nmatriculas;
}
