import express from 'express';

const app = express();
app.use(express.json()); // Permite que o Express entenda requisições com corpo JSON

// Banco de dados em memória simulando dados da Champions League
let times = [
    { id: "1", nome: "Real Madrid", pais: "Espanha", titulos: 15, grupo: "A" },
    { id: "2", nome: "Manchester City", pais: "Inglaterra", titulos: 1, grupo: "A" },
    { id: "3", nome: "Bayern de Munique", pais: "Alemanha", titulos: 6, grupo: "B" },
    { id: "4", nome: "Paris Saint-Germain", pais: "França", titulos: 0, grupo: "B" }
];

// --- ROTAS DA API (CRUD) ---

// 1. GET - Listar todos os times ou filtrar por grupo (Ex: /times?grupo=A)
app.get('/times', (req, res) => {
    const { grupo } = req.query;
    
    if (grupo) {
        const timesFiltrados = times.filter(t => t.grupo.toUpperCase() === grupo.toUpperCase());
        return res.json(timesFiltrados);
    }
    
    return res.json(times);
});

// 2. GET - Buscar detalhes de um time específico pelo ID
app.get('/times/:id', (req, res) => {
    const { id } = req.params;
    const time = times.find(t => t.id === id);
    
    if (!time) {
        return res.status(404).json({ erro: "Time não encontrado na competição." });
    }
    
    return res.json(time);
});

// 3. POST - Cadastrar um novo time na competição
app.post('/times', (req, res) => {
    const { nome, pais, titulos, grupo } = req.body;

    if (!nome || !pais || !grupo) {
        return res.status(400).json({ erro: "Nome, país e grupo são campos obrigatórios." });
    }

    const novoTime = {
        id: String(times.length + 1),
        nome,
        pais,
        titulos: Number(titulos) || 0,
        grupo: grupo.toUpperCase()
    };

    times.push(novoTime);
    return res.status(201).json(novoTime);
});

// 4. PUT - Atualizar dados de um time (Ex: quantidade de títulos ou grupo)
app.put('/times/:id', (req, res) => {
    const { id } = req.params;
    const { nome, pais, titulos, grupo } = req.body;

    const timeIndex = times.findIndex(t => t.id === id);

    if (timeIndex === -1) {
        return res.status(404).json({ erro: "Time não encontrado." });
    }

    times[timeIndex] = {
        id,
        nome: nome || times[timeIndex].nome,
        pais: pais || times[timeIndex].pais,
        titulos: titulos !== undefined ? Number(titulos) : times[timeIndex].titulos,
        grupo: grupo ? grupo.toUpperCase() : times[timeIndex].grupo
    };

    return res.json(times[timeIndex]);
});

// 5. DELETE - Remover um time da tabela/competição
app.delete('/times/:id', (req, res) => {
    const { id } = req.params;
    const timeIndex = times.findIndex(t => t.id === id);

    if (timeIndex === -1) {
        return res.status(404).json({ erro: "Time não encontrado." });
    }

    times = times.filter(t => t.id !== id);
    return res.status(204).send(); // Retorna sucesso sem conteúdo no corpo
});

// Inicialização do servidor na porta 3000
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API da Champions League rodando em http://localhost:${PORT}`);
});