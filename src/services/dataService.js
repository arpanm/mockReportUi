import { mockData } from '../data/mockData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const getDataByLevel = (data, level, filters) => {
  let result = data.country;

  if (level === 'region' && filters.region) {
    result = data.country.regions[filters.region];
  } else if (level === 'state' && filters.state) {
    result = data.country.regions[filters.region].states[filters.state];
  } else if (level === 'district' && filters.district) {
    result = data.country.regions[filters.region].states[filters.state].districts[filters.district];
  } else if (level === 'distributor' && filters.distributor) {
    result = data.country.regions[filters.region].states[filters.state].districts[filters.district].distributors[filters.distributor];
  }

  return result;
};

export const dataService = {
  async fetchSellableInventory(level, filters = {}) {
    await delay(500); // Simulate API delay
    return getDataByLevel(mockData.sellableInventory, level, filters);
  },

  async fetchInventoryPosition(level, filters = {}) {
    await delay(500);
    return getDataByLevel(mockData.inventoryPosition, level, filters);
  },

  async fetchPrimaryOrders(level, filters = {}) {
    await delay(500);
    return getDataByLevel(mockData.primaryOrders, level, filters);
  },

  async fetchDistributionWidth() {
    await delay(500);
    return {
      participatingDistributors: mockData.distributionWidth.participatingDistributors,
      nonParticipatingDistributors: mockData.distributionWidth.nonParticipatingDistributors
    };
  },

  getMapCoordinates(level, id) {
    const coordinates = mockData.mapCoordinates[`${level}s`]?.[id];
    return coordinates || null;
  }
};