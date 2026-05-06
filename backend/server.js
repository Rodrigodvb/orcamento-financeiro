const express = require('express');
const cors = require('cors');
const app = express();

const transacoesRoutes = require('./routes/transacoes');

app.use(cors());
app.use(express.json());

app.use('/transacoes', transacoesRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});