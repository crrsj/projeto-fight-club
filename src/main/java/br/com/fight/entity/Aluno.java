package br.com.fight.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.engine.internal.Cascade;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "alunos")
@Data
public class Aluno {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nome;
    private LocalDate dataNascimento;
    private String cpf;
    private String telefone;
    private String email;
    @OneToMany(mappedBy = "aluno",cascade = CascadeType.ALL)
    private List<Modalidade>modalidades;
    @OneToMany(mappedBy = "aluno",cascade = CascadeType.ALL)
    private List<Matricula>nmatriculas;
}
