import React from 'react';
import { useRecipe } from '../context/RecipeContext';

const Pagination = () => {
  const { page, setPage, pagination } = useRecipe();
  const { totalPages } = pagination;

  if (!totalPages || totalPages <= 1) return null;

  return (
    <div className="pagination">
      <button
        onClick={() => setPage(p => p - 1)}
        disabled={page === 1}
      >
        ← Prev
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map(num => (
        <button
          key={num}
          className={page === num ? 'active' : ''}
          onClick={() => setPage(num)}
        >
          {num}
        </button>
      ))}

      <button
        onClick={() => setPage(p => p + 1)}
        disabled={page === totalPages}
      >
        Next →
      </button>
    </div>
  );
};

export default Pagination;