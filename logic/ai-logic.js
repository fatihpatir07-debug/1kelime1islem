const AILogic = {
    async getWord(letters, difficulty) {
        // Simulate thinking
        await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));

        // Find words from dictionary using letters
        const availableWords = Array.from(window.WordLogic.dictionary).filter(word => {
            const tempLetters = [...letters];
            for (const char of word) {
                const index = tempLetters.indexOf(char);
                if (index === -1) return false;
                tempLetters.splice(index, 1);
            }
            return true;
        });

        if (availableWords.length === 0) return "";

        // Sort by length
        availableWords.sort((a, b) => b.length - a.length);

        // Selection based on difficulty
        if (difficulty === 'hard') return availableWords[0];

        if (difficulty === 'very_easy') {
            // Pick a short word (length 3 or 4) if available
            const shortWords = availableWords.filter(w => w.length <= 4);
            return shortWords[Math.floor(Math.random() * shortWords.length)] || availableWords[availableWords.length - 1];
        }

        if (difficulty === 'easy') return availableWords[Math.floor(availableWords.length * 0.7)] || availableWords[availableWords.length - 1];

        // Medium
        const midIndex = Math.floor(availableWords.length / 3);
        return availableWords[midIndex];
    },

    async getMathSolution(numbers, target, difficulty) {
        const thinkingTime = difficulty === 'hard' ? 1000 : 3000;
        await new Promise(resolve => setTimeout(resolve, thinkingTime));

        const memo = new Map();

        const solver = (nums, target, steps = []) => {
            const stateKey = [...nums].sort((a, b) => a - b).join(',');
            if (memo.has(stateKey)) return memo.get(stateKey);

            let best = { value: nums[0], steps: [...steps], diff: Math.abs(nums[0] - target) };

            for (let i = 0; i < nums.length; i++) {
                if (Math.abs(nums[i] - target) < best.diff) {
                    best = { value: nums[i], steps: [...steps], diff: Math.abs(nums[i] - target) };
                }
                if (best.diff === 0) break;
            }

            if (best.diff === 0 || nums.length === 1) return best;

            let limit = 1.0;
            if (difficulty === 'medium') limit = 0.6;
            if (difficulty === 'easy') limit = 0.3;
            if (difficulty === 'very_easy') limit = 0.1;

            for (let i = 0; i < nums.length; i++) {
                for (let j = 0; j < nums.length; j++) {
                    if (i === j) continue;
                    if (Math.random() > limit) continue;

                    const a = nums[i];
                    const b = nums[j];
                    const remaining = nums.filter((_, idx) => idx !== i && idx !== j);

                    const ops = [
                        { v: a + b, s: `${a} + ${b} = ${a + b}` },
                        { v: a - b, s: `${a} - ${b} = ${a - b}` },
                        { v: a * b, s: `${a} * ${b} = ${a * b}` }
                    ];
                    if (b !== 0 && a % b === 0) ops.push({ v: a / b, s: `${a} / ${b} = ${a / b}` });

                    for (const op of ops) {
                        if (op.v <= 0) continue;
                        const result = solver([...remaining, op.v], target, [...steps, op.s]);
                        if (result.diff < best.diff) {
                            best = result;
                        }
                        if (best.diff === 0) {
                            memo.set(stateKey, best);
                            return best;
                        }
                    }
                }
            }
            memo.set(stateKey, best);
            return best;
        };

        const solution = solver(numbers, target);
        return {
            value: solution.value,
            steps: solution.steps
        };
    }
};

window.AILogic = AILogic;
