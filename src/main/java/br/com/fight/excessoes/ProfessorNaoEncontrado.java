package br.com.fight.excessoes;

public class ProfessorNaoEncontrado extends RuntimeException {
    public ProfessorNaoEncontrado(String mensagem) {
        super(mensagem);
    }

    public ProfessorNaoEncontrado() {
        super();
    }
}
