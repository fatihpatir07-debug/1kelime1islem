const WordLogic = {
    // This will be expanded with a real dictionary or a large list
    dictionary: new Set(),

    init(wordList = []) {
        this.dictionary = new Set(wordList);
    },

    isValidWord(word) {
        return this.dictionary.has(word.toUpperCase('tr-TR'));
    },

    calculateScore(word, availableLetters) {
        if (!word || word.length < 3) return 0;

        const used = new Map();
        const available = new Map();

        for (const l of availableLetters) available.set(l, (available.get(l) || 0) + 1);

        for (const char of word.toUpperCase('tr-TR')) {
            if (!available.get(char)) return 0; // Letter not available
            available.set(char, available.get(char) - 1);
        }

        if (this.isValidWord(word)) {
            return word.length;
        }
        return 0;
    }
};

window.WordLogic = WordLogic;
