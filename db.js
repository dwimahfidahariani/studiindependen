const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "perpustakaan_db",
  password: "fifi1234",
  port: 5433,
});

pool.connect((err, client, release) => {
  if (err) {
    return console.error("Koneksi gagal:", err.stack);
  }
  console.log("Database terhubung!");
  release();
});

module.exports = pool;