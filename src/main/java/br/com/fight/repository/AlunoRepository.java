package br.com.fight.repository;


import br.com.fight.dto.BuscarAlunosDTO;
import br.com.fight.entity.Aluno;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AlunoRepository extends JpaRepository<Aluno,Long> {
    Optional<Aluno> findBycpf(String cpf);
}
