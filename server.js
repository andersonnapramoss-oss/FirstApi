const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(__dirname));

const db = mysql.createConnection({ host: '127.0.0.1', user: 'root', password: '1234', database: 'hospital_transporte' });

app.post('/solicitar-transporte', (req, res) => {
    const { paciente, setor, leito, destino_tipo, meio, o2, precaucao, enfermeiro } = req.body;
    const sql = `INSERT INTO chamados (paciente, setor, leito, destino_tipo, meio_transporte, oxigenio, precaucao, enfermeiro_nome, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'PENDENTE')`;
    db.query(sql, [paciente, setor, leito, destino_tipo, meio, o2 ? 1 : 0, precaucao, enfermeiro], () => res.redirect('/enfermeiro.html'));
});

app.get('/api/chamados', (req, res) => {
    db.query("SELECT *, DATE_FORMAT(data_solicitacao, '%H:%i') as hora_sol FROM chamados ORDER BY id DESC", (err, results) => res.json(results));
});

// NOVA ROTA PARA ATUALIZAR COM MAQUEIRO E OBSERVAÇÃO
app.post('/api/atualizar-status', (req, res) => {
    const { id, novoStatus, maqueiro_nome, observacao } = req.body;
    const sql = "UPDATE chamados SET status = ?, maqueiro_nome = ?, observacao = ? WHERE id = ?";
    db.query(sql, [novoStatus, maqueiro_nome || null, observacao || null, id], (err) => {
        if (err) return res.status(500).send(err);
        res.sendStatus(200);
    });
});

app.listen(3000, () => console.log(`🚀 Servidor Pronto`));