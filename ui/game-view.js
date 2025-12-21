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
                    <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 10px;">
                        <button class="btn btn-ghost" id="clear-word">SİL</button>
                        <button class="btn btn-primary" id="submit-word">GÖNDER</button>
                    </div>
                </div>
            </div>
        `;

        this.animateLetters(letters);
        this.startTimer(() => this.handleTimeout());

        document.getElementById('submit-word').onclick = () => this.submitWord();
        document.getElementById('clear-word').onclick = () => {
            const input = document.getElementById('word-input');
            input.value = "";
            this.screen.querySelectorAll('.letter').forEach(l => l.classList.remove('used'));
            window.Sounds.play('click');
        };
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

            <div class="game-board" id="math-board-content" style="height: 100%; width: 100%; display: block;">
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
            currentExp: [], // [num1, op, num2]
            history: [], // Stack of { numbers, currentExp }
            redoStack: [],
            nominatedValue: null
        };
        this.renderMathBoard();
    },

    saveState() {
        const stateCopy = {
            numbers: JSON.parse(JSON.stringify(this.mathState.numbers)),
            currentExp: [...this.mathState.currentExp]
        };
        this.mathState.history.push(stateCopy);
        this.mathState.redoStack = []; // Clear redo on new action
    },

    undo() {
        if (this.mathState.history.length === 0) return;

        // Save current to redo
        const current = {
            numbers: JSON.parse(JSON.stringify(this.mathState.numbers)),
            currentExp: [...this.mathState.currentExp]
        };
        this.mathState.redoStack.push(current);

        const last = this.mathState.history.pop();
        this.mathState.numbers = last.numbers;
        this.mathState.currentExp = last.currentExp;
        this.renderMathBoard();
    },

    redo() {
        if (this.mathState.redoStack.length === 0) return;

        const current = {
            numbers: JSON.parse(JSON.stringify(this.mathState.numbers)),
            currentExp: [...this.mathState.currentExp]
        };
        this.mathState.history.push(current);

        const next = this.mathState.redoStack.pop();
        this.mathState.numbers = next.numbers;
        this.mathState.currentExp = next.currentExp;
        this.renderMathBoard();
    },

    renderMathBoard() {
        const board = document.getElementById('math-board-content');
        if (!board) return;

        board.innerHTML = `
            <div class="math-board-wrapper">
                <div class="target-area" style="margin-bottom: 5px; display: flex; align-items: center; justify-content: center; gap: 20px;">
                    <div>
                        <div class="target-label" style="font-size: 0.7rem;">HEDEF</div>
                        <div class="target-number">${this.currentRoundData.target}</div>
                    </div>
                    <div class="answer-slot-container">
                        <div class="target-label" style="font-size: 0.7rem;">CEVABINIZ</div>
                        <div class="answer-slot" id="math-answer-slot">
                            ${this.mathState.nominatedValue !== null ? this.mathState.nominatedValue : '?'}
                        </div>
                    </div>
                </div>
                
                <div class="math-steps-container">
                    <div class="number-slots" id="math-numbers" style="margin-bottom: 5px;">
                        ${this.mathState.numbers.map(n => `
                            <div class="num-card ${n.used ? 'used' : ''} ${n.isResult ? 'result' : ''} ${n.value >= 10 && !n.isResult ? 'big' : ''}" 
                                 data-id="${n.id}" style="${n.used ? 'opacity: 0.3; pointer-events: none;' : ''}">
                                ${n.value}
                            </div>
                        `).join('')}
                    </div>
                    <div class="math-display" id="math-display" style="min-height: 45px; margin-bottom: 5px;">
                        ${this.mathState.currentExp.join(' ')}
                    </div>
                </div>

                <div class="math-footer" style="padding-top: 5px; margin-top: auto;">
                    <div class="math-controls" style="margin-bottom: 10px; gap: 5px;">
                        <button class="math-btn" data-op="+">+</button>
                        <button class="math-btn" data-op="-">-</button>
                        <button class="math-btn" data-op="*">×</button>
                        <button class="math-btn" data-op="/">÷</button>
                    </div>
                    <div class="history-btns" style="gap: 5px; margin-bottom: 5px;">
                        <button class="btn btn-ghost" id="math-undo" ${this.mathState.history.length === 0 ? 'disabled' : ''} style="padding: 10px 5px; font-size: 0.8rem;">GERİ AL</button>
                        <button class="btn btn-ghost" id="math-redo" ${this.mathState.redoStack.length === 0 ? 'disabled' : ''} style="padding: 10px 5px; font-size: 0.8rem;">İLERİ AL</button>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 5px;">
                        <button class="btn btn-ghost" id="math-clear" style="padding: 10px 5px; font-size: 0.8rem;">TEMİZLE</button>
                        <button class="btn btn-primary" id="submit-math" style="padding: 10px 5px;">GÖNDER</button>
                    </div>
                </div>
            </div>
        `;

        this.attachMathEvents();
    },

    attachMathEvents() {
        const cards = this.screen.querySelectorAll('.num-card:not(.used)');
        const ops = this.screen.querySelectorAll('.math-btn[data-op]');

        cards.forEach(card => {
            card.onclick = () => {
                const id = parseFloat(card.dataset.id);
                const numObj = this.mathState.numbers.find(n => n.id === id);

                // If expression is empty, this could be the answer nomination OR start of expression
                if (this.mathState.currentExp.length === 0) {
                    this.mathState.nominatedValue = numObj.value;
                    window.Sounds.play('click');
                    // We also start the expression
                    this.saveState();
                    this.mathState.currentExp.push(numObj.value);
                    numObj.used = true;
                    this.renderMathBoard();
                } 
                else if (typeof this.mathState.currentExp[this.mathState.currentExp.length - 1] !== 'number') {
                    // Continuing an expression
                    this.saveState();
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
                    this.saveState();
                    this.mathState.currentExp.push(op.dataset.op);
                    this.renderMathBoard();
                }
            };
        });

        document.getElementById('math-clear').onclick = () => {
            this.saveState();
            this.mathState.numbers = this.currentRoundData.numbers.map((n, i) => ({ value: n, id: i, used: false }));
            this.mathState.currentExp = [];
            this.renderMathBoard();
        };

        document.getElementById('math-undo').onclick = () => this.undo();
        document.getElementById('math-redo').onclick = () => this.redo();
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
            const newId = this.mathState.numbers.length + 100;
            this.mathState.numbers.push({ value: res, id: newId, used: false, isResult: true });
            this.mathState.currentExp = [];
            
            // Auto-nominate the new result as the answer
            this.mathState.nominatedValue = res;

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
        let finalVal = this.mathState.nominatedValue;

        // Fallback to closest if nothing nominated (unlikely now)
        if (finalVal === null) {
            const results = this.mathState.numbers.filter(n => n.isResult || !n.used);
            let minDiff = Infinity;
            results.forEach(n => {
                const diff = Math.abs(this.currentRoundData.target - n.value);
                if (diff < minDiff) {
                    minDiff = diff;
                    finalVal = n.value;
                }
            });
        }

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
                div.onclick = () => {
                    const input = document.getElementById('word-input');
                    if (input.value.length < 8 && !div.classList.contains('used')) {
                        input.value += l;
                        div.classList.add('used');
                        window.Sounds.play('click');
                    }
                };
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
        const word = input.value.trim();
        const score = window.WordLogic.calculateScore(word, this.currentRoundData.letters);

        this.addScore(score);
        this.endTurn();
        window.App.nextTurn(word, score);
    },

    addScore(points) {
        if (this.isP1Turn) window.App.state.scores.p1 += points;
        else window.App.state.scores.p2 += points;
    },

    showTurnResult(playerName, result, score, steps = []) {
        const resultOverlay = document.createElement('div');
        resultOverlay.className = 'modal';

        let stepsHtml = "";
        if (steps && steps.length > 0) {
            stepsHtml = `
                <div style="margin: 20px 0; text-align: left; background: rgba(0,0,0,0.1); padding: 10px; border-radius: 8px; font-size: 0.9rem; font-family: monospace;">
                    <p style="font-weight: bold; margin-bottom: 5px;">İŞLEM ADIMLARI:</p>
                    ${steps.map(s => `<div>${s}</div>`).join('')}
                </div>
            `;
        }

        resultOverlay.innerHTML = `
            <div class="modal-content glass" style="text-align: center;">
                <h2 style="color: var(--accent-color)">${playerName} SONUCU</h2>
                <div style="font-size: 1.5rem; margin: 20px 0;">
                    ${result !== null ? `Cevap: <strong>${result}</strong>` : 'Cevap Yok!'}
                </div>
                ${stepsHtml}
                <div style="font-size: 1.2rem; margin-bottom: 20px;">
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

    showRoundSummary(bestLabel, bestValue, steps = []) {
        const summaryOverlay = document.createElement('div');
        summaryOverlay.className = 'modal';

        let stepsHtml = "";
        if (steps && steps.length > 0) {
            stepsHtml = `
                <div style="margin-top: 20px; text-align: left; background: rgba(0,0,0,0.2); padding: 15px; border-radius: 10px; font-family: monospace;">
                    <p style="color: var(--accent-color); margin-bottom: 10px; font-weight: bold;">ÇÖZÜM ADIMLARI:</p>
                    ${steps.map(s => `<div style="margin-bottom: 5px;">${s}</div>`).join('')}
                </div>
            `;
        }

        summaryOverlay.innerHTML = `
            <div class="modal-content glass" style="text-align: center; max-width: 500px;">
                <h2 style="color: var(--accent-color)">TUR SONU ÖZETİ</h2>
                <div style="margin: 30px 0;">
                    <p style="color: var(--text-secondary); margin-bottom: 10px;">En İyi İhtimal:</p>
                    <div style="font-size: 1.4rem;">
                        ${bestLabel}: <br><strong>${bestValue}</strong>
                    </div>
                    ${stepsHtml}
                </div>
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
