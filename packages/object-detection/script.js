// TensorFlow.js Object Detection using COCO-SSD
// Real-time object detection with webcam

let model, webcam, ctx, canvas;
let detectionCount = 0;
let fps = 0;
let lastTime = 0;
let frameCount = 0;

// Load the COCO-SSD model
async function loadModel() {
    console.log('Loading COCO-SSD model...');
    try {
        model = await cocoSsd.load();
        console.log('Object detection model loaded successfully!');
        
        // Hide loading and show demos
        document.getElementById('loading').style.display = 'none';
        document.getElementById('demos').classList.remove('invisible');
        
    } catch (error) {
        console.error('Error loading model:', error);
        document.getElementById('loading').innerHTML = 
            '<p style="color: #ff6b6b;">Error loading the object detection model. Please refresh the page and try again.</p>';
    }
}

// Initialize webcam
async function initWebcam() {
    const video = document.getElementById('webcam');
    const button = document.getElementById('webcamButton');
    
    try {
        // Create canvas for drawing predictions
        canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 480;
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.zIndex = '10';
        canvas.style.borderRadius = '15px';
        ctx = canvas.getContext('2d');
        
        // Add canvas to the live view
        const liveView = document.getElementById('liveView');
        liveView.style.position = 'relative';
        liveView.appendChild(canvas);
        
        // Get user media
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                width: 640, 
                height: 480,
                facingMode: 'user'
            } 
        });
        
        video.srcObject = stream;
        video.addEventListener('loadeddata', () => {
            console.log('Webcam ready');
            startDetection();
        });
        
        button.textContent = 'Webcam Active';
        button.disabled = true;
        
    } catch (err) {
        console.error('Error accessing webcam:', err);
        alert('Error accessing webcam. Please make sure you have granted camera permissions.');
    }
}

// Start object detection loop
async function startDetection() {
    const video = document.getElementById('webcam');
    
    async function detectObjects() {
        if (model && video.readyState === 4) {
            const startTime = performance.now();
            
            // Get predictions
            const predictions = await model.detect(video);
            
            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Update detection count
            detectionCount = predictions.length;
            document.getElementById('detectionCount').textContent = `Objects detected: ${detectionCount}`;
            
            // Draw predictions
            predictions.forEach((prediction, index) => {
                const [x, y, width, height] = prediction.bbox;
                const label = `${prediction.class} (${Math.round(prediction.score * 100)}%)`;
                
                // Choose color based on confidence
                const confidence = prediction.score;
                let color = '#00ff00'; // Green for high confidence
                if (confidence < 0.7) color = '#ffaa00'; // Orange for medium confidence
                if (confidence < 0.5) color = '#ff4444'; // Red for low confidence
                
                // Draw bounding box
                ctx.strokeStyle = color;
                ctx.lineWidth = 3;
                ctx.strokeRect(x, y, width, height);
                
                // Draw label background
                ctx.fillStyle = color;
                const textWidth = ctx.measureText(label).width;
                ctx.fillRect(x, y - 25, textWidth + 10, 25);
                
                // Draw label text
                ctx.fillStyle = '#000000';
                ctx.font = 'bold 14px Arial';
                ctx.fillText(label, x + 5, y - 8);
                
                // Add object number
                ctx.fillStyle = color;
                ctx.font = 'bold 12px Arial';
                ctx.fillText(`#${index + 1}`, x + width - 25, y + 20);
            });
            
            // Calculate FPS
            const endTime = performance.now();
            frameCount++;
            if (endTime - lastTime >= 1000) {
                fps = Math.round((frameCount * 1000) / (endTime - lastTime));
                document.getElementById('fps').textContent = `FPS: ${fps}`;
                frameCount = 0;
                lastTime = endTime;
            }
        }
        
        // Continue detection loop
        requestAnimationFrame(detectObjects);
    }
    
    detectObjects();
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', function () {
    console.log('TensorFlow.js Object Detection App initialized');
    
    // Load the model first
    loadModel();
    
    // Set up webcam button
    document.getElementById('webcamButton').addEventListener('click', initWebcam);
});

