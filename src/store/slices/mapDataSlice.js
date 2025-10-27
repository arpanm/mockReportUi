import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentLevel: 'country', // country, region, state, district, distributor
  selectedRegion: null,
  selectedState: null,
  selectedDistrict: null,
  selectedDistributor: null,
  mapData: {
    country: { center: [78.9629, 22.5937], zoom: 4 },
    regions: {},
    states: {},
    districts: {},
    distributors: {}
  },
  loading: false,
  error: null
};

export const mapDataSlice = createSlice({
  name: 'mapData',
  initialState,
  reducers: {
    setCurrentLevel: (state, action) => {
      state.currentLevel = action.payload;
    },
    setSelectedRegion: (state, action) => {
      state.selectedRegion = action.payload;
      if (!action.payload) {
        state.selectedState = null;
        state.selectedDistrict = null;
        state.selectedDistributor = null;
      }
    },
    setSelectedState: (state, action) => {
      state.selectedState = action.payload;
      if (!action.payload) {
        state.selectedDistrict = null;
        state.selectedDistributor = null;
      }
    },
    setSelectedDistrict: (state, action) => {
      state.selectedDistrict = action.payload;
      if (!action.payload) {
        state.selectedDistributor = null;
      }
    },
    setSelectedDistributor: (state, action) => {
      state.selectedDistributor = action.payload;
    },
    setMapData: (state, action) => {
      state.mapData = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    resetMapData: (state) => {
      return initialState;
    }
  }
});

export const {
  setCurrentLevel,
  setSelectedRegion,
  setSelectedState,
  setSelectedDistrict,
  setSelectedDistributor,
  setMapData,
  setLoading,
  setError,
  resetMapData
} = mapDataSlice.actions;

export default mapDataSlice.reducer;