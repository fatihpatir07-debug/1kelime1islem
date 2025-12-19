const GameView = {
    screen: null,
    timer: null,
    timeLeft: 0,
    currentRoundData: null,
    isP1Turn: true,

    init() {
        this.screen = document.getElementById('game-screen');
    },

    renderWordRound(roundNum, letters) {
        this.currentRoundData = { type: 'word', letters };
        this.timeLeft = 45;

        this.screen.innerHTML = `
            <div class="game-header">
                <div class="round-info">BÖLÜM ${roundNum}: BİR KELİME</div>
                <div class="score-info">${window.App.state.scores.p1} - ${window.App.state.scores.p2}</div>
            </div>
            <div class="timer-container"><div class="timer-bar" id="t-bar"></div></div>
            
            <div class="game-board">
                <div class="player-turn">${this.getPlayerName()} DÜŞÜNÜYOR...</div>
                <div class="letter-slots" id="letter-container"></div>
                <div class="word-input-area">
                    <input type="text" class="word-input" id="word-input" placeholder="KELİMENİZİ YAZIN" maxlength="8">
                    <button class="btn btn-primary" id="submit-word">GÖNDER</button>
                </div>
            </div>
        `;

        this.animateLetters(letters);
        this.startTimer(() => this.handleTimeout());

        document.getElementById('submit-word').onclick = () => this.submitWord();
        document.getElementById('word-input').onkeyup = (e) => {
            if (e.key === 'Enter') this.submitWord();
        };
    },

    renderMathRound(roundNum, target, numbers) {
        this.currentRoundData = { type: 'math', target, numbers };
        this.timeLeft = 60;

        this.screen.innerHTML = `
            <div class="game-header">
                <div class="round-info">BÖLÜM ${roundNum}: BİR İŞLEM</div>
                <div class="score-info">${window.App.state.scores.p1} - ${window.App.state.scores.p2}</div>
            </div>
            <div class="timer-container"><div class="timer-bar" id="t-bar"></div></div>

            <div class="game-board" id="math-board-content">
                <!-- Content will be injected by renderMathBoard via initMathLogic -->
            </div>
        `;

        this.startTimer(() => this.handleTimeout());

        // Use requestAnimationFrame to ensure DOM is ready
        requestAnimationFrame(() => this.initMathLogic(numbers));
    },

    initMathLogic(numbers) {
        this.mathState = {
            numbers: numbers.map((n, i) => ({ value: n, id: i, used: false })),
            currentExp: [] // [num1, op, num2]
        };
        this.renderMathBoard();
    },

    renderMathBoard() {
        const board = document.getElementById('math-board-content');
        if (!board) return;

        board.innerHTML = `
            <div class="target-area">
                <div class="target-label">HEDEF SAYI</div>
                <div class="target-number">${this.currentRoundData.target}</div>
            </div>
            <div class="number-slots" id="math-numbers">
                ${this.mathState.numbers.map(n => `
                    <div class="num-card ${n.used ? 'used' : ''} ${n.isResult ? 'result' : ''} ${n.value >= 10 && !n.isResult ? 'big' : ''}" 
                         data-id="${n.id}" style="${n.used ? 'opacity: 0.3; pointer-events: none;' : ''}">
                        ${n.value}
                    </div>
                `).join('')}
            </div>
            <div class="math-display" id="math-display">
                ${this.mathState.currentExp.join(' ')}
            </div>
            <div class="math-controls">
                <button class="math-btn" data-op="+">+</button>
                <button class="math-btn" data-op="-">-</button>
                <button class="math-btn" data-op="*">×</button>
                <button class="math-btn" data-op="/">÷</button>
                <button class="btn btn-ghost" id="math-clear" style="font-size: 0.8rem">TEMİZLE</button>
                <button class="btn btn-primary" id="submit-math" style="grid-column: span 3">GÖNDER</button>
            </div>
        `;

        this.attachMathEvents();
    },

    attachMathEvents() {
        const cards = this.screen.querySelectorAll('.num-card:not(.used)');
        const ops = this.screen.querySelectorAll('.math-btn[data-op]');

        cards.forEach(card => {
            card.onclick = () => {
                const id = parseInt(card.dataset.id);
                const numObj = this.mathState.numbers.find(n => n.id === id);

                if (this.mathState.currentExp.length === 0 || typeof this.mathState.currentExp[this.mathState.currentExp.length - 1] !== 'number') {
                    this.mathState.currentExp.push(numObj.value);
                    numObj.used = true;
                    this.checkAndCalculateStep();
                    this.renderMathBoard();
                }
            };
        });

        ops.forEach(op => {
            op.onclick = () => {
                if (this.mathState.currentExp.length === 1 && typeof this.mathState.currentExp[0] === 'number') {
                    this.mathState.currentExp.push(op.dataset.op);
                    this.renderMathBoard();
                }
            };
        });

        document.getElementById('math-clear').onclick = () => {
            this.mathState.numbers = this.currentRoundData.numbers.map((n, i) => ({ value: n, id: i, used: false }));
            this.mathState.currentExp = [];
            this.renderMathBoard();
        };

        document.getElementById('submit-math').onclick = () => this.submitMath();
    },

    checkAndCalculateStep() {
        if (this.mathState.currentExp.length === 3) {
            const [n1, op, n2] = this.mathState.currentExp;
            let res = 0;
            let opName = "";

            if (op === '+') { res = n1 + n2; opName = "artı"; }
            if (op === '-') { res = n1 - n2; opName = "eksi"; }
            if (op === '*') { res = n1 * n2; opName = "çarpı"; }
            if (op === '/') {
                if (n1 % n2 !== 0) {
                    // Invalid division, reset this step
                    this.undoLastStep();
                    window.Host.say(null, "Bölme işlemi tam sayı olmalı!");
                    return;
                }
                res = n1 / n2;
                opName = "bölü";
            }

            if (res < 0) {
                this.undoLastStep();
                window.Host.say(null, "Sonuç sıfırdan küçük olamaz!");
                return;
            }

            // Valid step!
            const newId = Date.now();
            this.mathState.numbers.push({ value: res, id: newId, used: false, isResult: true });
            this.mathState.currentExp = [];

            // Host announces step
            window.Host.speak(`${n1} ${opName} ${n2} eşittir ${res}`);
        }
    },

    undoLastStep() {
        // Find used numbers in currentExp and reset them
        this.mathState.currentExp.forEach(val => {
            if (typeof val === 'number') {
                const num = this.mathState.numbers.find(n => n.value === val && n.used);
                if (num) num.used = false;
            }
        });
        this.mathState.currentExp = [];
    },

    submitMath() {
        // Last result created is the final answer
        const results = this.mathState.numbers.filter(n => n.isResult);
        const finalVal = results.length > 0 ? results[results.length - 1].value : 0;

        const score = window.MathLogic.calculateScore(this.currentRoundData.target, finalVal);
        const playerName = this.getPlayerName();

        window.Host.say(null, `${playerName} turu ${finalVal} ile bitirdi.`);
        this.addScore(score);
        this.endTurn();
        window.App.nextTurn(finalVal, score);
    },

    evaluateExpression(exp) {
        if (exp.length === 0) return null;
        if (typeof exp.slice(-1)[0] !== 'number') return null;

        try {
            // Simple left-to-right evaluation for Bir İşlem rules
            let res = exp[0];
            for (let i = 1; i < exp.length; i += 2) {
                const op = exp[i];
                const val = exp[i + 1];
                if (op === '+') res += val;
                if (op === '-') res -= val;
                if (op === '*') res *= val;
                if (op === '/') {
                    if (res % val !== 0) return null; // Rule: Must be integer
                    res /= val;
                }
            }
            return res;
        } catch (e) {
            return null;
        }
    },

    animateLetters(letters) {
        const container = document.getElementById('letter-container');
        letters.forEach((l, i) => {
            setTimeout(() => {
                const div = document.createElement('div');
                div.className = 'letter';
                div.textContent = l;
                container.appendChild(div);
            }, i * 300);
        });
    },

    startTimer(onEnd) {
        clearInterval(this.timer);
        const bar = document.getElementById('t-bar');
        const total = this.timeLeft;

        this.timer = setInterval(() => {
            this.timeLeft--;
            const pct = (this.timeLeft / total) * 100;
            bar.style.width = pct + '%';

            if (this.timeLeft <= 0) {
                clearInterval(this.timer);
                onEnd();
            }
        }, 1000);
    },

    getPlayerName() {
        return this.isP1Turn ? window.App.state.playerNames.p1 : window.App.state.playerNames.p2;
    },

    submitWord() {
        const input = document.getElementById('word-input');
        const word = input.value.trim().toUpperCase('tr-TR');
        const score = window.WordLogic.calculateScore(word, this.currentRoundData.letters);

        this.addScore(score);
        this.endTurn();
        window.App.nextTurn(word, score);
    },

    addScore(points) {
        if (this.isP1Turn) window.App.state.scores.p1 += points;
        else window.App.state.scores.p2 += points;
    },

    showTurnResult(playerName, result, score) {
        const resultOverlay = document.createElement('div');
        resultOverlay.className = 'modal';
        resultOverlay.innerHTML = `
            <div class="modal-content glass" style="text-align: center;">
                <h2 style="color: var(--accent-color)">${playerName} SONUCU</h2>
                <div style="font-size: 1.5rem; margin: 30px 0;">
                    ${result ? `Cevap: <strong>${result}</strong>` : 'Cevap Yok!'}
                </div>
                <div style="font-size: 1.2rem; margin-bottom: 30px;">
                    Puan: <strong>${score}</strong>
                </div>
                <button class="btn btn-primary" id="continue-btn" style="width: 100%">DEVAM ET</button>
            </div>
        `;
        document.body.appendChild(resultOverlay);

        return new Promise(resolve => {
            document.getElementById('continue-btn').onclick = () => {
                resultOverlay.remove();
                resolve();
            };
        });
    },

    showRoundSummary(bestLabel, bestValue) {
        const summaryOverlay = document.createElement('div');
        summaryOverlay.className = 'modal';
        summaryOverlay.innerHTML = `
            <div class="modal-content glass" style="text-align: center;">
                <h2 style="color: var(--accent-color)">TUR SONU ÖZETİ</h2>
                <div style="margin: 30px 0;">
                    <p style="color: var(--text-secondary); margin-bottom: 10px;">En İyi İhtimal:</p>
                    <div style="font-size: 1.4rem;">
                        ${bestLabel}: <br><strong>${bestValue}</strong>
                    </div>
                </div>
                <br>
                <div style="font-size: 1.1rem; color: var(--text-secondary);">
                    Skor: ${window.App.state.playerNames.p1} ${window.App.state.scores.p1} - ${window.App.state.playerNames.p2} ${window.App.state.scores.p2}
                </div>
                <br>
                <button class="btn btn-primary" id="summary-btn" style="width: 100%">SONRAKİ TUR</button>
            </div>
        `;
        document.body.appendChild(summaryOverlay);

        return new Promise(resolve => {
            document.getElementById('summary-btn').onclick = () => {
                summaryOverlay.remove();
                resolve();
            };
        });
    },

    endTurn() {
        clearInterval(this.timer);
        // Transition is now handled in App.nextTurn called by caller after showing results
    },

    handleTimeout() {
        this.addScore(0);
        this.endTurn();
        window.App.nextTurn(null, 0);
    }
};

window.GameView = GameView;
