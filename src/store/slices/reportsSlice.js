import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { dataService } from '../../services/dataService';

export const fetchSellableInventory = createAsyncThunk(
  'reports/fetchSellableInventory',
  async ({ level, filters }) => {
    const data = await dataService.fetchSellableInventory(level, filters);
    return data;
  }
);

export const fetchInventoryPosition = createAsyncThunk(
  'reports/fetchInventoryPosition',
  async ({ level, filters }) => {
    const data = await dataService.fetchInventoryPosition(level, filters);
    return data;
  }
);

export const fetchPrimaryOrders = createAsyncThunk(
  'reports/fetchPrimaryOrders',
  async ({ level, filters }) => {
    const data = await dataService.fetchPrimaryOrders(level, filters);
    return data;
  }
);

export const fetchDistributionWidth = createAsyncThunk(
  'reports/fetchDistributionWidth',
  async () => {
    const data = await dataService.fetchDistributionWidth();
    return data;
  }
);

const initialState = {
  sellableInventory: {
    data: null,
    loading: false,
    error: null
  },
  inventoryPosition: {
    data: null,
    loading: false,
    error: null
  },
  primaryOrders: {
    data: null,
    loading: false,
    error: null
  },
  distributionWidth: {
    data: null,
    loading: false,
    error: null,
    participatingDistributors: [],
    nonParticipatingDistributors: []
  }
};

export const reportsSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {
    setSellableInventoryData: (state, action) => {
      state.sellableInventory.data = action.payload;
    },
    setSellableInventoryLoading: (state, action) => {
      state.sellableInventory.loading = action.payload;
    },
    setSellableInventoryError: (state, action) => {
      state.sellableInventory.error = action.payload;
    },
    setInventoryPositionData: (state, action) => {
      state.inventoryPosition.data = action.payload;
    },
    setInventoryPositionLoading: (state, action) => {
      state.inventoryPosition.loading = action.payload;
    },
    setInventoryPositionError: (state, action) => {
      state.inventoryPosition.error = action.payload;
    },
    setPrimaryOrdersData: (state, action) => {
      state.primaryOrders.data = action.payload;
    },
    setPrimaryOrdersLoading: (state, action) => {
      state.primaryOrders.loading = action.payload;
    },
    setPrimaryOrdersError: (state, action) => {
      state.primaryOrders.error = action.payload;
    },
    setDistributionWidthData: (state, action) => {
      state.distributionWidth.data = action.payload;
    },
    setDistributionWidthLoading: (state, action) => {
      state.distributionWidth.loading = action.payload;
    },
    setDistributionWidthError: (state, action) => {
      state.distributionWidth.error = action.payload;
    },
    setParticipatingDistributors: (state, action) => {
      state.distributionWidth.participatingDistributors = action.payload;
    },
    setNonParticipatingDistributors: (state, action) => {
      state.distributionWidth.nonParticipatingDistributors = action.payload;
    },
    resetReports: (state) => {
      return initialState;
    }
  }
});

export const {
  setSellableInventoryData,
  setSellableInventoryLoading,
  setSellableInventoryError,
  setInventoryPositionData,
  setInventoryPositionLoading,
  setInventoryPositionError,
  setPrimaryOrdersData,
  setPrimaryOrdersLoading,
  setPrimaryOrdersError,
  setDistributionWidthData,
  setDistributionWidthLoading,
  setDistributionWidthError,
  setParticipatingDistributors,
  setNonParticipatingDistributors,
  resetReports
} = reportsSlice.actions;

export default reportsSlice.reducer;