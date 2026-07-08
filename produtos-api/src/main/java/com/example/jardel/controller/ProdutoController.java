package com.example.jardel.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.jardel.model.Produto;
import com.example.jardel.service.ProdutoService;

@RestController
@RequestMapping("/produtos")
@CrossOrigin(origins = "*") // O "*" permite que qualquer página HTML (mesmo local) acesse a API temporariamente
public class ProdutoController {

    @Autowired
    private ProdutoService produtoService;

    @PostMapping
    public Produto criar(@RequestBody Produto produto) {
        return produtoService.cadastrarProduto(produto);
    }

    @GetMapping
    public List<Produto> listar() {
        return produtoService.listarTodos();
    }
}