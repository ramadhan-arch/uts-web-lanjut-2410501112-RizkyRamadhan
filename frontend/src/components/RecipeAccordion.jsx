import React, { useState } from 'react';

const RecipeAccordion = ({ recipe }) => {
  const [open, setOpen] = useState(false);

  const badgeColor = {
    'Mudah': '#4caf50',
    'Sedang': '#ff9800',
    'Sulit': '#f44336'
  };

  return (
    <div className="recipe-card">
      <div className="recipe-header" onClick={() => setOpen(!open)}>
        <div className="recipe-title-row">
          <h3>{recipe.nama}</h3>
          <span className="badge" style={{ background: badgeColor[recipe.tingkat_kesulitan] }}>
            {recipe.tingkat_kesulitan}
          </span>
        </div>
        <div className="recipe-meta">
          <span className="kategori-tag">{recipe.kategori}</span>
          <span className="toggle-icon">{open ? '▲ Tutup' : '▼ Lihat Resep'}</span>
        </div>
      </div>

      {/* Collapsible body dengan CSS transition */}
      <div className={`recipe-body ${open ? 'open' : ''}`}>
        {recipe.deskripsi && (
          <p className="deskripsi">{recipe.deskripsi}</p>
        )}

        <div className="two-column">
          <div>
            <h4>🧂 Bahan-bahan</h4>
            <ul>
              {recipe.bahan.map((b, i) => (
                <li key={i}>{b.nama_bahan}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4>📋 Langkah-langkah</h4>
            <ol>
              {recipe.langkah.map((l, i) => (
                <li key={i}>{l.deskripsi}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeAccordion;