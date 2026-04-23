const db = require('../config/db');

// GET semua resep (dengan filter & pagination)
exports.getAllResep = async (req, res) => {
  try {
    const { kategori, tingkat_kesulitan, page = 1, limit = 6 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let baseQuery = 'FROM resep WHERE 1=1';
    let params = [];

    if (kategori && kategori !== '') {
      baseQuery += ' AND kategori = ?';
      params.push(kategori);
    }
    if (tingkat_kesulitan && tingkat_kesulitan !== '') {
      baseQuery += ' AND tingkat_kesulitan = ?';
      params.push(tingkat_kesulitan);
    }

    // Hitung total data
    const [countResult] = await db.query(`SELECT COUNT(*) as total ${baseQuery}`, params);
    const total = countResult[0].total;

    // Ambil data dengan limit & offset
    const [resep] = await db.query(
      `SELECT * ${baseQuery} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), offset]
    );

    // Gabungkan bahan & langkah ke tiap resep
    for (let r of resep) {
      const [bahan] = await db.query('SELECT * FROM bahan WHERE resep_id = ?', [r.id]);
      const [langkah] = await db.query(
        'SELECT * FROM langkah WHERE resep_id = ? ORDER BY urutan ASC', [r.id]
      );
      r.bahan = bahan;
      r.langkah = langkah;
    }

    res.json({
      success: true,
      data: resep,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error: ' + err.message });
  }
};

// GET detail resep by ID
exports.getResepById = async (req, res) => {
  try {
    const { id } = req.params;
    const [resep] = await db.query('SELECT * FROM resep WHERE id = ?', [id]);

    if (resep.length === 0) {
      return res.status(404).json({ success: false, message: 'Resep tidak ditemukan' });
    }

    const [bahan] = await db.query('SELECT * FROM bahan WHERE resep_id = ?', [id]);
    const [langkah] = await db.query(
      'SELECT * FROM langkah WHERE resep_id = ? ORDER BY urutan ASC', [id]
    );

    res.json({
      success: true,
      data: { ...resep[0], bahan, langkah }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST tambah resep baru
exports.createResep = async (req, res) => {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    const { nama, kategori, tingkat_kesulitan, deskripsi, bahan, langkah } = req.body;

    const [result] = await conn.query(
      'INSERT INTO resep (nama, kategori, tingkat_kesulitan, deskripsi) VALUES (?, ?, ?, ?)',
      [nama, kategori, tingkat_kesulitan, deskripsi || '']
    );
    const resepId = result.insertId;

    for (const b of bahan) {
      if (b && b.trim() !== '') {
        await conn.query(
          'INSERT INTO bahan (resep_id, nama_bahan) VALUES (?, ?)',
          [resepId, b.trim()]
        );
      }
    }

    for (let i = 0; i < langkah.length; i++) {
      if (langkah[i] && langkah[i].trim() !== '') {
        await conn.query(
          'INSERT INTO langkah (resep_id, urutan, deskripsi) VALUES (?, ?, ?)',
          [resepId, i + 1, langkah[i].trim()]
        );
      }
    }

    await conn.commit();
    res.status(201).json({
      success: true,
      message: 'Resep berhasil ditambahkan',
      id: resepId
    });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  } finally {
    conn.release();
  }
};

// DELETE resep by ID
exports.deleteResep = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM resep WHERE id = ?', [id]);
    res.json({ success: true, message: 'Resep berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};