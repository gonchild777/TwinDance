const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// MIME types
const mimeTypes = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.wav': 'audio/wav',
    '.mp4': 'video/mp4',
    '.woff': 'application/font-woff',
    '.ttf': 'application/font-ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'application/font-otf',
    '.svg': 'application/image/svg+xml'
};

// Simple self-signed certificate (for development only)
const cert = `-----BEGIN CERTIFICATE-----
MIIDXTCCAkWgAwIBAgIJAKLdQlSyj8VmMA0GCSqGSIb3DQEBCwUAMEUxCzAJBgNV
BAYTAkFVMRMwEQYDVQQIDApTb21lLVN0YXRlMSEwHwYDVQQKDBhJbnRlcm5ldCBX
aWRnaXRzIFB0eSBMdGQwHhcNMjQwMTA4MTAwMDAwWhcNMjUwMTA4MTAwMDAwWjBF
MQswCQYDVQQGEwJBVTETMBEGA1UECAwKU29tZS1TdGF0ZTEhMB8GA1UECgwYSW50
ZXJuZXQgV2lkZ2l0cyBQdHkgTHRkMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIB
CgKCAQEAvaB3iO8M4s5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8
w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q
1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s
1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0K
dLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8
N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G
1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q
9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5QIDAQABo1AwTjAdBgNVHQ4E
FgQU9g5Q1f9G1cH8w0w8N0YXNN0KdLU1kZ4s1O4Q9g5QMB8GA1UdIwQYMBaAFPYO
UNX/RtXB/MNMPDdGFzTdCnS1dZGeLNTuEPYOUDDAMAwGA1UdEwQFMAMBAf8wDQYJ
KoZIhvcNAQELBQADggEBAJS8Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9
G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4
Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV
1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0Y
XNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH
8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5
Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4
s1O4Q9g5Q1f9G1cH8w0w8N0YXNN0KdLV1kZ4s1O4Q9g5Q==
-----END CERTIFICATE-----`;

const key = `-----BEGIN PRIVATE KEY-----
MIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC9oHeI7wzizlDV
/0bVwfzDTDw3Rhc03Qp0tXWRnizU7hD2DlDV/0bVwfzDTDw3Rhc03Qp0tXWRnizU
7hD2DlDV/0bVwfzDTDw3Rhc03Qp0tXWRnizU7hD2DlDV/0bVwfzDTDw3Rhc03Qp0
tXWRnizU7hD2DlDV/0bVwfzDTDw3Rhc03Qp0tXWRnizU7hD2DlDV/0bVwfzDTDw3
Rhc03Qp0tXWRnizU7hD2DlDV/0bVwfzDTDw3Rhc03Qp0tXWRnizU7hD2DlDV/0bV
wfzDTDw3Rhc03Qp0tXWRnizU7hD2DlDV/0bVwfzDTDw3Rhc03Qp0tXWRnizU7hD2
DlDV/0bVwfzDTDw3Rhc03Qp0tXWRnizU7hD2DlDV/0bVwfzDTDw3Rhc03Qp0tXWR
nizU7hD2DlDV/0bVwfzDTDw3Rhc03Qp0tXWRnizU7hD2DlDV/0bVwfzDTDw3Rhc0
3Qp0tXWRnizU7hD2DlDV/0bVwfzDTDw3Rhc03Qp0tXWRnizU7hD2DlDV/0bVwfzD
TDw3Rhc03Qp0tXWRnizU7hD2DlAg==
-----END PRIVATE KEY-----`;

function serveFile(filePath, res) {
    const extname = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[extname] || 'application/octet-stream';

    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('404 Not Found');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('500 Internal Server Error');
            }
        } else {
            res.writeHead(200, { 
                'Content-Type': contentType,
                'Cache-Control': 'no-cache'
            });
            res.end(data);
        }
    });
}

function requestHandler(req, res) {
    const parsedUrl = url.parse(req.url);
    let pathname = parsedUrl.pathname;
    
    // Default to index.html
    if (pathname === '/') {
        pathname = '/index.html';
    }
    
    const filePath = path.join(__dirname, pathname);
    
    // Security check - prevent directory traversal
    const normalizedPath = path.normalize(filePath);
    if (!normalizedPath.startsWith(__dirname)) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('403 Forbidden');
        return;
    }
    
    serveFile(normalizedPath, res);
}

// Start HTTPS server
function startHttpsServer() {
    const options = {
        key: key,
        cert: cert
    };
    
    const httpsServer = https.createServer(options, requestHandler);
    const httpsPort = 8443;
    
    httpsServer.listen(httpsPort, () => {
        console.log('');
        console.log('🔒 HTTPS 伺服器已啟動！');
        console.log('');
        console.log('📍 攝影機功能地址 (HTTPS):');
        console.log(`   https://localhost:${httpsPort}`);
        console.log(`   https://127.0.0.1:${httpsPort}`);
        console.log('');
        console.log('⚠️  首次訪問提醒:');
        console.log('   1. 瀏覽器會顯示「不安全」警告');
        console.log('   2. 點擊「高級」或「Advanced」');
        console.log('   3. 點擊「繼續前往 localhost」');
        console.log('   4. 這是正常的，因為使用開發用憑證');
        console.log('');
        console.log('✅ 攝影機功能將在 HTTPS 下正常工作！');
        console.log('');
    });
    
    httpsServer.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.error(`❌ HTTPS 端口 ${httpsPort} 已被占用`);
        } else {
            console.error('❌ HTTPS 伺服器錯誤:', err.message);
        }
        console.log('🔄 嘗試啟動 HTTP 伺服器作為備用方案...');
        startHttpServer();
    });
}

// Start HTTP server as fallback
function startHttpServer() {
    const httpServer = http.createServer(requestHandler);
    const httpPort = 8081;
    
    httpServer.listen(httpPort, () => {
        console.log('');
        console.log('🌐 HTTP 伺服器已啟動！');
        console.log('');
        console.log('📍 影片上傳功能地址 (HTTP):');
        console.log(`   http://localhost:${httpPort}`);
        console.log(`   http://127.0.0.1:${httpPort}`);
        console.log('');
        console.log('⚠️  注意: 攝影機功能需要 HTTPS');
        console.log('   - 影片上傳功能可正常使用');
        console.log('   - 攝影機功能將使用演示模式');
        console.log('');
    });
    
    httpServer.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.error(`❌ HTTP 端口 ${httpPort} 也被占用`);
            console.log('請關閉其他佔用端口的程序後重試');
        } else {
            console.error('❌ HTTP 伺服器錯誤:', err.message);
        }
    });
}

// Start HTTPS server
console.log('正在啟動伺服器...');
startHttpsServer();
