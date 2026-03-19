# Quovoy Lead Manager

A modern, full-stack lead management dashboard featuring a high-performance Express backend and a responsive Next.js frontend with Tailwind CSS.

##  Overview

Quovoy Lead Manager provides a robust pipeline for tracking business leads through various stages, from initial contact to successful closure. It's built with scalability, testability, and industry best practices in mind.

### Key Features
- **Full CRUD Support**: Create, read, update, and delete leads seamlessly.
- **Advanced Querying**: Search by name/email, filter by pipeline stage, and sort by various attributes.
- **Modern UI**: Fully responsive dashboard with sticky sidebars, hover effects, and real-time validation.
- **Interactive Documentation**: Integrated Swagger UI for API exploration.
- **Comprehensive Testing**: Robust test suites for both backend and frontend using Jest and React Testing Library.

## 🏗️ Project Architecture

```
├── backend/            # Express.js API
│   ├── config/         # Database and server configurations
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API endpoint handlers
│   ├── tests/          # Jest integration tests
│   ├── app.js          # Express app definition
│   └── server.js       # Entry point for the server
└── frontend/           # Next.js Application
    ├── app/            # Next.js App Router (pages and layouts)
    ├── components/     # Reusable UI components
    ├── hooks/          # Custom React hooks (state & API logic)
    ├── __tests__/      # Component unit tests
    └── __mocks__/      # Testing mocks
```

##  Tech Stack

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- Swagger (OpenAPI) for documentation
- Jest & Supertest for testing

**Frontend:**
- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4 for styling
- Jest & React Testing Library for testing

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Docker](https://www.docker.com/) (for MongoDB) or a local MongoDB instance

### 1. Database Setup
The easiest way to run MongoDB is via Docker:
```bash
docker run -d -p 27017:27017 --name mongo \
  -e MONGO_INITDB_ROOT_USERNAME=<username> \
  -e MONGO_INITDB_ROOT_PASSWORD=<password> \
  mongo:6.0
```

### 2. Backend Setup
1. Navigate to the `backend` directory:
```bash
cd backend
```
2. Install dependencies:
```bash
npm install
```
3. Create a `.env` file (see `.env` example below) or ensure existing one is correct.
4. Start the development server:
```bash
npm run dev
```
The API will be available at `<url>`.

### 3. Frontend Setup
1. Navigate to the `frontend` directory:
```bash
cd frontend
```
2. Install dependencies:
```bash
npm install
```
3. Create a `.env.local` file with: `NEXT_PUBLIC_API_URL=<url>`
4. Start the development server:
```bash
npm run dev
```
The application will be available at `<url>`.

## API Documentation

The backend features interactive API documentation via Swagger. Once the backend is running, visit:
`<url>/api-docs`

## Testing

### Backend Tests
Run integration tests for CRUD and search/filter logic:
```bash
cd backend
npm test
```

### Frontend Tests
Run component unit tests:
```bash
cd frontend
npm test
```

## Environment Variables

**Backend (`backend/.env`):**
- `PORT`: Port number for the server (e.g., 5001)
- `MONGODB_URI`: MongoDB connection string with credentials (e.g., `mongodb://<user>:<pass>@<host>:<port>/<db>`)

**Frontend (`frontend/.env.local`):**
- `NEXT_PUBLIC_API_URL`: URL of the backend API (e.g., `<url>`)

