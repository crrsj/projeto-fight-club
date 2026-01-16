package br.com.fight.dto;

import br.com.fight.enums.TipoModalidade;
import lombok.Data;

@Data
public class AtualizarModalidadeDTO {
    private Long id;
    private TipoModalidade tipoModalidade;
}
