const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

const dbConfig = {
  host: process.env.DB_HOST || 'mysql',
  user: process.env.DB_USER || 'appuser',
  password: process.env.DB_PASSWORD || 'apppass',
  database: process.env.DB_NAME || 'alunosdb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool;

async function startDatabase() {
  let connected = false;
  while (!connected) {
    try {
      pool = mysql.createPool(dbConfig);
      await pool.query('SELECT 1');
      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          nome VARCHAR(255) NOT NULL,
          matricula VARCHAR(50) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      connected = true;
      console.log('Conectado ao MySQL e tabela users verificada.');
    } catch (error) {
      console.error('Aguardando MySQL iniciar...', error.message);
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
}

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.post('/users', async (req, res) => {
  try {
    const { nome, matricula } = req.body;
    if (!nome || !matricula) {
      return res.status(400).json({ error: 'Nome e matrícula são obrigatórios.' });
    }

    const [result] = await pool.query(
      'INSERT INTO users (nome, matricula) VALUES (?, ?)',
      [nome.trim(), matricula.trim()]
    );

    res.status(201).json({ id: result.insertId, nome: nome.trim(), matricula: matricula.trim() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/users', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, nome, matricula, created_at FROM users ORDER BY id DESC');
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

startDatabase().then(() => {
  app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));
});
