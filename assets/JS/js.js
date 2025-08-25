
        class ChatAgent {
            constructor() {
                this.chatMessages = document.getElementById('chatMessages');
                this.messageInput = document.getElementById('messageInput');
                this.sendButton = document.getElementById('sendButton');
                this.clearButton = document.getElementById('clearButton');
                this.messageForm = document.getElementById('messageForm');
                this.typingIndicator = document.getElementById('typingIndicator');
                
                this.conversationHistory = [];
                this.isTyping = false;
                
                this.initializeEventListeners();
                this.setupAutoResize();
            }

            initializeEventListeners() {
                this.messageForm.addEventListener('submit', (e) => this.handleSubmit(e));
                this.clearButton.addEventListener('click', () => this.clearChat());
                
                this.messageInput.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        this.handleSubmit(e);
                    }
                });
            }

            setupAutoResize() {
                this.messageInput.addEventListener('input', () => {
                    this.messageInput.style.height = 'auto';
                    this.messageInput.style.height = Math.min(this.messageInput.scrollHeight, 120) + 'px';
                });
            }

            async handleSubmit(e) {
                e.preventDefault();
                
                const message = this.messageInput.value.trim();
                if (!message || this.isTyping) return;

                this.addMessage(message, 'user');
                this.messageInput.value = '';
                this.messageInput.style.height = 'auto';
                
                await this.generateResponse(message);
            }

            addMessage(content, sender) {
                const messageDiv = document.createElement('div');
                messageDiv.className = `message ${sender}-message`;
                messageDiv.textContent = content;
                
                this.chatMessages.appendChild(messageDiv);
                this.scrollToBottom();
            }

            showTyping() {
                this.isTyping = true;
                this.sendButton.disabled = true;
                this.typingIndicator.style.display = 'block';
                this.chatMessages.appendChild(this.typingIndicator);
                this.scrollToBottom();
            }

            hideTyping() {
                this.isTyping = false;
                this.sendButton.disabled = false;
                this.typingIndicator.style.display = 'none';
                if (this.typingIndicator.parentNode) {
                    this.typingIndicator.parentNode.removeChild(this.typingIndicator);
                }
            }

            async generateResponse(userMessage) {
                this.showTyping();
                
                // Simulate API delay
                await this.delay(1000 + Math.random() * 2000);
                
                const response = this.getAIResponse(userMessage);
                
                this.hideTyping();
                this.addMessage(response, 'bot');
                
                this.conversationHistory.push({
                    user: userMessage,
                    assistant: response,
                    timestamp: new Date()
                });
            }

            getAIResponse(userMessage) {
                const message = userMessage.toLowerCase();
                
                // Greeting responses
                if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
                    const greetings = [
                        "Hello! Great to see you here. What's on your mind?",
                        "Hi there! I'm ready to help with whatever you need.",
                        "Hey! How can I assist you today?",
                        "Hello! What interesting topic shall we explore together?"
                    ];
                    return greetings[Math.floor(Math.random() * greetings.length)];
                }
                
                // Farewell responses
                if (message.includes('bye') || message.includes('goodbye') || message.includes('see you')) {
                    const farewells = [
                        "Goodbye! Feel free to come back anytime you need help.",
                        "See you later! It was great chatting with you.",
                        "Bye! Hope our conversation was helpful.",
                        "Take care! I'll be here whenever you need assistance."
                    ];
                    return farewells[Math.floor(Math.random() * farewells.length)];
                }
                
                // Help responses
                if (message.includes('help') || message.includes('what can you do')) {
                    return "I can help you with various tasks like answering questions, providing explanations, brainstorming ideas, writing assistance, problem-solving, and general conversation. What would you like to explore?";
                }
                
                // Name responses
                if (message.includes('what is your name') || message.includes('who are you')) {
                    return "I'm your custom AI assistant! I'm here to help you with questions, tasks, and conversations. Think of me as your digital companion ready to assist with whatever you need.";
                }
                
                // Coding questions
                if (message.includes('code') || message.includes('programming') || message.includes('javascript') || message.includes('python')) {
                    return "I'd be happy to help with programming! I can assist with code examples, debugging, explaining concepts, or discussing best practices. What specific coding topic are you working on?";
                }
                
                // Science/Math
                if (message.includes('science') || message.includes('math') || message.includes('physics') || message.includes('chemistry')) {
                    return "Science and math are fascinating subjects! I can help explain concepts, work through problems, or discuss recent developments. What particular area interests you?";
                }
                
                // Creative writing
                if (message.includes('story') || message.includes('write') || message.includes('creative')) {
                    return "I love creative projects! Whether it's storytelling, brainstorming ideas, or helping with writing, I'm here to spark your creativity. What kind of creative work are you thinking about?";
                }
                
                // Weather (simulated)
                if (message.includes('weather')) {
                    const conditions = ['sunny', 'cloudy', 'partly cloudy', 'rainy', 'clear'];
                    const temps = ['72°F', '68°F', '75°F', '70°F', '73°F'];
                    return `I don't have access to real weather data, but if I had to guess, it might be ${conditions[Math.floor(Math.random() * conditions.length)]} and around ${temps[Math.floor(Math.random() * temps.length)]} where you are!`;
                }
                
                // Default intelligent responses based on context
                const contextualResponses = [
                    "That's an interesting point! Tell me more about what you're thinking.",
                    "I understand what you're getting at. Let me share some thoughts on that...",
                    "That's a great question! Here's how I would approach it:",
                    "I find that topic fascinating. What specific aspect interests you most?",
                    "That reminds me of an important concept. Would you like me to elaborate?",
                    "That's worth exploring further. What got you thinking about this?",
                    "Interesting perspective! I can see several ways to look at this.",
                    "That's a thoughtful question. Let me break it down for you:",
                    "I appreciate you bringing that up. Here's my take on it:",
                    "That's something I enjoy discussing. What's your current understanding of it?"
                ];
                
                return contextualResponses[Math.floor(Math.random() * contextualResponses.length)];
            }

            clearChat() {
                this.chatMessages.innerHTML = `
                    <div class="message bot-message">
                        Chat cleared! I'm ready for a fresh conversation. What would you like to talk about? ✨
                    </div>
                `;
                this.conversationHistory = [];
            }

            scrollToBottom() {
                this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
            }

            delay(ms) {
                return new Promise(resolve => setTimeout(resolve, ms));
            }
        }

        // Initialize the chat agent when the page loads
        document.addEventListener('DOMContentLoaded', () => {
            new ChatAgent();
        });
    