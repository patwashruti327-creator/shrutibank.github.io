document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            // Link already href="login.html" hai
        });
    }
   
    const applyButtons = document.querySelectorAll('.btn-primary');
    applyButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (this.closest('form')) return;
            // Alert hata diya
        });
    });
    
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });
    
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = footerYear.innerHTML.replace('2025', currentYear);
    }
});

function calculateFD() {
    const amount = parseFloat(document.getElementById('amount')?.value) || 100000;
    const tenor = parseFloat(document.getElementById('tenor')?.value) || 12;
    const rate = 6.5;
    
    const interest = (amount * rate * tenor) / (12 * 100);
    const maturity = amount + interest;
    
    const maturityEl = document.getElementById('maturity');
    const interestEl = document.getElementById('interest');
    
    if (maturityEl && interestEl) {
        maturityEl.textContent = '₹' + Math.round(maturity).toLocaleString('en-IN');
        interestEl.textContent = '₹' + Math.round(interest).toLocaleString('en-IN');
    }
}

function toggleChat() {
    const chat = document.getElementById('chatWindow');
    const toggle = document.querySelector('.chat-toggle');
    if (chat) {
        if (chat.style.display === 'block') {
            chat.style.display = 'none';
            if (toggle) toggle.style.display = 'flex';
        } else {
            chat.style.display = 'block';
            if (toggle) toggle.style.display = 'none';
        }
    }
}

function openChat() {
    const chat = document.getElementById('chatWindow');
    const toggle = document.querySelector('.chat-toggle');
    if (chat) {
        chat.style.display = 'block';
        if (toggle) toggle.style.display = 'none';
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const messages = document.getElementById('chatMessages');
    if (input && messages) {
        const message = input.value.trim();
        if (message) {
            messages.innerHTML += `<div style="background: var(--accent); color: white; padding: 0.5rem; border-radius: 8px; margin-bottom: 0.5rem; text-align: right;">${message}</div>`;
            setTimeout(() => {
                messages.innerHTML += `<div style="background: #f0f7ff; padding: 0.5rem; border-radius: 8px; margin-bottom: 0.5rem;">Thank you for your message. A support agent will respond shortly.</div>`;
                messages.scrollTop = messages.scrollHeight;
            }, 1000);
            input.value = '';
        }
    }
}

function runSecurityCheck() {
    // Alert hata diya
    console.log('Security check running...');
}