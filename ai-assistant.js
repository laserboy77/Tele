// Professional AI Assistant with Real Voice

class AIAssistant {
    constructor() {
        console.log("🤖 AI Assistant Initializing...");
        
        // Initialize voice synthesis
        this.initVoice();
        
        // Comprehensive knowledge base
        this.knowledgeBase = this.createKnowledgeBase();
        
        // Voice recognition
        this.initVoiceRecognition();
        
        // Current state
        this.isSpeaking = false;
        this.currentQuestion = null;
        
        console.log("✅ AI Assistant Ready!");
    }
    
    createKnowledgeBase() {
        return {
            // Detailed telescope parts knowledge
            base: {
                name: "Telescope Base & Tripod",
                description: "The foundation of the telescope that provides rock-solid stability. It prevents vibrations and ensures steady viewing even at high magnifications.",
                function: "Stability platform with adjustable legs",
                details: [
                    "Made of aluminum or carbon fiber",
                    "Adjustable height from 1m to 1.5m",
                    "Weight: 15-20kg for stability",
                    "Includes spirit level for precise leveling"
                ],
                zoomFocus: "Look at the tripod legs and central column",
                funFact: "A stable base is more important than telescope size for clear viewing!"
            },
            
            mount: {
                name: "Equatorial Mount",
                description: "A precision mounting system that tracks celestial objects as Earth rotates. It has two axes: Right Ascension (tracks stars) and Declination (moves up/down).",
                function: "Precision tracking and pointing",
                details: [
                    "Motorized tracking at sidereal rate (15°/hour)",
                    "Polar alignment required",
                    "Hand controller with 40,000 object database",
                    "GoTo capability for automatic pointing"
                ],
                zoomFocus: "Notice the axes and motor drives",
                funFact: "This mount can track stars so precisely that they appear stationary in the eyepiece!"
            },
            
            tube: {
                name: "Optical Tube Assembly",
                description: "The main telescope body housing the optical system. This 200mm (8-inch) Newtonian reflector gathers 734x more light than the human eye!",
                function: "Light collection and optical path",
                details: [
                    "Diameter: 200mm (8 inches)",
                    "Focal length: 1000mm (f/5 ratio)",
                    "Material: Carbon fiber for thermal stability",
                    "Internal baffles reduce stray light"
                ],
                zoomFocus: "See the light path from front to back",
                funFact: "This telescope can see galaxies 2.5 million light-years away!"
            },
            
            mirror: {
                name: "Primary & Secondary Mirrors",
                description: "The heart of the telescope! Primary mirror (parabolic) collects light, secondary (flat) redirects it. Made of precision-ground Pyrex glass with aluminum coating.",
                function: "Light collection and redirection",
                details: [
                    "Primary: 200mm parabolic mirror",
                    "Secondary: 50mm flat elliptical mirror",
                    "Mirror coating: Aluminum with SiO2 protection",
                    "Cooling time: 45 minutes for optimal performance"
                ],
                zoomFocus: "See the mirror surfaces and their angles",
                funFact: "These mirrors are so precise that if scaled to Earth's size, imperfections would be less than 1cm high!"
            },
            
            eyepiece: {
                name: "Eyepiece & Focuser",
                description: "The window to the universe! Magnifies the focused image. Different eyepieces provide different magnifications and fields of view.",
                function: "Image magnification and focusing",
                details: [
                    "Current eyepiece: 10mm Plössl (100x magnification)",
                    "Field of view: 52 degrees",
                    "Focuser: 2-inch dual-speed with 10:1 fine focus",
                    "Compatible with 1.25-inch and 2-inch eyepieces"
                ],
                zoomFocus: "Look at the focuser mechanism and lenses",
                funFact: "Changing eyepieces is like having multiple telescopes in one!"
            },
            
            // How it works
            howItWorks: {
                steps: [
                    "1. Light from stars enters the open end of the tube",
                    "2. Travels down the tube (about 1 meter)",
                    "3. Hits the primary mirror at the bottom",
                    "4. Reflects back up toward the secondary mirror",
                    "5. Secondary mirror redirects light 90° to the side",
                    "6. Light focuses at the focal point",
                    "7. Eyepiece magnifies this focused image",
                    "8. Your eye sees an enlarged, inverted image of space!"
                ],
                keyPoint: "Mirrors eliminate chromatic aberration (color fringing) common in lens-based telescopes."
            },
            
            // What you can see
            observableObjects: {
                solarSystem: ["Moon craters (1km details)", "Jupiter's cloud belts & 4 moons", "Saturn's rings & Cassini Division", "Mars polar ice caps", "Venus phases"],
                deepSky: ["Andromeda Galaxy (M31)", "Orion Nebula (M42)", "Hercules Cluster (M13)", "Ring Nebula (M57)", "Whirlpool Galaxy (M51)"],
                bestViewing: "Moon & planets: 150-250x magnification | Nebulae & galaxies: 50-100x magnification"
            },
            
            // Historical context
            history: "Invented by Sir Isaac Newton in 1668 to solve chromatic aberration in refracting telescopes. His design using a curved mirror instead of lenses was revolutionary and is still popular today!"
        };
    }
    
    initVoice() {
        // Get available voices
        this.voices = speechSynthesis.getVoices();
        
        // Set preferred voice
        this.preferredVoice = this.voices.find(voice => 
            voice.name.includes('Google') || 
            voice.name.includes('Samantha') || 
            voice.lang.includes('en-US')
        ) || this.voices[0];
        
        console.log(`🗣️ Using voice: ${this.preferredVoice?.name || 'Default'}`);
    }
    
    initVoiceRecognition() {
        if (annyang) {
            // Add custom commands
            annyang.addCallback('result', (phrases) => {
                if (phrases[0]) {
                    this.processVoiceCommand(phrases[0]);
                }
            });
            
            annyang.addCallback('error', (error) => {
                console.error("Voice recognition error:", error);
                this.speakWithVoice("I'm having trouble hearing you. Please try again.");
            });
        }
    }
    
    // Main speak function with voice
    speakWithVoice(text, callback) {
        // Stop any current speech
        speechSynthesis.cancel();
        
        // Update AI display
        this.updateAIText(text);
        
        // Visual feedback
        const aiCore = document.getElementById('ai-core');
        if (aiCore) aiCore.classList.add('listening');
        
        // Create speech utterance
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Configure voice
        utterance.voice = this.preferredVoice;
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;
        
        // Add emphasis and pauses for natural speech
        utterance.text = this.addSpeechEmphasis(text);
        
        // Events
        utterance.onstart = () => {
            this.isSpeaking = true;
            console.log("🎤 AI Speaking:", text);
        };
        
        utterance.onend = () => {
            this.isSpeaking = false;
            if (aiCore) aiCore.classList.remove('listening');
            if (callback) callback();
            
            // Suggest follow-up questions
            setTimeout(() => {
                this.suggestFollowUp();
            }, 1000);
        };
        
        utterance.onerror = (event) => {
            console.error("Speech synthesis error:", event);
            this.isSpeaking = false;
            if (aiCore) aiCore.classList.remove('listening');
        };
        
        // Speak!
        speechSynthesis.speak(utterance);
    }
    
    addSpeechEmphasis(text) {
        // Add pauses for natural speech
        return text
            .replace(/\. /g, '. ... ')
            .replace(/\! /g, '! ... ')
            .replace(/\? /g, '? ... ')
            .replace(/\, /g, ', ... ');
    }
    
    explainPart(partName) {
        const part = this.knowledgeBase[partName];
        if (!part) {
            this.speakWithVoice(`I don't have information about ${partName}. Try asking about base, mount, tube, mirror, or eyepiece.`);
            return;
        }
        
        const response = `
            This is the ${part.name}.
            
            ${part.description}
            
            ${part.details ? `Key details: ${part.details.join('. ')}` : ''}
            
            ${part.zoomFocus ? `Zoom tip: ${part.zoomFocus}` : ''}
            
            ${part.funFact ? `Fun fact: ${part.funFact}` : ''}
        `;
        
        this.speakWithVoice(response);
        
        // Highlight the part visually
        if (window.highlightTelescopePart) {
            const partElement = document.querySelector(`[data-zoom="${partName}"]`);
            if (partElement) {
                window.highlightTelescopePart(partElement, partName);
            }
        }
    }
    
    explainTelescope() {
        const response = `
            This is a Newtonian reflecting telescope, invented by Isaac Newton in 1668.
            
            Key features:
            • 200mm (8-inch) primary mirror gathers 734x more light than your eye
            • 1000mm focal length for detailed views
            • Equatorial mount tracks stars automatically
            • Can see galaxies millions of light-years away
            
            Why Newtonian design?
            • No color distortion (mirrors don't split light)
            • More affordable for large apertures
            • Excellent for deep space objects
            
            Ready to explore specific parts?
        `;
        
        this.speakWithVoice(response);
    }
    
    explainHowItWorks() {
        const response = `
            Let me explain how light travels through this telescope:
            
            ${this.knowledgeBase.howItWorks.steps.join('\n\n')}
            
            ${this.knowledgeBase.howItWorks.keyPoint}
            
            Want to see the light path in action? Look at the yellow light beams in the tube!
        `;
        
        this.speakWithVoice(response);
        
        // Make light path more visible
        const lightPath = document.getElementById('light-path');
        if (lightPath) {
            lightPath.setAttribute('visible', 'true');
            setTimeout(() => {
                lightPath.setAttribute('visible', 'false');
            }, 10000);
        }
    }
    
    processVoiceCommand(command) {
        console.log("🎤 Voice command:", command);
        
        const lowerCommand = command.toLowerCase();
        
        // Part queries
        const partKeywords = {
            base: ['base', 'tripod', 'stand', 'legs', 'foundation'],
            mount: ['mount', 'tracking', 'motor', 'equatorial'],
            tube: ['tube', 'body', 'main tube', 'optical tube'],
            mirror: ['mirror', 'primary', 'secondary', 'reflector'],
            eyepiece: ['eyepiece', 'focuser', 'ocular', 'lens', 'look through']
        };
        
        for (const [part, keywords] of Object.entries(partKeywords)) {
            if (keywords.some(keyword => lowerCommand.includes(keyword))) {
                this.explainPart(part);
                return;
            }
        }
        
        // General queries
        if (lowerCommand.includes('how work') || lowerCommand.includes('how does it work')) {
            this.explainHowItWorks();
        } else if (lowerCommand.includes('what can i see') || lowerCommand.includes('observe')) {
            this.explainWhatYouCanSee();
        } else if (lowerCommand.includes('history') || lowerCommand.includes('newton')) {
            this.speakWithVoice(this.knowledgeBase.history);
        } else if (lowerCommand.includes('advantage') || lowerCommand.includes('benefit')) {
            this.speakWithVoice("Newtonian advantages: No color distortion, more affordable for large sizes, excellent light gathering, and simple optical design. The main disadvantage is they require occasional mirror alignment called collimation.");
        } else if (lowerCommand.includes('magnification') || lowerCommand.includes('power')) {
            this.speakWithVoice("Magnification equals telescope focal length divided by eyepiece focal length. This 1000mm telescope with a 10mm eyepiece gives 100x magnification. With a 25mm eyepiece, it's 40x. Higher isn't always better - atmospheric conditions often limit usable magnification to about 200x.");
        } else {
            // Default response
            this.speakWithVoice(`I heard: "${command}". I can explain telescope parts, how it works, what you can see, or the history. Try asking about specific parts or say "How does it work?"`);
        }
    }
    
    explainWhatYouCanSee() {
        const response = `
            With this telescope you can observe:
            
            Solar System:
            ${this.knowledgeBase.observableObjects.solarSystem.map(item => `• ${item}`).join('\n')}
            
            Deep Space:
            ${this.knowledgeBase.observableObjects.deepSky.map(item => `• ${item}`).join('\n')}
            
            ${this.knowledgeBase.observableObjects.bestViewing}
            
            On a dark night, you might see 5,000+ stars and dozens of galaxies!
        `;
        
        this.speakWithVoice(response);
    }
    
    startListening() {
        if (annyang) {
            this.speakWithVoice("I'm listening... Go ahead and ask your question.", () => {
                annyang.start({ autoRestart: false, continuous: true });
                
                // Visual feedback
                const micBtn = document.getElementById('mic-btn');
                if (micBtn) {
                    micBtn.setAttribute('color', '#ff0000');
                    micBtn.setAttribute('emissive', '#ff0000');
                    
                    // Stop listening after 10 seconds
                    setTimeout(() => {
                        if (annyang.isListening()) {
                            annyang.abort();
                            micBtn.setAttribute('color', '#00aa00');
                            micBtn.setAttribute('emissive', '#00ff00');
                            this.speakWithVoice("Listening stopped. Did you want to ask something?");
                        }
                    }, 10000);
                }
            });
        } else {
            this.speakWithVoice("Voice recognition is not available in your browser. Please use the virtual keyboard instead.");
        }
    }
    
    suggestFollowUp() {
        const suggestions = [
            "Want to know about another part?",
            "Should I explain how the light path works?",
            "Interested in what you can observe with this telescope?",
            "Would you like to hear about the history of Newtonian telescopes?"
        ];
        
        const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
        
        // Update text but don't speak it
        this.updateAIText(randomSuggestion, false);
    }
    
    updateAIText(text, showInVR = true) {
        // Update VR display
        if (showInVR) {
            const aiResponse = document.getElementById('ai-response');
            if (aiResponse) {
                aiResponse.setAttribute('value', text);
                
                // Clear after 30 seconds
                setTimeout(() => {
                    aiResponse.setAttribute('value', '');
                }, 30000);
            }
        }
        
        // Update main text
        const aiText = document.getElementById('ai-text');
        if (aiText) {
            const shortText = text.length > 50 ? text.substring(0, 50) + "..." : text;
            aiText.setAttribute('value', `AI Assistant\n"${shortText}"`);
        }
        
        // Show notification
        if (window.showNotification) {
            window.showNotification(`🤖 AI: ${text.substring(0, 100)}...`);
        }
    }
    
    // Public methods
    askQuestion(question) {
        this.processVoiceCommand(question);
    }
}

// Initialize when ready
window.addEventListener('load', () => {
    // Give time for voices to load
    setTimeout(() => {
        if (speechSynthesis.getVoices().length === 0) {
            speechSynthesis.addEventListener('voiceschanged', () => {
                window.aiAssistant = new AIAssistant();
            });
        } else {
            window.aiAssistant = new AIAssistant();
        }
    }, 1000);
});