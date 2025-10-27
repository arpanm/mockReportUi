import { configureStore } from '@reduxjs/toolkit';
import filtersReducer from './slices/filtersSlice';
import mapDataReducer from './slices/mapDataSlice';
import reportsReducer from './slices/reportsSlice';

export const store = configureStore({
  reducer: {
    filters: filtersReducer,
    mapData: mapDataReducer,
    reports: reportsReducer,
  },
});

export default store;