import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');

  const API_URL = "http://localhost:8080/produtos";

  // Buscar produtos do Spring Boot (GET)
  const carregarProdutos = async () => {
    try {
      const resposta = await axios.get(API_URL);
      setProdutos(resposta.data);
    } catch (erro) {
      console.error("Erro ao buscar produtos:", erro);
      alert("Não foi possível conectar à API Spring Boot. Verifique se ela está rodando na porta 8080!");
    }
  };

  // Carrega a lista assim que a página abre
  useEffect(() => {
    carregarProdutos();
  }, []);

  // Cadastrar um novo produto (POST)
  const handleSalvar = async (e) => {
    e.preventDefault();
    if (!nome || !preco) return alert("Preencha todos os campos!");

    try {
      await axios.post(API_URL, {
        nome: nome,
        preco: parseFloat(preco)
      });
      
      // Limpa os campos do formulário e atualiza a lista
      setNome('');
      setPreco('');
      carregarProdutos();
    } catch (erro) {
      console.error("Erro ao salvar produto:", erro);
    }
  };

  return (
    <div className="container">
      <h1>SISTEMA FULL STACK - JARDEL</h1>
      
      {/* Formulário de Cadastro */}
      <form onSubmit={handleSalvar} className="form-cadastro">
        <input 
          type="text" 
          placeholder="Nome do Produto" 
          value={nome} 
          onChange={(e) => setNome(e.target.value)} 
        />
        <input 
          type="number" 
          step="0.01" 
          placeholder="Preço (Ex: 250.00)" 
          value={preco} 
          onChange={(e) => setPreco(e.target.value)} 
        />
        <button type="submit">Cadastrar Produto</button>
      </form>

      <hr />

      {/* Tabela de Exibição */}
      <h2>Produtos Cadastrados</h2>
      <table className="tabela-produtos">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Preço</th>
          </tr>
        </thead>
        <tbody>
          {produtos.length === 0 ? (
            <tr><td colSpan="3">Nenhum produto encontrado.</td></tr>
          ) : (
            produtos.map((produto) => (
              <tr key={produto.id}>
                <td>{produto.id}</td>
                <td>{produto.nome}</td>
                <td>R$ {produto.preco.toFixed(2)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;