import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Typography,
} from '@mui/material';
import {
  setBrand,
  setCategory,
  setModel,
  setSku,
  setArticle,
  setDateRange,
  resetFilters
} from '../../store/slices/filtersSlice';

const FiltersPanel = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.filters);

  // Mock data for dropdowns - replace with actual data from API
  const brands = ['Brand A', 'Brand B', 'Brand C'];
  const categories = ['Category 1', 'Category 2', 'Category 3'];
  const models = ['Model X', 'Model Y', 'Model Z'];

  const handleReset = () => {
    dispatch(resetFilters());
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h6" gutterBottom>
        Filters
      </Typography>

      <FormControl fullWidth>
        <InputLabel>Brand</InputLabel>
        <Select
          value={filters.brand}
          label="Brand"
          onChange={(e) => dispatch(setBrand(e.target.value))}
        >
          <MenuItem value="">All</MenuItem>
          {brands.map((brand) => (
            <MenuItem key={brand} value={brand}>{brand}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl fullWidth>
        <InputLabel>Category</InputLabel>
        <Select
          value={filters.category}
          label="Category"
          onChange={(e) => dispatch(setCategory(e.target.value))}
        >
          <MenuItem value="">All</MenuItem>
          {categories.map((category) => (
            <MenuItem key={category} value={category}>{category}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl fullWidth>
        <InputLabel>Model</InputLabel>
        <Select
          value={filters.model}
          label="Model"
          onChange={(e) => dispatch(setModel(e.target.value))}
        >
          <MenuItem value="">All</MenuItem>
          {models.map((model) => (
            <MenuItem key={model} value={model}>{model}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        fullWidth
        label="SKU"
        value={filters.sku}
        onChange={(e) => dispatch(setSku(e.target.value))}
      />

      <TextField
        fullWidth
        label="Article"
        value={filters.article}
        onChange={(e) => dispatch(setArticle(e.target.value))}
      />

      <Button
        variant="outlined"
        color="secondary"
        onClick={handleReset}
        fullWidth
      >
        Reset Filters
      </Button>
    </Box>
  );
};

export default FiltersPanel;