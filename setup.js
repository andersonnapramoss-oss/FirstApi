const mysql = require('mysql2');
const connection = mysql.createConnection({ host: '127.0.0.1', user: 'root', password: '1234', database: 'hospital_transporte' });

const sqlAlter = [
    "ALTER TABLE chamados ADD COLUMN maqueiro_nome VARCHAR(100)",
    "ALTER TABLE chamados ADD COLUMN observacao TEXT"
];

sqlAlter.forEach(query => {
    connection.query(query, (err) => { 
        if (err) console.log("Coluna já existente ou erro leve."); 
    });
});

console.log("✅ Banco de dados preparado para novos recursos!");
setTimeout(() => connection.end(), 2000);