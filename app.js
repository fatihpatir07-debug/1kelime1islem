const App = {
    state: {
        mode: null, // '2p' or 'ai'
        currentRound: 0,
        totalRounds: 4,
        scores: { p1: 0, p2: 0 },
        playerNames: { p1: "Oyuncu 1", p2: "Oyuncu 2" },
        isSoundOn: true,
        hostGender: 'female',
        isP1Turn: true,
        roundLetters: [],
        roundNumbers: { target: 0, numbers: [] },
        aiDifficulty: 'very_easy'
    },

    init() {
        try {
            console.log("App initializing...");
            window.Sounds.init();
            window.InfoModal.init();
            window.Menu.init();
            window.GameView.init();
            window.ResultView.init();
            console.log("App initialized successfully");
        } catch (e) {
            console.error("App initialization failed:", e);
            // Emergency fallback for basic menu
            this.initFallback();
        }
    },

    initFallback() {
        const btn2P = document.getElementById('mode-2p');
        const btnAI = document.getElementById('mode-ai');
        if (btn2P) btn2P.onclick = () => this.startMode('2p');
        if (btnAI) btnAI.onclick = () => this.startMode('ai');
    },

    startMode(mode) {
        this.state.mode = mode;
        this.openNameModal();
    },

    openNameModal() {
        const modal = document.getElementById('name-modal');
        const p1Area = document.getElementById('p1-name-area');
        const p2Area = document.getElementById('p2-name-area');
        const title = document.getElementById('name-title');

        modal.classList.remove('hidden');
        if (this.state.mode === 'ai') {
            title.textContent = "Adını Gir";
            p2Area.classList.add('hidden');
        } else {
            title.textContent = "İsimlerinizi Girin";
            p2Area.classList.remove('hidden');
        }

        document.getElementById('start-game-btn').onclick = () => {
            const p1Val = document.getElementById('p1-name-input').value.trim();
            const p2Val = document.getElementById('p2-name-input').value.trim();

            this.state.playerNames.p1 = window.WordLogic.trUpper(p1Val || "OYUNCU 1");
            this.state.playerNames.p2 = this.state.mode === 'ai' ? "YAPAY ZEKA" : window.WordLogic.trUpper(p2Val || "OYUNCU 2");

            modal.classList.add('hidden');
            this.initGameState();
        };
    },

    initGameState() {
        this.state.currentRound = 1;
        this.state.scores = { p1: 0, p2: 0 };
        this.state.isP1Turn = true;

        document.getElementById('main-menu').classList.add('hidden');
        document.getElementById('game-screen').classList.remove('hidden');

        window.Host.say(null, `Hoş geldin ${this.state.playerNames.p1}${this.state.mode === '2p' ? ' ve ' + this.state.playerNames.p2 : ''}. Yarışmamız başlıyor!`);
        setTimeout(() => this.startRound(), 3000);
    },

    startRound() {
        const isWordRound = this.state.currentRound % 2 !== 0;
        this.state.isP1Turn = true; // Always starts with P1

        // Host announces round info
        const roundText = `${this.state.currentRound}. turdayız. Skor şu an: ${this.state.playerNames.p1} ${this.state.scores.p1} , ${this.state.playerNames.p2} ${this.state.scores.p2} .`;
        window.Host.say(null, roundText);

        setTimeout(() => {
            if (isWordRound) {
                window.Host.say('wordStart');
                const letters = window.Helpers.generateWordRound();
                this.state.roundLetters = letters;
                window.GameView.renderWordRound(this.state.currentRound, letters);
            } else {
                window.Host.say('mathStart');
                const target = window.MathLogic.generateTarget();
                const numbers = window.MathLogic.generateNumbers(2);
                this.state.roundNumbers = { target, numbers };
                window.GameView.renderMathRound(this.state.currentRound, target, numbers);
            }
        }, 1500);
    },

    async nextTurn(lastResult, lastScore, steps = []) {
        const playerName = window.GameView.getPlayerName();
        // Host commentary on individual score
        if (lastScore >= 8) window.Host.say('resultGood');
        else if (lastScore === 0) window.Host.say('resultBad');

        // Show individual turn result without the best result yet
        await window.GameView.showTurnResult(playerName, lastResult, lastScore, steps);

        if (this.state.mode === '2p' && this.state.isP1Turn) {
            this.state.isP1Turn = false;
            window.GameView.isP1Turn = false;
            if (this.state.currentRound % 2 !== 0) {
                window.GameView.renderWordRound(this.state.currentRound, this.state.roundLetters);
            } else {
                window.GameView.renderMathRound(this.state.currentRound, this.state.roundNumbers.target, this.state.roundNumbers.numbers);
            }
        } else if (this.state.mode === 'ai' && this.state.isP1Turn) {
            this.state.isP1Turn = false;
            window.GameView.isP1Turn = false;
            window.Host.say('aiThinking');
            await this.handleAITurn();
        } else {
            // Round is over! Now show the best result.
            await this.showRoundResults();
            this.nextRound();
        }
    },

    async showRoundResults() {
        let bestLabel = "";
        let bestValue = "";
        let steps = [];

        if (this.state.currentRound % 2 !== 0) {
            bestLabel = "En Uzun Kelime";
            bestValue = await window.AILogic.getWord(this.state.roundLetters, 'hard') || "Bulunamadı";
        } else {
            bestLabel = "Hedefe En Yakın";
            const sol = await window.AILogic.getMathSolution(this.state.roundNumbers.numbers, this.state.roundNumbers.target, 'hard');
            bestValue = `${sol.value}`;
            steps = sol.steps;
        }

        window.Host.say(null, `Tur sona erdi. ${bestLabel}: ${bestValue}`);
        await window.GameView.showRoundSummary(bestLabel, bestValue, steps);
    },

    async handleAITurn() {
        console.log("AI is thinking...");
        let word = "";
        let score = 0;
        let mathSol = null;

        if (this.state.currentRound % 2 !== 0) {
            word = await window.AILogic.getWord(this.state.roundLetters, this.state.aiDifficulty);
            score = window.WordLogic.calculateScore(word, this.state.roundLetters);
            this.state.scores.p2 += score;
            this.nextTurn(word, score);
        } else {
            mathSol = await window.AILogic.getMathSolution(this.state.roundNumbers.numbers, this.state.roundNumbers.target, this.state.aiDifficulty);
            score = window.MathLogic.calculateScore(this.state.roundNumbers.target, mathSol.value);
            this.state.scores.p2 += score;
            this.nextTurn(mathSol.value, score, mathSol.steps);
        }
    },

    nextRound() {
        this.state.currentRound++;
        if (this.state.currentRound > this.state.totalRounds) {
            this.endGame();
        } else {
            window.GameView.isP1Turn = true;
            this.startRound();
        }
    },

    endGame() {
        window.Host.say('gameEnd');
        document.getElementById('game-screen').classList.add('hidden');
        document.getElementById('result-screen').classList.remove('hidden');
        window.ResultView.render();
    }
};

window.App = App;

document.addEventListener('DOMContentLoaded', () => {
    App.init();

    // Register Service Worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js')
            .then(() => console.log('Service Worker Registered'));
    }
});
