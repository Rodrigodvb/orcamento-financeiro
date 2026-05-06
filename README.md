# 💰 Sistema de Controle Financeiro Pessoal
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Express](https://img.shields.io/badge/Express.js-Backend-black)
![MySQL](https://img.shields.io/badge/MySQL-Database-blue)
![dotenv](https://img.shields.io/badge/dotenv-Environment-yellowgreen)
![JavaScript](https://img.shields.io/badge/JavaScript-Frontend-yellow)
![HTML5](https://img.shields.io/badge/HTML5-Markup-orange)
![CSS3](https://img.shields.io/badge/CSS3-Style-blue)
![Chart.js](https://img.shields.io/badge/Chart.js-Graphs-red)
![CORS](https://img.shields.io/badge/CORS-Enabled-lightgrey)
![REST API](https://img.shields.io/badge/API-RESTful-purple)
![License](https://img.shields.io/badge/License-MIT-lightgrey)
![GitHub repo size](https://img.shields.io/github/repo-size/seu-usuario/seu-repo)
![GitHub stars](https://img.shields.io/github/stars/seu-usuario/seu-repo)
![GitHub forks](https://img.shields.io/github/forks/seu-usuario/seu-repo)

Aplicação web full stack para gerenciamento de finanças pessoais, permitindo o controle de receitas e despesas com visualização em gráficos e interface moderna.

## 🚀 Funcionalidades
✅ Cadastro de receitas e despesas
✅ Listagem de transações em tempo real
✅ Edição e exclusão de registros
✅ Cálculo automático do saldo
✅ Gráfico de receitas vs despesas
✅ Gráfico de gastos por categoria
✅ Interface responsiva (mobile e desktop)

## 🛠 Tecnologias Utilizadas
### 🔹 Backend
Node.js
Express
MySQL
dotenv
### 🔹 Frontend
HTML5
CSS3
JavaScript
Chart.js

## 📂 Estrutura do Projeto
/backend
  ├── server.js
  ├── db.js
  └── routes/
      └── transacoes.js

/frontend
  ├── index.html
  ├── style.css
  └── app.js

## ⚙️ Configuração do Ambiente
1. Clone o repositório
git clone https://github.com/Rodrigodvb/orcamento-financeiro.git
2. Instale as dependências
npm install
3. Configure o arquivo .env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=orcamento_financeiro

### 🗄️ Banco de Dados
CREATE DATABASE orcamento_financeiro;

USE orcamento_financeiro;

CREATE TABLE transacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    descricao VARCHAR(255),
    valor DECIMAL(10,2),
    tipo ENUM('receita','despesa'),
    categoria VARCHAR(100),
    data DATE
);

## ▶️ Como Executar
🔹 Backend
node backend/server.js
🔹 Frontend

Abra:

frontend/index.html

ou use Live Server.

## 📊 Gráficos
📌 Receitas vs Despesas
📌 Por Categoria

## 📱 Responsividade
Desktop
Tablet
Celular

## 🧠 Melhorias Futuras
🔐 Login (JWT)
📅 Filtro por período
📈 Evolução mensal
🌙 Dark mode
🪟 Modal de edição

## 👨‍💻 Autor
Rodrigo Barbosa
Projeto para estudo de desenvolvimento full stack.
