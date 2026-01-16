package br.com.fight.excessoes;

import org.springframework.validation.FieldError;

public record ValidarCampos(String campo, String mensagem) {
    public ValidarCampos(FieldError erros){
        this(erros.getField(), erros.getDefaultMessage());
    }
}
