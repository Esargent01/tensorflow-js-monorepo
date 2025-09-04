# TensorFlow.js Multi-Modal AI Monorepo

A comprehensive monorepo containing multiple TensorFlow.js applications for real-time AI inference in the browser.

## 🚀 Projects

### 📷 Object Detection (`packages/object-detection`)
Real-time object detection using COCO-SSD model
- **Port**: 3001
- **Features**: 
  - Live webcam object detection
  - 80+ object classes
  - Real-time FPS monitoring
  - Confidence-based color coding
  - Bounding box visualization

### 🎵 Audio Classification (`packages/audio-classification`)
Real-time voice command recognition using Speech Commands model
- **Port**: 3002
- **Features**:
  - Live voice command recognition
  - 20+ voice commands
  - Audio spectrum visualization
  - Command history tracking
  - Confidence scoring

### 🔧 Shared Utilities (`packages/shared`)
Common utilities and dependencies
- **Features**:
  - Shared utility functions
  - Common CSS styles
  - Constants and configurations
  - Reusable components

## 🛠️ Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone and setup the monorepo:**
```bash
cd tensorflow-js-monorepo
npm install
```

2. **Install all workspace dependencies:**
```bash
npm run install:all
```

### Running Applications

#### Run Individual Applications

**Object Detection:**
```bash
npm run dev:object-detection
# Opens at http://localhost:3001
```

**Audio Classification:**
```bash
npm run dev:audio-classification
# Opens at http://localhost:3002
```

#### Run All Applications Simultaneously
```bash
npm run dev:all
# Object Detection: http://localhost:3001
# Audio Classification: http://localhost:3002
```

#### Production Mode
```bash
npm run start:object-detection
npm run start:audio-classification
```

## 📁 Project Structure

```
tensorflow-js-monorepo/
├── packages/
│   ├── object-detection/          # Object detection app
│   │   ├── index.html
│   │   ├── script.js
│   │   ├── style.css
│   │   └── package.json
│   ├── audio-classification/      # Audio classification app
│   │   ├── index.html
│   │   ├── script.js
│   │   ├── style.css
│   │   └── package.json
│   └── shared/                    # Shared utilities
│       ├── src/
│       │   └── index.js
│       └── package.json
├── package.json                   # Root package.json
└── README.md
```

## 🎯 Features

### Object Detection
- **Model**: COCO-SSD
- **Input**: Webcam video stream
- **Output**: Real-time object detection with bounding boxes
- **Classes**: 80+ object categories
- **Performance**: Real-time FPS monitoring

### Audio Classification
- **Model**: Speech Commands
- **Input**: Microphone audio stream
- **Output**: Voice command recognition
- **Commands**: 20+ voice commands (yes, no, up, down, etc.)
- **Visualization**: Live audio spectrum

## 🔧 Development

### Adding New Projects

1. Create a new directory in `packages/`
2. Add a `package.json` with the workspace name `@tensorflow-js/your-project`
3. Update the root `package.json` scripts if needed

### Shared Dependencies

Common dependencies are managed at the root level:
- `@tensorflow/tfjs` - Core TensorFlow.js library
- `http-server` - Development server
- `concurrently` - Run multiple commands

### Workspace Commands

```bash
# Install dependencies for all workspaces
npm install --workspaces

# Run command in specific workspace
npm run <script> --workspace=@tensorflow-js/<project-name>

# Run command in all workspaces
npm run <script> --workspaces
```

## 🌐 Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Full support (iOS 11.3+)
- **Edge**: Full support

## 📱 Mobile Support

Both applications are fully responsive and work on mobile devices:
- Touch-friendly interfaces
- Responsive design
- Mobile-optimized performance

## 🔒 Permissions

### Object Detection
- **Camera Access**: Required for webcam functionality
- **HTTPS**: Required for camera access in production

### Audio Classification
- **Microphone Access**: Required for audio input
- **HTTPS**: Required for microphone access in production

## 🚀 Deployment

### Static Hosting
Both applications are static HTML/JS/CSS and can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- AWS S3 + CloudFront
- Any static hosting service

### Environment Requirements
- HTTPS required for camera/microphone access
- Modern browser with WebGL support
- Sufficient device performance for real-time inference

## 📊 Performance

### Object Detection
- **Model Size**: ~4MB (COCO-SSD)
- **Inference Time**: ~50-100ms per frame
- **Memory Usage**: ~100-200MB
- **FPS**: 10-30 FPS (depending on device)

### Audio Classification
- **Model Size**: ~1MB (Speech Commands)
- **Inference Time**: ~20-50ms per audio chunk
- **Memory Usage**: ~50-100MB
- **Latency**: ~200-500ms

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test both applications
5. Submit a pull request

## 📄 License

MIT License - see individual package.json files for details.

## 🔗 Links

- [TensorFlow.js Documentation](https://www.tensorflow.org/js)
- [COCO-SSD Model](https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd)
- [Speech Commands Model](https://github.com/tensorflow/tfjs-models/tree/master/speech-commands)
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [MediaDevices API](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices)

