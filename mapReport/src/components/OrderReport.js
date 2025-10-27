import React, { useState } from 'react';
import {
  Grid,
  Typography,
  Card,
  CardContent,
  Box,
} from '@mui/material';
import { mockOrderData } from '../data/mockData';
import IndiaMap from './IndiaMap';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

const OrderReport = ({ brand, category }) => {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedState, setSelectedState] = useState(null);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const getOrderData = () => {
    if (selectedRegion) {
      // Show state-level data
      return [
        {
          name: selectedRegion.toUpperCase(),
          primary: mockOrderData.primary.byRegion[selectedRegion].count,
          secondary: mockOrderData.secondary.byRegion[selectedRegion].count,
          primaryValue: mockOrderData.primary.byRegion[selectedRegion].value,
          secondaryValue: mockOrderData.secondary.byRegion[selectedRegion].value,
        }
      ];
    }
    // Show region-level data
    return Object.keys(mockOrderData.primary.byRegion).map(region => ({
      name: region.toUpperCase(),
      primary: mockOrderData.primary.byRegion[region].count,
      secondary: mockOrderData.secondary.byRegion[region].count,
      primaryValue: mockOrderData.primary.byRegion[region].value,
      secondaryValue: mockOrderData.secondary.byRegion[region].value,
    }));
  };

  const getHeaderStats = () => {
    if (selectedRegion) {
      const regionData = {
        primary: mockOrderData.primary.byRegion[selectedRegion],
        secondary: mockOrderData.secondary.byRegion[selectedRegion]
      };
      return {
        primaryCount: regionData.primary.count,
        primaryValue: regionData.primary.value,
        secondaryCount: regionData.secondary.count,
        secondaryValue: regionData.secondary.value
      };
    }
    return {
      primaryCount: mockOrderData.primary.count,
      primaryValue: mockOrderData.primary.value,
      secondaryCount: mockOrderData.secondary.count,
      secondaryValue: mockOrderData.secondary.value
    };
  };

  const stats = getHeaderStats();

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Header Stats */}
        <Grid item xs={12}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Primary Orders
                  </Typography>
                  <Typography variant="h5">
                    {stats.primaryCount.toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Primary Value
                  </Typography>
                  <Typography variant="h5">
                    {formatCurrency(stats.primaryValue)}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Secondary Orders
                  </Typography>
                  <Typography variant="h5">
                    {stats.secondaryCount.toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Secondary Value
                  </Typography>
                  <Typography variant="h5">
                    {formatCurrency(stats.secondaryValue)}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Map */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <IndiaMap
                data={mockOrderData}
                selectedRegion={selectedRegion}
                selectedState={selectedState}
                onRegionClick={setSelectedRegion}
                onStateClick={setSelectedState}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Order Charts */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {selectedRegion ? `${selectedRegion.toUpperCase()} - Order Analysis` : 'Region-wise Order Analysis'}
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart
                  data={getOrderData()}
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
                  <Bar dataKey="primary" name="Primary Orders" fill="#8884d8" />
                  <Bar dataKey="secondary" name="Secondary Orders" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
              
              <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                Order Value Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart
                  data={getOrderData()}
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
                  <Line type="monotone" dataKey="primaryValue" name="Primary Value" stroke="#8884d8" />
                  <Line type="monotone" dataKey="secondaryValue" name="Secondary Value" stroke="#82ca9d" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default OrderReport; 