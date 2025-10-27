export const brands = ['Lenovo', 'Poco', 'BPL', 'Kelvinator', 'Reconnect'];

export const categories = [
  'Laptops',
  'Smartphones',
  'Home Appliances',
  'Refrigerators',
  'Accessories'
];

export const mockDistributorData = {
  total: {
    distributors: 44000,
    retailers: 182000,
    dailySKUs: 50000,
    dailyRevenue: 450000000,
  },
  regions: {
    north: {
      distributors: 12000,
      retailers: 48000,
      dailySKUs: 15000,
      dailyRevenue: 120000000,
      states: {
        'Uttar Pradesh': {
          distributors: 4000,
          retailers: 16000,
          dailySKUs: 5000,
          dailyRevenue: 40000000,
          districts: {
            Lucknow: {
              distributors: 800,
              retailers: 3200,
              dailySKUs: 1000,
              dailyRevenue: 8000000,
            },
            // Add more districts...
          }
        },
        // Add more states...
      }
    },
    south: {
      distributors: 11000,
      retailers: 45000,
      dailySKUs: 12000,
      dailyRevenue: 110000000,
      states: {
        Karnataka: {
          distributors: 3000,
          retailers: 12000,
          dailySKUs: 3500,
          dailyRevenue: 30000000,
          districts: {
            Bangalore: {
              distributors: 1000,
              retailers: 4000,
              dailySKUs: 1200,
              dailyRevenue: 10000000,
            },
            // Add more districts...
          }
        },
        // Add more states...
      }
    },
    east: {
      distributors: 10000,
      retailers: 42000,
      dailySKUs: 11000,
      dailyRevenue: 100000000,
      states: {
        'West Bengal': {
          distributors: 3500,
          retailers: 14000,
          dailySKUs: 4000,
          dailyRevenue: 35000000,
          districts: {
            Kolkata: {
              distributors: 1200,
              retailers: 4800,
              dailySKUs: 1400,
              dailyRevenue: 12000000,
            },
            // Add more districts...
          }
        },
        // Add more states...
      }
    },
    west: {
      distributors: 11000,
      retailers: 47000,
      dailySKUs: 12000,
      dailyRevenue: 120000000,
      states: {
        Maharashtra: {
          distributors: 4000,
          retailers: 16000,
          dailySKUs: 4500,
          dailyRevenue: 40000000,
          districts: {
            Mumbai: {
              distributors: 1500,
              retailers: 6000,
              dailySKUs: 1700,
              dailyRevenue: 15000000,
            },
            // Add more districts...
          }
        },
        // Add more states...
      }
    }
  }
};

export const mockInventoryData = {
  sellable: {
    total: 1000000,
    byBrand: {
      Lenovo: 300000,
      Poco: 200000,
      BPL: 200000,
      Kelvinator: 150000,
      Reconnect: 150000
    },
    byRegion: {
      north: 250000,
      south: 250000,
      east: 250000,
      west: 250000
    }
  },
  position: {
    primary: {
      total: 2000000,
      purchased: 1500000,
      inTransit: 500000
    },
    secondary: {
      total: 1000000,
      sold: 800000,
      pending: 200000
    }
  }
};

export const mockOrderData = {
  primary: {
    count: 5000,
    value: 450000000,
    byRegion: {
      north: { count: 1400, value: 120000000 },
      south: { count: 1200, value: 110000000 },
      east: { count: 1200, value: 100000000 },
      west: { count: 1200, value: 120000000 }
    }
  },
  secondary: {
    count: 20000,
    value: 400000000,
    byRegion: {
      north: { count: 5500, value: 110000000 },
      south: { count: 5000, value: 100000000 },
      east: { count: 4500, value: 90000000 },
      west: { count: 5000, value: 100000000 }
    }
  }
};

export const mockDistributionWidth = {
  total: 44000,
  participating: 38000,
  nonParticipating: 6000,
  byRegion: {
    north: {
      total: 12000,
      participating: 10000,
      nonParticipating: 2000
    },
    south: {
      total: 11000,
      participating: 9500,
      nonParticipating: 1500
    },
    east: {
      total: 10000,
      participating: 8500,
      nonParticipating: 1500
    },
    west: {
      total: 11000,
      participating: 10000,
      nonParticipating: 1000
    }
  }
}; 