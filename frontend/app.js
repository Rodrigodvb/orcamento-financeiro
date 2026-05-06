const API = 'http://localhost:3000/transacoes';

const form = document.getElementById('form');
const saldoEl = document.getElementById('saldo');
const lista = document.getElementById('lista');

// inputs
const descricao = document.getElementById('descricao');
const valor = document.getElementById('valor');
const tipo = document.getElementById('tipo');
const categoria = document.getElementById('categoria');
const dataInput = document.getElementById('data');

let chartTotal;
let chartCategoria;

// CARREGAR DADOS
 
async function loadData() {
    const res = await fetch(API);

    if (!res.ok) {
        alert('Erro ao carregar dados');
        return;
    }

    const dados = await res.json();

    lista.innerHTML = '';

    let saldo = 0;
    let receitas = 0;
    let despesas = 0;
    let categorias = {};

    dados.forEach(t => {
        const valorNum = parseFloat(t.valor);

        if (t.tipo === 'receita') {
            saldo += valorNum;
            receitas += valorNum;
        } else {
            saldo -= valorNum;
            despesas += valorNum;
        }

        // categoria com fallback
        const cat = t.categoria || 'Outros';
        categorias[cat] = (categorias[cat] || 0) + valorNum;

        // formatar valor
        const valorFormatado = valorNum.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

        // criar item
        const li = document.createElement('li');
        li.classList.add(t.tipo);

        li.innerHTML = `
            <span>${t.descricao} - ${valorFormatado}</span>
            <div class="botoes">
                <button class="editar" onclick="editar(${t.id})">✏️</button>
                <button class="excluir" onclick="deletar(${t.id})">🗑️</button>
            </div>
        `;

        lista.appendChild(li);
    });

    // saldo formatado
    saldoEl.innerText = saldo.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    renderGraficoTotal(receitas, despesas);
    renderGraficoCategoria(categorias);
}

// ENVIAR DADOS
 
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // validação correta (AGORA NO LUGAR CERTO)
    if (!descricao.value || !valor.value) {
        alert('Preencha os campos obrigatórios');
        return;
    }

    const novaTransacao = {
        descricao: descricao.value,
        valor: parseFloat(valor.value),
        tipo: tipo.value,
        categoria: categoria.value,
        data: dataInput.value
    };

    const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novaTransacao)
    });

    if (!res.ok) {
        alert('Erro ao salvar');
        return;
    }

    form.reset();
    loadData();
});

// DELETAR
 
async function deletar(id) {
    const res = await fetch(`${API}/${id}`, { method: 'DELETE' });

    if (!res.ok) {
        alert('Erro ao deletar');
        return;
    }

    loadData();
}

// EDITAR
 
async function editar(id) {
    const novadescricao = prompt('Nova descrição:');
    const novovalor = prompt('Novo valor:');

    // validação correta
    if (!novadescricao || !novovalor) return;

    const res = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            descricao: novadescricao,
            valor: parseFloat(novovalor),
            tipo: prompt('Tipo (receita/despesa):'),
            categoria: prompt('Categoria:'),
            data: new Date().toISOString().split('T')[0]
        })
    });

    if (!res.ok) {
        alert('Erro ao atualizar');
        return;
    }

    loadData();
}

// GRÁFICO TOTAL
 
function renderGraficoTotal(receitas, despesas) {
    const ctx = document.getElementById('grafico');

    if (chartTotal) chartTotal.destroy();

    chartTotal = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Receitas', 'Despesas'],
            datasets: [{
                data: [receitas, despesas],
                backgroundColor: ['green', 'red']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// GRÁFICO POR CATEGORIA
 
function renderGraficoCategoria(categorias) {
    const ctx = document.getElementById('graficoCategoria');

    if (chartCategoria) chartCategoria.destroy();

    chartCategoria = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(categorias),
            datasets: [{
                data: Object.values(categorias),
                backgroundColor: [
                    '#4CAF50',
                    '#FF9800',
                    '#2196F3',
                    '#E91E63',
                    '#9C27B0'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// iniciar
loadData();