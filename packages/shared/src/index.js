// Shared utilities for TensorFlow.js applications

/**
 * Utility functions for TensorFlow.js applications
 */
export class TensorFlowUtils {
    
    /**
     * Format confidence score as percentage
     * @param {number} score - Confidence score between 0 and 1
     * @param {number} decimals - Number of decimal places
     * @returns {string} Formatted percentage string
     */
    static formatConfidence(score, decimals = 1) {
        return `${(score * 100).toFixed(decimals)}%`;
    }
    
    /**
     * Get color based on confidence score
     * @param {number} confidence - Confidence score between 0 and 1
     * @returns {string} Hex color code
     */
    static getConfidenceColor(confidence) {
        if (confidence >= 0.8) return '#00ff00'; // Green
        if (confidence >= 0.6) return '#ffaa00'; // Orange
        if (confidence >= 0.4) return '#ff8800'; // Dark orange
        return '#ff4444'; // Red
    }
    
    /**
     * Calculate FPS from frame times
     * @param {number} currentTime - Current timestamp
     * @param {number} lastTime - Last frame timestamp
     * @param {number} frameCount - Number of frames since last calculation
     * @returns {number} FPS value
     */
    static calculateFPS(currentTime, lastTime, frameCount) {
        if (currentTime - lastTime >= 1000) {
            return Math.round((frameCount * 1000) / (currentTime - lastTime));
        }
        return 0;
    }
    
    /**
     * Create a loading spinner element
     * @param {string} message - Loading message
     * @returns {HTMLElement} Spinner element
     */
    static createSpinner(message = 'Loading...') {
        const spinner = document.createElement('div');
        spinner.className = 'loading';
        spinner.innerHTML = `
            <div class="spinner"></div>
            <p>${message}</p>
        `;
        return spinner;
    }
    
    /**
     * Show error message
     * @param {string} message - Error message
     * @param {HTMLElement} container - Container element
     */
    static showError(message, container) {
        container.innerHTML = `<p style="color: #ff6b6b;">${message}</p>`;
    }
    
    /**
     * Debounce function calls
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in milliseconds
     * @returns {Function} Debounced function
     */
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    /**
     * Throttle function calls
     * @param {Function} func - Function to throttle
     * @param {number} limit - Time limit in milliseconds
     * @returns {Function} Throttled function
     */
    static throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

/**
 * Common CSS styles for TensorFlow.js applications
 */
export const commonStyles = `
    .loading {
        text-align: center;
        padding: 40px;
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        border-radius: 20px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        margin: 20px 0;
    }
    
    .spinner {
        width: 50px;
        height: 50px;
        border: 5px solid rgba(255, 255, 255, 0.3);
        border-top: 5px solid #ffd700;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 20px;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .stat {
        background: rgba(0, 0, 0, 0.3);
        padding: 10px 20px;
        border-radius: 20px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        font-family: 'Courier New', monospace;
        font-weight: bold;
    }
    
    .demo-section {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        border-radius: 20px;
        padding: 30px;
        box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
        border: 1px solid rgba(255, 255, 255, 0.18);
        margin: 20px 0;
    }
    
    .demo-section h2 {
        margin-top: 0;
        color: #ffd700;
        font-size: 1.8em;
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
        text-align: center;
        margin-bottom: 20px;
    }
`;

/**
 * Common constants for TensorFlow.js applications
 */
export const constants = {
    CONFIDENCE_THRESHOLDS: {
        HIGH: 0.8,
        MEDIUM: 0.6,
        LOW: 0.4
    },
    COLORS: {
        HIGH_CONFIDENCE: '#00ff00',
        MEDIUM_CONFIDENCE: '#ffaa00',
        LOW_CONFIDENCE: '#ff4444',
        BACKGROUND: 'rgba(0, 0, 0, 0.3)',
        BORDER: 'rgba(255, 255, 255, 0.2)'
    },
    ANIMATIONS: {
        SPIN_DURATION: '1s',
        PULSE_DURATION: '1s'
    }
};

