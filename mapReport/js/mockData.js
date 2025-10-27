const mockData = {
    totalDistributors: 44000,
    totalRetailers: 182000,
    dailySKUs: 50000,
    dailyRevenue: 450000000,
    regions: {
        north: {
            name: "North",
            distributors: 15000,
            retailers: 60000,
            dailySKUs: 18000,
            dailyRevenue: 150000000,
            states: {
                delhi: {
                    name: "Delhi",
                    distributors: 3000,
                    retailers: 12000,
                    dailySKUs: 4000,
                    dailyRevenue: 35000000,
                    districts: {
                        "new-delhi": {
                            name: "New Delhi",
                            distributors: 1500,
                            retailers: 6000,
                            dailySKUs: 2000,
                            dailyRevenue: 18000000
                        },
                        // Add more districts...
                    }
                },
                // Add more states...
            }
        },
        south: {
            name: "South",
            distributors: 12000,
            retailers: 50000,
            dailySKUs: 14000,
            dailyRevenue: 120000000,
            states: {
                karnataka: {
                    name: "Karnataka",
                    distributors: 3500,
                    retailers: 15000,
                    dailySKUs: 4500,
                    dailyRevenue: 40000000,
                    districts: {
                        bangalore: {
                            name: "Bangalore",
                            distributors: 1800,
                            retailers: 8000,
                            dailySKUs: 2500,
                            dailyRevenue: 22000000
                        },
                        // Add more districts...
                    }
                },
                // Add more states...
            }
        },
        east: {
            name: "East",
            distributors: 8000,
            retailers: 32000,
            dailySKUs: 8000,
            dailyRevenue: 80000000,
            states: {
                "west-bengal": {
                    name: "West Bengal",
                    distributors: 2500,
                    retailers: 10000,
                    dailySKUs: 3000,
                    dailyRevenue: 28000000,
                    districts: {
                        kolkata: {
                            name: "Kolkata",
                            distributors: 1200,
                            retailers: 5000,
                            dailySKUs: 1500,
                            dailyRevenue: 15000000
                        },
                        // Add more districts...
                    }
                },
                // Add more states...
            }
        },
        west: {
            name: "West",
            distributors: 9000,
            retailers: 40000,
            dailySKUs: 10000,
            dailyRevenue: 100000000,
            states: {
                maharashtra: {
                    name: "Maharashtra",
                    distributors: 3000,
                    retailers: 13000,
                    dailySKUs: 3500,
                    dailyRevenue: 35000000,
                    districts: {
                        mumbai: {
                            name: "Mumbai",
                            distributors: 1500,
                            retailers: 6500,
                            dailySKUs: 2000,
                            dailyRevenue: 20000000
                        },
                        // Add more districts...
                    }
                },
                // Add more states...
            }
        }
    },
    brands: {
        lenovo: {
            categories: {
                laptops: ["ThinkPad", "IdeaPad", "Legion"],
                accessories: ["Mouse", "Keyboard", "Headset"]
            }
        },
        poco: {
            categories: {
                mobiles: ["X3", "F3", "M3"],
                accessories: ["Charger", "Case", "Screen Guard"]
            }
        },
        bpl: {
            categories: {
                appliances: ["TV", "Refrigerator", "Washing Machine"]
            }
        },
        kelvinator: {
            categories: {
                appliances: ["AC", "Refrigerator", "Water Purifier"]
            }
        },
        reconnect: {
            categories: {
                accessories: ["Power Bank", "Cable", "Charger"]
            }
        }
    }
};

// Helper function to format numbers
function formatNumber(num) {
    if (num === undefined || num === null) {
        return '0';
    }
    
    if (num >= 10000000) {
        return `₹${(num / 10000000).toFixed(1)}Cr`;
    } else if (num >= 100000) {
        return `₹${(num / 100000).toFixed(1)}L`;
    } else if (num >= 1000) {
        return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
}

// Helper function to get data for a specific level and location
function getData(level, location, filters = {}) {
    let data = mockData;
    
    if (level === 'region') {
        data = mockData.regions[location];
    } else if (level === 'state') {
        const [region, state] = location.split('/');
        data = mockData.regions[region].states[state];
    } else if (level === 'district') {
        const [region, state, district] = location.split('/');
        data = mockData.regions[region].states[state].districts[district];
    }

    // Apply filters
    if (filters.brand && filters.brand !== 'all') {
        // Simulate filter effect by reducing numbers
        data = {
            ...data,
            distributors: Math.floor(data.distributors * 0.7),
            retailers: Math.floor(data.retailers * 0.7),
            dailySKUs: Math.floor(data.dailySKUs * 0.6),
            dailyRevenue: Math.floor(data.dailyRevenue * 0.6)
        };
    }

    return data;
} 