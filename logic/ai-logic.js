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
        if (difficulty === 'easy') return availableWords[Math.floor(availableWords.length * 0.7)] || availableWords[availableWords.length - 1];

        // Medium
        const midIndex = Math.floor(availableWords.length / 3);
        return availableWords[midIndex];
    },

    async getMathSolution(numbers, target, difficulty) {
        await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));

        // Simple heuristic: try to get close
        // For now, returning a mock based on target
        const offset = difficulty === 'easy' ? 15 : (difficulty === 'medium' ? 5 : 0);
        const result = target + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * offset);

        return {
            value: result,
            expression: "AI Çözümü" // Full expression logic can be complex
        };
    }
};

window.AILogic = AILogic;
