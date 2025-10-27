export const mockData = {
  sellableInventory: {
    country: {
      total: 120000,
      regions: {
        north: {
          total: 40000,
          states: {
            'uttar-pradesh': {
              total: 25000,
              districts: {
                lucknow: { total: 8000, distributors: { 'dist-1': 3000, 'dist-2': 5000 } },
                kanpur: { total: 7000, distributors: { 'dist-3': 4000, 'dist-4': 3000 } },
                varanasi: { total: 10000, distributors: { 'dist-5': 6000, 'dist-6': 4000 } }
              }
            },
            delhi: {
              total: 20000,
              districts: {
                'new-delhi': { total: 12000, distributors: { 'dist-7': 7000, 'dist-8': 5000 } },
                'south-delhi': { total: 8000, distributors: { 'dist-9': 4000, 'dist-10': 4000 } }
              }
            }
          }
        },
        south: {
          total: 20000,
          states: {
            karnataka: {
              total: 22000,
              districts: {
                bangalore: { total: 15000, distributors: { 'dist-11': 8000, 'dist-12': 7000 } },
                mysore: { total: 7000, distributors: { 'dist-13': 4000, 'dist-14': 3000 } }
              }
            },
            'tamil-nadu': {
              total: 18000,
              districts: {
                chennai: { total: 10000, distributors: { 'dist-15': 6000, 'dist-16': 4000 } },
                coimbatore: { total: 8000, distributors: { 'dist-17': 5000, 'dist-18': 3000 } }
              }
            }
          }
        },
        east: {
          total: 20000,
          states: {
            'west-bengal': {
              total: 12000,
              districts: {
                kolkata: { total: 8000, distributors: { 'dist-19': 4000, 'dist-20': 4000 } },
                howrah: { total: 4000, distributors: { 'dist-21': 2000, 'dist-22': 2000 } }
              }
            }
          }
        },
        west: {
          total: 40000,
          states: {
            'maharashtra': {
              total: 40000,
              districts: {
                mumbai: { total: 15000, distributors: { 'dist-23': 8000, 'dist-24': 7000 } },
                pune: { total: 12000, distributors: { 'dist-25': 7000, 'dist-26': 5000 } },
                nagpur: { total: 13000, distributors: { 'dist-27': 7000, 'dist-28': 6000 } }
              }
            }
          }
        }
      }
    }
  },
  inventoryPosition: {
    country: {
      total: 200000,
      regions: {
        north: {
          total: 60000,
          states: {
            'uttar-pradesh': {
              total: 35000,
              districts: {
                lucknow: { total: 12000, distributors: { 'dist-1': 5000, 'dist-2': 7000 } },
                kanpur: { total: 10000, distributors: { 'dist-3': 6000, 'dist-4': 4000 } },
                varanasi: { total: 13000, distributors: { 'dist-5': 7000, 'dist-6': 6000 } }
              }
            },
            delhi: {
              total: 25000,
              districts: {
                'new-delhi': { total: 15000, distributors: { 'dist-7': 8000, 'dist-8': 7000 } },
                'south-delhi': { total: 10000, distributors: { 'dist-9': 5000, 'dist-10': 5000 } }
              }
            }
          }
        },
        south: {
          total: 50000,
          states: {
            karnataka: {
              total: 28000,
              districts: {
                bangalore: { total: 18000, distributors: { 'dist-11': 10000, 'dist-12': 8000 } },
                mysore: { total: 10000, distributors: { 'dist-13': 6000, 'dist-14': 4000 } }
              }
            },
            'tamil-nadu': {
              total: 22000,
              districts: {
                chennai: { total: 12000, distributors: { 'dist-15': 7000, 'dist-16': 5000 } },
                coimbatore: { total: 10000, distributors: { 'dist-17': 6000, 'dist-18': 4000 } }
              }
            }
          }
        }
      }
    }
  },
  primaryOrders: {
    country: {
      total: 180000,
      regions: {
        north: {
          total: 55000,
          states: {
            'uttar-pradesh': {
              total: 30000,
              districts: {
                lucknow: { total: 10000, distributors: { 'dist-1': 4000, 'dist-2': 6000 } },
                kanpur: { total: 8000, distributors: { 'dist-3': 5000, 'dist-4': 3000 } },
                varanasi: { total: 12000, distributors: { 'dist-5': 7000, 'dist-6': 5000 } }
              }
            },
            delhi: {
              total: 25000,
              districts: {
                'new-delhi': { total: 15000, distributors: { 'dist-7': 8000, 'dist-8': 7000 } },
                'south-delhi': { total: 10000, distributors: { 'dist-9': 5000, 'dist-10': 5000 } }
              }
            }
          }
        },
        south: {
          total: 45000,
          states: {
            karnataka: {
              total: 25000,
              districts: {
                bangalore: { total: 16000, distributors: { 'dist-11': 9000, 'dist-12': 7000 } },
                mysore: { total: 9000, distributors: { 'dist-13': 5000, 'dist-14': 4000 } }
              }
            },
            'tamil-nadu': {
              total: 20000,
              districts: {
                chennai: { total: 11000, distributors: { 'dist-15': 6000, 'dist-16': 5000 } },
                coimbatore: { total: 9000, distributors: { 'dist-17': 5000, 'dist-18': 4000 } }
              }
            }
          }
        }
      }
    }
  },
  distributionWidth: {
    participatingDistributors: [
      { id: 'dist-1', name: 'Distributor 1', region: 'north', state: 'uttar-pradesh', district: 'lucknow', coordinates: [26.8467, 80.9462] },
      { id: 'dist-2', name: 'Distributor 2', region: 'north', state: 'uttar-pradesh', district: 'lucknow', coordinates: [26.8467, 80.9462] },
      { id: 'dist-7', name: 'Distributor 7', region: 'north', state: 'delhi', district: 'new-delhi', coordinates: [28.6139, 77.2090] },
      { id: 'dist-11', name: 'Distributor 11', region: 'south', state: 'karnataka', district: 'bangalore', coordinates: [12.9716, 77.5946] },
      { id: 'dist-15', name: 'Distributor 15', region: 'south', state: 'tamil-nadu', district: 'chennai', coordinates: [13.0827, 80.2707] }
    ],
    nonParticipatingDistributors: [
      { id: 'dist-3', name: 'Distributor 3', region: 'north', state: 'uttar-pradesh', district: 'kanpur', coordinates: [26.4499, 80.3319] },
      { id: 'dist-9', name: 'Distributor 9', region: 'north', state: 'delhi', district: 'south-delhi', coordinates: [28.5244, 77.1855] },
      { id: 'dist-13', name: 'Distributor 13', region: 'south', state: 'karnataka', district: 'mysore', coordinates: [12.2958, 76.6394] }
    ]
  }
};

export const mapCoordinates = {
  regions: {
    north: { center: [28.7041, 77.1025], zoom: 5 },
    south: { center: [12.9716, 77.5946], zoom: 5 },
    east: { center: [22.5726, 88.3639], zoom: 5 },
    west: { center: [19.0760, 72.8777], zoom: 5 }
  },
  states: {
    'uttar-pradesh': { center: [26.8467, 80.9462], zoom: 6 },
    delhi: { center: [28.6139, 77.2090], zoom: 8 },
    karnataka: { center: [12.9716, 77.5946], zoom: 6 },
    'tamil-nadu': { center: [13.0827, 80.2707], zoom: 6 },
    'west-bengal': { center: [22.5726, 88.3639], zoom: 6 },
    'maharashtra': { center: [19.0760, 72.8777], zoom: 6 }
  },
  districts: {
    lucknow: { center: [26.8467, 80.9462], zoom: 10 },
    kanpur: { center: [26.4499, 80.3319], zoom: 10 },
    varanasi: { center: [25.3176, 82.9739], zoom: 10 },
    'new-delhi': { center: [28.6139, 77.2090], zoom: 11 },
    'south-delhi': { center: [28.5244, 77.1855], zoom: 11 },
    bangalore: { center: [12.9716, 77.5946], zoom: 10 },
    mysore: { center: [12.2958, 76.6394], zoom: 10 },
    chennai: { center: [13.0827, 80.2707], zoom: 10 },
    coimbatore: { center: [11.0168, 76.9558], zoom: 10 },
    kolkata: { center: [22.5726, 88.3639], zoom: 10 },
    howrah: { center: [22.5958, 88.2636], zoom: 10 },
    mumbai: { center: [19.0760, 72.8777], zoom: 10 },
    pune: { center: [18.5204, 73.8567], zoom: 10 },
    nagpur: { center: [21.1458, 79.0882], zoom: 10 }
  }
};