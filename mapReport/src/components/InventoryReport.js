import React, { useState } from 'react';
import {
  Grid,
  Typography,
  Card,
  CardContent,
  Box,
} from '@mui/material';
import { mockInventoryData, mockDistributorData } from '../data/mockData';
import IndiaMap from './IndiaMap';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const InventoryReport = ({ brand, category }) => {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState(null);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const getInventoryChartData = () => {
    if (selectedRegion) {
      // Show state-level data for selected region
      const regionData = mockDistributorData.regions[selectedRegion];
      return Object.entries(regionData.states).map(([state, data]) => ({
        name: state,
        sellable: data.dailySKUs,
        value: data.dailyRevenue
      }));
    } else {
      // Show region-level data
      return Object.entries(mockInventoryData.sellable.byRegion).map(([region, value]) => ({
        name: region.charAt(0).toUpperCase() + region.slice(1),
        sellable: value,
        value: mockDistributorData.regions[region].dailyRevenue
      }));
    }
  };

  const getHeaderStats = () => {
    if (selectedRegion) {
      const regionData = mockDistributorData.regions[selectedRegion];
      return {
        sellable: mockInventoryData.sellable.byRegion[selectedRegion],
        revenue: regionData.dailyRevenue,
        distributors: regionData.distributors
      };
    } else {
      return {
        sellable: mockInventoryData.sellable.total,
        revenue: mockDistributorData.total.dailyRevenue,
        distributors: mockDistributorData.total.distributors
      };
    }
  };

  const stats = getHeaderStats();

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header Stats */}
        <Grid item xs={12}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Total Sellable Inventory
                  </Typography>
                  <Typography variant="h5">
                    {stats.sellable.toLocaleString()} SKUs
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Daily Revenue
                  </Typography>
                  <Typography variant="h5">
                    {formatCurrency(stats.revenue)}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Active Distributors
                  </Typography>
                  <Typography variant="h5">
                    {stats.distributors.toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Map and Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <IndiaMap
                data={mockDistributorData}
                selectedRegion={selectedRegion}
                selectedState={selectedState}
                selectedDistrict={selectedDistrict}
                onRegionClick={setSelectedRegion}
                onStateClick={setSelectedState}
                onDistrictClick={setSelectedDistrict}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Chart */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {selectedRegion ? `${selectedRegion.toUpperCase()} - State-wise Distribution` : 'Region-wise Distribution'}
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart
                  data={getInventoryChartData()}
                  margin={{
                    top: 20,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="sellable" name="Sellable Inventory" fill="#8884d8" />
                  <Bar dataKey="value" name="Revenue" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default InventoryReport; 