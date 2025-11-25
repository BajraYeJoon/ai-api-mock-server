# AI Mock API Generator

A lightweight API service that generates real-time mock APIs using AI.

## Features
- **Natural Language to Mock Data**: Describe your API, and get a mock endpoint.
- **Dynamic Endpoints**: Endpoints are created instantly.
- **Registry**: View all generated endpoints.

## Getting Started

### Prerequisites
- Node.js (v18+)

### Installation
```bash
npm install
```

### Running the Server
```bash
npm start
```
The server will start on `http://localhost:3000`.

### Usage

#### Generate a Mock Endpoint
Send a POST request to `/generate`:
```bash
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"description": "list of products"}'
```

Response:
```json
{
  "route": "/mock/products",
  "schema": { ... },
  "data": [ ... ]
}
```

#### Access the Mock Endpoint
```bash
curl http://localhost:3000/mock/products
```

#### List All Endpoints
```bash
curl http://localhost:3000/endpoints
```

## Configuration
- **OPENAI_API_KEY**: Set this environment variable to use OpenAI. If not set, a mock provider is used.
