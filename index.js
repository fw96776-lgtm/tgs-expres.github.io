const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password@123',
  database: 'otomotofi'
});

db.connect(err => {
  if (err) {
    console.error('Gagal konek ke database:', err);
  } else {
    console.log('Terhubung ke database MySQL (otomotif)');
  }
});

app.get('/motor', (req, res) => {
  db.query('SELECT * FROM motor', (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

app.post('/motor', (req, res) => {
  const { merk, tipe, tahun, warna, harga } = req.body;
  db.query(
    'INSERT INTO motor (merk, tipe, tahun, warna, harga) VALUES (?, ?, ?, ?, ?)',
    [merk, tipe, tahun, warna, harga],
    (err, result) => {
      if (err) throw err;
      res.json({ message: 'Data motor berhasil ditambahkan', id: result.insertId });
    }
  );
});

app.get('/motor/:id', (req, res) => {
  db.query('SELECT * FROM motor WHERE id = ?', [req.params.id], (err, result) => {
    if (err) throw err;
    res.json(result[0]);
  });
});

app.put('/motor/:id', (req, res) => {
  const { merk, tipe, tahun, warna, harga } = req.body;
  db.query(
    'UPDATE motor SET merk=?, tipe=?, tahun=?, warna=?, harga=? WHERE id=?',
    [merk, tipe, tahun, warna, harga, req.params.id],
    (err) => {
      if (err) throw err;
      res.json({ message: 'Data motor berhasil diperbarui' });
    }
  );
});

app.delete('/motor/:id', (req, res) => {
  db.query('DELETE FROM motor WHERE id = ?', [req.params.id], (err) => {
    if (err) throw err;
    res.json({ message: 'Data motor berhasil dihapus' });
  });
});

app.listen(3000, () => console.log('Server berjalan di port 3000'));
