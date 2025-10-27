import React from 'react';
import { useSelector } from 'react-redux';
import { Grid, Paper, Typography, Box } from '@mui/material';
import InventoryIcon from '@mui/icons-material/Inventory';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StorefrontIcon from '@mui/icons-material/Storefront';
import GroupIcon from '@mui/icons-material/Group';

const MetricCard = ({ title, value, icon, color }) => (
  <Paper
    sx={{
      p: 2,
      display: 'flex',
      flexDirection: 'column',
      height: 140,
      bgcolor: color,
      color: 'white'
    }}
  >
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <Typography component="h2" variant="h6" gutterBottom>
        {title}
      </Typography>
      {icon}
    </Box>
    <Typography component="p" variant="h4">
      {value}
    </Typography>
  </Paper>
);

const ReportMetrics = () => {
  const {
    sellableInventory,
    inventoryPosition,
    primaryOrders,
    distributionWidth
  } = useSelector((state) => state.reports);

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={3}>
        <MetricCard
          title="Sellable Inventory"
          value={sellableInventory.data?.total || '0'}
          icon={<InventoryIcon />}
          color="#2196f3"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <MetricCard
          title="Inventory Position"
          value={inventoryPosition.data?.total || '0'}
          icon={<ShoppingCartIcon />}
          color="#4caf50"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <MetricCard
          title="Primary Orders"
          value={primaryOrders.data?.total || '0'}
          icon={<StorefrontIcon />}
          color="#ff9800"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <MetricCard
          title="Distribution Width"
          value={`${distributionWidth.data?.participatingCount || '0'}/${distributionWidth.data?.totalCount || '0'}`}
          icon={<GroupIcon />}
          color="#f44336"
        />
      </Grid>
    </Grid>
  );
};

export default ReportMetrics;