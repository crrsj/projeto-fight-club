package br.com.fight.repository;

import br.com.fight.entity.Modalidade;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ModalidadeRepository extends JpaRepository<Modalidade,Long> {
}
