// Initialize the current view state and filters
let currentState = {
    brand: 'all',
    category: 'all',
    reportType: 'all'
};

let dashboardData = null;

// Initialize the dashboard
function initializeDashboard() {
    // Load the data
    d3.json('data/full_data-1.json')
        .then(data => {
            dashboardData = data;
            
            // Extract unique brands and categories
            const brands = [...new Set(data.map(item => item.brand))];
            const categories = [...new Set(data.map(item => item.category))];
            
            // Populate filter options
            populateFilters(brands, categories);
            
            // Initialize the map
            initializeMap();
            
            // Set up event listeners
            setupEventListeners();
            
            // Initial update of the dashboard
            updateDashboard();
        })
        .catch(error => {
            console.error('Error loading data:', error);
            document.getElementById('chart').innerHTML = 'Error loading data. Please try again.';
        });
}

// Populate filter dropdowns
function populateFilters(brands, categories) {
    // Populate brand filter
    const brandSelect = document.getElementById('brand');
    brandSelect.innerHTML = '<option value="all">All Brands</option>';
    brands.forEach(brand => {
        const option = document.createElement('option');
        option.value = brand;
        option.textContent = brand.charAt(0).toUpperCase() + brand.slice(1);
        brandSelect.appendChild(option);
    });

    // Populate category filter
    const categorySelect = document.getElementById('category');
    categorySelect.innerHTML = '<option value="all">All Categories</option>';
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        categorySelect.appendChild(option);
    });

    // Populate report type filter
    const reportSelect = document.getElementById('reportType');
    reportSelect.innerHTML = '<option value="all">All Reports</option>';
    ['inventory', 'distribution', 'orders'].forEach(type => {
        const option = document.createElement('option');
        option.value = type;
        option.textContent = type.charAt(0).toUpperCase() + type.slice(1) + ' Report';
        reportSelect.appendChild(option);
    });
}

// Set up event listeners for filters
function setupEventListeners() {
    document.getElementById('brand').addEventListener('change', (e) => {
        currentState.brand = e.target.value;
        updateDashboard();
    });

    document.getElementById('category').addEventListener('change', (e) => {
        currentState.category = e.target.value;
        updateDashboard();
    });

    document.getElementById('reportType').addEventListener('change', (e) => {
        currentState.reportType = e.target.value;
        updateDashboard();
    });
}

// Initialize the map
function initializeMap() {
    const width = document.getElementById('chart').clientWidth;
    const height = document.getElementById('chart').clientHeight;
    
    // Clear existing content
    d3.select('#chart').html('');
    
    // Create SVG container
    const svg = d3.select('#chart')
        .append('svg')
        .attr('width', width)
        .attr('height', height);
    
    // Create a group for the map
    const g = svg.append('g');
    
    // Create a projection for India
    const projection = d3.geoMercator()
        .center([83, 23])
        .scale(1000)
        .translate([width / 2, height / 2]);
    
    // Create a path generator
    const path = d3.geoPath().projection(projection);
    
    // Create tooltip
    const tooltip = d3.select('body').append('div')
        .attr('class', 'tooltip')
        .style('opacity', 0);
    
    // Draw the map
    g.selectAll('path')
        .data(indiaStatesData.features)
        .enter()
        .append('path')
        .attr('d', path)
        .attr('class', 'state')
        .style('fill', d => getStateColor(d.properties.name))
        .style('stroke', '#fff')
        .style('stroke-width', '0.5')
        .on('mouseover', function(event, d) {
            d3.select(this)
                .style('fill-opacity', 0.8);
            
            tooltip.transition()
                .duration(200)
                .style('opacity', .9);
            
            const stateData = getStateMetrics(d.properties.name);
            tooltip.html(`
                <strong>${d.properties.name}</strong><br/>
                Distributors: ${stateData.distributors.toLocaleString('en-IN')}<br/>
                Retailers: ${stateData.retailers.toLocaleString('en-IN')}<br/>
                Revenue: ₹${stateData.revenue.toLocaleString('en-IN')}
            `)
            .style('left', (event.pageX + 10) + 'px')
            .style('top', (event.pageY - 28) + 'px');
        })
        .on('mouseout', function() {
            d3.select(this)
                .style('fill-opacity', 1);
            
            tooltip.transition()
                .duration(500)
                .style('opacity', 0);
        });
}

// Get metrics for a specific state based on current filters
function getStateMetrics(stateName) {
    if (!dashboardData) return { distributors: 0, retailers: 0, revenue: 0 };

    // Filter data based on current state and filters
    const filteredData = dashboardData.filter(item => {
        const matchesBrand = currentState.brand === 'all' || item.brand === currentState.brand;
        const matchesCategory = currentState.category === 'all' || item.category === currentState.category;
        const matchesState = item.state === stateName;
        return matchesBrand && matchesCategory && matchesState;
    });

    // Calculate totals
    const metrics = filteredData.reduce((acc, item) => {
        acc.distributors += item.distributors || 0;
        acc.retailers += item.retailers || 0;
        acc.revenue += item.revenue || 0;
        return acc;
    }, { distributors: 0, retailers: 0, revenue: 0 });

    return metrics;
}

// Get color for state based on data
function getStateColor(stateName) {
    const stateData = getStateMetrics(stateName);
    const maxRevenue = Math.max(...Object.values(dashboardData || []).map(item => item.revenue || 0));
    const colorScale = d3.scaleSequential()
        .domain([0, maxRevenue])
        .interpolator(d3.interpolateBlues);
    
    return colorScale(stateData.revenue);
}

// Update dashboard metrics and visualization
function updateDashboard() {
    if (!dashboardData) return;

    // Calculate total metrics
    let totals = {
        distributors: 0,
        retailers: 0,
        revenue: 0,
        skus: 0
    };
    
    // Filter and sum up metrics from all states
    const filteredData = dashboardData.filter(item => {
        const matchesBrand = currentState.brand === 'all' || item.brand === currentState.brand;
        const matchesCategory = currentState.category === 'all' || item.category === currentState.category;
        return matchesBrand && matchesCategory;
    });

    filteredData.forEach(item => {
        totals.distributors += item.distributors || 0;
        totals.retailers += item.retailers || 0;
        totals.revenue += item.revenue || 0;
    });
    
    // Calculate SKUs (if available in data, otherwise use estimate)
    totals.skus = filteredData.reduce((sum, item) => sum + (item.skus || 0), 0) || 
                  Math.round(totals.distributors * 10); // Fallback: Assume 10 SKUs per distributor
    
    // Update metric displays
    document.getElementById('totalDistributors').textContent = totals.distributors.toLocaleString('en-IN');
    document.getElementById('totalRetailers').textContent = totals.retailers.toLocaleString('en-IN');
    document.getElementById('dailySkus').textContent = totals.skus.toLocaleString('en-IN');
    document.getElementById('dailyRevenue').textContent = '₹' + totals.revenue.toLocaleString('en-IN');
    
    // Update map colors
    d3.selectAll('.state')
        .transition()
        .duration(500)
        .style('fill', function(d) {
            return getStateColor(d.properties.name);
        });
}

// Initialize the dashboard when the page loads
document.addEventListener('DOMContentLoaded', initializeDashboard);