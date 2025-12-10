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

## Deployment

This API is configured to deploy automatically to Vercel. Once deployed, you'll get a public URL like:
`https://your-project-name.vercel.app`

### Deploy to Vercel:

1. Go to [vercel.com](https://vercel.com)
2. Sign up with your GitHub account
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

That's it! Vercel will automatically deploy your API and give you a public URL.

## Endpoints

### GET /api/build/:env

Gets build information from a specific environment.

**Parameters:**
- `env`: Environment to query (dev1, dev2, dev3, dev4, dev5, dev6)

**Example (Local):**
```bash
curl http://localhost:3000/api/build/dev1
```

**Example (Production):**
```bash
curl https://your-project-name.vercel.app/api/build/dev1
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

**Example (Local):**
```bash
curl http://localhost:3000/api/build/all
```

**Example (Production):**
```bash
curl https://your-project-name.vercel.app/api/build/all
```

### GET /health

Server health check.

**Example (Local):**
```bash
curl http://localhost:3000/health
```

**Example (Production):**
```bash
curl https://your-project-name.vercel.app/health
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

## 🚀 Live Demo

Once deployed to Vercel, your API will be publicly accessible. Example endpoints:

- **API Documentation**: `https://your-project-name.vercel.app/`
- **Health Check**: `https://your-project-name.vercel.app/health`
- **Get Dev1 Builds**: `https://your-project-name.vercel.app/api/build/dev1`
- **Get All Builds**: `https://your-project-name.vercel.app/api/build/all`

## Notes

- The API automatically handles CORS for web browser requests.
- All timestamps are in ISO 8601 format (UTC).
- Requests timeout after 10 seconds.
- Invalid environments return 400 status codes.
- Server errors return 500 status codes.