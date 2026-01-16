package br.com.fight.excessoes;

public class MatriculaNaoEncontrada extends RuntimeException {
    public MatriculaNaoEncontrada(String mensagem) {
        super(mensagem);
    }

    public MatriculaNaoEncontrada() {
        super();
    }
}