import React from 'react';
import { useRecipe } from '../context/RecipeContext';

const KATEGORI = ['Sup', 'Goreng', 'Bakar', 'Kukus', 'Sambal'];
const KESULITAN = ['Mudah', 'Sedang', 'Sulit'];

const FilterDropdown = () => {
  const { filters, updateFilter } = useRecipe();

  return (
    <div className="filter-container">
      <select
        value={filters.kategori}
        onChange={e => updateFilter({ kategori: e.target.value })}
      >
        <option value="">🍽️ Semua Kategori</option>
        {KATEGORI.map(k => (
          <option key={k} value={k}>{k}</option>
        ))}
      </select>

      <select
        value={filters.tingkat_kesulitan}
        onChange={e => updateFilter({ tingkat_kesulitan: e.target.value })}
      >
        <option value="">⭐ Semua Kesulitan</option>
        {KESULITAN.map(k => (
          <option key={k} value={k}>{k}</option>
        ))}
      </select>
    </div>
  );
};

export default FilterDropdown;