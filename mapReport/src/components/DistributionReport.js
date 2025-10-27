import React, { useState } from 'react';
import {
  Grid,
  Typography,
  Card,
  CardContent,
  Box,
} from '@mui/material';
import { mockDistributionWidth } from '../data/mockData';
import IndiaMap from './IndiaMap';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts';

const DistributionReport = ({ brand, category }) => {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedState, setSelectedState] = useState(null);

  const COLORS = ['#0088FE', '#FF8042'];

  const getDistributionData = () => {
    if (selectedRegion) {
      const regionData = mockDistributionWidth.byRegion[selectedRegion];
      return [
        { name: 'Participating', value: regionData.participating },
        { name: 'Non-Participating', value: regionData.nonParticipating }
      ];
    }
    return [
      { name: 'Participating', value: mockDistributionWidth.participating },
      { name: 'Non-Participating', value: mockDistributionWidth.nonParticipating }
    ];
  };

  const getHeaderStats = () => {
    if (selectedRegion) {
      const regionData = mockDistributionWidth.byRegion[selectedRegion];
      return {
        total: regionData.total,
        participating: regionData.participating,
        participation: (regionData.participating / regionData.total * 100).toFixed(1)
      };
    }
    return {
      total: mockDistributionWidth.total,
      participating: mockDistributionWidth.participating,
      participation: (mockDistributionWidth.participating / mockDistributionWidth.total * 100).toFixed(1)
    };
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
                    Total Distributors
                  </Typography>
                  <Typography variant="h5">
                    {stats.total.toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Participating Distributors
                  </Typography>
                  <Typography variant="h5">
                    {stats.participating.toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Participation Rate
                  </Typography>
                  <Typography variant="h5">
                    {stats.participation}%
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
                data={mockDistributionWidth}
                selectedRegion={selectedRegion}
                selectedState={selectedState}
                onRegionClick={setSelectedRegion}
                onStateClick={setSelectedState}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Distribution Chart */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {selectedRegion ? `${selectedRegion.toUpperCase()} - Distribution Width` : 'Overall Distribution Width'}
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={getDistributionData()}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {getDistributionData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DistributionReport; 