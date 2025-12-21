const WordLogic = {
    // This will be expanded with a real dictionary or a large list
    dictionary: new Set(),

    init(wordList = []) {
        this.dictionary = new Set(wordList);
    },

    trUpper(str) {
        return str.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
    },

    isValidWord(word) {
        return this.dictionary.has(this.trUpper(word));
    },

    calculateScore(word, availableLetters) {
        if (!word || word.length < 3) return 0;

        const used = new Map();
        const available = new Map();

        for (const l of availableLetters) available.set(l, (available.get(l) || 0) + 1);

        const upperWord = this.trUpper(word);
        for (const char of upperWord) {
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
