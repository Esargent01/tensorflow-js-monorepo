// TensorFlow.js Audio Classification using Speech Commands
// Real-time voice command recognition

let audioModel, recognizer, audioCtx, analyser, microphone, dataArray;
let isAudioActive = false;
let commandCount = 0;
let lastConfidence = 0;

// Load the Speech Commands model
async function loadAudioModel() {
    console.log('Loading Speech Commands model...');
    try {
        recognizer = speechCommands.create('BROWSER_FFT');
        await recognizer.ensureModelLoaded();
        console.log('Audio classification model loaded successfully!');

        // Hide loading and show demos
        document.getElementById('loading').style.display = 'none';
        document.getElementById('demos').classList.remove('invisible');

        // Enable microphone button
        const microphoneButton = document.getElementById('microphoneButton');
        microphoneButton.disabled = false;
        microphoneButton.textContent = 'Enable Microphone';

        // Log available word labels
        console.log('Available commands:', recognizer.wordLabels());

        return recognizer;

    } catch (error) {
        console.error('Error loading audio model:', error);
        document.getElementById('loading').innerHTML =
            '<p style="color: #ff6b6b;">Error loading the audio classification model. Please refresh the page and try again.</p>';
    }
}

// Initialize microphone and audio processing
async function initMicrophone() {
    const button = document.getElementById('microphoneButton');

    // Check if recognizer is loaded
    if (!recognizer) {
        console.error('Recognizer not loaded yet. Please wait for model to load.');
        alert('Model is still loading. Please wait a moment and try again.');
        return;
    }

    try {
        // Get microphone access
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: {
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true
            }
        });

        // Set up audio context and analyser
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioCtx.createAnalyser();
        microphone = audioCtx.createMediaStreamSource(stream);

        analyser.fftSize = 256;
        const bufferLength = analyser.frequencyBinCount;
        dataArray = new Uint8Array(bufferLength);

        microphone.connect(analyser);

        // Set up speech recognition
        recognizer.listen(
            (result) => {
                const scores = result.scores;
                const maxScore = Math.max(...scores);
                const maxIndex = scores.indexOf(maxScore);
                const word = recognizer.wordLabels()[maxIndex];

                // Update confidence display
                lastConfidence = Math.round(maxScore * 100);
                document.getElementById('confidence').textContent = `Confidence: ${lastConfidence}%`;

                if (maxScore > 0.7) { // Only show high confidence predictions
                    displayAudioPrediction(word, maxScore);
                    commandCount++;
                    document.getElementById('commandCount').textContent = `Commands recognized: ${commandCount}`;

                    // Log to console and trigger button animation for specific commands
                    handleVoiceCommand(word);
                }
            },
            {
                includeSpectrogram: true,
                probabilityThreshold: 0.7,
                invokeCallbackOnNoiseAndUnknown: true,
                overlapFactor: 0.5
            }
        );

        // Start audio visualization
        startAudioVisualization();

        button.textContent = 'Microphone Active';
        button.disabled = true;
        isAudioActive = true;

        // Show disable button
        document.getElementById('disableMicrophoneButton').style.display = 'inline-block';

        console.log('Microphone initialized successfully');

    } catch (err) {
        console.error('Error accessing microphone:', err);
        button.textContent = 'Enable Microphone';
        button.disabled = false;

        // Hide disable button on error
        document.getElementById('disableMicrophoneButton').style.display = 'none';

        if (err.name === 'NotAllowedError') {
            alert('Microphone access denied. Please allow microphone access and try again.');
        } else if (err.name === 'NotFoundError') {
            alert('No microphone found. Please connect a microphone and try again.');
        } else {
            alert('Error accessing microphone: ' + err.message);
        }
    }
}

// Disable microphone and stop recognition
function disableMicrophone() {
    const enableButton = document.getElementById('microphoneButton');
    const disableButton = document.getElementById('disableMicrophoneButton');

    try {
        // Stop the recognizer
        if (recognizer) {
            recognizer.stopListening();
            console.log('Speech recognition stopped');
        }

        // Stop audio context and disconnect microphone
        if (audioCtx && audioCtx.state !== 'closed') {
            audioCtx.close();
        }

        // Stop all media tracks
        if (microphone && microphone.mediaStream) {
            microphone.mediaStream.getTracks().forEach(track => track.stop());
        }

        // Reset state
        isAudioActive = false;

        // Update UI
        enableButton.textContent = 'Enable Microphone';
        enableButton.disabled = false;
        disableButton.style.display = 'none';

        // Update prediction display
        document.getElementById('currentPrediction').textContent = 'Microphone disabled. Click "Enable Microphone" to start again.';
        document.getElementById('currentPrediction').className = 'prediction';

        console.log('Microphone disabled successfully');

    } catch (error) {
        console.error('Error disabling microphone:', error);
    }
}

// Handle specific voice commands
function handleVoiceCommand(word) {
    const commandMap = {
        'up': 'upButton',
        'down': 'downButton',
        'left': 'leftButton',
        'right': 'rightButton'
    };

    const buttonId = commandMap[word.toLowerCase()];
    if (buttonId) {
        // Log to console
        console.log(`🎤 Voice command detected: "${word.toUpperCase()}"`);

        // Animate the corresponding button
        const button = document.getElementById(buttonId);
        if (button) {
            button.classList.add('activated');
            setTimeout(() => {
                button.classList.remove('activated');
            }, 500);
        }
    }
}

// Display audio prediction results
function displayAudioPrediction(word, confidence) {
    const currentPrediction = document.getElementById('currentPrediction');
    const historyList = document.getElementById('historyList');

    // Update current prediction
    currentPrediction.textContent = `🎤 "${word}" (${Math.round(confidence * 100)}%)`;
    currentPrediction.className = 'prediction audio-active';

    // Add to history
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    historyItem.innerHTML = `
        <span class="command">"${word}"</span>
        <span class="time">${new Date().toLocaleTimeString()}</span>
    `;
    historyList.insertBefore(historyItem, historyList.firstChild);

    // Keep only last 15 items
    while (historyList.children.length > 15) {
        historyList.removeChild(historyList.lastChild);
    }

    // Remove animation after a short delay
    setTimeout(() => {
        currentPrediction.className = 'prediction';
    }, 1000);
}

// Start audio visualization
function startAudioVisualization() {
    const canvas = document.getElementById('audioCanvas');
    const canvasCtx = canvas.getContext('2d');

    function draw() {
        if (!isAudioActive) return;

        requestAnimationFrame(draw);

        analyser.getByteFrequencyData(dataArray);

        // Clear canvas with fade effect
        canvasCtx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        canvasCtx.fillRect(0, 0, canvas.width, canvas.height);

        const barWidth = (canvas.width / dataArray.length) * 2.5;
        let barHeight;
        let x = 0;

        for (let i = 0; i < dataArray.length; i++) {
            barHeight = (dataArray[i] / 255) * canvas.height;

            // Create gradient based on frequency
            const gradient = canvasCtx.createLinearGradient(0, canvas.height, 0, canvas.height - barHeight);
            if (i < dataArray.length / 3) {
                gradient.addColorStop(0, '#4ecdc4');
                gradient.addColorStop(1, '#44a08d');
            } else if (i < (dataArray.length * 2) / 3) {
                gradient.addColorStop(0, '#ffd700');
                gradient.addColorStop(1, '#ffaa00');
            } else {
                gradient.addColorStop(0, '#ff6b6b');
                gradient.addColorStop(1, '#ee5a24');
            }

            canvasCtx.fillStyle = gradient;
            canvasCtx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

            x += barWidth + 1;
        }
    }

    draw();
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', function () {
    console.log('TensorFlow.js Audio Classification App initialized');

    // Disable microphone button until model loads
    const microphoneButton = document.getElementById('microphoneButton');
    microphoneButton.disabled = true;
    microphoneButton.textContent = 'Loading Model...';

    // Load the model first
    loadAudioModel();

    // Set up microphone buttons
    microphoneButton.addEventListener('click', initMicrophone);
    document.getElementById('disableMicrophoneButton').addEventListener('click', disableMicrophone);
});

