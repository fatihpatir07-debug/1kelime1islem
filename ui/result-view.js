const ResultView = {
    screen: null,

    init() {
        this.screen = document.getElementById('result-screen');
    },

    render() {
        const scores = window.App.state.scores;
        const names = window.App.state.playerNames;
        let winnerText = "BERABERE";
        let winnerName = "";

        if (scores.p1 > scores.p2) {
            winnerName = names.p1;
            winnerText = winnerName + " KAZANDI!";
        } else if (scores.p2 > scores.p1) {
            winnerName = names.p2;
            winnerText = winnerName + " KAZANDI!";
        } else {
            winnerText = "DOSTLUK KAZANDI!";
        }

        this.screen.innerHTML = `
            <div class="winner-banner">
                <div class="winner-name">${winnerText}</div>
                <div class="trophy">🏆</div>
            </div>

            <div class="score-summary glass">
                <div class="score-row">
                    <span>${names.p1}</span>
                    <span>${scores.p1}</span>
                </div>
                <div class="score-row">
                    <span>${names.p2}</span>
                    <span>${scores.p2}</span>
                </div>
            </div>

            <div class="result-actions">
                <button class="btn btn-primary lg" id="restart-game">Tekrar Oyna</button>
                <button class="btn btn-ghost lg" id="go-menu">Ana Menü</button>
            </div>

            <footer style="margin-top: 3rem;">
                <p class="credits">Programcı: Bilişim Teknolojileri Öğretmeni</p>
                <p class="logo-text" style="font-size: 1.2rem; margin-top: 0.5rem;">Fatih PATIR</p>
                <p class="credits">2025 &copy; Bir Kelime Bir İşlem</p>
            </footer>
        `;

        document.getElementById('restart-game').onclick = () => window.App.startMode(window.App.state.mode);
        document.getElementById('go-menu').onclick = () => location.reload();
    }
};

window.ResultView = ResultView;
