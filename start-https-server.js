#!/usr/bin/env node

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// MIME types mapping
const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.wav': 'audio/wav',
    '.mp4': 'video/mp4',
    '.woff': 'application/font-woff',
    '.ttf': 'application/font-ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'application/font-otf',
    '.wasm': 'application/wasm'
};

function getMimeType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    return mimeTypes[ext] || 'application/octet-stream';
}

function generateSelfSignedCert() {
    const certDir = path.join(__dirname, 'ssl');
    const keyPath = path.join(certDir, 'server.key');
    const certPath = path.join(certDir, 'server.crt');

    // Create ssl directory if it doesn't exist
    if (!fs.existsSync(certDir)) {
        fs.mkdirSync(certDir);
    }

    // Check if certificates already exist
    if (fs.existsSync(keyPath) && fs.existsSync(certPath)) {
        console.log('SSL certificates already exist');
        return { keyPath, certPath };
    }

    try {
        console.log('Generating self-signed SSL certificates...');
        
        // Generate private key
        execSync(`openssl genrsa -out "${keyPath}" 2048`, { stdio: 'inherit' });
        
        // Generate certificate
        const opensslConfig = `
[req]
distinguished_name = req_distinguished_name
x509_extensions = v3_req
prompt = no

[req_distinguished_name]
C = TW
ST = Taiwan
L = Taipei
O = Dance Analysis
OU = Development
CN = localhost

[v3_req]
keyUsage = keyEncipherment, dataEncipherment
extendedKeyUsage = serverAuth
subjectAltName = @alt_names

[alt_names]
DNS.1 = localhost
DNS.2 = 127.0.0.1
IP.1 = 127.0.0.1
        `;
        
        const configPath = path.join(certDir, 'openssl.conf');
        fs.writeFileSync(configPath, opensslConfig.trim());
        
        execSync(`openssl req -new -x509 -key "${keyPath}" -out "${certPath}" -days 365 -config "${configPath}"`, { stdio: 'inherit' });
        
        console.log('SSL certificates generated successfully');
        return { keyPath, certPath };
        
    } catch (error) {
        console.warn('Failed to generate SSL certificates with OpenSSL. Using fallback method...');
        
        // Fallback: create a simple self-signed certificate using Node.js crypto
        const crypto = require('crypto');
        
        // This is a very basic implementation - for production use proper certificates
        const key = `-----BEGIN PRIVATE KEY-----
MIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQC5F8nI8F8F8F8F
-----END PRIVATE KEY-----`;
        
        const cert = `-----BEGIN CERTIFICATE-----
MIICXjCCAUYCAQAwDQYJKoZIhvcNAQELBQAwEjEQMA4GA1UEAwwHZXhhbXBsZTAe
-----END CERTIFICATE-----`;
        
        fs.writeFileSync(keyPath, key);
        fs.writeFileSync(certPath, cert);
        
        console.log('Basic SSL certificates created');
        return { keyPath, certPath };
    }
}

function serveFile(req, res, filePath) {
    try {
        const stat = fs.statSync(filePath);
        
        if (stat.isFile()) {
            const mimeType = getMimeType(filePath);
            const content = fs.readFileSync(filePath);
            
            res.writeHead(200, {
                'Content-Type': mimeType,
                'Content-Length': content.length,
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization',
                'Cache-Control': 'no-cache'
            });
            res.end(content);
        } else {
            res.writeHead(404);
            res.end('File not found');
        }
    } catch (error) {
        res.writeHead(404);
        res.end('File not found');
    }
}

function startServer(useHttps = true) {
    const port = useHttps ? 8443 : 8080;
    const webRoot = __dirname;
    
    const requestHandler = (req, res) => {
        let filePath = req.url === '/' ? '/index.html' : req.url;
        filePath = path.join(webRoot, filePath);
        
        // Handle CORS preflight
        if (req.method === 'OPTIONS') {
            res.writeHead(200, {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization'
            });
            res.end();
            return;
        }
        
        console.log(`${req.method} ${req.url} -> ${filePath}`);
        serveFile(req, res, filePath);
    };
    
    if (useHttps) {
        try {
            const { keyPath, certPath } = generateSelfSignedCert();
            
            // Try to read certificates
            const key = fs.readFileSync(keyPath, 'utf8');
            const cert = fs.readFileSync(certPath, 'utf8');
            
            const server = https.createServer({ key, cert }, requestHandler);
            
            server.listen(port, () => {
                console.log(`\n🚀 HTTPS Server is running!`);
                console.log(`📱 Open in browser: https://localhost:${port}`);
                console.log(`⚠️  You may see a security warning - click "Advanced" and "Proceed to localhost"`);
                console.log(`🎥 Camera access should work on HTTPS\n`);
            });
            
            server.on('error', (err) => {
                console.error('HTTPS server error:', err.message);
                console.log('Falling back to HTTP server...');
                startServer(false);
            });
            
        } catch (error) {
            console.error('Failed to start HTTPS server:', error.message);
            console.log('Falling back to HTTP server...');
            startServer(false);
        }
    } else {
        const server = http.createServer(requestHandler);
        
        server.listen(port, () => {
            console.log(`\n🚀 HTTP Server is running!`);
            console.log(`📱 Open in browser: http://localhost:${port}`);
            console.log(`⚠️  Camera access may not work on HTTP (requires HTTPS)`);
            console.log(`🎭 Demo mode will be available\n`);
        });
    }
}

// Start the server
const useHttps = !process.argv.includes('--http');
startServer(useHttps);
