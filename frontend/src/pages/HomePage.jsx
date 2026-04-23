import React, { useState } from 'react';
import { useRecipe } from '../context/RecipeContext';
import RecipeAccordion from '../components/RecipeAccordion';
import FilterDropdown from '../components/FilterDropdown';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';

const HomePage = () => {
  const { recipes, loading, pagination } = useRecipe();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="container">
      {/* Header */}
      <div className="hero">
        <h1>🍜 Resep Makanan Nusantara</h1>
        <p>Temukan dan bagikan resep masakan tradisional Indonesia</p>
      </div>

      {/* Top Bar: Filter + Tombol Tambah */}
      <div className="top-bar">
        <FilterDropdown />
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          + Tambah Resep
        </button>
      </div>

      {/* Info jumlah hasil */}
      <p className="result-info">
        Menampilkan {recipes.length} dari {pagination.total || 0} resep
      </p>

      {/* Daftar Resep */}
      {loading ? (
        <div className="loading">⏳ Memuat resep...</div>
      ) : recipes.length === 0 ? (
        <div className="empty">😕 Tidak ada resep ditemukan</div>
      ) : (
        <div className="recipe-grid">
          {recipes.map(r => (
            <RecipeAccordion key={r.id} recipe={r} />
          ))}
        </div>
      )}

      {/* Pagination */}
      <Pagination />

      {/* Modal Tambah Resep */}
      {showModal && <Modal onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default HomePage;