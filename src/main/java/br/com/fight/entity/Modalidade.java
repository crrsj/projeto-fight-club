package br.com.fight.entity;

import br.com.fight.enums.TipoModalidade;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Entity
@Table(name = "modalidades")
@Data
public class Modalidade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Enumerated(EnumType.STRING)
    private TipoModalidade tipoModalidade;
    @ManyToOne
    @JoinColumn(name = "alunoId")
    @JsonIgnore
    private Aluno aluno;
    @OneToMany(mappedBy = "modalidade",cascade = CascadeType.ALL)
    private List<Professor>professores;
}
