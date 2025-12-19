const Menu = {
    themes: ['midnight', 'nordic', 'royal'],
    currentThemeIndex: 0,

    init() {
        this.themeBtn = document.getElementById('theme-btn');
        this.infoBtn = document.getElementById('info-btn');
        this.soundBtn = document.getElementById('sound-btn');
        this.btn2P = document.getElementById('mode-2p');
        this.btnAI = document.getElementById('mode-ai');

        this.themeBtn.onclick = () => this.toggleTheme();
        this.infoBtn.onclick = () => window.InfoModal.show();

        this.soundBtn.onclick = () => {
            const isOn = window.Sounds.toggle();
            this.soundBtn.textContent = isOn ? '🔊' : '🔇';
        };

        this.btn2P.onclick = () => window.App.startMode('2p');
        this.btnAI.onclick = () => window.App.startMode('ai');

        // Apply initial theme
        this.applyTheme();
    },

    toggleTheme() {
        this.currentThemeIndex = (this.currentThemeIndex + 1) % this.themes.length;
        this.applyTheme();
    },

    applyTheme() {
        const theme = this.themes[this.currentThemeIndex];
        document.documentElement.setAttribute('data-theme', theme);

        // Update theme-color meta tag
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            const colors = {
                midnight: '#0f172a',
                nordic: '#f8fafc',
                royal: '#2d1b69'
            };
            metaThemeColor.setAttribute('content', colors[theme]);
        }
    }
};

window.Menu = Menu;
