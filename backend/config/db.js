const mysql = require('mysql2');
require('dotenv').config();

const rawHost = process.env.DB_HOST?.trim();
let connectionUrl;
let host;
let port;
let user = process.env.DB_USER;
let password = process.env.DB_PASSWORD;
let database = process.env.DB_NAME;

if (rawHost && /^mysql(?:\+tcp)?:\/\//i.test(rawHost)) {
  try {
    connectionUrl = new URL(rawHost);
  } catch {
    throw new Error('DB_HOST contiene una URI MySQL inválida.');
  }
  host = connectionUrl.hostname;
  port = Number(connectionUrl.port);
  user = decodeURIComponent(connectionUrl.username) || user;
  password = decodeURIComponent(connectionUrl.password) || password;
  database = decodeURIComponent(connectionUrl.pathname.replace(/^\/+/, '')) || database;
} else {
  host = rawHost?.replace(/^tcp:\/\/|^https?:\/\//i, '').split('/')[0];
  port = Number(process.env.DB_PORT);
}

if (!host || host.includes('://')) {
  throw new Error('DB_HOST debe contener solo el nombre del servidor MySQL, sin protocolo.');
}
if (!Number.isSafeInteger(port) || port < 1) {
  throw new Error('DB_PORT debe contener un puerto válido.');
}

const pool = mysql.createPool({
  host,
  user,
  password,
  database,
  port,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
  ssl: {
    rejectUnauthorized: false
  }
});

pool.getConnection((error, connection) => {
  if (error) {
    console.error('Error conectando a MySQL:', error);
    return;
  }

  console.log(`Conexión a MySQL (${database}) establecida correctamente`);
  connection.release();
});

module.exports = pool;
