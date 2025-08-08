# 舞蹈姿態分析系統 - MediaPipe 修正版

## 問題診斷與修正

### 主要問題
1. **MediaPipe CDN 連結不穩定** - 使用了更穩定的版本化 CDN 連結
2. **HTTPS 要求** - MediaPipe 攝像頭功能需要 HTTPS 或 localhost 環境
3. **錯誤處理不完善** - 加強了載入失敗時的錯誤處理和降級機制
4. **攝像頭權限問題** - 改善了攝像頭權限請求和錯誤訊息

### 修正內容

#### 1. 改善 MediaPipe 載入機制
- 使用版本化的 CDN 連結 (`@0.3`, `@0.5` 等)
- 添加載入進度追蹤
- 改善錯誤處理和降級機制

#### 2. 增強系統診斷
- 添加詳細的系統診斷功能
- 檢測瀏覽器相容性
- 顯示 MediaPipe 模組載入狀態
- 提供具體的錯誤訊息和建議

#### 3. 攝像頭功能改善
- 檢測 HTTPS/localhost 環境
- 詳細的攝像頭權限錯誤處理
- 自動降級到演示模式

#### 4. 繪圖功能修正
- 支援 MediaPipe 官方繪圖函數
- 提供降級繪圖函數
- 錯誤容錯機制

## 使用方式

### 1. 基本 HTTP 服務器 (演示模式)
```bash
# 使用 Node.js 啟動
node simple-server.js --http
# 或使用 http-server
http-server -p 8080
```
訪問: http://localhost:8080

### 2. HTTPS 服務器 (完整功能)
```bash
# 啟動 HTTPS 服務器 (需要攝像頭功能)
node simple-server.js
```
訪問: https://localhost:8443

### 3. 測試頁面
訪問 `/test.html` 進行系統診斷和功能測試

## 功能說明

### 1. 輸入模式
- **即時攝像頭**: 需要 HTTPS 或 localhost 環境
- **上傳影片**: 支援 MP4, WebM, AVI, MOV 格式
- **演示模式**: 使用模擬數據，無需攝像頭

### 2. 舞蹈風格分析
- 芭蕾舞 (Ballet)
- 街舞 (Street Dance)
- 佛朗明哥 (Flamenco)
- 現代舞 (Modern Dance)
- 拉丁舞 (Latin Dance)
- 中國古典舞 (Chinese Classical)
- 印度舞 (Indian Dance)
- 非洲舞 (African Dance)

### 3. 分析功能
- 33個關節點檢測
- 關鍵角度測量
- 姿態品質評分
- 舞蹈風格相似度分析

## 故障排除

### 攝像頭無法使用
1. **檢查連線**: 確保使用 HTTPS 或在 localhost 運行
2. **瀏覽器權限**: 允許攝像頭存取權限
3. **設備衝突**: 關閉其他使用攝像頭的程式
4. **降級方案**: 使用演示模式或上傳影片功能

### MediaPipe 載入失敗
1. **網路連線**: 檢查網路連線和防火牆設置
2. **瀏覽器相容性**: 使用現代瀏覽器 (Chrome, Firefox, Edge)
3. **JavaScript 錯誤**: 打開開發者工具檢查控制台錯誤
4. **降級方案**: 系統會自動啟用演示模式

### 性能問題
1. **降低模型複雜度**: 在設定中調整 `modelComplexity`
2. **調整信心度**: 提高 `minDetectionConfidence` 參數
3. **硬體加速**: 確保瀏覽器啟用硬體加速

## 技術細節

### MediaPipe 版本
- @mediapipe/camera_utils@0.3
- @mediapipe/control_utils@0.6
- @mediapipe/drawing_utils@0.3
- @mediapipe/pose@0.5

### 支援的瀏覽器
- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

### 系統需求
- 現代瀏覽器支援 WebRTC
- 攝像頭功能需要 HTTPS 或 localhost
- 建議 4GB+ RAM 以獲得最佳性能

## 開發說明

### 檔案結構
```
├── index.html          # 主應用頁面
├── app.js             # 主要 JavaScript 邏輯
├── style.css          # 樣式表
├── test.html          # 測試和診斷頁面
├── simple-server.js   # 簡易 HTTPS/HTTP 服務器
├── package.json       # Node.js 專案配置
└── dance_mediapipe_mappings.json  # 舞蹈風格映射
```

### 主要類別和函數
- `initializeApplication()`: 應用初始化
- `checkMediaPipeAvailability()`: MediaPipe 可用性檢查
- `startCamera()`: 攝像頭啟動
- `onResults()`: MediaPipe 結果處理
- `runDiagnostics()`: 系統診斷

### 自定義設置
可以在 `app.js` 中調整以下參數：
- `confidenceThreshold`: 檢測信心度閾值
- `modelComplexity`: 模型複雜度 (0-2)
- `smoothLandmarks`: 關節點平滑處理
- 舞蹈風格配置在 `danceStyleData` 物件中

## 更新日誌

### v1.1 (當前版本)
- 修正 MediaPipe CDN 載入問題
- 改善攝像頭權限處理
- 添加系統診斷功能
- 增強錯誤處理和降級機制
- 創建測試頁面

### v1.0 (原始版本)
- 基本姿態檢測功能
- 多種舞蹈風格分析
- 影片上傳功能
