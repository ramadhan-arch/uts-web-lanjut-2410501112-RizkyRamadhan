import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [filters, setFilters] = useState({
    kategori: '',
    tingkat_kesulitan: ''
  });
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0, totalPages: 1
  });
  const [loading, setLoading] = useState(false);

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 6 };
      if (filters.kategori) params.kategori = filters.kategori;
      if (filters.tingkat_kesulitan) params.tingkat_kesulitan = filters.tingkat_kesulitan;

      const res = await axios.get('http://localhost:5000/api/resepUMKM', { params });
      setRecipes(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error('Error fetching:', err);
    } finally {
      setLoading(false);
    }
  };

  // Reaktif terhadap perubahan filter & halaman
  useEffect(() => {
    fetchRecipes();
  }, [filters, page]);

  const updateFilter = (newFilter) => {
    setFilters(prev => ({ ...prev, ...newFilter }));
    setPage(1); // Reset ke halaman 1
  };

  return (
    <RecipeContext.Provider value={{
      recipes,
      filters,
      updateFilter,
      page,
      setPage,
      pagination,
      loading,
      fetchRecipes
    }}>
      {children}
    </RecipeContext.Provider>
  );
};

export const useRecipe = () => useContext(RecipeContext);