package br.com.fight.excessoes;

public class ModalidadeNaoEncontrada extends RuntimeException {
    public ModalidadeNaoEncontrada(String mensagem) {
        super(mensagem);
    }

    public ModalidadeNaoEncontrada() {
        super();
    }
}
