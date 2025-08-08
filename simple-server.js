const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Simple HTTPS server for MediaPipe camera access
function createServer(port = 8443) {
    const webRoot = __dirname;
    
    // MIME types
    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.svg': 'image/svg+xml'
    };
    
    const getMimeType = (filePath) => {
        const ext = path.extname(filePath).toLowerCase();
        return mimeTypes[ext] || 'application/octet-stream';
    };
    
    const requestHandler = (req, res) => {
        let filePath = req.url === '/' ? '/index.html' : req.url;
        filePath = path.join(webRoot, filePath);
        
        // Remove query parameters
        filePath = filePath.split('?')[0];
        
        try {
            const stat = fs.statSync(filePath);
            
            if (stat.isFile()) {
                const mimeType = getMimeType(filePath);
                const content = fs.readFileSync(filePath);
                
                res.writeHead(200, {
                    'Content-Type': mimeType,
                    'Content-Length': content.length,
                    'Cache-Control': 'no-cache'
                });
                res.end(content);
                console.log(`✓ ${req.method} ${req.url}`);
            } else {
                res.writeHead(404);
                res.end('File not found');
                console.log(`✗ ${req.method} ${req.url} (Not Found)`);
            }
        } catch (error) {
            res.writeHead(404);
            res.end('File not found');
            console.log(`✗ ${req.method} ${req.url} (Error: ${error.message})`);
        }
    };
    
    // Try to create HTTPS server with basic self-signed certificate
    try {
        // Basic self-signed certificate for localhost testing
        const cert = `-----BEGIN CERTIFICATE-----
MIIBkTCB+wIJAJJ+3j3mN3WJMA0GCSqGSIb3DQEBCwUAMBQxEjAQBgNVBAMMCWxv
Y2FsaG9zdDAeFw0yNDAxMDEwMDAwMDBaFw0yNTAxMDEwMDAwMDBaMBQxEjAQBgNV
BAMMCWxvY2FsaG9zdDBcMA0GCSqGSIb3DQEBAQUAA0sAMEgCQQDO5j2vlUPFJtHd
FdcM8qR+pMc1VZlWtSlEmDfFLEmNQj1M8T5CG8Zrj7MJ7+DZ+g9hh8vLjP5SV4nM
lfH4QN0HAgMBAAEwDQYJKoZIhvcNAQELBQADQQB8QNOJfU5QQOTdOPCwfGNcQ6j9
Yzv3KF4LGvKGhV8qNZ8WGPqfBb4tH3J9K0qN5X4M1t5Q7eFPYHjhV8yOPZ5X
-----END CERTIFICATE-----`;
        
        const key = `-----BEGIN PRIVATE KEY-----
MIIBVAIBADANBgkqhkiG9w0BAQEFAASCAT4wggE6AgEAAkEAzuY9r5VDxSbR3RXX
DPKkfqTHNVWZVrUpRJg3xSxJjUI9TPE+QhvGa4+zCe/g2foPYYfLy4z+UleJzJXx
+EDdBwIDAQABAkEAhHVqT0IjOKlmvNnY6YOJnkWNJfKQJ8Xq0YjF4zNJSY7GkKjV
Rv3WQdHBGqL2yRQh1Y8uxdGfRkZhp0h1xP5vQQIhAOxN8qF0LmKfYK2YqNQx8ZfG
MhfzF1hfNJGdfKjfPKFFAiEA2Q8Y7fQ4jF3HzFY8YnZrxPQ3zT1Yz4G2xG4h8jVf
FEcCIGvKo5KqNjhR4RKQyYfF1QoF2LjK3kJxpT5w9qP8QnHNAiEA1jNhQ0u5F0f1
vNqJzf9kK0y+FYqfK8GjVx3P5qF2zl8CIE3F4LfKjYtG8HzJW4H0qO5K1QqR3yFl
QvF2zGqF8jAY
-----END PRIVATE KEY-----`;
        
        const httpsServer = https.createServer({ key, cert }, requestHandler);
        
        httpsServer.listen(port, () => {
            console.log('\n🚀 HTTPS Server Started Successfully!');
            console.log(`📱 URL: https://localhost:${port}`);
            console.log(`⚠️  Browser Security Warning: Click "Advanced" → "Proceed to localhost"`);
            console.log(`🎥 Camera access should work on HTTPS`);
            console.log(`🎭 Demo mode available as fallback\n`);
        });
        
        httpsServer.on('error', (err) => {
            console.error('HTTPS server error:', err.message);
            console.log('Starting HTTP server as fallback...');
            startHttpServer();
        });
        
    } catch (error) {
        console.error('Failed to create HTTPS server:', error.message);
        startHttpServer();
    }
}

function startHttpServer(port = 8080) {
    const webRoot = __dirname;
    
    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.json': 'application/json'
    };
    
    const getMimeType = (filePath) => {
        const ext = path.extname(filePath).toLowerCase();
        return mimeTypes[ext] || 'application/octet-stream';
    };
    
    const requestHandler = (req, res) => {
        let filePath = req.url === '/' ? '/index.html' : req.url;
        filePath = path.join(webRoot, filePath);
        filePath = filePath.split('?')[0];
        
        try {
            const content = fs.readFileSync(filePath);
            const mimeType = getMimeType(filePath);
            
            res.writeHead(200, {
                'Content-Type': mimeType,
                'Cache-Control': 'no-cache'
            });
            res.end(content);
            console.log(`✓ ${req.method} ${req.url}`);
        } catch (error) {
            res.writeHead(404);
            res.end('File not found');
            console.log(`✗ ${req.method} ${req.url} (Not Found)`);
        }
    };
    
    const server = http.createServer(requestHandler);
    
    server.listen(port, () => {
        console.log('\n🚀 HTTP Server Started!');
        console.log(`📱 URL: http://localhost:${port}`);
        console.log(`⚠️  Camera may not work on HTTP (requires HTTPS)`);
        console.log(`🎭 Demo mode will be available\n`);
    });
}

// Check command line arguments
const args = process.argv.slice(2);
const useHttp = args.includes('--http');

if (useHttp) {
    startHttpServer();
} else {
    createServer();
}
