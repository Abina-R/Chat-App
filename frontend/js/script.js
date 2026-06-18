const AUTH_EMAIL = 'demo@chattiee.com';
const AUTH_PASSWORD = '123456';
const AUTO_REPLY_TEXT = 'That sounds great! I’ll review it and get back to you shortly.';
let currentChat = null;
let typingTimeout = null;

// Initialize page interactions for login, register, and chat.
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    initializeChat();
});

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const loginForm = document.getElementById('loginForm');

    const result = loginUser(email, password);
    if (result.success) {
        showFormMessage('success', result.message, loginForm);
        setTimeout(() => {
            window.location.href = 'chat.html';
        }, 900);
        return;
    }

    showFormMessage('error', result.message, loginForm);
}

function loginUser(email, password) {
    if (!email) {
        return { success: false, message: 'Please enter your email or phone number.' };
    }

    if (!password) {
        return { success: false, message: 'Please enter your password.' };
    }

    if (email !== AUTH_EMAIL || password !== AUTH_PASSWORD) {
        return { success: false, message: 'Invalid login details. Try demo@chattiee.com / 123456.' };
    }

    return { success: true, message: 'Welcome back! Redirecting to your chat...' };
}

function handleRegister(event) {
    event.preventDefault();
    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const registerForm = document.getElementById('registerForm');

    const result = registerUser({ fullname, email, password, confirmPassword });
    if (result.success) {
        showFormMessage('success', result.message, registerForm);
        setTimeout(() => {
            registerForm.reset();
            window.location.href = 'index.html';
        }, 1200);
        return;
    }

    showFormMessage('error', result.message, registerForm);
}

function registerUser({ fullname, email, password, confirmPassword }) {
    if (!fullname) {
        return { success: false, message: 'Please enter your full name.' };
    }

    if (!email) {
        return { success: false, message: 'Please enter your email or phone number.' };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$|^\d{10,}$/;
    if (!emailRegex.test(email)) {
        return { success: false, message: 'Please enter a valid email address or phone number.' };
    }

    if (!password) {
        return { success: false, message: 'Please enter a password.' };
    }

    if (password.length < 6) {ī
        return { success: false, message: 'Password must be at least 6 characters.' };
    }

    if (password !== confirmPassword) {
        return { success: false, message: 'Passwords do not match.' };
    }

    return { success: true, message: 'Account created successfully! Redirecting to sign in...' };
}

function showFormMessage(type, message, form) {
    if (!form) {
        alert(message);
        return;
    }

    const card = form.closest('.login-card');
    if (!card) {
        alert(message);
        return;
    }

    let messageBox = card.querySelector('.form-message');
    if (!messageBox) {
        messageBox = document.createElement('div');
        messageBox.className = 'form-message';
        card.insertBefore(messageBox, form);
    }

    messageBox.textContent = message;
    messageBox.className = `form-message ${type}`;
    messageBox.classList.remove('hidden');
}

function clearFormMessage(form) {
    if (!form) return;
    const card = form.closest('.login-card');
    const messageBox = card && card.querySelector('.form-message');
    if (messageBox) {
        messageBox.classList.add('hidden');
    }
}

const chatData = [
    {
        id: 1,
        name: 'John Doe',
        avatar: 'JD',
        status: 'Online',
        role: 'Product Designer',
        about: 'Always building clean, modern experiences for teams and communities.',
        unread: 2,
        lastMessage: 'Can you review the design by today?',
        time: '10:30 AM',
        media: ['Image', 'Design', 'Link'],
        messages: [
            { date: 'Today', text: 'Hi there! How are you feeling about the new project?', sender: 'received', time: '10:15 AM' },
            { date: 'Today', text: 'I made some updates to the dashboard layout.', sender: 'sent', time: '10:22 AM' },
            { date: 'Today', text: 'Can you review the design by today?', sender: 'received', time: '10:30 AM' }
        ]
    },
    {
        id: 2,
        name: 'Sarah Smith',
        avatar: 'SS',
        status: 'Active 2m ago',
        role: 'Marketing Lead',
        about: 'Planning the next release and managing creative campaigns.',
        unread: 4,
        lastMessage: 'Yes, I will be there.',
        time: '9:15 AM',
        media: ['Video', 'PDF'],
        messages: [
            { date: 'Today', text: 'Are you coming to the meeting?', sender: 'received', time: '9:10 AM' },
            { date: 'Today', text: 'Yes, I will be there.', sender: 'sent', time: '9:12 AM' },
            { date: 'Today', text: 'Great, see you soon!', sender: 'received', time: '9:15 AM' }
        ]
    },
    {
        id: 3,
        name: 'Mike Johnson',
        avatar: 'MJ',
        status: 'Offline',
        role: 'Full Stack Developer',
        about: 'Brings code and UX together to ship customer-friendly products.',
        unread: 1,
        lastMessage: 'Thanks for the help!',
        time: 'Yesterday',
        media: ['Doc', 'Design'],
        messages: [
            { date: 'Yesterday', text: 'Can you help me with the project?', sender: 'received', time: '4:05 PM' },
            { date: 'Yesterday', text: 'Sure, I can help.', sender: 'sent', time: '4:08 PM' },
            { date: 'Yesterday', text: 'Thanks for the help!', sender: 'received', time: '4:15 PM' }
        ]
    },
    {
        id: 4,
        name: 'Emma Wilson',
        avatar: 'EW',
        status: 'Online',
        role: 'UX Researcher',
        about: 'Collects insights to make interfaces intuitive and accessible.',
        unread: 0,
        lastMessage: 'That sounds great!',
        time: '8:45 AM',
        media: ['Photo', 'Note'],
        messages: [
            { date: 'Today', text: 'Let’s grab coffee later.', sender: 'received', time: '8:40 AM' },
            { date: 'Today', text: 'That sounds great!', sender: 'received', time: '8:45 AM' }
        ]
    }
];

function initializeChat() {
    const chatWrapper = document.querySelector('.chat-wrapper');
    if (!chatWrapper) {
        return;
    }

    const sendBtn = document.querySelector('.send-btn');
    const messageInput = document.querySelector('.message-input');
    const searchBox = document.querySelector('.search-box');

    if (sendBtn && messageInput) {
        sendBtn.addEventListener('click', sendMessage);
        messageInput.addEventListener('keypress', event => {
            if (event.key === 'Enter') {
                event.preventDefault();
                sendMessage();
            }
        });
    }

    if (searchBox) {
        searchBox.addEventListener('input', event => {
            loadChats(event.target.value);
        });
    }

    loadChats();
    if (chatData.length) {
        selectChat(chatData[0].id);
    } else {
        displayEmptyChatState(true);
    }
}

function loadChats(filter = '') {
    renderChatList(filter);
}

function loadMessages() {
    renderChatMessages();
    renderProfilePanel();
}

function renderChatList(filter = '') {
    const chatList = document.querySelector('.chat-list');
    if (!chatList) return;

    const normalizedFilter = filter.trim().toLowerCase();
    chatList.innerHTML = '';

    const filteredChats = chatData.filter(chat => {
        if (!normalizedFilter) return true;
        return chat.name.toLowerCase().includes(normalizedFilter);
    });

    if (filteredChats.length === 0) {
        chatList.innerHTML = '<div class="no-results">No chats found. Try another name.</div>';
        return;
    }

    filteredChats.forEach(chat => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'chat-item';
        if (currentChat && currentChat.id === chat.id) {
            button.classList.add('active');
        }

        button.dataset.chatId = chat.id;
        button.innerHTML = `
            <div class="chat-avatar">${escapeHtml(chat.avatar)}</div>
            <div class="chat-info">
                <div class="chat-header">
                    <span class="chat-name">${escapeHtml(chat.name)}</span>
                    <span class="chat-time">${escapeHtml(chat.time)}</span>
                </div>
                <div class="chat-message">${escapeHtml(chat.lastMessage)}</div>
            </div>
            ${chat.unread > 0 ? `<span class="unread-badge">${chat.unread}</span>` : ''}
        `;
        button.addEventListener('click', () => selectChat(chat.id));
        chatList.appendChild(button);
    });
}

function selectChat(chatId) {
    currentChat = chatData.find(chat => chat.id === chatId);
    if (!currentChat) {
        displayEmptyChatState(true);
        return;
    }

    currentChat.unread = 0;
    loadMessages();
    loadChats(getSearchTerm());
}

function renderChatMessages() {
    const messagesContainer = document.querySelector('.messages-container');
    const emptyState = document.querySelector('.empty-chat-state');
    const typingIndicator = document.querySelector('.typing-indicator');

    if (!messagesContainer || !currentChat) {
        displayEmptyChatState(true);
        return;
    }

    displayEmptyChatState(false);
    messagesContainer.innerHTML = '';
    let previousDate = '';

    if (currentChat.messages.length === 0) {
        messagesContainer.innerHTML = '<div class="no-results">No messages yet. Send the first message to start the conversation.</div>';
        return;
    }

    currentChat.messages.forEach(message => {
        if (message.date !== previousDate) {
            previousDate = message.date;
            const divider = document.createElement('div');
            divider.className = 'date-separator';
            divider.textContent = message.date;
            messagesContainer.appendChild(divider);
        }

        const row = document.createElement('div');
        row.className = `message-row ${message.sender}`;
        row.innerHTML = `
            <div class="message-bubble">
                <div class="message-text">${escapeHtml(message.text)}</div>
                <div class="message-time">${escapeHtml(message.time)}</div>
            </div>
        `;
        messagesContainer.appendChild(row);
    });

    if (typingIndicator) {
        typingIndicator.classList.add('hidden');
    }

    scrollToLatest();
}

function renderProfilePanel() {
    const profileName = document.querySelector('.profile-name');
    const profileRole = document.querySelector('.profile-role');
    const profileStatusText = document.querySelector('.profile-status-text');
    const aboutText = document.querySelector('.about-text');
    const mediaGrid = document.querySelector('.media-grid');
    const headerName = document.querySelector('.header-text h3');
    const headerStatus = document.querySelector('.header-text .header-status');
    const headerAvatar = document.querySelector('.header-avatar');
    const profileAvatar = document.querySelector('.profile-avatar');

    if (!currentChat) return;

    if (headerName) headerName.textContent = currentChat.name;
    if (headerStatus) headerStatus.textContent = currentChat.status;
    if (headerAvatar) headerAvatar.textContent = currentChat.avatar;

    if (profileName) profileName.textContent = currentChat.name;
    if (profileRole) profileRole.textContent = currentChat.role;
    if (profileStatusText) profileStatusText.textContent = currentChat.status;
    if (aboutText) aboutText.textContent = currentChat.about;

    if (profileAvatar) profileAvatar.textContent = currentChat.avatar;

    if (mediaGrid) {
        mediaGrid.innerHTML = '';
        currentChat.media.forEach(item => {
            const tile = document.createElement('div');
            tile.className = 'media-item';
            tile.textContent = item;
            mediaGrid.appendChild(tile);
        });
    }
}

function sendMessage() {
    const messageInput = document.querySelector('.message-input');
    if (!messageInput || !currentChat) return;

    const text = messageInput.value.trim();
    if (!text) {
        return;
    }

    const now = getCurrentTime();
    const todayLabel = getCurrentDateLabel();
    currentChat.messages.push({ date: todayLabel, text, sender: 'sent', time: now });
    currentChat.lastMessage = text;
    currentChat.time = now;
    currentChat.unread = 0;

    messageInput.value = '';
    loadMessages();
    loadChats(getSearchTerm());
    showTypingIndicator(true);

    if (typingTimeout) {
        clearTimeout(typingTimeout);
    }

    typingTimeout = setTimeout(() => {
        const replyTime = getCurrentTime();
        currentChat.messages.push({ date: getCurrentDateLabel(), text: AUTO_REPLY_TEXT, sender: 'received', time: replyTime });
        currentChat.lastMessage = AUTO_REPLY_TEXT;
        currentChat.time = replyTime;
        loadMessages();
        loadChats(getSearchTerm());
    }, 1100);
}

function showTypingIndicator(show) {
    const typingIndicator = document.querySelector('.typing-indicator');
    if (!typingIndicator) return;
    if (show) {
        typingIndicator.classList.remove('hidden');
    } else {
        typingIndicator.classList.add('hidden');
    }
}

function scrollToLatest() {
    const messagesContainer = document.querySelector('.messages-container');
    if (!messagesContainer) return;
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function filterChats() {
    loadChats(getSearchTerm());
}

function getSearchTerm() {
    const searchBox = document.querySelector('.search-box');
    return searchBox ? searchBox.value.trim().toLowerCase() : '';
}

function getCurrentTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const suffix = hours >= 12 ? 'PM' : 'AM';
    const hour12 = ((hours + 11) % 12) + 1;
    return `${hour12}:${minutes} ${suffix}`;
}

function getCurrentDateLabel() {
    const now = new Date();
    const diff = (new Date().setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 86400000;
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    return now.toLocaleDateString();
}

function displayEmptyChatState(show) {
    const emptyState = document.querySelector('.empty-chat-state');
    const messagesContainer = document.querySelector('.messages-container');
    if (!emptyState || !messagesContainer) return;
    if (show) {
        emptyState.classList.remove('hidden');
        messagesContainer.classList.add('hidden');
    } else {
        emptyState.classList.add('hidden');
        messagesContainer.classList.remove('hidden');
    }
}

function escapeHtml(text) {
    const element = document.createElement('div');
    element.textContent = text;
    return element.innerHTML;
}

function logoutUser() {
    if (confirm('Do you want to logout from Chattiee?')) {
        window.location.href = 'index.html';
    }
}
