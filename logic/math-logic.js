const MathLogic = {
    generateTarget() {
        return Math.floor(Math.random() * 900) + 100; // 100-999
    },

    generateNumbers(bigCount) {
        const bigNumbers = [10, 25, 50, 100];
        const smallNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

        let selected = [];

        // Pick big numbers
        const shuffledBig = [...bigNumbers].sort(() => Math.random() - 0.5);
        for (let i = 0; i < bigCount; i++) {
            selected.push(shuffledBig[i]);
        }

        // Pick small numbers
        const smallCount = 6 - bigCount;
        for (let i = 0; i < smallCount; i++) {
            selected.push(smallNumbers[Math.floor(Math.random() * smallNumbers.length)]);
        }

        return selected;
    },

    calculateScore(target, result) {
        if (!result || result <= 0) return 0;
        const diff = Math.abs(target - result);
        if (diff === 0) return 10;
        if (diff <= 9) return 10 - diff;
        return 0;
    },

    // A simple recursive solver to find if a target is reachable (for AI)
    solve(numbers, target) {
        // This will be used by AI to find a close solution
        // Implementation will be in ai-logic.js
    }
};

window.MathLogic = MathLogic;
