package br.com.fight.entity;

import br.com.fight.enums.MeioPagamento;
import br.com.fight.enums.StatusMatricula;
import br.com.fight.enums.TipoPagamento;
import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Data
@Table(name = "matriculas")
public class Matricula {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private LocalDate dataMatricula;
    @Enumerated(EnumType.STRING)
    private TipoPagamento tipoPagamento;
    private String demaisPagamentos;
    @Enumerated(EnumType.STRING)
    private MeioPagamento meioPagamento;
    private Double valor;
    @Enumerated(EnumType.STRING)
    private StatusMatricula status;
    @Column(columnDefinition = "TEXT")
    private String obs;
    @ManyToOne
    @JoinColumn(name = "alunoId")
    @JsonIgnore
    private Aluno aluno;


}
