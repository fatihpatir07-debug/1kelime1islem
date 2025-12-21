const Menu = {
    themes: ['sunset', 'midnight', 'nordic', 'royal'],
    currentThemeIndex: 0,

    init() {
        this.settingsBtn = document.getElementById('settings-btn');
        this.infoBtn = document.getElementById('info-btn');
        this.btn2P = document.getElementById('mode-2p');
        this.btnAI = document.getElementById('mode-ai');

        this.settingsModal = document.getElementById('settings-modal');
        this.roundSlider = document.getElementById('round-slider');
        this.roundVal = document.getElementById('round-val');
        this.muteBtn = document.getElementById('mute-voice-btn');
        this.genderBtns = document.querySelectorAll('[data-gender]');
        this.diffBtns = document.querySelectorAll('[data-diff]');
        this.themeOpts = document.querySelectorAll('.theme-opt');

        this.settingsBtn.onclick = () => this.settingsModal && this.settingsModal.classList.remove('hidden');
        this.infoBtn.onclick = () => window.InfoModal && window.InfoModal.show();

        // Settings Handlers
        if (this.roundSlider) {
            this.roundSlider.oninput = (e) => {
                const val = parseInt(e.target.value);
                const actualRounds = val * 2;
                if (this.roundVal) this.roundVal.textContent = actualRounds;
                if (window.App && window.App.state) window.App.state.totalRounds = actualRounds;
            };
        }

        if (this.muteBtn) {
            this.muteBtn.onclick = () => {
                if (window.App && window.App.state) {
                    window.App.state.isSoundOn = !window.App.state.isSoundOn;
                    this.muteBtn.textContent = window.App.state.isSoundOn ? 'SES AÇIK' : 'SES KAPALI';
                    this.muteBtn.classList.toggle('active', !window.App.state.isSoundOn);
                }
            };
        }

        this.genderBtns.forEach(btn => {
            btn.onclick = () => {
                this.genderBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (window.App && window.App.state) {
                    window.App.state.hostGender = btn.dataset.gender;
                    const msg = btn.dataset.gender === 'female' ? "Merhaba, ben kadın sunucunuz." : "Merhaba, ben erkek sunucunuz.";
                    window.Host.speak(msg);
                }
            };
        });

        this.diffBtns.forEach(btn => {
            btn.onclick = () => {
                this.diffBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (window.App && window.App.state) window.App.state.aiDifficulty = btn.dataset.diff;
            };
        });

        this.themeOpts.forEach(opt => {
            opt.onclick = () => {
                this.themeOpts.forEach(o => o.classList.remove('active'));
                opt.classList.add('active');
                this.applyTheme(opt.dataset.theme);
            };
        });

        // Close buttons for modals
        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.onclick = (e) => {
                const mod = e.target.closest('.modal');
                if (mod) mod.classList.add('hidden');
            };
        });

        if (this.btn2P) this.btn2P.onclick = () => window.App.startMode('2p');
        if (this.btnAI) this.btnAI.onclick = () => window.App.startMode('ai');

        // Apply initial theme
        this.applyTheme('sunset');
        const defaultThemeOpt = document.querySelector('[data-theme="sunset"]');
        if (defaultThemeOpt) defaultThemeOpt.classList.add('active');
    },

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);

        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            const colors = {
                sunset: '#f59e0b',
                midnight: '#0f172a',
                nordic: '#f8fafc',
                royal: '#2d1b69'
            };
            metaThemeColor.setAttribute('content', colors[theme]);
        }
    }
};

window.Menu = Menu;
