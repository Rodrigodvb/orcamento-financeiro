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
&emsp;✅ Cadastro de receitas e despesas<br>
&emsp;✅ Listagem de transações em tempo real<br>
&emsp;✅ Edição e exclusão de registros<br>
&emsp;✅ Cálculo automático do saldo<br>
&emsp;✅ Gráfico de receitas vs despesas<br>
&emsp;✅ Gráfico de gastos por categoria<br>
&emsp;✅ Interface responsiva (mobile e desktop)

## 🛠 Tecnologias Utilizadas
### &emsp; 🔹 Backend<br>
&emsp;&emsp;Node.js<br>
&emsp;&emsp;Express<br>
&emsp;&emsp;MySQL<br>
&emsp;&emsp;dotenv<br>
### &emsp; 🔹 Frontend<br>
&emsp;&emsp;HTML5<br>
&emsp;&emsp;CSS3<br>
&emsp;&emsp;JavaScript<br>
&emsp;&emsp;Chart.js<br>

## 📂 Estrutura do Projeto
/backend<br>
&emsp;&emsp;  ├── server.js<br>
&emsp;&emsp;  ├── db.js<br>
&emsp;&emsp;  └── routes/<br>
&emsp;&emsp;&emsp;&emsp;&emsp;      └── transacoes.js<br>

/frontend<br>
&emsp;&emsp;  ├── index.html<br>
&emsp;&emsp;  ├── style.css<br>
&emsp;&emsp;  └── app.js<br>

## ⚙️ Configuração do Ambiente
&emsp;1. Clone o repositório<br>
&emsp;&emsp;git clone https://github.com/Rodrigodvb/orcamento-financeiro.git<br>
&emsp;2. Instale as dependências<br>
&emsp;&emsp;npm install<br>
&emsp;3. Configure o arquivo .env<br>
&emsp;&emsp;DB_HOST=localhost<br>
&emsp;&emsp;DB_USER=root<br>
&emsp;&emsp;DB_PASSWORD=sua_senha<br>
&emsp;&emsp;DB_NAME=orcamento_financeiro<br>

## 🗄️ Banco de Dados
&emsp;CREATE DATABASE orcamento_financeiro;<br>

&emsp;USE orcamento_financeiro;<br>

&emsp;CREATE TABLE transacoes (<br>
&emsp;&emsp;&emsp;    id INT AUTO_INCREMENT PRIMARY KEY,<br>
&emsp;&emsp;&emsp;    descricao VARCHAR(255),<br>
&emsp;&emsp;&emsp;    valor DECIMAL(10,2),<br>
&emsp;&emsp;&emsp;    tipo ENUM('receita','despesa'),<br>
&emsp;&emsp;&emsp;    categoria VARCHAR(100),<br>
&emsp;&emsp;&emsp;    data DATE<br>
);

## ▶️ Como Executar
&emsp;🔹 Backend<br>
&emsp;&emsp;&emsp;node backend/server.js<br>

&emsp;🔹 Frontend<br>
&emsp;&emsp;Abra:<br>
&emsp;&emsp;&emsp;frontend/index.html ou use Live Server.

## 📊 Gráficos
📌 Receitas vs Despesas
📌 Por Categoria

## 📱 Responsividade
&emsp;Desktop<br>
&emsp;Tablet<br>
&emsp;Celular<br>

## 🧠 Melhorias Futuras
&emsp;🔐 Login (JWT)<br>
&emsp;📅 Filtro por período<br>
&emsp;📈 Evolução mensal<br>
&emsp;🌙 Dark mode<br>
&emsp;🪟 Modal de edição<br>

## 👨‍💻 Autor
&emsp;Rodrigo Barbosa<br>

Projeto para estudo de desenvolvimento full stack.
