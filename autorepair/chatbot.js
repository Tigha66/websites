// ===== Chatbot Logic =====

class PlumbingChatbot {
    constructor() {
        this.messagesContainer = document.getElementById('chatbotMessages');
        this.input = document.getElementById('chatbotInput');
        this.sendBtn = document.getElementById('chatbotSend');
        this.toggleBtn = document.getElementById('chatbotToggle');
        this.closeBtn = document.getElementById('chatbotClose');
        this.window = document.getElementById('chatbotWindow');
        
        this.isOpen = false;
        
        this.init();
    }

    init() {
        this.toggleBtn.addEventListener('click', () => this.toggle());
        this.closeBtn.addEventListener('click', () => this.close());
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // Quick option buttons
        document.querySelectorAll('.quick-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const option = e.target.dataset.option;
                this.handleQuickOption(option);
            });
        });
    }

    toggle() {
        this.isOpen = !this.isOpen;
        this.window.classList.toggle('active', this.isOpen);
        this.toggleBtn.querySelector('.chatbot-badge').style.display = this.isOpen ? 'none' : 'flex';
        
        if (this.isOpen) {
            this.input.focus();
        }
    }

    close() {
        this.isOpen = false;
        this.window.classList.remove('active');
        this.toggleBtn.querySelector('.chatbot-badge').style.display = 'flex';
    }

    sendMessage() {
        const text = this.input.value.trim();
        if (!text) return;

        this.addMessage(text, 'user');
        this.input.value = '';

        // Simulate bot response delay
        setTimeout(() => {
            this.respond(text);
        }, 600);
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.innerHTML = `
            <div class="message-content">${text}</div>
        `;
        this.messagesContainer.appendChild(messageDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    handleQuickOption(option) {
        const options = {
            emergency: 'I need emergency plumbing service!',
            quote: 'I\'d like to get a quote',
            services: 'What services do you offer?',
            hours: 'What are your business hours?',
            contact: 'How can I contact you?',
            human: 'I want to talk to a human'
        };

        const message = options[option] || option;
        this.addMessage(message, 'user');
        
        setTimeout(() => {
            this.respond(message, option);
        }, 600);
    }

    respond(userMessage, quickOption = null) {
        const message = userMessage.toLowerCase();
        let response = '';

        // Emergency
        if (message.includes('emergency') || quickOption === 'emergency') {
            response = `
                🚨 <strong>Emergency Service Available 24/7!</strong><br><br>
                For immediate assistance, please call us at:<br>
                <strong style="font-size: 1.3rem; color: #0066cc;">📞 (555) 123-4567</strong><br><br>
                Our emergency team typically arrives within 30-60 minutes.<br><br>
                <em>Common emergencies we handle:</em>
                <ul>
                    <li>Burst pipes</li>
                    <li>Severe leaks</li>
                    <li>Overflowing toilets</li>
                    <li>Water heater failures</li>
                    <li>Sewer backups</li>
                </ul>
                <br>
                Would you like me to schedule a callback?
            `;
        }
        // Quote
        else if (message.includes('quote') || message.includes('price') || message.includes('cost') || quickOption === 'quote') {
            response = `
                💰 <strong>Get a Free Quote!</strong><br><br>
                We offer free, no-obligation estimates for all services.<br><br>
                <strong>Options:</strong>
                <ol>
                    <li>📞 Call us: (555) 123-4567</li>
                    <li>📧 Email: info@proflowplumbing.com</li>
                    <li>📝 Fill out our contact form below</li>
                </ol>
                <br>
                <em>Most common service ranges:</em>
                <ul>
                    <li>Drain cleaning: $150-$400</li>
                    <li>Leak repair: $200-$600</li>
                    <li>Water heater install: $800-$2500</li>
                    <li>Pipe repiping: $2000-$15000</li>
                </ul>
                <br>
                <em>*Prices vary based on complexity. Contact us for accurate pricing!</em>
            `;
        }
        // Services
        else if (message.includes('service') || quickOption === 'services') {
            response = `
                🔧 <strong>Our Services:</strong><br><br>
                <ul>
                    <li>🚨 <strong>Emergency Repairs</strong> - 24/7 availability</li>
                    <li>🚿 <strong>Drain Cleaning</strong> - Clogs, hydro jetting</li>
                    <li>🔧 <strong>Pipe Installation</strong> - Copper, PEX, PVC</li>
                    <li>💧 <strong>Leak Detection</strong> - Advanced technology</li>
                    <li>🔥 <strong>Water Heaters</strong> - Tank & tankless</li>
                    <li>🏠 <strong>Commercial Plumbing</strong> - All business types</li>
                </ul>
                <br>
                We also offer:
                <ul>
                    <li>Sewer line repair</li>
                    <li>Garbage disposal installation</li>
                    <li>Faucet & fixture repair</li>
                    <li>Water filtration systems</li>
                    <li>Sump pump installation</li>
                </ul>
                <br>
                Which service are you interested in?
            `;
        }
        // Hours
        else if (message.includes('hour') || message.includes('open') || message.includes('time') || quickOption === 'hours') {
            response = `
                ⏰ <strong>Business Hours:</strong><br><br>
                <ul>
                    <li>📅 <strong>Monday - Friday:</strong> 7:00 AM - 7:00 PM</li>
                    <li>📅 <strong>Saturday:</strong> 8:00 AM - 5:00 PM</li>
                    <li>📅 <strong>Sunday:</strong> Emergency Service Only</li>
                </ul>
                <br>
                🚨 <strong>24/7 Emergency Service</strong> available every day!<br><br>
                For emergencies, call anytime: <strong>(555) 123-4567</strong>
            `;
        }
        // Contact
        else if (message.includes('contact') || message.includes('phone') || message.includes('email') || quickOption === 'contact') {
            response = `
                📞 <strong>Contact Information:</strong><br><br>
                <ul>
                    <li>📱 <strong>Phone:</strong> (555) 123-4567</li>
                    <li>📧 <strong>Email:</strong> info@proflowplumbing.com</li>
                    <li>📍 <strong>Address:</strong> 123 Main Street, Anytown, ST 12345</li>
                </ul>
                <br>
                <strong>Service Area:</strong><br>
                We serve Anytown and surrounding areas within 50 miles.<br><br>
                <em>Best way to reach us:</em>
                <ul>
                    <li>🚨 Emergency: Call immediately</li>
                    <li>📋 Quotes: Call or use contact form</li>
                    <li>❓ Questions: Email or chat here</li>
                </ul>
            `;
        }
        // Human
        else if (message.includes('human') || message.includes('person') || message.includes('real') || quickOption === 'human') {
            response = `
                👤 <strong>Connect with Our Team:</strong><br><br>
                I'd be happy to connect you with a real person!<br><br>
                <strong>Best options:</strong>
                <ol>
                    <li>📞 <strong>Call us:</strong> (555) 123-4567<br>
                    <em>Fastest way to reach us!</em></li>
                    <li>📧 <strong>Email:</strong> info@proflowplumbing.com<br>
                    <em>We respond within 2 hours during business hours</em></li>
                    <li>📝 <strong>Contact Form:</strong> Scroll down and fill out the form<br>
                    <em>We'll get back to you within 24 hours</em></li>
                </ol>
                <br>
                Our friendly team is ready to help! 😊
            `;
        }
        // Appointment/Schedule
        else if (message.includes('appoint') || message.includes('schedule') || message.includes('book')) {
            response = `
                📅 <strong>Schedule an Appointment:</strong><br><br>
                Great! Let's get you scheduled.<br><br>
                <strong>Options:</strong>
                <ol>
                    <li>📞 Call us: (555) 123-4567<br>
                    <em>Same-day appointments often available!</em></li>
                    <li>📝 Use the contact form below<br>
                    <em>Include your preferred date/time</em></li>
                </ol>
                <br>
                <em>What to expect:</em>
                <ul>
                    <li>✓ We'll confirm your appointment</li>
                    <li>✓ Licensed plumber arrives on time</li>
                    <li>✓ Upfront pricing before work begins</li>
                    <li>✓ Quality workmanship guaranteed</li>
                </ul>
            `;
        }
        // Location/Where
        else if (message.includes('where') || message.includes('location') || message.includes('area')) {
            response = `
                📍 <strong>Our Location:</strong><br><br>
                <strong>Address:</strong><br>
                123 Main Street<br>
                Anytown, ST 12345<br><br>
                <strong>Service Area:</strong><br>
                We proudly serve Anytown and all surrounding areas within a 50-mile radius, including:<br><br>
                <ul>
                    <li>✓ Downtown Anytown</li>
                    <li>✓ Westside neighborhoods</li>
                    <li>✓ Eastern suburbs</li>
                    <li>✓ Northern county areas</li>
                    <li>✓ Southern metro region</li>
                </ul>
                <br>
                Not sure if we serve your area? Call us at (555) 123-4567!
            `;
        }
        // Thank you
        else if (message.includes('thank') || message.includes('thanks')) {
            response = `
                You're welcome! 😊<br><br>
                Is there anything else I can help you with?<br><br>
                <em>Remember:</em><br>
                📞 (555) 123-4567 for immediate assistance<br>
                💬 Or keep chatting with me!
            `;
        }
        // Hello/Hi
        else if (message.includes('hi') || message.includes('hello') || message.includes('hey')) {
            response = `
                Hello! 👋 Welcome to ProFlow Plumbing!<br><br>
                How can I help you today?<br><br>
                <em>Popular topics:</em>
                <ul>
                    <li>🚨 Emergency service</li>
                    <li>💰 Get a quote</li>
                    <li>📅 Schedule appointment</li>
                    <li>❓ Service questions</li>
                </ul>
            `;
        }
        // Default
        else {
            response = `
                Thanks for your message! 😊<br><br>
                I'm here to help with plumbing-related questions. Here's what I can assist with:<br><br>
                <ul>
                    <li>🚨 Emergency service info</li>
                    <li>💰 Pricing and quotes</li>
                    <li>🔧 Our services</li>
                    <li>⏰ Business hours</li>
                    <li>📞 Contact information</li>
                    <li>📅 Scheduling appointments</li>
                </ul>
                <br>
                For immediate assistance, call <strong>(555) 123-4567</strong><br><br>
                Or try one of the quick options below!
            `;
        }

        this.addMessage(response, 'bot');
    }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new PlumbingChatbot();
});
