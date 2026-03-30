const Database = require('better-sqlite3');
const path = require('path');

//crear/conectar la base de datos
const db = new Database(
    path.join(__dirname,'../../database.db')
);

//crear tablas si no existen
db.exec(`CREATE TABLE IF NOT EXISTS usuarios (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre     TEXT NOT NULL,
  email      TEXT UNIQUE NOT NULL,
  password   TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

db.exec(`CREATE TABLE IF NOT EXISTS tareas (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario_id  INTEGER NOT NULL,
  titulo      TEXT NOT NULL,
  descripcion TEXT,
  estado      TEXT DEFAULT 'pendiente',
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
)`);
    console.log('✅ Base de datos conectada');
    module.exports = db;

