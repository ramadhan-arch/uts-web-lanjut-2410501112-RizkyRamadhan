import React, { useState } from 'react';
import axios from 'axios';
import { useRecipe } from '../context/RecipeContext';

const Modal = ({ onClose }) => {
  const { fetchRecipes } = useRecipe();
  const [form, setForm] = useState({
    nama: '',
    kategori: '',
    tingkat_kesulitan: '',
    deskripsi: '',
    bahan: [''],
    langkah: ['']
  });
  const [status, setStatus] = useState(null); // null | 'success' | 'error'
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleDynamicChange = (field, index, value) => {
    const updated = [...form[field]];
    updated[index] = value;
    setForm(prev => ({ ...prev, [field]: updated }));
  };

  const handleAddField = (field) => {
    setForm(prev => ({ ...prev, [field]: [...prev[field], ''] }));
  };

  const handleRemoveField = (field, index) => {
    if (form[field].length <= 1) return;
    const updated = form[field].filter((_, i) => i !== index);
    setForm(prev => ({ ...prev, [field]: updated }));
  };

  const validate = () => {
    const bahanValid = form.bahan.filter(b => b.trim() !== '');
    const langkahValid = form.langkah.filter(l => l.trim() !== '');
    if (!form.nama.trim()) return 'Nama resep wajib diisi';
    if (!form.kategori.trim()) return 'Kategori wajib diisi';
    if (!form.tingkat_kesulitan) return 'Tingkat kesulitan wajib dipilih';
    if (bahanValid.length < 1) return 'Minimal 1 bahan harus diisi';
    if (langkahValid.length < 1) return 'Minimal 1 langkah harus diisi';
    return null;
  };

  const handleSubmit = async () => {
    const error = validate();
    if (error) {
      alert('⚠️ ' + error);
      return;
    }

    const confirmed = window.confirm('Yakin ingin menambahkan resep ini?');
    if (!confirmed) return;

    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/resepUMKM', {
        ...form,
        bahan: form.bahan.filter(b => b.trim() !== ''),
        langkah: form.langkah.filter(l => l.trim() !== '')
      });
      setStatus('success');
      fetchRecipes();
      setTimeout(() => onClose(), 2000);
    } catch (err) {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🍳 Tambah Resep Baru</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>Nama Resep *</label>
            <input
              name="nama" value={form.nama}
              onChange={handleChange}
              placeholder="Contoh: Rendang Sapi"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Kategori *</label>
              <select name="kategori" value={form.kategori} onChange={handleChange}>
                <option value="">Pilih Kategori</option>
                {['Sup','Goreng','Bakar','Kukus','Sambal'].map(k => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Tingkat Kesulitan *</label>
              <select name="tingkat_kesulitan" value={form.tingkat_kesulitan} onChange={handleChange}>
                <option value="">Pilih Kesulitan</option>
                <option value="Mudah">Mudah</option>
                <option value="Sedang">Sedang</option>
                <option value="Sulit">Sulit</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Deskripsi</label>
            <textarea
              name="deskripsi" value={form.deskripsi}
              onChange={handleChange}
              placeholder="Deskripsi singkat resep..."
              rows={2}
            />
          </div>

          {/* Dynamic Bahan */}
          <div className="form-group">
            <label>Bahan-bahan * (min. 1)</label>
            {form.bahan.map((b, i) => (
              <div key={i} className="dynamic-field">
                <input
                  value={b}
                  onChange={e => handleDynamicChange('bahan', i, e.target.value)}
                  placeholder={`Bahan ${i + 1}`}
                />
                <button
                  className="btn-remove"
                  onClick={() => handleRemoveField('bahan', i)}
                  disabled={form.bahan.length <= 1}
                >✕</button>
              </div>
            ))}
            <button className="btn-add" onClick={() => handleAddField('bahan')}>
              + Tambah Bahan
            </button>
          </div>

          {/* Dynamic Langkah */}
          <div className="form-group">
            <label>Langkah-langkah * (min. 1)</label>
            {form.langkah.map((l, i) => (
              <div key={i} className="dynamic-field">
                <textarea
                  value={l}
                  onChange={e => handleDynamicChange('langkah', i, e.target.value)}
                  placeholder={`Langkah ${i + 1}`}
                  rows={2}
                />
                <button
                  className="btn-remove"
                  onClick={() => handleRemoveField('langkah', i)}
                  disabled={form.langkah.length <= 1}
                >✕</button>
              </div>
            ))}
            <button className="btn-add" onClick={() => handleAddField('langkah')}>
              + Tambah Langkah
            </button>
          </div>

          {/* Feedback */}
          {status === 'success' && (
            <div className="feedback success">✅ Resep berhasil ditambahkan!</div>
          )}
          {status === 'error' && (
            <div className="feedback error">❌ Gagal menambahkan resep. Coba lagi.</div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Batal</button>
          <button
            className="btn-primary"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Menyimpan...' : '💾 Simpan Resep'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;