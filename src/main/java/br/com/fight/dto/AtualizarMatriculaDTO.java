package br.com.fight.dto;

import br.com.fight.enums.StatusMatricula;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AtualizarMatriculaDTO {
    private Long id;
    private StatusMatricula status;
    @NotNull(message = "não pode ser nulo !")
    private Double valor;
}
