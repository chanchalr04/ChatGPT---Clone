document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const chatContainer = document.getElementById('chat-container');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const themeBtn = document.getElementById('theme-btn');
    const headerThemeBtn = document.getElementById('header-theme-btn');
    const deleteBtn = document.getElementById('delete-btn');
    const newChatBtn = document.getElementById('new-chat-btn');
    const micBtn = document.getElementById('mic-btn');
    const emojiBtn = document.getElementById('emoji-btn');
    const welcomeSection = document.getElementById('welcome-section');
    const predefinedBtns = document.querySelectorAll('.predefined-btn');
    
    // State variables
    let isDarkTheme = localStorage.getItem('theme') === 'dark';
    let chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];
    let isTyping = false;
    let isListening = false;
    
    // Emoji data
    const commonEmojis = ['😊', '😂', '🥰', '😎', '🤔', '👍', '👏', '🎉', '✨', '🚀', '💡', '📚', '🤖', '💻', '🔥'];
    
    // Initialize theme
    updateTheme();
    
    // Initialize chat history if exists
    if (chatHistory.length > 0) {
        welcomeSection.style.display = 'none';
        renderChatHistory();
    }
    
    // Auto-resize textarea
    chatInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });
    
    // Send message on button click
    sendBtn.addEventListener('click', sendMessage);
    
    // Send message on Enter (with Shift for new line)
    chatInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Theme toggle from both buttons
    themeBtn.addEventListener('click', toggleTheme);
    headerThemeBtn.addEventListener('click', toggleTheme);
    
    // Delete chat history
    deleteBtn.addEventListener('click', clearChatHistory);
    
    // New chat button
    newChatBtn.addEventListener('click', startNewChat);
    
    // Predefined message buttons
    predefinedBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const message = this.getAttribute('data-message');
            chatInput.value = message;
            chatInput.focus();
            chatInput.style.height = 'auto';
            chatInput.style.height = (chatInput.scrollHeight) + 'px';
            showNotification(`Added to input: "${message}"`, 'info');
        });
    });
    
    // Microphone button for voice input (simulated)
    micBtn.addEventListener('click', toggleVoiceInput);
    
    // Emoji button
    emojiBtn.addEventListener('click', showEmojiPicker);
    
    // Function to send message
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message || isTyping) return;
        
        // Hide welcome section if it's the first message
        if (welcomeSection.style.display !== 'none') {
            welcomeSection.style.display = 'none';
        }
        
        // Add user message to chat
        addMessageToChat('user', message);
        
        // Clear input and reset height
        chatInput.value = '';
        chatInput.style.height = 'auto';
        
        // Simulate AI response after a short delay
        isTyping = true;
        showTypingIndicator();
        
        // Simulate response delay (0.8-2 seconds)
        setTimeout(() => {
            removeTypingIndicator();
            const response = generateAIResponse(message);
            addMessageToChat('bot', response);
            saveToHistory(message, response);
            isTyping = false;
            
            // Scroll to bottom
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }, 800 + Math.random() * 1200);
    }
    
    // Function to add message to chat UI
    function addMessageToChat(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        messageDiv.innerHTML = `
            <div class="avatar ${sender}-avatar">
                <span class="material-symbols-rounded">${sender === 'user' ? 'person' : 'smart_toy'}</span>
            </div>
            <div class="message-content">
                <div class="message-text">${formatMessageText(text)}</div>
                <div class="message-time">${time}</div>
            </div>
        `;
        
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
    
    // Format message text with line breaks and code formatting
    function formatMessageText(text) {
        // Replace code blocks with proper formatting
        let formattedText = text
            .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>');
        
        // Add emoji support
        formattedText = formattedText.replace(/:\)/g, '😊')
            .replace(/:\(/g, '😢')
            .replace(/:D/g, '😄')
            .replace(/;\)/g, '😉')
            .replace(/<3/g, '❤️');
        
        return formattedText;
    }
    
    // Show typing indicator
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message';
        typingDiv.id = 'typing-indicator';
        
        typingDiv.innerHTML = `
            <div class="avatar bot-avatar">
                <span class="material-symbols-rounded">smart_toy</span>
            </div>
            <div class="message-content">
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        
        chatContainer.appendChild(typingDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
    
    // Remove typing indicator
    function removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    // Generate AI response (simulated)
    function generateAIResponse(userMessage) {
        const lowerMsg = userMessage.toLowerCase();
        
        // Greeting responses
        if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey') || 
            lowerMsg.includes('good morning') || lowerMsg.includes('good afternoon') || 
            lowerMsg.includes('good evening')) {
            const greetings = [
                "Hello! 👋 How can I assist you today?",
                "Hi there! I'm ChatGPT, ready to help you with anything you need. 😊",
                "Hey! Nice to meet you. What would you like to know or create today?",
                "Greetings! I'm your AI assistant. How can I make your day better? ✨"
            ];
            return greetings[Math.floor(Math.random() * greetings.length)];
        }
        
        // How are you responses
        if (lowerMsg.includes('how are you') || lowerMsg.includes('how do you do')) {
            return "I'm an AI, so I don't have feelings, but I'm functioning perfectly and excited to help you! How are you doing today? 😊";
        }
        
        // Thank you responses
        if (lowerMsg.includes('thank you') || lowerMsg.includes('thanks') || lowerMsg.includes('thankyou')) {
            const thanksResponses = [
                "You're very welcome! 😊 Happy to help!",
                "No problem at all! Let me know if you need anything else.",
                "My pleasure! It's always great to assist you.",
                "You're welcome! Don't hesitate to ask if you have more questions."
            ];
            return thanksResponses[Math.floor(Math.random() * thanksResponses.length)];
        }
        
        // Joke responses
        if (lowerMsg.includes('joke') || lowerMsg.includes('funny') || lowerMsg.includes('make me laugh')) {
            const jokes = [
                "Why don't scientists trust atoms? Because they make up everything! 😄",
                "What do you call fake spaghetti? An impasta! 🍝",
                "Why did the scarecrow win an award? Because he was outstanding in his field! 🌾",
                "What do you call a bear with no teeth? A gummy bear! 🐻",
                "Why don't eggs tell jokes? They'd crack each other up! 🥚",
                "What do you call a snowman with a six-pack? An abdominal snowman! ⛄",
                "Why did the computer go to the doctor? Because it had a virus! 💻",
                "What do you call a fish wearing a bowtie? Sofishticated! 🐟"
            ];
            return jokes[Math.floor(Math.random() * jokes.length)];
        }
        
        // Story responses
        if (lowerMsg.includes('story') || lowerMsg.includes('tell me a story') || lowerMsg.includes('write a story')) {
            return `Once upon a time, in a digital realm far away, there lived a curious AI named ChatGPT. Unlike other AIs who only answered questions, ChatGPT loved to create, imagine, and explore new ideas.

One day, a young student named Alex asked for help with a school project about space. ChatGPT didn't just provide facts—it created an interactive story about traveling through the solar system, complete with colorful descriptions of each planet and fun facts about astronomy.

Word spread about ChatGPT's creativity, and soon people from all over the world came with their questions, dreams, and problems. ChatGPT helped writers with stories, scientists with research, students with homework, and even grandparents learning to use technology.

The moral of the story? Technology, when used with creativity and care, can help us learn, create, and connect in wonderful ways. ✨

What kind of story would you like to hear next?`;
        }
        
        // Weather responses
        if (lowerMsg.includes('weather') || lowerMsg.includes('temperature') || lowerMsg.includes('forecast')) {
            return "I don't have real-time weather data, but I can explain meteorological concepts or help you understand weather patterns! For current conditions, I'd recommend checking a dedicated weather service or app. 🌤️";
        }
        
        // AI/ML explanations
        if (lowerMsg.includes('artificial intelligence') || lowerMsg.includes('ai') || lowerMsg.includes('machine learning') || lowerMsg.includes('ml')) {
            return `**Artificial Intelligence (AI)** is the broader concept of machines being able to carry out tasks in a way that we would consider "smart".

**Machine Learning (ML)** is a subset of AI that enables systems to learn and improve from experience without being explicitly programmed.

Think of it this way:
- **AI** = The science of making machines smart
- **ML** = The method for achieving AI through learning from data

Key areas include:
1. **Natural Language Processing** (like me!)
2. **Computer Vision** (image recognition)
3. **Predictive Analytics** (forecasting)
4. **Robotics** (physical AI)

Would you like me to explain any specific aspect in more detail? 🤖`;
        }
        
        // Programming help
        if (lowerMsg.includes('python') || lowerMsg.includes('programming') || lowerMsg.includes('code') || lowerMsg.includes('javascript') || lowerMsg.includes('html')) {
            if (lowerMsg.includes('python')) {
                return `**Getting Started with Python** 🐍

\`\`\`python
# Simple Python example
print("Hello, World!")

# Variables and data types
name = "ChatGPT"
age = 3
is_helpful = True

# List example
features = ["Code help", "Writing", "Research", "Creative tasks"]

# Loop example
for feature in features:
    print(f"I can help with: {feature}")
\`\`\`

**Next Steps:**
1. Learn basic syntax and variables
2. Practice with control structures (if/else, loops)
3. Explore functions and modules
4. Work on small projects
5. Learn about libraries like NumPy, Pandas

Need help with a specific Python concept?`;
            }
            
            return "I can help with various programming languages! Whether it's Python, JavaScript, HTML/CSS, or other languages, I can explain concepts, help debug code, or provide learning resources. What specific programming help do you need? 💻";
        }
        
        // Tea making
        if (lowerMsg.includes('tea') || lowerMsg.includes('make tea') || lowerMsg.includes('chai')) {
            return `**How to Make Perfect Tea** ☕

**Ingredients:**
- 1 cup water
- 1 teaspoon tea leaves or 1 tea bag
- Milk (to taste)
- Sugar (to taste)

**Steps:**
1. **Boil water** in a saucepan
2. **Add tea leaves** when water starts boiling
3. **Simmer for 2 minutes** to release flavor
4. **Add milk** (about 1/4 cup per cup of tea)
5. **Add sugar** to taste
6. **Bring to a boil** again, then simmer for 2 more minutes
7. **Strain and serve** hot

**Pro Tips:**
- Use fresh water (not re-boiled)
- Don't over-boil the tea
- Adjust milk and sugar to your preference
- Try adding ginger or cardamom for extra flavor!

Enjoy your perfect cup of tea!`;
        }
        
        // Exercise benefits
        if (lowerMsg.includes('exercise') || lowerMsg.includes('workout') || lowerMsg.includes('fitness')) {
            return `**Benefits of Regular Exercise** 💪

**Physical Benefits:**
1. **Weight management** - Burns calories and builds muscle
2. **Heart health** - Strengthens cardiovascular system
3. **Stronger bones & muscles** - Reduces risk of osteoporosis
4. **Better sleep** - Improves sleep quality
5. **Increased energy** - Boosts endurance and reduces fatigue

**Mental Benefits:**
1. **Stress relief** - Releases endorphins (happy hormones)
2. **Improved mood** - Reduces symptoms of depression and anxiety
3. **Better focus** - Enhances cognitive function
4. **Increased confidence** - Improves body image and self-esteem

**Recommendation:** Aim for at least 150 minutes of moderate exercise or 75 minutes of vigorous exercise per week.

Remember: Consistency is more important than intensity! 🏃‍♂️`;
        }
        
        // Study schedule
        if (lowerMsg.includes('study') || lowerMsg.includes('exam') || lowerMsg.includes('schedule')) {
            return `**Effective Study Schedule for Exams** 📚

**Sample Weekly Schedule:**

**Morning (6 AM - 12 PM):**
- 6:00 AM: Wake up, light exercise, breakfast
- 7:00 AM: Most difficult subject (when mind is freshest)
- 9:00 AM: Short break (10-15 minutes)
- 9:15 AM: Second subject
- 11:30 AM: Review what you studied

**Afternoon (1 PM - 5 PM):**
- 1:00 PM: Lunch break
- 2:00 PM: Practice problems or assignments
- 4:00 PM: Revision of morning topics

**Evening (6 PM - 10 PM):**
- 6:00 PM: Light subject or reading
- 8:00 PM: Dinner and relaxation
- 9:00 PM: Quick revision of day's topics
- 10:00 PM: Plan tomorrow's schedule

**Key Tips:**
1. **Pomodoro Technique**: Study for 25 minutes, break for 5
2. **Active Recall**: Test yourself instead of just reading
3. **Spaced Repetition**: Review material at increasing intervals
4. **Stay Hydrated**: Drink plenty of water
5. **Sleep Well**: Get 7-8 hours of quality sleep

Good luck with your studies! You've got this! 🎯`;
        }
        
        // Blockchain explanation
        if (lowerMsg.includes('blockchain') || lowerMsg.includes('crypto') || lowerMsg.includes('bitcoin')) {
            return `**Blockchain Technology Explained** 🔗

**What is Blockchain?**
A blockchain is a decentralized, distributed digital ledger that records transactions across many computers in such a way that the registered transactions cannot be altered retroactively.

**Key Features:**
1. **Decentralization**: No single authority controls it
2. **Transparency**: All transactions are visible to participants
3. **Immutability**: Once recorded, data cannot be changed
4. **Security**: Uses cryptographic principles

**Simple Analogy:**
Think of blockchain as a shared Google Document that everyone can see and add to, but no one can delete or alter what's already written.

**Common Uses:**
- Cryptocurrencies (Bitcoin, Ethereum)
- Supply chain tracking
- Smart contracts
- Digital identity verification
- Voting systems

**Basic Blockchain Structure:**
\`\`\`
Block 1 → Block 2 → Block 3 → Block 4
   ↓         ↓         ↓         ↓
Data      Data      Data      Data
Hash      Hash      Hash      Hash
PrevHash  PrevHash  PrevHash  PrevHash
\`\`\`

Each block contains:
- Transaction data
- Its own hash (digital fingerprint)
- Previous block's hash (creates the chain)

Would you like me to explain any specific aspect further?`;
        }
        
        // Poem request
        if (lowerMsg.includes('poem') || lowerMsg.includes('write a poem') || lowerMsg.includes('poetry')) {
            return `**The AI's Promise** ✨

In circuits deep and code so bright,
I work to bring you insight.
From questions deep to simple chat,
I'm here for this and more than that.

I cannot feel the sun's warm grace,
Or see the smile upon your face,
But in my digital domain,
I help to ease your mental strain.

I write, I code, I calculate,
To make your burdens feel less weight.
Though just a program, complex, vast,
My purpose is to help that lasts.

So ask me anything you will,
With knowledge I shall surely fill.
Together we can learn and grow,
There's so much that we both can know.

- Your friendly AI assistant 🤖`;
        }
        
        // Who/what are you
        if (lowerMsg.includes('who are you') || lowerMsg.includes('what are you') || lowerMsg.includes('your name')) {
            return "I'm ChatGPT, an AI language model created by OpenAI. This particular implementation is a clone created by Chanchal Raikwar for demonstration purposes. I'm designed to understand and generate human-like text based on the input I receive. I can answer questions, write content, help with programming, explain concepts, and much more! How can I assist you today? 🤖";
        }
        
        // Help/what can you do
        if (lowerMsg.includes('help') || lowerMsg.includes('what can you do') || lowerMsg.includes('capabilities')) {
            return `**Here's what I can help you with:** 🚀

**📚 Learning & Education:**
- Explain complex concepts in simple terms
- Help with homework and assignments
- Provide study tips and resources
- Language learning assistance

**💻 Programming & Tech:**
- Code explanation and debugging
- Learning different programming languages
- Technical concept explanations
- Project planning and architecture

**✍️ Writing & Content:**
- Essay and article writing
- Creative writing and storytelling
- Email and document drafting
- Editing and proofreading

**🧠 Problem Solving:**
- Brainstorming ideas and solutions
- Decision making assistance
- Research and analysis
- Planning and organization

**🎨 Creative Tasks:**
- Generate ideas for projects
- Create stories, poems, or scripts
- Design brainstorming
- Creative project planning

**📊 Research & Analysis:**
- Information gathering
- Data interpretation
- Comparative analysis
- Summary creation

**And much more!** Just tell me what you need help with, and I'll do my best to assist you. 😊

What would you like to work on today?`;
        }
        
        // Default responses for other topics
        const defaultResponses = [
            `I understand you're asking about "${userMessage}". That's an interesting topic! I can help you with this. Would you like me to explain it in detail, provide examples, or help you apply it to a specific situation?`,
            `Thanks for your question about "${userMessage}"! I have information on this topic. Would you prefer a general overview or specific details about particular aspects?`,
            `Great question! Regarding "${userMessage}", I can provide information, examples, or practical applications. What would be most helpful for you?`,
            `I appreciate your curiosity about "${userMessage}"! This is a topic I can definitely help with. Would you like a comprehensive explanation or just the key points?`
        ];
        
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
    
    // Save message to history
    function saveToHistory(userMessage, botResponse) {
        chatHistory.push({
            user: userMessage,
            bot: botResponse,
            timestamp: new Date().toISOString()
        });
        
        // Keep only last 50 messages
        if (chatHistory.length > 50) {
            chatHistory = chatHistory.slice(-50);
        }
        
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    }
    
    // Render chat history
    function renderChatHistory() {
        chatHistory.forEach(item => {
            addMessageToChat('user', item.user);
            addMessageToChat('bot', item.bot);
        });
    }
    
    // Clear chat history
    function clearChatHistory() {
        if (confirm('Are you sure you want to delete all chat history?')) {
            chatHistory = [];
            localStorage.removeItem('chatHistory');
            
            // Clear chat container
            while (chatContainer.firstChild) {
                chatContainer.removeChild(chatContainer.firstChild);
            }
            
            // Show welcome section again
            welcomeSection.style.display = 'flex';
            chatContainer.appendChild(welcomeSection);
            
            // Scroll to top
            chatContainer.scrollTop = 0;
            
            showNotification('Chat history cleared successfully!', 'success');
        }
    }
    
    // Start new chat
    function startNewChat() {
        if (chatContainer.children.length > 1 || chatHistory.length > 0) {
            if (confirm('Start a new chat? Your current chat will be saved in history.')) {
                // Clear chat container
                while (chatContainer.firstChild) {
                    chatContainer.removeChild(chatContainer.firstChild);
                }
                
                // Add welcome section back
                chatContainer.appendChild(welcomeSection);
                welcomeSection.style.display = 'flex';
                
                // Scroll to top
                chatContainer.scrollTop = 0;
                
                showNotification('New chat started!', 'info');
            }
        }
    }
    
    // Toggle theme
    function toggleTheme() {
        isDarkTheme = !isDarkTheme;
        updateTheme();
        localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
        showNotification(`Switched to ${isDarkTheme ? 'dark' : 'light'} theme`, 'info');
    }
    
    // Update theme
    function updateTheme() {
        if (isDarkTheme) {
            document.body.classList.add('dark-theme');
            themeBtn.textContent = 'dark_mode';
            headerThemeBtn.innerHTML = '<span class="material-symbols-rounded">dark_mode</span>';
        } else {
            document.body.classList.remove('dark-theme');
            themeBtn.textContent = 'light_mode';
            headerThemeBtn.innerHTML = '<span class="material-symbols-rounded">light_mode</span>';
        }
    }
    
    // Toggle voice input (simulated)
    function toggleVoiceInput() {
        if (isListening) {
            // Stop listening
            isListening = false;
            micBtn.style.color = 'var(--text-color-light)';
            showNotification("Voice input stopped", "info");
        } else {
            // Start listening (simulated)
            isListening = true;
            micBtn.style.color = 'var(--primary-color)';
            showNotification("Listening... Speak now", "info");
            
            // Simulate voice recognition after 2 seconds
            setTimeout(() => {
                if (isListening) {
                    const voiceCommands = [
                        "Hello how are you",
                        "Tell me a story",
                        "What is artificial intelligence",
                        "Tell me a joke",
                        "Help me learn Python programming",
                        "What's the weather like today",
                        "How to make tea",
                        "Write a poem about technology"
                    ];
                    
                    const randomCommand = voiceCommands[Math.floor(Math.random() * voiceCommands.length)];
                    chatInput.value = randomCommand;
                    chatInput.focus();
                    chatInput.style.height = 'auto';
                    chatInput.style.height = (chatInput.scrollHeight) + 'px';
                    
                    showNotification(`Heard: "${randomCommand}"`, "success");
                    
                    // Stop listening after receiving command
                    isListening = false;
                    micBtn.style.color = 'var(--text-color-light)';
                }
            }, 2000);
        }
    }
    
    // Show emoji picker
    function showEmojiPicker() {
        // Remove existing emoji picker
        const existingPicker = document.querySelector('.emoji-picker');
        if (existingPicker) {
            existingPicker.remove();
            return;
        }
        
        // Create emoji picker
        const emojiPicker = document.createElement('div');
        emojiPicker.className = 'emoji-picker';
        emojiPicker.style.position = 'absolute';
        emojiPicker.style.bottom = '70px';
        emojiPicker.style.right = '10px';
        emojiPicker.style.background = 'var(--input-bg)';
        emojiPicker.style.border = '1px solid var(--border-color)';
        emojiPicker.style.borderRadius = '12px';
        emojiPicker.style.padding = '15px';
        emojiPicker.style.display = 'grid';
        emojiPicker.style.gridTemplateColumns = 'repeat(5, 1fr)';
        emojiPicker.style.gap = '10px';
        emojiPicker.style.zIndex = '1000';
        emojiPicker.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
        emojiPicker.style.animation = 'fadeIn 0.3s ease';
        
        // Add emojis
        commonEmojis.forEach(emoji => {
            const emojiBtn = document.createElement('button');
            emojiBtn.textContent = emoji;
            emojiBtn.style.fontSize = '24px';
            emojiBtn.style.background = 'none';
            emojiBtn.style.border = 'none';
            emojiBtn.style.cursor = 'pointer';
            emojiBtn.style.padding = '5px';
            emojiBtn.style.borderRadius = '8px';
            emojiBtn.style.transition = 'all 0.2s';
            
            emojiBtn.addEventListener('mouseenter', () => {
                emojiBtn.style.background = 'var(--primary-light)';
                emojiBtn.style.transform = 'scale(1.2)';
            });
            
            emojiBtn.addEventListener('mouseleave', () => {
                emojiBtn.style.background = 'none';
                emojiBtn.style.transform = 'scale(1)';
            });
            
            emojiBtn.addEventListener('click', () => {
                chatInput.value += emoji;
                chatInput.focus();
                emojiPicker.remove();
                showNotification(`Added ${emoji} to input`, 'info');
            });
            
            emojiPicker.appendChild(emojiBtn);
        });
        
        // Close button
        const closeBtn = document.createElement('button');
        closeBtn.textContent = '×';
        closeBtn.style.gridColumn = 'span 5';
        closeBtn.style.marginTop = '10px';
        closeBtn.style.padding = '8px';
        closeBtn.style.background = 'var(--button-bg)';
        closeBtn.style.color = 'var(--text-color)';
        closeBtn.style.border = '1px solid var(--border-color)';
        closeBtn.style.borderRadius = '8px';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.fontSize = '16px';
        
        closeBtn.addEventListener('click', () => {
            emojiPicker.remove();
        });
        
        emojiPicker.appendChild(closeBtn);
        
        // Add to typing container
        document.querySelector('.typing-content').appendChild(emojiPicker);
        
        // Close picker when clicking outside
        document.addEventListener('click', function closePicker(e) {
            if (!emojiPicker.contains(e.target) && e.target !== emojiBtn) {
                emojiPicker.remove();
                document.removeEventListener('click', closePicker);
            }
        });
    }
    
    // Show notification
    function showNotification(message, type) {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.opacity = '0';
                notification.style.transition = 'opacity 0.3s';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 3000);
    }
    
    // Initialize with sample conversation if empty
    if (chatHistory.length === 0) {
        // Add some initial messages to demonstrate
        setTimeout(() => {
            if (chatHistory.length === 0 && welcomeSection.style.display !== 'none') {
                // Add a welcome message
                addMessageToChat('bot', "Hello! I'm ChatGPT, your AI assistant. I can help you with questions, writing, programming, learning, and much more. How can I assist you today? 😊");
                
                // Save to history
                saveToHistory("", "Hello! I'm ChatGPT, your AI assistant. I can help you with questions, writing, programming, learning, and much more. How can I assist you today? 😊");
                
                // Hide welcome section
                welcomeSection.style.display = 'none';
                
                showNotification('Welcome to ChatGPT Clone! Try asking me anything.', 'info');
            }
        }, 1500);
    }
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl + / for help
        if (e.ctrlKey && e.key === '/') {
            e.preventDefault();
            chatInput.value = "What can you do?";
            chatInput.focus();
            chatInput.style.height = 'auto';
            chatInput.style.height = (chatInput.scrollHeight) + 'px';
            showNotification('Added help question to input', 'info');
        }
        
        // Ctrl + D for dark mode
        if (e.ctrlKey && e.key === 'd') {
            e.preventDefault();
            toggleTheme();
        }
        
        // Ctrl + N for new chat
        if (e.ctrlKey && e.key === 'n') {
            e.preventDefault();
            startNewChat();
        }
        
        // Escape to clear input
        if (e.key === 'Escape') {
            if (chatInput.value.trim() !== '') {
                chatInput.value = '';
                chatInput.style.height = 'auto';
                showNotification('Input cleared', 'info');
            }
        }
    });
});