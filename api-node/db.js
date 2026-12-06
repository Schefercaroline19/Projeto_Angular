// Conexão com o MariaDB. Configure as variáveis no ambiente do Codespace.
const mysql = require('mysql2/promise');

const senha = process.env.DB_PASSWORD;
if (!senha) {
    throw new Error('A variável DB_PASSWORD não foi configurada no ambiente da API.');
}

const pool = mysql.createPool({
    socketPath: process.env.DB_SOCKET_PATH || '/run/mysqld/mysqld.sock',
    host: process.env.DB_HOST || undefined,
    user: process.env.DB_USER || 'dwii_user',
    password: senha,
    database: process.env.DB_NAME || 'dwii_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;
