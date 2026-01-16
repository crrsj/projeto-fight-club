package br.com.fight.excessoes;

public class AlunoNaoEncontrado extends RuntimeException {
    public AlunoNaoEncontrado(String mensagem) {
        super(mensagem);
    }

    public AlunoNaoEncontrado() {
        super();
    }
}
