# EPG Build API

API to get build information from different EPG environments (dev1-dev6).

## Installation

```bash
npm install
```

## Usage

```bash
npm start
```

The server will start on port 3000 (or the port specified in the PORT environment variable).

## Endpoints

### GET /api/build/:env

Gets build information from a specific environment.

**Parameters:**
- `env`: Environment to query (dev1, dev2, dev3, dev4, dev5, dev6)

**Example:**
```bash
curl http://localhost:3000/api/build/dev1
```

**Response:**
```json
{
  "success": true,
  "data": {
    "environment": "dev1",
    "git_build": "6505",
    "ui_build": "6397",
    "timestamp": "2025-12-07T10:30:00.000Z"
  }
}
```

### GET /api/build/all

Gets build information from all available environments.

**Example:**
```bash
curl http://localhost:3000/api/build/all
```

### GET /health

Server health check.

**Example:**
```bash
curl http://localhost:3000/health
```

### GET /

Basic API documentation.

## Supported Environments

- dev1: https://dev1.ets-development.com/api/about
- dev2: https://dev2.ets-development.com/api/about
- dev3: https://dev3.ets-development.com/api/about
- dev4: https://dev4.ets-development.com/api/about
- dev5: https://dev5.ets-development.com/api/about
- dev6: https://dev6.ets-development.com/api/about

## Error Responses

If the environment is not valid:
```json
{
  "error": "Invalid environment",
  "message": "Valid environments are: dev1, dev2, dev3, dev4, dev5, dev6",
  "valid_environments": ["dev1", "dev2", "dev3", "dev4", "dev5", "dev6"]
}
```

If there's a server error:
```json
{
  "success": false,
  "error": "Internal server error",
  "message": "Error description",
  "environment": "dev1"
}
```