import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
} from '@mui/material';
import { brands, categories } from '../data/mockData';
import IndiaMap from './IndiaMap';
import InventoryReport from './InventoryReport';
import DistributionReport from './DistributionReport';
import OrderReport from './OrderReport';

const Dashboard = () => {
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedReport, setSelectedReport] = useState('inventory');

  const reports = {
    inventory: 'Inventory Position',
    distribution: 'Distribution Width',
    orders: 'Order Analysis'
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Distribution Management System
        </Typography>
        
        {/* Filters */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>Brand</InputLabel>
                <Select
                  value={selectedBrand}
                  label="Brand"
                  onChange={(e) => setSelectedBrand(e.target.value)}
                >
                  <MenuItem value="all">All Brands</MenuItem>
                  {brands.map(brand => (
                    <MenuItem key={brand} value={brand}>{brand}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={selectedCategory}
                  label="Category"
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <MenuItem value="all">All Categories</MenuItem>
                  {categories.map(category => (
                    <MenuItem key={category} value={category}>{category}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>Report Type</InputLabel>
                <Select
                  value={selectedReport}
                  label="Report Type"
                  onChange={(e) => setSelectedReport(e.target.value)}
                >
                  {Object.entries(reports).map(([key, value]) => (
                    <MenuItem key={key} value={key}>{value}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>

        {/* Report Content */}
        <Paper sx={{ p: 2 }}>
          {selectedReport === 'inventory' && (
            <InventoryReport
              brand={selectedBrand}
              category={selectedCategory}
            />
          )}
          {selectedReport === 'distribution' && (
            <DistributionReport
              brand={selectedBrand}
              category={selectedCategory}
            />
          )}
          {selectedReport === 'orders' && (
            <OrderReport
              brand={selectedBrand}
              category={selectedCategory}
            />
          )}
        </Paper>
      </Box>
    </Container>
  );
};

export default Dashboard; 