document.addEventListener('DOMContentLoaded', () => {
    // ── Mobile menu toggle ──
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileBtn.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileBtn.classList.remove('active');
            });
        });
    }

    // ── Highlight current nav link ──
    const currentPath = window.location.pathname;
    const navAnchors = document.querySelectorAll('.nav-links a:not(.btn-nav):not(.admin-link)');
    navAnchors.forEach(a => {
        if (a.getAttribute('href') === currentPath) {
            a.classList.add('active');
        }
    });

    // ── Tab Switching (Solutions page) ──
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;

            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const panel = document.getElementById(target);
            if (panel) panel.classList.add('active');
        });
    });

    // ── Chatbot functionality ──
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chatbot-messages');

    if (chatbotToggle && chatbotWindow && chatbotClose) {
        chatbotToggle.addEventListener('click', () => {
            chatbotWindow.classList.toggle('hidden');
        });

        chatbotClose.addEventListener('click', () => {
            chatbotWindow.classList.add('hidden');
        });
    }

    const appendMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const handleSend = async () => {
        const text = chatInput.value.trim();
        if (text) {
            appendMessage(text, 'user');
            chatInput.value = '';

            // show a typing indicator
            const typingDiv = document.createElement('div');
            typingDiv.classList.add('bot-message');
            typingDiv.textContent = 'Typing...';
            typingDiv.id = 'typing-indicator';
            chatMessages.appendChild(typingDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;

            try {
                const response = await fetch('/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message: text })
                });
                const data = await response.json();
                
                // remove typing indicator
                const indicator = document.getElementById('typing-indicator');
                if (indicator) indicator.remove();

                appendMessage(data.response || "Sorry, no response.", 'bot');
            } catch (error) {
                console.error("Chat error:", error);
                const indicator = document.getElementById('typing-indicator');
                if (indicator) indicator.remove();
                appendMessage("Sorry, I'm having trouble connecting to the server.", 'bot');
            }
        }
    };

    if (chatSend && chatInput) {
        chatSend.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }

    // ── Scroll-triggered fade-in animations ──
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Animate cards and sections on scroll
    const animateElements = document.querySelectorAll(
        '.service-card, .glass-card, .testimonial-card, .article-card, .event-card, .case-list-item, .stat-card, .section-header, .fade-up'
    );

    animateElements.forEach((el, i) => {
        el.classList.add('fade-up');
        // Add subtle staggering delay via inline transition-delay
        el.style.transitionDelay = `${(i % 6) * 0.1}s`;
        fadeObserver.observe(el);
    });

    // ── Blog Category Filtering ──
    const topicTags = document.querySelectorAll('.topic-tag');
    const articleCards = document.querySelectorAll('.article-card-link');

    if (topicTags.length > 0 && articleCards.length > 0) {
        topicTags.forEach(tag => {
            tag.addEventListener('click', () => {
                const isActive = tag.classList.contains('active');
                const category = tag.textContent.trim();

                // Reset all tags
                topicTags.forEach(t => t.classList.remove('active'));

                if (isActive) {
                    // Deselect, show all
                    articleCards.forEach(card => {
                        card.classList.remove('hidden');
                        // re-trigger fade up
                        card.classList.remove('is-visible');
                        setTimeout(() => card.classList.add('is-visible'), 50);
                    });
                } else {
                    // Select this tag, filter articles
                    tag.classList.add('active');
                    articleCards.forEach(card => {
                        if (card.dataset.category === category) {
                            card.classList.remove('hidden');
                            // re-trigger fade up
                            card.classList.remove('is-visible');
                            setTimeout(() => card.classList.add('is-visible'), 50);
                        } else {
                            card.classList.add('hidden');
                        }
                    });
                }
            });
        });
    }
});
