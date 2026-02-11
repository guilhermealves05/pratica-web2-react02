# Prática React 02 - Consumo de APIs e Roteamento

Este projeto é a continuação da Prática 01 da disciplina de **Programação Web II**, focado na implementação de roteamento com React Router DOM e consumo de API simulada (JSON Server) para cadastro e visualização de veículos.

## 👨‍🎓 Alunos
* **Guilherme Alves dos Santos**
* **Paulo Cosmo da Silva Clarentino**

---

## 🚀 Funcionalidades

* **Listagem de Veículos:** Exibição dinâmica dos veículos cadastrados na API.
* **Cadastro de Veículos:** Formulário para inserção de novos anúncios via método POST.
* **Detalhes do Anúncio:** Rota dinâmica (`/anuncio/:id`) para visualização completa das informações do veículo.
* **Navegação SPA:** Uso do `react-router-dom` para navegação sem recarregamento da página.

## 🛠️ Tecnologias Utilizadas

* [React](https://react.dev/) (Vite)
* [TypeScript](https://www.typescriptlang.org/)
* [React Router DOM](https://reactrouter.com/)
* [JSON Server](https://github.com/typicode/json-server) (Fake API)

---

## 📦 Como Rodar o Projeto

Este projeto necessita de **dois terminais** rodando simultaneamente (um para o Frontend e outro para o Backend).

### 1. Clonar e Instalar Dependências

```bash
# Clone o repositório
git clone <https://github.com/guilhermealves05/pratica-web2-react02.git>

# Entre na pasta do projeto
cd pratica-react-02

# Instale as dependências
npm install