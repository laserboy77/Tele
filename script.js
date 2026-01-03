// Professional Telescope VR Application

console.log("🌌 Newtonian Telescope VR Professional Edition Loading...");

// Global Variables
let currentZoom = null;
let isZoomed = false;
let aiAssistant = null;
let speechSynthesis = window.speechSynthesis;
let isSpeaking = false;

// Wait for A-Frame to load
window.addEventListener('DOMContentLoaded', () => {
    console.log("🚀 DOM Loaded - Initializing VR Experience");
    
    // Initialize loading status
    const loadingText = document.getElementById('loading-status');
    const progressBar = document.querySelector('.progress-bar');
    
    const progressSteps = [
        "Loading WebXR Engine...",
        "Initializing Physics System...",
        "Loading 3D Telescope Model...",
        "Setting Up AI Assistant...",
        "Preparing Audio System...",
        "Almost Ready..."
    ];
    
    // Simulate loading progress
    progressSteps.forEach((step, index) => {
        setTimeout(() => {
            if (loadingText) loadingText.textContent = step;
            if (progressBar) progressBar.style.width = `${((index + 1) / progressSteps.length) * 100}%`;
        }, index * 500);
    });
    
    // Wait for A-Frame scene to load
    const scene = document.querySelector('a-scene');
    if (scene.hasLoaded) {
        initApp();
    } else {
        scene.addEventListener('loaded', initApp);
    }
});

function initApp() {
    console.log("✨ Initializing Telescope VR Experience");
    
    // Initialize AI Assistant
    aiAssistant = new AIAssistant();
    
    // Setup telescope interactions
    setupTelescopeInteractions();
    
    // Setup UI interactions
    setupUIInteractions();
    
    // Setup voice recognition
    setupVoiceRecognition();
    
    // Setup zoom functionality
    setupZoomControls();
    
    // Setup physics interactions
    setupPhysics();
    
    // Setup ambient lighting
    setupLighting();
    
    // Show welcome message
    setTimeout(() => {
        aiAssistant.speakWithVoice("Welcome to the Newtonian Telescope VR Simulator! Explore the telescope parts and ask me anything.");
        showNotification("🎯 Use laser pointer to interact | 🎤 Say 'Hello AI' to start");
    }, 3000);
    
    console.log("✅ App Initialized Successfully!");
}

function setupTelescopeInteractions() {
    // Get all zoomable parts
    const zoomableParts = document.querySelectorAll('.zoomable');
    
    zoomableParts.forEach(part => {
        // Add click event
        part.addEventListener('click', (event) => {
            event.stopPropagation();
            const partName = part.getAttribute('data-zoom');
            console.log(`🔍 Clicked on: ${partName}`);
            
            // Highlight the part
            highlightPart(part, partName);
            
            // Zoom into the part
            zoomToPart(partName);
            
            // Ask AI about this part
            aiAssistant.explainPart(partName);
        });
        
        // Add hover effects
        part.addEventListener('mouseenter', () => {
            part.setAttribute('animation__hover', {
                property: 'scale',
                to: '1.05 1.05 1.05',
                dur: 200,
                easing: 'easeOutQuad'
            });
            
            // Show tooltip
            showTooltip(part, part.getAttribute('data-zoom'));
        });
        
        part.addEventListener('mouseleave', () => {
            part.setAttribute('animation__hover', {
                property: 'scale',
                to: '1 1 1',
                dur: 200,
                easing: 'easeOutQuad'
            });
        });
    });
    
    // Add click to mirrors
    const mirrors = document.querySelectorAll('.mirror');
    mirrors.forEach(mirror => {
        mirror.addEventListener('click', () => {
            mirror.classList.add('highlighted');
            aiAssistant.speakWithVoice("This is a telescope mirror. The primary mirror collects light, while the secondary mirror redirects it to the eyepiece.");
            
            setTimeout(() => {
                mirror.classList.remove('highlighted');
            }, 3000);
        });
    });
}

function highlightPart(part, partName) {
    // Play highlight sound
    playSound('highlight-sound');
    
    // Add highlight class
    part.classList.add('highlighted');
    
    // Create particle effect
    createParticles(part.object3D.position, 20);
    
    // Remove highlight after 3 seconds
    setTimeout(() => {
        part.classList.remove('highlighted');
    }, 3000);
}

function zoomToPart(partName) {
    if (isZoomed) return;
    
    isZoomed = true;
    playSound('zoom-sound');
    
    const cameraRig = document.getElementById('camera-rig');
    const zoomTarget = document.getElementById(`zoom-${partName}`);
    
    if (cameraRig && zoomTarget) {
        // Store original position
        const originalPos = cameraRig.getAttribute('position');
        cameraRig.setAttribute('data-original-pos', JSON.stringify(originalPos));
        
        // Animate to zoom position
        cameraRig.setAttribute('animation', {
            property: 'position',
            to: zoomTarget.getAttribute('position'),
            dur: 1000,
            easing: 'easeInOutQuad'
        });
        
        // Animate rotation
        cameraRig.setAttribute('animation__rotation', {
            property: 'rotation',
            to: zoomTarget.getAttribute('rotation'),
            dur: 1000,
            easing: 'easeInOutQuad'
        });
        
        currentZoom = partName;
        
        // Show zoom controls
        showNotification(`🔍 Zoomed into ${partName}. Say 'reset' or click reset button to return.`);
    }
}

function resetZoom() {
    if (!isZoomed) return;
    
    playSound('zoom-sound');
    
    const cameraRig = document.getElementById('camera-rig');
    const originalPos = JSON.parse(cameraRig.getAttribute('data-original-pos'));
    
    if (cameraRig && originalPos) {
        cameraRig.setAttribute('animation', {
            property: 'position',
            to: originalPos,
            dur: 800,
            easing: 'easeInOutQuad'
        });
        
        cameraRig.setAttribute('animation__rotation', {
            property: 'rotation',
            to: '0 0 0',
            dur: 800,
            easing: 'easeInOutQuad'
        });
        
        setTimeout(() => {
            isZoomed = false;
            currentZoom = null;
            showNotification("📡 Camera reset to original position");
        }, 800);
    }
}

function setupUIInteractions() {
    // Mic button
    const micBtn = document.getElementById('mic-btn');
    if (micBtn) {
        micBtn.addEventListener('click', () => {
            playSound('click-sound');
            aiAssistant.startListening();
        });
    }
    
    // Zoom button
    const zoomBtn = document.getElementById('zoom-btn');
    if (zoomBtn) {
        zoomBtn.addEventListener('click', () => {
            playSound('click-sound');
            if (currentZoom) {
                resetZoom();
            } else {
                showNotification("🔍 Click on any telescope part to zoom in");
            }
        });
    }
    
    // Reset button
    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            playSound('click-sound');
            resetZoom();
        });
    }
    
    // AI Core button
    const aiCore = document.getElementById('ai-core');
    if (aiCore) {
        aiCore.addEventListener('click', () => {
            playSound('click-sound');
            aiAssistant.speakWithVoice("I am your AI telescope assistant. I can explain how the telescope works, describe each part, and answer your questions. Try asking: 'How does light travel through the telescope?' or 'What does the primary mirror do?'");
        });
    }
}

function setupVoiceRecognition() {
    if (annyang) {
        // Define voice commands
        const commands = {
            'hello': () => aiAssistant.speakWithVoice("Hello! I'm your telescope AI assistant. How can I help you explore today?"),
            'hello AI': () => aiAssistant.speakWithVoice("Hello! I'm here to help you learn about Newtonian telescopes. Ask me anything!"),
            'what is this': () => aiAssistant.speakWithVoice("Click on any part of the telescope, then ask me what it is!"),
            'explain telescope': () => aiAssistant.explainTelescope(),
            'how does it work': () => aiAssistant.explainHowItWorks(),
            'show me the base': () => zoomToPart('base'),
            'show me the mirror': () => zoomToPart('mirror'),
            'zoom in': () => {
                if (currentZoom) {
                    aiAssistant.speakWithVoice(`You're currently zoomed into the ${currentZoom}.`);
                } else {
                    aiAssistant.speakWithVoice("Click on any telescope part to zoom in.");
                }
            },
            'zoom out': () => resetZoom(),
            'reset': () => resetZoom(),
            'stop': () => stopSpeaking(),
            'thank you': () => aiAssistant.speakWithVoice("You're welcome! Is there anything else you'd like to know about telescopes?"),
            'what can you do': () => aiAssistant.speakWithVoice("I can explain telescope parts, demonstrate light paths, answer questions, and help you explore this virtual telescope. Try asking about specific parts or how telescopes work!"),
            'lights on': () => increaseLighting(),
            'lights off': () => decreaseLighting(),
            'play music': () => playAmbientMusic(),
            'stop music': () => stopAmbientMusic()
        };
        
        annyang.addCommands(commands);
        
        // Start listening
        annyang.start({ autoRestart: true, continuous: false });
        
        console.log("🎤 Voice recognition activated!");
    } else {
        console.warn("⚠️ Voice recognition not supported");
        document.getElementById('mic-btn').style.display = 'none';
    }
}

function setupZoomControls() {
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        switch(e.key) {
            case 'Escape':
                resetZoom();
                break;
            case ' ':
                aiAssistant.startListening();
                break;
            case '1':
                zoomToPart('base');
                break;
            case '2':
                zoomToPart('mount');
                break;
            case '3':
                zoomToPart('tube');
                break;
            case '4':
                zoomToPart('mirror');
                break;
            case '5':
                zoomToPart('eyepiece');
                break;
        }
    });
}

function setupPhysics() {
    // Enable physics on some elements
    const telescope = document.getElementById('newtonian-telescope');
    if (telescope) {
        telescope.setAttribute('static-body', '');
    }
}

function setupLighting() {
    // Dynamic lighting effects
    setInterval(() => {
        const light = document.querySelector('[light]');
        if (light && Math.random() > 0.7) {
            light.setAttribute('light', 'intensity', 0.5 + Math.random() * 0.3);
        }
    }, 3000);
}

// Helper Functions
function playSound(soundId) {
    const sound = document.getElementById(soundId);
    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(e => console.log("🔇 Audio play failed:", e));
    }
}

function showTooltip(element, text) {
    // Remove existing tooltip
    const existingTooltip = document.querySelector('.tooltip');
    if (existingTooltip) existingTooltip.remove();
    
    // Create new tooltip
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text.charAt(0).toUpperCase() + text.slice(1);
    document.body.appendChild(tooltip);
    
    // Position tooltip near element
    const rect = element.getBoundingClientRect();
    tooltip.style.left = `${rect.left + rect.width/2}px`;
    tooltip.style.top = `${rect.top - 10}px`;
    
    // Remove tooltip after 3 seconds
    setTimeout(() => {
        tooltip.remove();
    }, 3000);
}

function showNotification(message) {
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

function createParticles(position, count) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = `${Math.random() * 10 + 5}px`;
        particle.style.height = particle.style.width;
        particle.style.left = `${position.x * 100 + Math.random() * 50 - 25}px`;
        particle.style.top = `${position.y * 100 + Math.random() * 50 - 25}px`;
        particle.style.background = `hsl(${Math.random() * 60 + 180}, 100%, 70%)`;
        document.body.appendChild(particle);
        
        // Animate particle
        particle.animate([
            { transform: 'translate(0,0) scale(1)', opacity: 1 },
            { transform: `translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 500,
            easing: 'ease-out'
        }).onfinish = () => particle.remove();
    }
}

function increaseLighting() {
    const lights = document.querySelectorAll('[light]');
    lights.forEach(light => {
        const intensity = parseFloat(light.getAttribute('light').intensity) || 0.5;
        light.setAttribute('light', 'intensity', Math.min(1.5, intensity + 0.2));
    });
    showNotification("💡 Lighting increased");
}

function decreaseLighting() {
    const lights = document.querySelectorAll('[light]');
    lights.forEach(light => {
        const intensity = parseFloat(light.getAttribute('light').intensity) || 0.5;
        light.setAttribute('light', 'intensity', Math.max(0.1, intensity - 0.2));
    });
    showNotification("🌙 Lighting decreased");
}

function playAmbientMusic() {
    const music = document.querySelector('[sound]');
    if (music) {
        music.components.sound.playSound();
        showNotification("🎵 Ambient music playing");
    }
}

function stopAmbientMusic() {
    const music = document.querySelector('[sound]');
    if (music) {
        music.components.sound.stopSound();
        showNotification("🔇 Music stopped");
    }
}

function stopSpeaking() {
    speechSynthesis.cancel();
    isSpeaking = false;
    const aiCore = document.getElementById('ai-core');
    if (aiCore) aiCore.classList.remove('listening');
    showNotification("🔇 AI stopped speaking");
}

// Export for AI Assistant
window.highlightTelescopePart = highlightPart;
window.showNotification = showNotification;
window.playSound = playSound;
window.resetZoom = resetZoom;