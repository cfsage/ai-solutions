document.addEventListener('DOMContentLoaded', () => {

  // ═══════════════════════════════════════
  // INTERSECTION OBSERVER — SCROLL ANIMATIONS
  // ═══════════════════════════════════════
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-up').forEach((el) => {
    observer.observe(el);
  });

  // ═══════════════════════════════════════
  // NAVBAR SCROLL SHADOW
  // ═══════════════════════════════════════
  const navbarWrap = document.getElementById('navbarWrap');
  if (navbarWrap) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        navbarWrap.classList.add('scrolled');
      } else {
        navbarWrap.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ═══════════════════════════════════════
  // HAMBURGER MENU
  // ═══════════════════════════════════════
  const hamburger = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');
  const mobileOverlay = document.getElementById('mobileOverlay');

  function toggleMobileMenu() {
    if (!hamburger || !navLinks) return;
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    if (mobileOverlay) mobileOverlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleMobileMenu);
  }
  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', toggleMobileMenu);
  }

  // Close menu on link click
  if (navLinks) {
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
          toggleMobileMenu();
        }
      });
    });
  }

  // ═══════════════════════════════════════
  // CHATBOT LOGIC
  // ═══════════════════════════════════════
  const chatToggle = document.getElementById('chatToggle');
  const chatPanel = document.getElementById('chatPanel');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');
  const chatBody = document.getElementById('chatBody');

  if (chatToggle && chatPanel) {
    chatToggle.addEventListener('click', () => {
      chatPanel.classList.toggle('active');
      if (chatPanel.classList.contains('active') && chatInput) {
        chatInput.focus();
      }
    });
  }

  const addMessage = (text, isUser = false) => {
    if (!chatBody) return;
    const msg = document.createElement('div');
    msg.className = `chat-msg ${isUser ? 'user' : 'bot'}`;
    msg.textContent = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
  };

  const showTyping = () => {
    if (!chatBody) return null;
    const typingMsg = document.createElement('div');
    typingMsg.className = 'chat-msg bot';
    typingMsg.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
    chatBody.appendChild(typingMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
    return typingMsg;
  };

  const sendMessage = () => {
    if (!chatInput) return;
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, true);
    chatInput.value = '';

    const typingEl = showTyping();

    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    })
    .then(res => res.json())
    .then(data => {
      if (typingEl && chatBody) chatBody.removeChild(typingEl);
      addMessage(data.reply, false);
    })
    .catch(() => {
      if (typingEl && chatBody) chatBody.removeChild(typingEl);
      addMessage("Connection error. Please try again.", false);
    });
  };

  if (chatSend && chatInput) {
    chatSend.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }

  // ═══════════════════════════════════════
  // MODAL LOGIC (Admin Dashboard)
  // ═══════════════════════════════════════
  const modalOverlay = document.getElementById('modalOverlay');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  window.openModal = function(name, email, company, country, jobTitle, message, timestamp) {
    if (!modalOverlay || !modalBody) return;
    
    modalBody.innerHTML = `
      <div style="position: relative;">
        <h3 style="font-size: 22px; margin-bottom: 24px;">Inquiry Details</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
          <div>
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-muted); margin-bottom: 4px;">Name</div>
            <div style="font-weight: 600;">${name}</div>
          </div>
          <div>
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-muted); margin-bottom: 4px;">Email</div>
            <div style="font-weight: 600;"><a href="mailto:${email}" style="color: var(--primary);">${email}</a></div>
          </div>
          <div>
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-muted); margin-bottom: 4px;">Company</div>
            <div style="font-weight: 500;">${company || 'N/A'}</div>
          </div>
          <div>
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-muted); margin-bottom: 4px;">Country</div>
            <div style="font-weight: 500;">${country || 'N/A'}</div>
          </div>
          <div>
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-muted); margin-bottom: 4px;">Job Title</div>
            <div style="font-weight: 500;">${jobTitle || 'N/A'}</div>
          </div>
          <div>
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-muted); margin-bottom: 4px;">Date</div>
            <div style="font-weight: 500;">${timestamp}</div>
          </div>
        </div>
        <div>
          <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-muted); margin-bottom: 8px;">Message</div>
          <div style="background: var(--bg-surface); border: 1px solid var(--border-light); border-radius: var(--radius-sm); padding: 16px; font-size: 14px; line-height: 1.7;">${message}</div>
        </div>
      </div>
    `;
    
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeModal = function() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (modalClose) {
    modalClose.addEventListener('click', window.closeModal);
  }
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) window.closeModal();
    });
  }

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modalOverlay && modalOverlay.classList.contains('active')) {
        window.closeModal();
      }
      if (chatPanel && chatPanel.classList.contains('active')) {
        chatPanel.classList.remove('active');
      }
    }
  });

  // ═══════════════════════════════════════
  // FORM VALIDATION VISUAL FEEDBACK
  // ═══════════════════════════════════════
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      const requiredFields = this.querySelectorAll('[required]');
      let valid = true;
      
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = 'var(--danger)';
          field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
        } else {
          field.style.borderColor = '';
          field.style.boxShadow = '';
        }
      });

      if (!valid) {
        e.preventDefault();
      }
    });
  }

  // ═══════════════════════════════════════
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ═══════════════════════════════════════
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
