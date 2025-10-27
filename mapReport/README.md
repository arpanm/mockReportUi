# Distribution Business Reporting Application

A comprehensive reporting application for tracking and analyzing distribution business data across India. The application provides detailed insights into inventory, sales, and distribution metrics with interactive map visualization.

## Features

- Interactive India map with drill-down capabilities
- Real-time inventory tracking
- Primary order monitoring
- Regional distribution analysis
- Brand-wise performance tracking
- District and pincode level insights

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd distribution-reporting-app
```

2. Install backend dependencies:
```bash
npm install
```

3. Install frontend dependencies:
```bash
cd client
npm install
cd ..
```

## Running the Application

1. Start the backend server:
```bash
npm run dev
```

2. In a new terminal, start the frontend development server:
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
distribution-reporting-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.js         # Main application component
│   │   └── index.js       # Entry point
├── server.js              # Express backend server
└── package.json           # Project dependencies
```

## API Endpoints

- GET /api/regions - Get list of regions
- GET /api/brands - Get list of brands
- GET /api/sales-data - Get sales data
- GET /api/inventory - Get inventory data
- GET /api/primary-orders - Get primary order data

## Technologies Used

- Frontend:
  - React
  - Material-UI
  - D3.js
  - React Router
  - Axios

- Backend:
  - Node.js
  - Express
  - CORS

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details. 