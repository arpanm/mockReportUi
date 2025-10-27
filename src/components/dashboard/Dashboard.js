import React from 'react';
import { Box, Grid, Paper } from '@mui/material';
import { useSelector } from 'react-redux';
import MapVisualization from '../map/MapVisualization';
import FiltersPanel from '../filters/FiltersPanel';
import ReportMetrics from '../reports/ReportMetrics';
import BreadcrumbNavigation from '../navigation/BreadcrumbNavigation';

const Dashboard = () => {
  const currentLevel = useSelector((state) => state.mapData.currentLevel);
  const selectedRegion = useSelector((state) => state.mapData.selectedRegion);
  const selectedState = useSelector((state) => state.mapData.selectedState);
  const selectedDistrict = useSelector((state) => state.mapData.selectedDistrict);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <BreadcrumbNavigation />
        </Grid>
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 2 }}>
            <FiltersPanel />
          </Paper>
        </Grid>
        <Grid item xs={12} md={9}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 'calc(100vh - 200px)' }}>
            <Box sx={{ mb: 2 }}>
              <ReportMetrics />
            </Box>
            <Box sx={{ flexGrow: 1 }}>
              <MapVisualization />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;