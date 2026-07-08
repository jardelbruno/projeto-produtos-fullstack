package com.example.jardel.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.jardel.model.Produto;

@Repository
public interface ProdutoRepository extends JpaRepository<Produto, Long> { 
    // Certifique-se de que diz "interface" e não "class" ali em cima!
}