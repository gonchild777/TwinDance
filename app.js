// MediaPipe Dance Analysis Application JavaScript

// Dance style data with MediaPipe landmark configurations
const danceStyleData = {
    'Ballet': {
        name: '芭蕾舞',
        primary_points: [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28],
        key_angles: {
            'left_elbow': { points: [11, 13, 15], ideal_range: [120, 180], description: '左手肘角度 - 優雅伸展' },
            'right_elbow': { points: [12, 14, 16], ideal_range: [120, 180], description: '右手肘角度 - 優雅伸展' },
            'left_knee': { points: [23, 25, 27], ideal_range: [160, 180], description: '左膝角度 - 腿部伸直' },
            'right_knee': { points: [24, 26, 28], ideal_range: [160, 180], description: '右膝角度 - 腿部伸直' }
        },
        highlight_color: '#ff6b6b',
        emphasis: '手臂優雅延伸、腿部挺直、整體線條流暢'
    },
    'Street Dance': {
        name: '街舞',
        primary_points: [11, 12, 13, 14, 23, 24, 25, 26, 27, 28],
        key_angles: {
            'left_knee': { points: [23, 25, 27], ideal_range: [30, 120], description: '左膝彎曲 - 律動靈活性' },
            'right_knee': { points: [24, 26, 28], ideal_range: [30, 120], description: '右膝彎曲 - 律動靈活性' },
            'left_hip': { points: [11, 23, 25], ideal_range: [60, 150], description: '左髖角度 - 身體協調' },
            'right_hip': { points: [12, 24, 26], ideal_range: [60, 150], description: '右髖角度 - 身體協調' }
        },
        highlight_color: '#4ecdc4',
        emphasis: '膝蓋靈活彎曲、髖部協調、肩膀分離動作'
    },
    'Flamenco': {
        name: '佛朗明哥',
        primary_points: [11, 12, 13, 14, 15, 16, 17, 19, 21, 23, 24],
        key_angles: {
            'left_wrist': { points: [13, 15, 19], ideal_range: [90, 180], description: '左手腕角度 - 戲劇性表現' },
            'right_wrist': { points: [14, 16, 20], ideal_range: [90, 180], description: '右手腕角度 - 戲劇性表現' },
            'left_arm_drama': { points: [11, 13, 15], ideal_range: [90, 150], description: '左臂戲劇角度' },
            'right_arm_drama': { points: [12, 14, 16], ideal_range: [90, 150], description: '右臂戲劇角度' }
        },
        highlight_color: '#ff9f43',
        emphasis: '手腕旋轉表現、手臂戲劇性開展、脊椎弓形張力'
    },
    'Modern Dance': {
        name: '現代舞',
        primary_points: [11, 12, 23, 24, 25, 26, 0, 9, 10],
        key_angles: {
            'left_hip_flex': { points: [11, 23, 25], ideal_range: [45, 135], description: '左髖彎曲 - 地板動作' },
            'right_hip_flex': { points: [12, 24, 26], ideal_range: [45, 135], description: '右髖彎曲 - 地板動作' },
            'spine_curve': { points: [0, 11, 23], ideal_range: [150, 180], description: '脊椎曲線 - 情感表達' },
            'torso_lean': { points: [11, 12, 23], ideal_range: [120, 170], description: '軀幹傾斜 - 重心轉移' }
        },
        highlight_color: '#a55eea',
        emphasis: '髖部靈活性、脊椎曲線表達、軀幹收縮與釋放'
    },
    'Latin Dance': {
        name: '拉丁舞',
        primary_points: [23, 24, 25, 26, 11, 12, 0],
        key_angles: {
            'left_hip_isolation': { points: [11, 23, 25], ideal_range: [80, 140], description: '左髖分離 - 拉丁律動' },
            'right_hip_isolation': { points: [12, 24, 26], ideal_range: [80, 140], description: '右髖分離 - 拉丁律動' },
            'spine_rotation': { points: [11, 0, 12], ideal_range: [160, 180], description: '脊椎旋轉' },
            'leg_coordination': { points: [23, 25, 27], ideal_range: [100, 160], description: '腿部協調' }
        },
        highlight_color: '#26de81',
        emphasis: '髖部分離與律動、脊椎旋轉、腿部快速協調'
    },
    'Chinese Classical': {
        name: '中國古典舞',
        primary_points: [15, 16, 13, 14, 11, 12, 23, 24, 17, 19, 21],
        key_angles: {
            'left_wrist_curve': { points: [13, 15, 19], ideal_range: [45, 90], description: '左腕曲線 - 蘭花指' },
            'right_wrist_curve': { points: [14, 16, 20], ideal_range: [45, 90], description: '右腕曲線 - 蘭花指' },
            'waist_bend': { points: [11, 23, 25], ideal_range: [120, 170], description: '腰部彎曲 - 身韻表現' },
            'shoulder_flow': { points: [15, 11, 12], ideal_range: [140, 180], description: '肩膀流暢性' }
        },
        highlight_color: '#fd79a8',
        emphasis: '手腕優雅曲線、腰部身韻表現、肩膀流暢性'
    },
    'Indian Dance': {
        name: '印度舞',
        primary_points: [15, 16, 13, 14, 17, 18, 19, 20, 0, 1, 5],
        key_angles: {
            'left_mudra': { points: [13, 15, 19], ideal_range: [60, 120], description: '左手手印 - Mudra' },
            'right_mudra': { points: [14, 16, 20], ideal_range: [60, 120], description: '右手手印 - Mudra' },
            'elbow_precision': { points: [11, 13, 15], ideal_range: [90, 135], description: '手肘精確度' },
            'neck_position': { points: [0, 11, 12], ideal_range: [160, 180], description: '頸部位置' }
        },
        highlight_color: '#ffeaa7',
        emphasis: '手印精確性、手肘定位、頸部與面部表情配合'
    },
    'African Dance': {
        name: '非洲舞',
        primary_points: [23, 24, 25, 26, 11, 12, 27, 28, 0],
        key_angles: {
            'left_hip_dynamic': { points: [11, 23, 25], ideal_range: [30, 120], description: '左髖動態 - 節奏感' },
            'right_hip_dynamic': { points: [12, 24, 26], ideal_range: [30, 120], description: '右髖動態 - 節奏感' },
            'knee_bounce': { points: [23, 25, 27], ideal_range: [60, 140], description: '膝蓋彈跳' },
            'torso_lean': { points: [0, 11, 23], ideal_range: [140, 170], description: '軀幹傾斜' }
        },
        highlight_color: '#e17055',
        emphasis: '髖部動態節奏、膝蓋彈跳、多節奏身體協調'
    }
};

// Global variables
let pose, camera, videoElement, canvasElement, canvasCtx;
let currentDanceStyle = null;
let showSkeleton = true;
let confidenceThreshold = 0.5;
let currentPose = null;
let isInitialized = false;
let isDemoMode = false;
let demoInterval = null;
let mediaPipeLoaded = false;

// Input mode variables
let currentInputMode = 'camera';
let uploadedVideoFile = null;
let videoStream = null;
let isVideoPlaying = false;
let videoProcessingInterval = null;

// System diagnostics
function runDiagnostics() {
    console.log('=== MediaPipe Dance Analysis Diagnostics ===');
    
    const diagnostics = {
        browser: {
            userAgent: navigator.userAgent,
            isHTTPS: window.location.protocol === 'https:',
            isLocalhost: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1',
            hasGetUserMedia: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
            hasCanvas: !!document.createElement('canvas').getContext,
        },
        mediaPipe: {
            scriptsLoaded: window.mediaPipeReady || false,
            loadError: window.mediaPipeLoadError || false,
            hasDrawingUtils: typeof drawConnectors !== 'undefined' && typeof drawLandmarks !== 'undefined',
            hasPose: typeof Pose !== 'undefined',
            hasCamera: typeof Camera !== 'undefined',
            detectedAvailable: checkMediaPipeAvailability()
        },
        elements: {
            videoElement: !!document.getElementById('inputVideo'),
            canvasElement: !!document.getElementById('outputCanvas'),
            loadingMessage: !!document.getElementById('loadingMessage'),
            danceStyleSelect: !!document.getElementById('danceStyle')
        }
    };
    
    console.log('Diagnostics results:', diagnostics);
    
    // Display diagnostics in UI
    const loadingElement = document.getElementById('loadingMessage');
    if (loadingElement && !diagnostics.mediaPipe.detectedAvailable) {
        let diagnosticHTML = '<div style="background: rgba(255,255,255,0.9); padding: 1rem; border-radius: 8px; margin: 1rem 0; font-size: 0.9rem; color: #333;">';
        diagnosticHTML += '<h4 style="margin: 0 0 0.5rem 0; color: #d32f2f;">診斷報告</h4>';
        
        if (!diagnostics.browser.isHTTPS && !diagnostics.browser.isLocalhost) {
            diagnosticHTML += '<p style="color: #d32f2f;">⚠️ 需要 HTTPS 連線才能使用攝像頭功能</p>';
        }
        
        if (!diagnostics.browser.hasGetUserMedia) {
            diagnosticHTML += '<p style="color: #d32f2f;">⚠️ 瀏覽器不支援攝像頭功能</p>';
        }
        
        if (diagnostics.mediaPipe.loadError) {
            diagnosticHTML += '<p style="color: #d32f2f;">⚠️ MediaPipe 資源載入失敗</p>';
        }
        
        if (!diagnostics.mediaPipe.hasPose) {
            diagnosticHTML += '<p style="color: #d32f2f;">⚠️ MediaPipe Pose 模組未載入</p>';
        }
        
        if (!diagnostics.mediaPipe.hasCamera) {
            diagnosticHTML += '<p style="color: #d32f2f;">⚠️ MediaPipe Camera 模組未載入</p>';
        }
        
        diagnosticHTML += '<p style="color: #1976d2;">✅ 演示模式可正常使用</p>';
        diagnosticHTML += '</div>';
        
        loadingElement.innerHTML = diagnosticHTML;
    }
    
    return diagnostics;
}

// Demo pose data for when MediaPipe is not available
const demoPoseData = [
    { x: 0.5, y: 0.2, visibility: 1 },    // 0 - nose
    { x: 0.48, y: 0.18, visibility: 1 },  // 1 - left eye inner
    { x: 0.47, y: 0.18, visibility: 1 },  // 2 - left eye
    { x: 0.46, y: 0.18, visibility: 1 },  // 3 - left eye outer
    { x: 0.52, y: 0.18, visibility: 1 },  // 4 - right eye inner
    { x: 0.53, y: 0.18, visibility: 1 },  // 5 - right eye
    { x: 0.54, y: 0.18, visibility: 1 },  // 6 - right eye outer
    { x: 0.44, y: 0.19, visibility: 1 },  // 7 - left ear
    { x: 0.56, y: 0.19, visibility: 1 },  // 8 - right ear
    { x: 0.49, y: 0.22, visibility: 1 },  // 9 - mouth left
    { x: 0.51, y: 0.22, visibility: 1 },  // 10 - mouth right
    { x: 0.45, y: 0.35, visibility: 1 },  // 11 - left shoulder
    { x: 0.55, y: 0.35, visibility: 1 },  // 12 - right shoulder
    { x: 0.40, y: 0.50, visibility: 1 },  // 13 - left elbow
    { x: 0.60, y: 0.50, visibility: 1 },  // 14 - right elbow
    { x: 0.35, y: 0.65, visibility: 1 },  // 15 - left wrist
    { x: 0.65, y: 0.65, visibility: 1 },  // 16 - right wrist
    { x: 0.33, y: 0.67, visibility: 1 },  // 17 - left pinky
    { x: 0.67, y: 0.67, visibility: 1 },  // 18 - right pinky
    { x: 0.34, y: 0.66, visibility: 1 },  // 19 - left index
    { x: 0.66, y: 0.66, visibility: 1 },  // 20 - right index
    { x: 0.36, y: 0.66, visibility: 1 },  // 21 - left thumb
    { x: 0.64, y: 0.66, visibility: 1 },  // 22 - right thumb
    { x: 0.48, y: 0.65, visibility: 1 },  // 23 - left hip
    { x: 0.52, y: 0.65, visibility: 1 },  // 24 - right hip
    { x: 0.45, y: 0.80, visibility: 1 },  // 25 - left knee
    { x: 0.55, y: 0.80, visibility: 1 },  // 26 - right knee
    { x: 0.40, y: 0.95, visibility: 1 },  // 27 - left ankle
    { x: 0.60, y: 0.95, visibility: 1 },  // 28 - right ankle
    { x: 0.38, y: 0.97, visibility: 1 },  // 29 - left heel
    { x: 0.62, y: 0.97, visibility: 1 },  // 30 - right heel
    { x: 0.39, y: 0.98, visibility: 1 },  // 31 - left foot index
    { x: 0.61, y: 0.98, visibility: 1 }   // 32 - right foot index
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== MediaPipe Dance Analysis Application Starting ===');
    
    // Force immediate demo mode for testing
    console.log('Forcing demo mode for immediate testing...');
    setTimeout(() => {
        // Setup basic elements first
        setupVideoElements();
        setupEventListeners();
        
        // Force demo mode
        isDemoMode = true;
        document.getElementById('demoMode').checked = true;
        startDemoMode();
        
        // Show demo status
        updateCameraStatus('演示模式運行中 (強制啟動)', 'success');
        
        console.log('Demo mode force-started');
    }, 500);
    
    // Enhanced MediaPipe loading detection
    window.initializeMediaPipeWhenReady = function() {
        console.log('MediaPipe scripts loaded, initializing...');
        setTimeout(() => {
            initializeApplication();
        }, 500);
    };
    
    // Check if MediaPipe is already loaded or wait for it
    setTimeout(() => {
        if (window.mediaPipeReady) {
            initializeApplication();
        } else if (window.mediaPipeLoadError) {
            initializeApplication();
        } else {
            // Wait up to 10 seconds for MediaPipe to load
            let waitTime = 0;
            const checkInterval = setInterval(() => {
                waitTime += 500;
                
                if (window.mediaPipeReady || window.mediaPipeLoadError || waitTime >= 10000) {
                    clearInterval(checkInterval);
                    initializeApplication();
                }
            }, 500);
        }
    }, 2000);
});

// Check if MediaPipe is available
function checkMediaPipeAvailability() {
    console.log('Checking MediaPipe availability...');
    
    // Check if all required MediaPipe components are loaded
    const hasDrawingUtils = typeof drawConnectors !== 'undefined' && typeof drawLandmarks !== 'undefined';
    const hasPose = typeof Pose !== 'undefined';
    const hasCamera = typeof Camera !== 'undefined';
    
    console.log('MediaPipe components check:', {
        drawingUtils: hasDrawingUtils,
        pose: hasPose,
        camera: hasCamera,
        error: window.mediaPipeLoadError
    });
    
    if (window.mediaPipeLoadError) {
        return false;
    }
    
    return hasDrawingUtils && hasPose && hasCamera;
}

// Initialize MediaPipe and UI
function initializeApplication() {
    console.log('Initializing application...');
    
    // Run diagnostics first
    const diagnostics = runDiagnostics();
    
    mediaPipeLoaded = checkMediaPipeAvailability();
    
    const loadingElement = document.getElementById('loadingMessage');
    
    if (mediaPipeLoaded) {
        console.log('MediaPipe resources loaded successfully');
        if (loadingElement) {
            loadingElement.innerHTML = '<p style="color: var(--color-success);">MediaPipe資源載入完成</p>';
            setTimeout(() => {
                loadingElement.style.display = 'none';
            }, 2000);
        }
    } else {
        console.warn('MediaPipe resources failed to load, enabling demo mode');
        document.getElementById('demoMode').checked = true;
        isDemoMode = true;
        if (loadingElement) {
            // The diagnostics function will handle showing detailed error information
            if (!diagnostics.mediaPipe.loadError) {
                loadingElement.innerHTML = '<p style="color: var(--color-warning);">MediaPipe資源載入失敗，已啟用演示模式</p>';
            }
            setTimeout(() => {
                if (loadingElement.style.display !== 'none') {
                    loadingElement.style.display = 'none';
                }
            }, 8000); // Longer timeout to show diagnostics
        }
    }
    
    setupEventListeners();
    
    if (mediaPipeLoaded) {
        try {
            setupMediaPipe();
        } catch (error) {
            console.error('Error setting up MediaPipe:', error);
            mediaPipeLoaded = false;
            isDemoMode = true;
            document.getElementById('demoMode').checked = true;
            if (loadingElement) {
                loadingElement.innerHTML = '<p style="color: var(--color-warning);">MediaPipe初始化失敗，已啟用演示模式</p>';
            }
        }
    }
    
    setupVideoElements();
    updateCameraStatus('請選擇輸入模式', 'info');
    
    console.log('Application initialized - MediaPipe loaded:', mediaPipeLoaded, 'Demo mode:', isDemoMode);
}

// Setup all event listeners
function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Input mode selection
    const inputModeRadios = document.querySelectorAll('input[name="inputMode"]');
    inputModeRadios.forEach(radio => {
        radio.addEventListener('change', handleInputModeChange);
    });

    // Video upload
    const videoFileInput = document.getElementById('videoFile');
    const loadVideoBtn = document.getElementById('loadVideo');
    const clearVideoBtn = document.getElementById('clearVideo');

    if (videoFileInput) {
        videoFileInput.addEventListener('change', handleVideoFileSelect);
    }
    if (loadVideoBtn) {
        loadVideoBtn.addEventListener('click', loadSelectedVideo);
    }
    if (clearVideoBtn) {
        clearVideoBtn.addEventListener('click', clearUploadedVideo);
    }

    // Dance style selector - Enhanced event handling
    const danceStyleSelect = document.getElementById('danceStyle');
    if (danceStyleSelect) {
        console.log('Setting up dance style selector...');
        
        // Multiple event types to ensure compatibility
        danceStyleSelect.addEventListener('change', handleDanceStyleChange);
        danceStyleSelect.addEventListener('input', handleDanceStyleChange);
        
        // Force refresh select options
        setTimeout(() => {
            const options = danceStyleSelect.querySelectorAll('option');
            console.log(`Found ${options.length} dance style options`);
        }, 100);
    }

    // Camera controls
    const startCameraBtn = document.getElementById('startCamera');
    const captureFrameBtn = document.getElementById('captureFrame');
    const resetViewBtn = document.getElementById('resetView');

    if (startCameraBtn) {
        startCameraBtn.addEventListener('click', startCamera);
    }
    if (captureFrameBtn) {
        captureFrameBtn.addEventListener('click', captureFrame);
    }
    if (resetViewBtn) {
        resetViewBtn.addEventListener('click', resetView);
    }

    // Video controls
    const playPauseBtn = document.getElementById('playPause');
    const restartVideoBtn = document.getElementById('restartVideo');
    const captureFrameVideoBtn = document.getElementById('captureFrameVideo');
    const videoSeekSlider = document.getElementById('videoSeek');

    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', toggleVideoPlayPause);
    }
    if (restartVideoBtn) {
        restartVideoBtn.addEventListener('click', restartVideo);
    }
    if (captureFrameVideoBtn) {
        captureFrameVideoBtn.addEventListener('click', captureFrame);
    }
    if (videoSeekSlider) {
        videoSeekSlider.addEventListener('input', handleVideoSeek);
    }

    // Settings controls
    const showSkeletonCheckbox = document.getElementById('showSkeleton');
    const confidenceSlider = document.getElementById('confidence');
    const demoModeCheckbox = document.getElementById('demoMode');
    const forceDemoBtn = document.getElementById('forceDemoMode');

    if (showSkeletonCheckbox) {
        showSkeletonCheckbox.addEventListener('change', (e) => {
            showSkeleton = e.target.checked;
            console.log('Show skeleton:', showSkeleton);
        });
    }

    if (confidenceSlider) {
        confidenceSlider.addEventListener('input', (e) => {
            confidenceThreshold = parseFloat(e.target.value);
            document.getElementById('confidenceValue').textContent = confidenceThreshold.toFixed(1);
            if (pose && mediaPipeLoaded) {
                pose.setOptions({ minDetectionConfidence: confidenceThreshold });
            }
            console.log('Confidence threshold:', confidenceThreshold);
        });
    }

    if (demoModeCheckbox) {
        demoModeCheckbox.addEventListener('change', (e) => {
            isDemoMode = e.target.checked;
            console.log('Demo mode:', isDemoMode);
            if (isDemoMode) {
                startDemoMode();
            } else {
                stopDemoMode();
            }
        });
    }
    
    if (forceDemoBtn) {
        forceDemoBtn.addEventListener('click', () => {
            console.log('Force demo mode clicked');
            stopAllProcessing();
            isDemoMode = true;
            document.getElementById('demoMode').checked = true;
            startDemoMode();
        });
    }
    
    console.log('Event listeners setup complete');
}

// Handle input mode change
function handleInputModeChange(event) {
    const newMode = event.target.value;
    console.log('Input mode changed to:', newMode);
    currentInputMode = newMode;
    
    // Stop current operations
    stopAllProcessing();
    
    if (newMode === 'camera') {
        // Show camera controls, hide video controls and upload section
        document.getElementById('cameraControls').classList.remove('hidden');
        document.getElementById('videoControls').classList.add('hidden');
        document.getElementById('uploadSection').classList.add('hidden');
        document.getElementById('videoHeaderTitle').textContent = '即時姿態檢測';
        updateCameraStatus('請點擊啟動攝像頭', 'info');
    } else if (newMode === 'upload') {
        // Hide camera controls, show video controls and upload section
        document.getElementById('cameraControls').classList.add('hidden');
        document.getElementById('videoControls').classList.remove('hidden');
        document.getElementById('uploadSection').classList.remove('hidden');
        document.getElementById('videoHeaderTitle').textContent = '影片姿態分析';
        updateCameraStatus('請上傳影片檔案', 'info');
    }
    
    // Clear canvas and reset UI
    if (canvasCtx && canvasElement) {
        canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    }
}

// Handle video file selection
function handleVideoFileSelect(event) {
    const file = event.target.files[0];
    console.log('Video file selection event:', event);
    
    if (file) {
        console.log('Video file selected:', {
            name: file.name,
            size: file.size,
            type: file.type,
            lastModified: new Date(file.lastModified)
        });
        
        // Check file type
        const supportedTypes = ['video/mp4', 'video/webm', 'video/ogg', 'video/mov', 'video/avi'];
        const isSupported = supportedTypes.some(type => file.type.includes(type.split('/')[1])) || 
                           file.name.toLowerCase().match(/\.(mp4|webm|ogg|mov|avi)$/);
        
        if (!isSupported) {
            console.warn('Unsupported file type:', file.type);
            showErrorMessage('不支援的檔案格式。請選擇 MP4, WebM, MOV, AVI 等格式的影片檔案。');
            return;
        }
        
        // Check file size (limit to 100MB for performance)
        if (file.size > 100 * 1024 * 1024) {
            console.warn('File too large:', file.size);
            showErrorMessage('檔案過大。請選擇小於 100MB 的影片檔案。');
            return;
        }
        
        uploadedVideoFile = file;
        document.getElementById('loadVideo').disabled = false;
        updateCameraStatus(`已選擇影片: ${file.name} (${(file.size / 1024 / 1024).toFixed(1)}MB)`, 'info');
        console.log('Video file ready for loading');
    } else {
        console.log('No file selected');
        uploadedVideoFile = null;
        document.getElementById('loadVideo').disabled = true;
        updateCameraStatus('請選擇影片檔案', 'info');
    }
}

// Load selected video
function loadSelectedVideo() {
    if (!uploadedVideoFile) {
        console.error('No video file selected');
        return;
    }
    
    console.log('Loading video file:', uploadedVideoFile.name, 'Size:', uploadedVideoFile.size, 'Type:', uploadedVideoFile.type);
    
    // Stop any current processing
    stopAllProcessing();
    
    const url = URL.createObjectURL(uploadedVideoFile);
    console.log('Created blob URL:', url);
    
    videoElement.src = url;
    videoElement.load();
    
    updateCameraStatus('載入影片中...', 'info');
    
    videoElement.addEventListener('loadedmetadata', () => {
        console.log('Video metadata loaded:', {
            duration: videoElement.duration,
            width: videoElement.videoWidth,
            height: videoElement.videoHeight,
            readyState: videoElement.readyState
        });
        
        // Set canvas size to match video
        canvasElement.width = videoElement.videoWidth || 640;
        canvasElement.height = videoElement.videoHeight || 480;
        
        console.log('Canvas resized to:', canvasElement.width, 'x', canvasElement.height);
        
        // Update video controls
        document.getElementById('playPause').disabled = false;
        document.getElementById('playPause').textContent = '播放';
        document.getElementById('restartVideo').disabled = false;
        document.getElementById('captureFrameVideo').disabled = false;
        document.getElementById('videoSeek').disabled = false;
        document.getElementById('clearVideo').disabled = false;
        
        // Set video class for non-mirrored display
        videoElement.classList.add('uploaded');
        canvasElement.classList.add('uploaded');
        
        updateCameraStatus('影片載入完成，點擊播放開始分析', 'success');
        updateVideoTimeDisplay();
        
        console.log('Video loaded successfully, ready for playback');
    });
    
    videoElement.addEventListener('loadeddata', () => {
        console.log('Video data loaded, readyState:', videoElement.readyState);
    });
    
    videoElement.addEventListener('canplay', () => {
        console.log('Video can start playing');
    });
    
    videoElement.addEventListener('timeupdate', updateVideoProgress);
    videoElement.addEventListener('ended', handleVideoEnded);
    
    videoElement.addEventListener('error', (e) => {
        console.error('Video loading error:', e);
        console.error('Video error details:', {
            error: videoElement.error,
            networkState: videoElement.networkState,
            readyState: videoElement.readyState
        });
        updateCameraStatus('影片載入失敗', 'error');
        showErrorMessage('影片載入失敗，請檢查檔案格式是否支援');
    });
}

// Clear uploaded video
function clearUploadedVideo() {
    console.log('Clearing uploaded video...');
    stopAllProcessing();
    
    if (videoElement.src && videoElement.src.startsWith('blob:')) {
        URL.revokeObjectURL(videoElement.src);
    }
    
    videoElement.src = '';
    uploadedVideoFile = null;
    document.getElementById('videoFile').value = '';
    
    // Reset video controls
    document.getElementById('playPause').disabled = true;
    document.getElementById('restartVideo').disabled = true;
    document.getElementById('captureFrameVideo').disabled = true;
    document.getElementById('videoSeek').disabled = true;
    document.getElementById('loadVideo').disabled = true;
    document.getElementById('clearVideo').disabled = true;
    
    // Remove uploaded class
    videoElement.classList.remove('uploaded');
    canvasElement.classList.remove('uploaded');
    
    updateCameraStatus('請選擇影片檔案', 'info');
    
    // Clear canvas
    if (canvasCtx && canvasElement) {
        canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    }
}

// Toggle video play/pause
function toggleVideoPlayPause() {
    if (!videoElement.src) {
        console.warn('No video source available');
        return;
    }
    
    console.log('Toggle video play/pause, current state:', videoElement.paused ? 'paused' : 'playing');
    
    if (videoElement.paused) {
        console.log('Starting video playback...');
        videoElement.play().then(() => {
            console.log('Video playback started successfully');
            document.getElementById('playPause').textContent = '暫停';
            isVideoPlaying = true;
            startVideoProcessing();
            updateCameraStatus('影片播放中，正在分析姿態...', 'success');
        }).catch(error => {
            console.error('Video play failed:', error);
            updateCameraStatus('影片播放失敗', 'error');
        });
    } else {
        console.log('Pausing video playback...');
        videoElement.pause();
        document.getElementById('playPause').textContent = '播放';
        isVideoPlaying = false;
        stopVideoProcessing();
        updateCameraStatus('影片已暫停', 'warning');
    }
}

// Restart video
function restartVideo() {
    if (!videoElement.src) return;
    
    videoElement.currentTime = 0;
    document.getElementById('videoSeek').value = 0;
    updateVideoTimeDisplay();
}

// Handle video seek
function handleVideoSeek(event) {
    if (!videoElement.src) return;
    
    const seekTime = (parseFloat(event.target.value) / 100) * videoElement.duration;
    videoElement.currentTime = seekTime;
}

// Update video progress
function updateVideoProgress() {
    if (!videoElement.duration) return;
    
    const progress = (videoElement.currentTime / videoElement.duration) * 100;
    document.getElementById('videoSeek').value = progress;
    updateVideoTimeDisplay();
}

// Handle video ended
function handleVideoEnded() {
    document.getElementById('playPause').textContent = '播放';
    isVideoPlaying = false;
    stopVideoProcessing();
    updateCameraStatus('影片播放完畢', 'info');
}

// Update video time display
function updateVideoTimeDisplay() {
    const current = formatTime(videoElement.currentTime || 0);
    const duration = formatTime(videoElement.duration || 0);
    
    document.getElementById('currentTime').textContent = current;
    document.getElementById('duration').textContent = duration;
}

// Format time for display
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Start video processing
function startVideoProcessing() {
    console.log('Starting video processing...');
    
    if (!mediaPipeLoaded || !pose) {
        console.warn('MediaPipe not available, starting demo mode instead');
        startDemoMode();
        return;
    }
    
    stopVideoProcessing();
    
    console.log('Setting up video processing interval...');
    videoProcessingInterval = setInterval(async () => {
        if (videoElement && videoElement.readyState >= 2 && !videoElement.paused && !videoElement.ended) {
            try {
                // Log processing status periodically
                if (Math.floor(videoElement.currentTime) % 5 === 0) {
                    console.log('Processing video frame at time:', videoElement.currentTime.toFixed(2));
                }
                
                await pose.send({ image: videoElement });
            } catch (error) {
                console.error('Video processing error:', error);
                // Don't stop processing on single frame errors
            }
        }
    }, 100); // Process at ~10 FPS for better performance and stability
    
    console.log('Video processing started');
}

// Stop video processing
function stopVideoProcessing() {
    if (videoProcessingInterval) {
        clearInterval(videoProcessingInterval);
        videoProcessingInterval = null;
    }
}

// Stop all processing
function stopAllProcessing() {
    // Stop camera
    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
        videoStream = null;
    }
    
    if (camera) {
        camera.stop();
        camera = null;
    }
    
    // Stop video processing
    stopVideoProcessing();
    
    // Stop demo mode
    stopDemoMode();
    
    // Clear video element
    if (videoElement && !videoElement.classList.contains('uploaded')) {
        videoElement.srcObject = null;
    }
}

// Setup video elements
function setupVideoElements() {
    videoElement = document.getElementById('inputVideo');
    canvasElement = document.getElementById('outputCanvas');
    
    if (canvasElement) {
        canvasCtx = canvasElement.getContext('2d');
        // Set default canvas size
        canvasElement.width = 640;
        canvasElement.height = 480;
    }
    
    console.log('Video elements setup complete');
}

// Setup MediaPipe Pose
function setupMediaPipe() {
    console.log('Setting up MediaPipe...');
    
    if (!videoElement || !canvasElement) {
        console.error('Video or canvas elements not found');
        return;
    }

    // Check MediaPipe availability more thoroughly
    if (typeof Pose === 'undefined') {
        console.error('Pose class not available, falling back to demo mode');
        isDemoMode = true;
        document.getElementById('demoMode').checked = true;
        startDemoMode();
        return;
    }

    try {
        console.log('Creating MediaPipe Pose instance...');
        
        // Initialize MediaPipe Pose
        pose = new Pose({
            locateFile: (file) => {
                const url = `https://cdn.jsdelivr.net/npm/@mediapipe/pose@0.5/${file}`;
                console.log('Loading MediaPipe file:', url);
                return url;
            }
        });

        console.log('Setting MediaPipe options...');
        pose.setOptions({
            modelComplexity: 1,
            smoothLandmarks: true,
            enableSegmentation: false,
            smoothSegmentation: false,
            minDetectionConfidence: confidenceThreshold,
            minTrackingConfidence: 0.5
        });

        pose.onResults(onResults);
        console.log('MediaPipe Pose initialized successfully');
        
        // Test MediaPipe with a simple image
        setTimeout(() => {
            testMediaPipe();
        }, 2000);
        
    } catch (error) {
        console.error('Error setting up MediaPipe:', error);
        isDemoMode = true;
        document.getElementById('demoMode').checked = true;
        startDemoMode();
    }
}

// Test MediaPipe functionality
function testMediaPipe() {
    if (!pose) {
        console.log('Pose not initialized, skipping test');
        return;
    }
    
    console.log('Testing MediaPipe with canvas...');
    
    // Create a test image from canvas
    const testCanvas = document.createElement('canvas');
    testCanvas.width = 640;
    testCanvas.height = 480;
    const testCtx = testCanvas.getContext('2d');
    
    // Draw a simple test pattern
    testCtx.fillStyle = '#000000';
    testCtx.fillRect(0, 0, 640, 480);
    testCtx.fillStyle = '#FFFFFF';
    testCtx.fillRect(250, 150, 140, 200);
    
    try {
        pose.send({image: testCanvas}).then(() => {
            console.log('MediaPipe test successful');
        }).catch(error => {
            console.error('MediaPipe test failed:', error);
            startDemoMode();
        });
    } catch (error) {
        console.error('MediaPipe test error:', error);
        startDemoMode();
    }
}

// Start camera
async function startCamera() {
    console.log('Starting camera...');
    
    // Check if we're running on HTTPS or localhost
    const isSecureContext = window.location.protocol === 'https:' || 
                           window.location.hostname === 'localhost' || 
                           window.location.hostname === '127.0.0.1';
    
    console.log('Security context check:', {
        protocol: window.location.protocol,
        hostname: window.location.hostname,
        isSecure: isSecureContext
    });

    // If not in secure context, show helpful error and start demo
    if (!isSecureContext) {
        console.warn('Not in secure context, camera access not available');
        updateCameraStatus('需要 HTTPS 才能使用攝影機', 'warning');
        showErrorMessage(
            '攝影機功能需要 HTTPS 連線！\n\n' +
            '請使用以下方法之一：\n' +
            '1. 使用 https://localhost:8443\n' +
            '2. 或使用影片上傳功能\n\n' +
            '現在將啟動演示模式'
        );
        startDemoMode();
        return;
    }

    // Force enable demo mode if MediaPipe is not loaded
    if (!mediaPipeLoaded || !pose) {
        console.log('MediaPipe not loaded, starting demo mode');
        updateCameraStatus('MediaPipe 未載入，使用演示模式', 'info');
        startDemoMode();
        return;
    }

    // Check if getUserMedia is supported
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error('getUserMedia is not supported');
        updateCameraStatus('瀏覽器不支援攝像頭功能', 'error');
        showErrorMessage('您的瀏覽器不支援攝像頭功能，將使用演示模式');
        startDemoMode();
        return;
    }

    try {
        updateCameraStatus('正在請求攝像頭權限...', 'info');
        console.log('Requesting camera permissions...');
        
        const constraints = {
            video: { 
                width: { ideal: 640, max: 1280 },
                height: { ideal: 480, max: 720 },
                facingMode: 'user',
                frameRate: { ideal: 30, max: 60 }
            },
            audio: false
        };

        console.log('Calling getUserMedia with constraints:', constraints);
        
        // Add timeout for getUserMedia
        const timeoutPromise = new Promise((_, reject) => {
            setTimeout(() => reject(new Error('Camera access timeout')), 10000);
        });
        
        videoStream = await Promise.race([
            navigator.mediaDevices.getUserMedia(constraints),
            timeoutPromise
        ]);
        
        console.log('Camera stream obtained successfully:', videoStream);
        videoElement.srcObject = videoStream;
        
        // Remove uploaded class for camera mode
        videoElement.classList.remove('uploaded');
        canvasElement.classList.remove('uploaded');
        
        // Set up video event listeners
        videoElement.addEventListener('loadedmetadata', async () => {
            console.log('Video metadata loaded:', {
                width: videoElement.videoWidth,
                height: videoElement.videoHeight
            });
            
            canvasElement.width = videoElement.videoWidth;
            canvasElement.height = videoElement.videoHeight;
            
            updateCameraStatus('攝像頭已連接，正在初始化...', 'info');
            
            // Try to start MediaPipe camera processing
            if (typeof Camera !== 'undefined' && pose) {
                try {
                    console.log('Creating MediaPipe Camera...');
                    camera = new Camera(videoElement, {
                        onFrame: async () => {
                            if (pose && videoElement.readyState >= 2) {
                                try {
                                    await pose.send({ image: videoElement });
                                } catch (poseError) {
                                    console.error('Pose processing error:', poseError);
                                }
                            }
                        },
                        width: videoElement.videoWidth,
                        height: videoElement.videoHeight
                    });
                    
                    console.log('Starting MediaPipe Camera...');
                    await camera.start();
                    updateCameraStatus('攝像頭已連接，MediaPipe 運行中', 'success');
                    document.getElementById('captureFrame').disabled = false;
                    console.log('Camera and MediaPipe started successfully');
                } catch (cameraError) {
                    console.error('MediaPipe Camera setup error:', cameraError);
                    updateCameraStatus('MediaPipe 初始化失敗，使用基本攝像頭', 'warning');
                    // Use basic video processing without MediaPipe Camera class
                    startBasicVideoProcessing();
                }
            } else {
                console.warn('MediaPipe Camera class not available, using basic processing');
                updateCameraStatus('攝像頭已連接，使用基本處理', 'warning');
                startBasicVideoProcessing();
            }
        });

        videoElement.addEventListener('error', (e) => {
            console.error('Video error:', e);
            updateCameraStatus('影片播放錯誤', 'error');
            startDemoMode();
        });

        // Start video playback
        console.log('Starting video playback...');
        await videoElement.play();
        console.log('Video playback started');

    } catch (error) {
        console.error('Camera access error:', error);
        
        let errorMessage = '無法存取攝像頭';
        let statusMessage = '攝像頭存取失敗';
        
        if (error.name === 'NotAllowedError') {
            errorMessage = '攝像頭權限被拒絕。請：\n1. 點擊地址欄的攝像頭圖示\n2. 選擇"允許"\n3. 重新整理頁面';
            statusMessage = '攝像頭權限被拒絕';
        } else if (error.name === 'NotFoundError') {
            errorMessage = '未找到攝像頭設備，請檢查攝像頭是否已連接';
            statusMessage = '未找到攝像頭設備';
        } else if (error.name === 'NotReadableError') {
            errorMessage = '攝像頭正被其他程式使用，請關閉其他視訊應用程式';
            statusMessage = '攝像頭正被其他程式使用';
        } else if (error.name === 'OverconstrainedError') {
            errorMessage = '攝像頭設定不支援，嘗試使用預設設定';
            statusMessage = '攝像頭設定不支援';
        } else if (!isSecureContext) {
            errorMessage = '攝像頭功能需要 HTTPS 連線。請使用 https://localhost 或部署到 HTTPS 伺服器';
            statusMessage = '需要 HTTPS 連線';
        }
        
        updateCameraStatus(statusMessage, 'error');
        showErrorMessage(errorMessage + '\n\n將使用演示模式代替');
        startDemoMode();
    }
}

// Basic video processing without MediaPipe Camera class
function startBasicVideoProcessing() {
    console.log('Starting basic video processing...');
    
    if (!pose) {
        console.error('Pose not available for basic processing');
        startDemoMode();
        return;
    }
    
    const processFrame = async () => {
        if (videoElement && videoElement.readyState >= 2 && pose) {
            try {
                await pose.send({ image: videoElement });
            } catch (error) {
                console.error('Basic video processing error:', error);
            }
        }
    };
    
    // Process frames at ~15 FPS for better performance
    const processingInterval = setInterval(processFrame, 66);
    
    // Store interval for cleanup
    window.videoProcessingInterval = processingInterval;
    
    updateCameraStatus('攝像頭運行中 (基本模式)', 'success');
    document.getElementById('captureFrame').disabled = false;
}

// Start demo mode
function startDemoMode() {
    console.log('Starting demo mode...');
    isDemoMode = true;
    document.getElementById('demoMode').checked = true;
    document.getElementById('demoOverlay').classList.remove('hidden');
    updateCameraStatus('演示模式運行中', 'info');
    document.getElementById('captureFrame').disabled = false;
    document.getElementById('captureFrameVideo').disabled = false;
    
    // Stop any existing demo interval
    if (demoInterval) {
        clearInterval(demoInterval);
    }
    
    // Clear canvas and set up for demo
    if (canvasCtx && canvasElement) {
        canvasElement.width = 640;
        canvasElement.height = 480;
        canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    }
    
    console.log('Setting up demo pose animation...');
    
    // Simulate pose detection with demo data and animation
    let animationFrame = 0;
    demoInterval = setInterval(() => {
        // Add slight variations and animation to demo pose for more realistic movement
        const variatedPose = demoPoseData.map((point, index) => {
            const time = animationFrame * 0.1;
            let offsetX = Math.sin(time + index * 0.3) * 0.01;
            let offsetY = Math.cos(time + index * 0.2) * 0.01;
            
            // Add breathing animation to torso
            if ([11, 12, 23, 24].includes(index)) {
                offsetY += Math.sin(time * 2) * 0.005;
            }
            
            // Add slight arm movement
            if ([13, 14, 15, 16].includes(index)) {
                offsetX += Math.sin(time * 1.5 + index) * 0.02;
                offsetY += Math.cos(time * 1.2 + index) * 0.015;
            }
            
            return {
                ...point,
                x: Math.max(0.1, Math.min(0.9, point.x + offsetX)),
                y: Math.max(0.1, Math.min(0.9, point.y + offsetY))
            };
        });
        
        // Simulate MediaPipe results
        onResults({ poseLandmarks: variatedPose });
        
        animationFrame++;
        
        // Log demo activity every 5 seconds
        if (animationFrame % 50 === 0) {
            console.log('Demo mode running, frame:', animationFrame);
        }
    }, 100); // 10 FPS for demo
    
    // Auto-start with ballet style for demo
    setTimeout(() => {
        if (isDemoMode && !currentDanceStyle) {
            const danceStyleSelect = document.getElementById('danceStyle');
            if (danceStyleSelect) {
                console.log('Auto-selecting Ballet style for demo');
                danceStyleSelect.value = 'Ballet';
                handleDanceStyleChange({ target: { value: 'Ballet' } });
            }
        }
    }, 2000);
    
    console.log('Demo mode started successfully');
}

// Stop demo mode
function stopDemoMode() {
    if (demoInterval) {
        clearInterval(demoInterval);
        demoInterval = null;
    }
    
    document.getElementById('demoOverlay').classList.add('hidden');
    
    if (!mediaPipeLoaded) {
        updateCameraStatus('MediaPipe未載入', 'error');
    }
    
    console.log('Demo mode stopped');
}

// Update camera status
function updateCameraStatus(message, type) {
    const statusElement = document.getElementById('cameraStatus');
    if (statusElement) {
        statusElement.textContent = message;
        statusElement.className = `status status--${type}`;
    }
}

// Show error message
function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    
    const videoContainer = document.querySelector('.video-container .card__body');
    if (videoContainer) {
        videoContainer.insertBefore(errorDiv, videoContainer.firstChild);
        setTimeout(() => errorDiv.remove(), 5000);
    }
}

// MediaPipe results callback
function onResults(results) {
    if (!canvasCtx || !canvasElement) {
        console.warn('Canvas context not available');
        return;
    }

    // Clear canvas
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

    if (results.poseLandmarks && results.poseLandmarks.length > 0) {
        console.log('Processing pose landmarks, count:', results.poseLandmarks.length);
        currentPose = results.poseLandmarks;
        
        if (showSkeleton) {
            try {
                drawPoseLandmarks(results.poseLandmarks);
                console.log('Drew pose landmarks successfully');
            } catch (drawError) {
                console.error('Error drawing pose landmarks:', drawError);
            }
        }
        
        if (currentDanceStyle) {
            try {
                highlightStyleSpecificPoints(results.poseLandmarks, currentDanceStyle);
                analyzeAngles(results.poseLandmarks);
                calculateStyleConfidence(results.poseLandmarks);
                console.log('Dance style analysis completed for:', currentDanceStyle);
            } catch (analysisError) {
                console.error('Error in dance analysis:', analysisError);
            }
        }
    } else {
        console.log('No pose landmarks detected in results');
    }

    canvasCtx.restore();
}

// Draw pose landmarks and connections
function drawPoseLandmarks(landmarks) {
    if (!canvasCtx || !landmarks) return;
    
    try {
        // Use MediaPipe drawing utilities if available
        if (typeof drawConnectors !== 'undefined' && typeof drawLandmarks !== 'undefined') {
            // Draw connections using MediaPipe drawing utils
            drawConnectors(canvasCtx, landmarks, POSE_CONNECTIONS, 
                { color: '#00FF00', lineWidth: 2 });
            
            // Draw landmarks using MediaPipe drawing utils
            drawLandmarks(canvasCtx, landmarks, 
                { color: '#FF0000', lineWidth: 2, radius: 4 });
        } else {
            // Fallback to custom drawing functions
            drawConnectionsCustom(landmarks, POSE_CONNECTIONS, { color: '#00FF00', lineWidth: 2 });
            drawLandmarksCustom(landmarks, { color: '#FF0000', lineWidth: 2, radius: 4 });
        }
    } catch (error) {
        console.error('Error drawing pose landmarks:', error);
        // Use fallback drawing functions
        drawConnectionsCustom(landmarks, POSE_CONNECTIONS, { color: '#00FF00', lineWidth: 2 });
        drawLandmarksCustom(landmarks, { color: '#FF0000', lineWidth: 2, radius: 4 });
    }
}

// Highlight style-specific points
function highlightStyleSpecificPoints(landmarks, styleKey) {
    const styleData = danceStyleData[styleKey];
    if (!styleData) return;

    const highlightColor = styleData.highlight_color;
    
    // Highlight primary points for the selected dance style
    styleData.primary_points.forEach(pointIndex => {
        if (landmarks[pointIndex] && landmarks[pointIndex].visibility > 0.5) {
            const landmark = landmarks[pointIndex];
            const x = landmark.x * canvasElement.width;
            const y = landmark.y * canvasElement.height;
            
            canvasCtx.beginPath();
            canvasCtx.arc(x, y, 8, 0, 2 * Math.PI);
            canvasCtx.fillStyle = highlightColor;
            canvasCtx.fill();
            canvasCtx.strokeStyle = '#FFFFFF';
            canvasCtx.lineWidth = 2;
            canvasCtx.stroke();
        }
    });
}

// Calculate angle between three points
function calculateAngle(point1, point2, point3) {
    const vector1 = {
        x: point1.x - point2.x,
        y: point1.y - point2.y
    };
    const vector2 = {
        x: point3.x - point2.x,
        y: point3.y - point2.y
    };
    
    const dot = vector1.x * vector2.x + vector1.y * vector2.y;
    const mag1 = Math.sqrt(vector1.x * vector1.x + vector1.y * vector1.y);
    const mag2 = Math.sqrt(vector2.x * vector2.x + vector2.y * vector2.y);
    
    if (mag1 === 0 || mag2 === 0) return 0;
    
    const cosAngle = dot / (mag1 * mag2);
    const angleRadians = Math.acos(Math.max(-1, Math.min(1, cosAngle)));
    return angleRadians * (180 / Math.PI);
}

// Analyze angles for current dance style
function analyzeAngles(landmarks) {
    if (!currentDanceStyle) return;

    const styleData = danceStyleData[currentDanceStyle];
    const angles = {};
    const angleQualities = {};
    
    // Calculate all key angles for the selected style
    Object.entries(styleData.key_angles).forEach(([angleName, angleConfig]) => {
        const [p1, p2, p3] = angleConfig.points;
        
        if (landmarks[p1] && landmarks[p2] && landmarks[p3] &&
            landmarks[p1].visibility > 0.5 && landmarks[p2].visibility > 0.5 && landmarks[p3].visibility > 0.5) {
            
            const angle = calculateAngle(landmarks[p1], landmarks[p2], landmarks[p3]);
            angles[angleName] = angle;
            
            // Determine angle quality
            const [minRange, maxRange] = angleConfig.ideal_range;
            if (angle >= minRange && angle <= maxRange) {
                angleQualities[angleName] = 'good';
            } else if (Math.abs(angle - minRange) <= 15 || Math.abs(angle - maxRange) <= 15) {
                angleQualities[angleName] = 'close';
            } else {
                angleQualities[angleName] = 'poor';
            }
        }
    });
    
    updateAngleDisplays(angles, angleQualities, styleData.key_angles);
    updateQualityScore(angleQualities);
}

// Update angle displays in UI
function updateAngleDisplays(angles, qualities, angleConfigs) {
    const realTimeAnglesContainer = document.getElementById('realTimeAngles');
    
    if (!realTimeAnglesContainer) return;
    
    let realTimeHTML = '';
    
    Object.entries(angles).forEach(([angleName, angle]) => {
        const quality = qualities[angleName];
        const config = angleConfigs[angleName];
        const [minRange, maxRange] = config.ideal_range;
        
        const angleItemHTML = `
            <div class="angle-item ${quality}">
                <span class="angle-name">${config.description}</span>
                <div class="angle-value">${angle.toFixed(1)}°</div>
                <div class="angle-range">理想範圍: ${minRange}° - ${maxRange}°</div>
            </div>
        `;
        
        realTimeHTML += angleItemHTML;
    });
    
    if (realTimeHTML) {
        realTimeAnglesContainer.innerHTML = realTimeHTML;
    } else {
        realTimeAnglesContainer.innerHTML = '<div class="placeholder-text">無法檢測到完整姿態</div>';
    }
}

// Update quality score
function updateQualityScore(angleQualities) {
    const scoreElement = document.getElementById('qualityScore');
    const scoreCircle = scoreElement?.parentElement;
    const feedbackContainer = document.getElementById('feedbackDetails');
    
    if (!scoreElement || !feedbackContainer) return;
    
    const qualities = Object.values(angleQualities);
    const goodCount = qualities.filter(q => q === 'good').length;
    const closeCount = qualities.filter(q => q === 'close').length;
    const totalAngles = qualities.length;
    
    if (totalAngles === 0) {
        scoreElement.textContent = '--';
        feedbackContainer.innerHTML = '<div class="placeholder-text">需要檢測到完整姿態</div>';
        return;
    }
    
    const score = Math.round((goodCount * 100 + closeCount * 60) / totalAngles);
    scoreElement.textContent = score;
    
    // Update score circle style
    if (scoreCircle) {
        scoreCircle.className = 'score-circle';
        if (score >= 80) {
            scoreCircle.classList.add('good');
        } else if (score >= 60) {
            scoreCircle.classList.add('average');
        } else {
            scoreCircle.classList.add('poor');
        }
    }
    
    // Generate feedback
    let feedbackHTML = '';
    if (score >= 80) {
        feedbackHTML += '<div class="feedback-item positive">優秀！您的姿態很符合所選舞蹈風格</div>';
    } else if (score >= 60) {
        feedbackHTML += '<div class="feedback-item neutral">不錯！還有改進空間</div>';
    } else {
        feedbackHTML += '<div class="feedback-item negative">需要調整姿態以符合舞蹈風格要求</div>';
    }
    
    Object.entries(angleQualities).forEach(([angleName, quality]) => {
        const angleConfig = danceStyleData[currentDanceStyle].key_angles[angleName];
        if (quality === 'poor') {
            feedbackHTML += `<div class="feedback-item negative">需要調整：${angleConfig.description}</div>`;
        } else if (quality === 'good') {
            feedbackHTML += `<div class="feedback-item positive">很好：${angleConfig.description}</div>`;
        }
    });
    
    feedbackContainer.innerHTML = feedbackHTML;
}

// Calculate style confidence scores
function calculateStyleConfidence(landmarks) {
    const confidenceScores = {};
    
    Object.entries(danceStyleData).forEach(([styleName, styleData]) => {
        let score = 0;
        let totalChecks = 0;
        
        // Calculate score based on key angles
        Object.entries(styleData.key_angles).forEach(([angleName, angleConfig]) => {
            const [p1, p2, p3] = angleConfig.points;
            
            if (landmarks[p1] && landmarks[p2] && landmarks[p3] &&
                landmarks[p1].visibility > 0.5 && landmarks[p2].visibility > 0.5 && landmarks[p3].visibility > 0.5) {
                
                const angle = calculateAngle(landmarks[p1], landmarks[p2], landmarks[p3]);
                const [minRange, maxRange] = angleConfig.ideal_range;
                
                totalChecks++;
                if (angle >= minRange && angle <= maxRange) {
                    score += 100;
                } else if (Math.abs(angle - minRange) <= 20 || Math.abs(angle - maxRange) <= 20) {
                    score += 70;
                } else {
                    score += 30;
                }
            }
        });
        
        confidenceScores[styleName] = totalChecks > 0 ? Math.round(score / totalChecks) : 0;
    });
    
    updateStyleConfidenceDisplay(confidenceScores);
}

// Update style confidence display
function updateStyleConfidenceDisplay(scores) {
    const container = document.getElementById('styleConfidence');
    if (!container) return;
    
    let html = '';
    const maxScore = Math.max(...Object.values(scores));
    
    Object.entries(scores).forEach(([styleName, score]) => {
        const isHighlighted = score === maxScore && score > 50;
        
        html += `
            <div class="confidence-item ${isHighlighted ? 'highlighted' : ''}">
                <div class="confidence-name">${danceStyleData[styleName].name}</div>
                <div class="confidence-score">${score}%</div>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: ${score}%"></div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Handle dance style change - Enhanced version
function handleDanceStyleChange(event) {
    const selectedValue = event.target.value;
    console.log('Dance style selected:', selectedValue);
    
    currentDanceStyle = selectedValue;
    
    if (currentDanceStyle && danceStyleData[currentDanceStyle]) {
        const styleData = danceStyleData[currentDanceStyle];
        console.log('Loading style data for:', styleData.name);
        
        updateKeyAnglesDisplay(styleData);
        highlightLandmarks(styleData.primary_points);
        updateBodyClass(currentDanceStyle);
        
        // Show immediate feedback that selection worked
        const statusElement = document.getElementById('cameraStatus');
        if (statusElement) {
            const currentMessage = statusElement.textContent;
            statusElement.textContent = `已選擇：${styleData.name}`;
            statusElement.className = 'status status--success';
            
            setTimeout(() => {
                if (!isDemoMode && !mediaPipeLoaded) {
                    statusElement.textContent = currentMessage;
                    statusElement.className = 'status status--info';
                }
            }, 2000);
        }
        
        console.log(`Dance style successfully changed to: ${currentDanceStyle}`);
    } else {
        clearAnalysis();
        console.log('Dance style cleared');
    }
}

// Update key angles display - Enhanced version
function updateKeyAnglesDisplay(styleData) {
    const container = document.getElementById('keyAngles');
    if (!container) return;
    
    console.log('Updating key angles display for:', styleData.name);
    
    let html = `
        <div style="margin-bottom: var(--space-16);">
            <h4 style="margin-bottom: var(--space-8); color: var(--color-primary);">${styleData.name} 關鍵角度</h4>
            <div style="padding: var(--space-8); background: rgba(var(--color-teal-500-rgb), 0.1); border-radius: var(--radius-sm); font-size: var(--font-size-xs); color: var(--color-primary);">
                已選擇舞蹈風格，正在分析關鍵角度...
            </div>
        </div>
    `;
    
    Object.entries(styleData.key_angles).forEach(([angleName, angleConfig]) => {
        const [minRange, maxRange] = angleConfig.ideal_range;
        html += `
            <div class="angle-item">
                <span class="angle-name">${angleConfig.description}</span>
                <div class="angle-range">理想範圍: ${minRange}° - ${maxRange}°</div>
            </div>
        `;
    });
    
    html += `
        <div class="emphasis-note">
            <strong>重點：</strong>${styleData.emphasis}
        </div>
    `;
    
    container.innerHTML = html;
}

// Highlight landmarks in info panel
function highlightLandmarks(primaryPoints) {
    const landmarks = document.querySelectorAll('.landmark');
    landmarks.forEach((landmark) => {
        const landmarkIndex = parseInt(landmark.dataset.index);
        if (primaryPoints.includes(landmarkIndex)) {
            landmark.classList.add('highlighted');
        } else {
            landmark.classList.remove('highlighted');
        }
    });
    
    console.log(`Highlighted ${primaryPoints.length} landmark points`);
}

// Update body class for style-specific styling
function updateBodyClass(styleName) {
    document.body.className = `style-${styleName.toLowerCase().replace(' ', '-')}`;
}

// Capture frame
function captureFrame() {
    if (!currentPose && !isDemoMode) {
        showErrorMessage('請等待姿態檢測完成');
        return;
    }
    
    console.log('Capturing frame...');
    
    // Create a temporary canvas to capture the current frame
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    
    tempCanvas.width = canvasElement.width;
    tempCanvas.height = canvasElement.height;
    
    // Draw current video frame
    if (videoElement.videoWidth && videoElement.videoHeight) {
        if (currentInputMode === 'camera') {
            tempCtx.scale(-1, 1);
            tempCtx.drawImage(videoElement, -tempCanvas.width, 0, tempCanvas.width, tempCanvas.height);
            tempCtx.scale(-1, 1);
        } else {
            tempCtx.drawImage(videoElement, 0, 0, tempCanvas.width, tempCanvas.height);
        }
    }
    
    // Draw pose overlay
    if (currentInputMode === 'camera') {
        tempCtx.scale(-1, 1);
        tempCtx.drawImage(canvasElement, -tempCanvas.width, 0, tempCanvas.width, tempCanvas.height);
        tempCtx.scale(-1, 1);
    } else {
        tempCtx.drawImage(canvasElement, 0, 0, tempCanvas.width, tempCanvas.height);
    }
    
    // Download the image
    const link = document.createElement('a');
    link.download = `pose_capture_${Date.now()}.png`;
    link.href = tempCanvas.toDataURL();
    link.click();
    
    // Show success message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = '姿態快照已儲存';
    
    const videoContainer = document.querySelector('.video-container .card__body');
    if (videoContainer) {
        videoContainer.insertBefore(successDiv, videoContainer.firstChild);
        setTimeout(() => successDiv.remove(), 3000);
    }
}

// Reset view
function resetView() {
    console.log('Resetting view...');
    
    currentDanceStyle = null;
    currentPose = null;
    
    // Stop all processing
    stopAllProcessing();
    
    // Reset UI
    document.getElementById('danceStyle').value = '';
    document.getElementById('demoMode').checked = false;
    isDemoMode = false;
    
    // Reset input mode to camera
    document.querySelector('input[name="inputMode"][value="camera"]').checked = true;
    currentInputMode = 'camera';
    
    clearAnalysis();
    clearUploadedVideo();
    
    // Clear canvas
    if (canvasCtx && canvasElement) {
        canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    }
    
    // Hide demo overlay
    document.getElementById('demoOverlay').classList.add('hidden');
    
    // Reset body class
    document.body.className = '';
    
    // Reset UI visibility
    document.getElementById('cameraControls').classList.remove('hidden');
    document.getElementById('videoControls').classList.add('hidden');
    document.getElementById('uploadSection').classList.add('hidden');
    document.getElementById('videoHeaderTitle').textContent = '即時姿態檢測';
    
    // Reset camera status
    updateCameraStatus('請點擊啟動攝像頭', 'info');
    document.getElementById('captureFrame').disabled = true;
    
    console.log('View reset complete');
}

// Clear analysis displays
function clearAnalysis() {
    const keyAngles = document.getElementById('keyAngles');
    const realTimeAngles = document.getElementById('realTimeAngles');
    const styleConfidence = document.getElementById('styleConfidence');
    const feedbackDetails = document.getElementById('feedbackDetails');
    const qualityScore = document.getElementById('qualityScore');
    
    if (keyAngles) keyAngles.innerHTML = '<div class="placeholder-text">請選擇舞蹈風格</div>';
    if (realTimeAngles) realTimeAngles.innerHTML = '<div class="placeholder-text">等待姿態檢測</div>';
    if (styleConfidence) styleConfidence.innerHTML = '<div class="placeholder-text">等待姿態分析</div>';
    if (feedbackDetails) feedbackDetails.innerHTML = '<div class="placeholder-text">開始檢測以獲得回饋</div>';
    if (qualityScore) {
        qualityScore.textContent = '--';
        qualityScore.parentElement.className = 'score-circle';
    }
    
    // Clear landmark highlighting
    document.querySelectorAll('.landmark').forEach(landmark => {
        landmark.classList.remove('highlighted');
    });
}

// Helper functions for drawing (Custom fallback implementations)
function drawConnectionsCustom(landmarks, connections, options) {
    const { color = '#00FF00', lineWidth = 2 } = options;
    
    if (!canvasCtx || !landmarks) {
        console.warn('Canvas context or landmarks not available for drawing connections');
        return;
    }
    
    canvasCtx.strokeStyle = color;
    canvasCtx.lineWidth = lineWidth;
    
    let drawnConnections = 0;
    connections.forEach(([start, end]) => {
        const startPoint = landmarks[start];
        const endPoint = landmarks[end];
        
        if (startPoint && endPoint && 
            startPoint.visibility > 0.5 && endPoint.visibility > 0.5) {
            
            const startX = startPoint.x * canvasElement.width;
            const startY = startPoint.y * canvasElement.height;
            const endX = endPoint.x * canvasElement.width;
            const endY = endPoint.y * canvasElement.height;
            
            canvasCtx.beginPath();
            canvasCtx.moveTo(startX, startY);
            canvasCtx.lineTo(endX, endY);
            canvasCtx.stroke();
            drawnConnections++;
        }
    });
    
    console.log(`Drew ${drawnConnections} connections`);
}

function drawLandmarksCustom(landmarks, options) {
    const { color = '#FF0000', lineWidth = 2, radius = 4 } = options;
    
    if (!canvasCtx || !landmarks) {
        console.warn('Canvas context or landmarks not available for drawing landmarks');
        return;
    }
    
    canvasCtx.fillStyle = color;
    canvasCtx.strokeStyle = '#FFFFFF';
    canvasCtx.lineWidth = lineWidth;
    
    let drawnLandmarks = 0;
    landmarks.forEach((landmark, index) => {
        if (landmark && landmark.visibility > 0.5) {
            const x = landmark.x * canvasElement.width;
            const y = landmark.y * canvasElement.height;
            
            // Ensure coordinates are within canvas bounds
            if (x >= 0 && x <= canvasElement.width && y >= 0 && y <= canvasElement.height) {
                canvasCtx.beginPath();
                canvasCtx.arc(x, y, radius, 0, 2 * Math.PI);
                canvasCtx.fill();
                canvasCtx.stroke();
                drawnLandmarks++;
            }
        }
    });
    
    console.log(`Drew ${drawnLandmarks} landmarks`);
}

// Legacy helper functions for drawing (kept for compatibility)
function drawConnections(landmarks, connections, options) {
    return drawConnectionsCustom(landmarks, connections, options);
}

function drawLandmarks(landmarks, options) {
    return drawLandmarksCustom(landmarks, options);
}

// MediaPipe pose connections
const POSE_CONNECTIONS = [
    [0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8],
    [9, 10], [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21],
    [17, 19], [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20],
    [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [27, 29], [29, 31],
    [24, 26], [26, 28], [28, 30], [30, 32]
];

console.log('MediaPipe Dance Analysis Application JavaScript loaded');