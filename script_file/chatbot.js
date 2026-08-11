// Encapsulate to avoid global namespace pollution
(function () {
    // Theme Logic - Apply immediately to prevent flash
    function applyTheme() {
        const storedTheme = localStorage.getItem('theme');
        const themeIcon = document.querySelector('.theme-toggler i');
        if (storedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            if (themeIcon) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
        } else {
            document.body.classList.remove('dark-mode');
            if (themeIcon) {
                themeIcon.classList.add('fa-moon');
                themeIcon.classList.remove('fa-sun');
            }
        }
    }

    function initChatbot() {
        // Prevent duplicate initialization
        if (document.getElementById('chatbot-ui-container')) return;

        // 1. Inject Styles (Chatbot + Theme Toggle + Fixes)
        const style = document.createElement('style');
        style.innerHTML = `
            /* --- CHATBOT TOGGLE --- */
            .chatbot-toggler {
                position: fixed;
                bottom: 30px;
                right: 30px;
                outline: none;
                border: none;
                height: 55px;
                width: 55px;
                display: flex;
                cursor: pointer;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                background: #ff6b35;
                transition: transform 0.3s ease, background 0.3s, box-shadow 0.3s;
                box-shadow: 0 4px 15px rgba(255, 107, 53, 0.4);
                z-index: 10002;
            }
            .chatbot-toggler:hover {
                transform: scale(1.1) rotate(10deg);
                background: #ff8c5a;
                box-shadow: 0 6px 20px rgba(255, 107, 53, 0.6);
            }
            .chatbot-toggler i {
                color: #fff;
                font-size: 1.6rem;
            }

            /* --- THEME TOGGLE --- */
            .theme-toggler {
                position: fixed;
                bottom: 100px;
                right: 30px;
                width: 55px;
                height: 55px;
                background: #fff;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                transition: transform 0.3s ease, background 0.3s;
                z-index: 10002;
                border: none;
            }
            .theme-toggler:hover {
                transform: translateY(-3px);
                background: #f8f9fa;
            }
            .theme-toggler i {
                font-size: 1.5rem;
                color: #333;
                transition: transform 0.5s ease;
            }
            .theme-toggler:hover i {
                transform: rotate(45deg);
            }

            /* --- SCROLL TO TOP OVERRIDE --- */
            .scroll-to-top {
                bottom: 170px !important;
                right: 30px !important;
                width: 55px !important;
                height: 55px !important;
                z-index: 10002 !important;
                box-shadow: 0 4px 15px rgba(0, 33, 69, 0.4) !important;
                display: flex !important;
            }

            /* --- CHATBOT WINDOW --- */
            .chatbot-window {
                position: fixed;
                right: 100px;
                bottom: 30px;
                width: 360px;
                background: #fff;
                border-radius: 15px;
                overflow: hidden;
                opacity: 0;
                pointer-events: none;
                transform: scale(0.8) translateY(20px);
                transform-origin: bottom right;
                box-shadow: 0 20px 40px rgba(0,0,0,0.2);
                transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                z-index: 10001;
            }
            body.show-chatbot .chatbot-window {
                opacity: 1;
                pointer-events: auto;
                transform: scale(1) translateY(0);
            }
            .chatbot-header {
                background: linear-gradient(135deg, #002145 0%, #003366 100%);
                padding: 18px 20px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            .chatbot-header h2 {
                color: #fff;
                font-size: 1.2rem;
                margin: 0;
                display: flex;
                align-items: center;
                gap: 12px;
                font-family: 'Poppins', sans-serif;
            }
            .chatbot-header i.close-btn {
                color: #fff;
                cursor: pointer;
                font-size: 1.4rem;
                transition: transform 0.2s;
            }
            .chatbot-header i.close-btn:hover {
                transform: scale(1.2);
            }
            .chatbox {
                height: 350px;
                overflow-y: auto;
                padding: 20px 20px 80px;
                background: #f1f5f9;
                margin: 0;
                list-style: none;
                scroll-behavior: smooth;
            }
            .chatbox .chat {
                display: flex;
                list-style: none;
                margin-bottom: 15px;
            }
            .chatbox .outgoing {
                justify-content: flex-end;
            }
            .chatbox .incoming {
                justify-content: flex-start;
            }
            .chatbox .chat p {
                background: #ff6b35;
                color: #fff;
                border-radius: 15px 15px 0 15px;
                max-width: 80%;
                padding: 12px 16px;
                font-size: 0.95rem;
                line-height: 1.4;
                word-wrap: break-word;
                margin: 0;
                box-shadow: 0 2px 5px rgba(255, 107, 53, 0.2);
            }
            .chatbox .incoming p {
                background: #fff;
                color: #333;
                border-radius: 15px 15px 15px 0;
                box-shadow: 0 2px 5px rgba(0,0,0,0.05);
            }
            .chat-input {
                position: absolute;
                bottom: 0;
                width: 100%;
                background: #fff;
                padding: 10px 20px;
                border-top: 1px solid #eee;
                display: flex;
                gap: 10px;
                align-items: center;
                box-sizing: border-box;
            }
            .chat-input textarea {
                height: 45px;
                width: 100%;
                border: 1px solid #ddd;
                border-radius: 20px;
                outline: none;
                resize: none;
                padding: 10px 15px;
                font-size: 0.95rem;
                font-family: 'Poppins', sans-serif;
                background: #f9f9f9;
                transition: border-color 0.2s;
            }
            .chat-input textarea:focus {
                border-color: #ff6b35;
                background: #fff;
            }
            .chat-input span {
                color: #002145;
                cursor: pointer;
                font-size: 1.4rem;
                transition: color 0.2s;
            }
            .chat-input span:hover {
                color: #ff6b35;
            }

            /* --- DARK MODE OVERRIDES --- */
            body.dark-mode .chatbot-window { background: #1e1e1e; }
            body.dark-mode .chatbox { background: #121212; }
            body.dark-mode .chat-input { background: #1e1e1e; border-color: #333; }
            body.dark-mode .chat-input textarea { background: #333; color: #fff; border-color: #444; }
            body.dark-mode .incoming p { background: #333; color: #eee; }
            body.dark-mode .theme-toggler { background: #333; box-shadow: 0 4px 15px rgba(0,0,0,0.5); }
            body.dark-mode .theme-toggler i { color: #ffcc00; }

            /* --- GLOBAL DARK MODE FIXES --- */
            body.dark-mode {
                background-color: #121212 !important;
                color: #e0e0e0 !important;
            }
            body.dark-mode .nav, 
            body.dark-mode footer, 
            body.dark-mode .footer-section {
                background-color: #0a0a0a !important;
            }
            body.dark-mode section, 
            body.dark-mode .section-wrapper,
            body.dark-mode .container,
            body.dark-mode main {
                background-color: #121212 !important;
                color: #e0e0e0 !important;
            }
            body.dark-mode h1, body.dark-mode h2, body.dark-mode h3, body.dark-mode h4, body.dark-mode h5 {
                color: #ffffff !important;
            }
            body.dark-mode p, body.dark-mode span:not(.accent):not(.accent-orange), body.dark-mode li, body.dark-mode pre {
                color: #b0b0b0 !important;
            }
            body.dark-mode .card, 
            body.dark-mode .legend-card, 
            body.dark-mode .player-card,
            body.dark-mode .event-card,
            body.dark-mode .schedule-card,
            body.dark-mode .hl-card {
                background-color: #1e1e1e !important;
                border-color: #333 !important;
                color: #ffffff !important;
            }
            body.dark-mode .card-content h3, 
            body.dark-mode .legend-info h3, 
            body.dark-mode .player-info h3 {
                color: #ff6b35 !important;
            }
            body.dark-mode table, body.dark-mode th, body.dark-mode td {
                color: #e0e0e0 !important;
                border-color: #444 !important;
            }
            body.dark-mode .modal-content {
                background-color: #1e1e1e !important;
                color: #ffffff !important;
            }
            body.dark-mode .filter-btn, body.dark-mode .filter-chip {
                background: #333 !important;
                color: #fff !important;
                border-color: #444 !important;
            }
            body.dark-mode .filter-btn.active, body.dark-mode .filter-chip.active {
                background: #ff6b35 !important;
                border-color: #ff6b35 !important;
            }
            body.dark-mode input, body.dark-mode textarea, body.dark-mode select {
                background-color: #2d2d2d !important;
                color: #ffffff !important;
                border-color: #444 !important;
            }
            body.dark-mode .about-club, body.dark-mode .upcoming-events, body.dark-mode .latest-news {
                background-color: #121212 !important;
            }
            body.dark-mode .news-text p, body.dark-mode .text-left-news a {
                color: #ffffff !important;
            }

            @media (max-width: 490px) {
                .chatbot-window {
                    right: 0; bottom: 0; left: 0; width: 100%; height: 100%; border-radius: 0;
                }
                .chatbot-toggler { bottom: 20px; right: 20px; }
                .theme-toggler { bottom: 85px; right: 20px; }
                .scroll-to-top { bottom: 150px !important; right: 20px !important; }
            }
        `;
        document.head.appendChild(style);

        // 2. Inject HTML (Chatbot + Theme Toggle) container
        const uiContainer = document.createElement('div');
        uiContainer.id = 'chatbot-ui-container';
        uiContainer.innerHTML = `
            <!-- Theme Toggle -->
            <button class="theme-toggler" id="theme-btn" title="Toggle Theme">
                <i class="fas fa-moon"></i>
            </button>

            <!-- Chatbot -->
            <button class="chatbot-toggler" title="Chat with Us">
                <i class="far fa-comment-dots"></i>
            </button>
            <div class="chatbot-window">
                <div class="chatbot-header">
                    <h2><i class="fas fa-robot"></i> UBC Bot</h2>
                    <i class="fas fa-times close-btn"></i>
                </div>
                <ul class="chatbox">
                    <li class="chat incoming">
                        <p>Hi there! \uD83D\uDC4B How can I help you with UBC Basketball today?</p>
                    </li>
                </ul>
                <div class="chat-input">
                    <textarea placeholder="Type a message..." required></textarea>
                    <span id="send-btn" class="fas fa-paper-plane"></span>
                </div>
            </div>
        `;
        document.body.appendChild(uiContainer);

        // 3. Logic & Event Listeners
        const chatbotToggler = document.querySelector('.chatbot-toggler');
        const closeBtn = document.querySelector('.close-btn');
        const chatbox = document.querySelector('.chatbox');
        const chatInput = document.querySelector('.chat-input textarea');
        const sendChatBtn = document.querySelector('.chat-input span');
        const themeBtn = document.getElementById('theme-btn');

        // Initial Theme Apply (for icon sync)
        applyTheme();

        // Chatbot Logic
        const createChatLi = (message, className) => {
            const chatLi = document.createElement('li');
            chatLi.classList.add('chat', className);
            chatLi.innerHTML = `<p>${message}</p>`;
            return chatLi;
        };

        const generateResponse = (userMessage) => {
            const msg = userMessage.toLowerCase();
            let response = "I'm not sure about that. Try asking about 'schedule', 'teams', 'location', or 'watch live'.";

            if (msg.match(/hello|hi|hey|greetings/)) {
                response = "Hello! \uD83D\uDC4B Welcome to the University Basketball Club info bot. How can I assist you today?";
            } else if (msg.match(/schedule|game|match|upcoming|when/)) {
                response = "\uD83D\uDDD3\uFE0F <b>Upcoming Matches:</b><br>Check our full <a href='schedule.html' style='color:#002145;font-weight:bold;'>Schedule Page</a>.<br>Next game: UBC Bears vs City Hawks (Sunday, 6 PM).";
            } else if (msg.match(/watch|live|stream|online/)) {
                response = "\uD83D\uDCFA <b>Watch Live:</b><br>Catch the action on our <a href='watch.html' style='color:#002145;font-weight:bold;'>Watch Page</a>. We stream all major games live!";
            } else if (msg.match(/score|result|winner|standings/)) {
                response = "\uD83C\uDFC6 <b>Latest Results:</b><br>UBC Bears 88 - 82 City Hawks.<br>View all highlights on the <a href='ubc_cup.html' style='color:#002145;font-weight:bold;'>UBC Cup Page</a>.";
            } else if (msg.match(/team|player|roster|coach|squad/)) {
                response = "\uD83C\uDFC0 <b>Our Teams:</b><br>Meet the Men's and Women's squads on the <a href='teams.html' style='color:#002145;font-weight:bold;'>Teams Page</a>. We have 20+ pro-level athletes!";
            } else if (msg.match(/location|where|address|map|place/)) {
                response = "\uD83D\uDCCD <b>Location:</b><br>University College Complex, New York.<br>Find us on the <a href='about.html' style='color:#002145;font-weight:bold;'>About Page</a>.";
            } else if (msg.match(/contact|email|phone|support/)) {
                response = "\uD83D\uDCDE <b>Contact Us:</b><br>Email: info@ubcbasketball.com<br>Phone: +1 22 123 4567";
            } else if (msg.match(/join|club|member|signup|register/)) {
                response = "\uD83D\uDCDD <b>Join the Club:</b><br>Visit the <a href='join_club.html' style='color:#002145;font-weight:bold;'>Join Club</a> page for tryout info!";
            } else if (msg.match(/about|history|mission|who are you/)) {
                response = "\u2139\uFE0F <b>About UBC:</b><br>Founded in 2010, we are a premier collegiate basketball program. Read more <a href='about.html' style='color:#002145;font-weight:bold;'>Here</a>.";
            } else if (msg.match(/ubc cup|tournament|trophy/)) {
                response = "\uD83C\uDFC6 <b>UBC Cup:</b><br>16 teams, one glory! Check the <a href='ubc_cup.html' style='color:#002145;font-weight:bold;'>Tournament Page</a>.";
            } else if (msg.match(/bye|goodbye|cya/)) {
                response = "Goodbye! \uD83D\uDC4B Hope to see you at the next game! Go UBC! \uD83D\uDC3B";
            } else if (msg.match(/thanks|thank you/)) {
                response = "You're welcome! Let me know if you need anything else. \uD83C\uDFC0";
            } else if (msg.match(/can i play|tryouts/)) {
                response = "We hold open tryouts every season start! Check the Join Club page for dates.";
            }

            setTimeout(() => {
                chatbox.appendChild(createChatLi(response, 'incoming'));
                chatbox.scrollTo(0, chatbox.scrollHeight);
            }, 600);
        };

        const handleChat = () => {
            const userMessage = chatInput.value.trim();
            if (!userMessage) return;
            chatInput.value = '';
            chatbox.appendChild(createChatLi(userMessage, 'outgoing'));
            chatbox.scrollTo(0, chatbox.scrollHeight);
            setTimeout(() => generateResponse(userMessage), 600);
        };

        if (chatbotToggler) {
            chatbotToggler.addEventListener('click', () => {
                document.body.classList.toggle('show-chatbot');
                const icon = chatbotToggler.querySelector('i');
                if (document.body.classList.contains('show-chatbot')) {
                    icon.classList.remove('fa-comment-dots');
                    icon.classList.add('fa-times');
                    setTimeout(() => chatInput.focus(), 100);
                } else {
                    icon.classList.add('fa-comment-dots');
                    icon.classList.remove('fa-times');
                }
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                document.body.classList.remove('show-chatbot');
                const icon = chatbotToggler.querySelector('i');
                icon.classList.add('fa-comment-dots');
                icon.classList.remove('fa-times');
            });
        }

        if (sendChatBtn) sendChatBtn.addEventListener('click', handleChat);
        if (chatInput) {
            chatInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleChat();
                }
            });
        }

        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                document.body.classList.toggle('dark-mode');
                const isDark = document.body.classList.contains('dark-mode');
                localStorage.setItem('theme', isDark ? 'dark' : 'light');
                applyTheme();
            });
        }
    }

    // Initialization
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initChatbot);
    } else {
        initChatbot();
    }
})();
