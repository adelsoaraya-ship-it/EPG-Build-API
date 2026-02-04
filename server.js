const express = require('express');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Basic logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// List of valid environments
const VALID_ENVIRONMENTS = ['dev1', 'dev2', 'dev3', 'dev4', 'dev5', 'dev6', 'automation.staging'];

// Function to get build information
async function getBuildInfo(environment) {
    try {
        const url = `https://${environment}.ets-development.com/api/about`;
        console.log(`Making request to: ${url}`);
        
        const response = await axios.get(url, {
            timeout: 10000, // 10 seconds timeout
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'EPG-Build-API/1.0'
            }
        });

        const data = response.data;
        
        // Extract required values
        const buildInfo = {
            environment: environment,
            git_build: data?.api?.git?.build || null,
            ui_build: data?.ui?.build || null,
            timestamp: new Date().toISOString()
        };

        return buildInfo;
    } catch (error) {
        console.error(`Error getting data from ${environment}:`, error.message);
        throw error;
    }
}

// HTML Dashboard endpoint - serves static HTML file
app.get('/dashboard', (req, res) => {
    try {
        const htmlPath = path.join(__dirname, 'dashboard.html');
        res.sendFile(htmlPath);
    } catch (error) {
        console.error('Error serving dashboard:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: error.message
        });
    }
});

// Endpoint to get builds from all environments (MUST be before /api/build/:env)
app.get('/api/build/all', async (req, res) => {
    try {
        const promises = VALID_ENVIRONMENTS.map(async (env) => {
            try {
                const buildInfo = await getBuildInfo(env);
                // Transform structure for /all endpoint: git_build -> BE, ui_build -> FE
                const beValue = buildInfo.git_build || 'N/A';
                const feValue = buildInfo.ui_build || 'N/A';
                return {
                    environment: buildInfo.environment,
                    BE: buildInfo.git_build,
                    FE: buildInfo.ui_build,
                    QA_format: `BE: ${beValue} / FE: ${feValue}`,
                    timestamp: buildInfo.timestamp
                };
            } catch (error) {
                return {
                    environment: env,
                    BE: null,
                    FE: null,
                    QA_format: "BE: N/A / FE: N/A",
                    error: error.message,
                    timestamp: new Date().toISOString()
                };
            }
        });

        const results = await Promise.all(promises);

        res.json({
            success: true,
            data: results
        });

    } catch (error) {
        console.error('Error in /api/build/all:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: error.message
        });
    }
});

// Main endpoint to get build info
app.get('/api/build/:env', async (req, res) => {
    try {
        const environment = req.params.env;

        // Validate that the environment is valid
        if (!VALID_ENVIRONMENTS.includes(environment)) {
            return res.status(400).json({
                error: 'Invalid environment',
                message: `Valid environments are: ${VALID_ENVIRONMENTS.join(', ')}`,
                valid_environments: VALID_ENVIRONMENTS
            });
        }

        // Get build information
        const buildInfo = await getBuildInfo(environment);

        res.json({
            success: true,
            data: buildInfo
        });

    } catch (error) {
        console.error('Error in /api/build/:env:', error);
        
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: error.message,
            environment: req.params.env
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Root endpoint with basic documentation
app.get('/', (req, res) => {
    res.json({
        name: 'EPG Build API',
        version: '1.0.0',
        description: 'API to get build information from different EPG environments',
        endpoints: {
            'GET /api/build/:env': 'Get build info from specific environment (dev1-dev6, automation.staging)',
            'GET /api/build/all': 'Get build info from all environments (JSON)',
            'GET /dashboard': 'Beautiful HTML dashboard with all environments',
            'GET /health': 'Server health check'
        },
        valid_environments: VALID_ENVIRONMENTS
    });
});

// Handle not found routes
app.use('*', (req, res) => {
    res.status(404).json({
        error: 'Endpoint not found',
        message: 'Check GET / to see available endpoints'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📍 Access http://localhost:${PORT} to see documentation`);
    console.log(`🔧 Supported environments: ${VALID_ENVIRONMENTS.join(', ')}`);
});

module.exports = app;
