const https = require('https');
const fs = require('fs');
const path = require('path');
const express = require('express');

// Create Express app
const app = express();

// Serve static files
app.use(express.static('.'));

// Create self-signed certificate for development
const forge = require('node-forge');

function createSelfSignedCert() {
    const keys = forge.pki.rsa.generateKeyPair(2048);
    const cert = forge.pki.createCertificate();
    
    cert.publicKey = keys.publicKey;
    cert.serialNumber = '01';
    cert.validity.notBefore = new Date();
    cert.validity.notAfter = new Date();
    cert.validity.notAfter.setFullYear(cert.validity.notBefore.getFullYear() + 1);
    
    const attrs = [{
        name: 'commonName',
        value: 'localhost'
    }, {
        name: 'countryName',
        value: 'TW'
    }, {
        shortName: 'ST',
        value: 'Taiwan'
    }, {
        name: 'localityName',
        value: 'Taipei'
    }, {
        name: 'organizationName',
        value: 'Dance Pose Analyzer'
    }, {
        shortName: 'OU',
        value: 'Development'
    }];
    
    cert.setSubject(attrs);
    cert.setIssuer(attrs);
    cert.sign(keys.privateKey);
    
    return {
        key: forge.pki.privateKeyToPem(keys.privateKey),
        cert: forge.pki.certificateToPem(cert)
    };
}

// Create HTTPS server
function startHttpsServer() {
    try {
        console.log('正在創建自簽名憑證...');
        const credentials = createSelfSignedCert();
        
        const server = https.createServer(credentials, app);
        
        const PORT = 8443;
        server.listen(PORT, () => {
            console.log('');
            console.log('🔒 HTTPS 伺服器已啟動！');
            console.log('');
            console.log('📍 本地地址:');
            console.log(`   https://localhost:${PORT}`);
            console.log(`   https://127.0.0.1:${PORT}`);
            console.log('');
            console.log('⚠️  重要提醒:');
            console.log('   1. 首次訪問時，瀏覽器會顯示安全性警告');
            console.log('   2. 請點擊「高級」→「繼續前往 localhost」');
            console.log('   3. 這是正常的，因為我們使用自簽名憑證');
            console.log('   4. 攝影機功能需要 HTTPS 才能正常工作');
            console.log('');
            console.log('按 Ctrl+C 停止伺服器');
        });
        
        server.on('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                console.error(`❌ 端口 ${PORT} 已被占用`);
                console.log('請嘗試關閉其他使用該端口的程序，或修改端口號');
            } else {
                console.error('❌ 伺服器錯誤:', err.message);
            }
        });
        
    } catch (error) {
        console.error('❌ 創建 HTTPS 伺服器失敗:', error.message);
        console.log('');
        console.log('🔄 備用方案: 使用 HTTP 伺服器');
        console.log('注意: 攝影機功能將無法使用，但影片上傳功能仍可正常工作');
        startHttpServer();
    }
}

// Fallback HTTP server
function startHttpServer() {
    const http = require('http');
    const server = http.createServer(app);
    
    const PORT = 8081;
    server.listen(PORT, () => {
        console.log('');
        console.log('🌐 HTTP 伺服器已啟動！');
        console.log('');
        console.log('📍 本地地址:');
        console.log(`   http://localhost:${PORT}`);
        console.log(`   http://127.0.0.1:${PORT}`);
        console.log('');
        console.log('⚠️  注意: 攝影機功能需要 HTTPS，將使用演示模式');
        console.log('');
    });
}

// Check if we have forge module, if not suggest installation
try {
    require('node-forge');
    startHttpsServer();
} catch (error) {
    console.log('');
    console.log('📦 正在安裝必要的套件...');
    console.log('這可能需要幾分鐘時間');
    
    const { spawn } = require('child_process');
    const install = spawn('npm', ['install', 'express', 'node-forge'], {
        stdio: 'inherit',
        shell: true
    });
    
    install.on('close', (code) => {
        if (code === 0) {
            console.log('✅ 套件安裝完成，正在啟動 HTTPS 伺服器...');
            // Restart with modules installed
            delete require.cache[require.resolve('node-forge')];
            delete require.cache[require.resolve('express')];
            startHttpsServer();
        } else {
            console.log('❌ 套件安裝失敗，使用 HTTP 伺服器');
            startHttpServer();
        }
    });
}
