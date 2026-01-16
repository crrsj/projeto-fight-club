package br.com.fight.excessoes;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class ExcessoesGlobais {

    @ExceptionHandler(AlunoNaoEncontrado.class)
    public ResponseEntity<MensagemDeErro>alunoNaoEncontrado(){
        var msg = new MensagemDeErro(HttpStatus.NOT_FOUND,"Aluno não encontrado !");
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(msg);
    }

    @ExceptionHandler(MatriculaNaoEncontrada.class)
    public ResponseEntity<MensagemDeErro>matriculaNaoEncontrada(){
        var msg = new MensagemDeErro(HttpStatus.NOT_FOUND,"Matricula não encontrada !");
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(msg);
    }
    @ExceptionHandler(ModalidadeNaoEncontrada.class)
    public ResponseEntity<MensagemDeErro>modalidadeNaoEncontrada(){
        var msg = new MensagemDeErro(HttpStatus.NOT_FOUND,"Modalidade não encontrada !");
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(msg);
    }

    @ExceptionHandler(ProfessorNaoEncontrado.class)
    public ResponseEntity<MensagemDeErro>professorNaoEncontrado(){
        var msg = new MensagemDeErro(HttpStatus.NOT_FOUND,"Professor não encontrada !");
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(msg);
    }

    public ResponseEntity<?>validandoCampos(MethodArgumentNotValidException ex){
        var erros = ex.getFieldErrors();
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(erros.stream().map(ValidarCampos::new).toList());
    }
}
