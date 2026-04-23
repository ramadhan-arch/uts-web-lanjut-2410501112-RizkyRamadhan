const validateResep = (req, res, next) => {
  const { nama, kategori, tingkat_kesulitan, bahan, langkah } = req.body;

  if (!nama || nama.trim() === '') {
    return res.status(400).json({ success: false, message: 'Nama resep wajib diisi' });
  }
  if (!kategori || kategori.trim() === '') {
    return res.status(400).json({ success: false, message: 'Kategori wajib diisi' });
  }
  if (!tingkat_kesulitan) {
    return res.status(400).json({ success: false, message: 'Tingkat kesulitan wajib diisi' });
  }
  if (!bahan || !Array.isArray(bahan) || bahan.length < 1) {
    return res.status(400).json({ success: false, message: 'Minimal harus ada 1 bahan' });
  }
  if (!langkah || !Array.isArray(langkah) || langkah.length < 1) {
    return res.status(400).json({ success: false, message: 'Minimal harus ada 1 langkah' });
  }

  next();
};

module.exports = validateResep;