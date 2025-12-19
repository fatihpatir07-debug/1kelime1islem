const Helpers = {
    // Turkish alphabet with weights (vowels have higher weights for gameplay balance)
    alphabet: {
        vowels: [
            { char: 'A', weight: 10 },
            { char: 'E', weight: 10 },
            { char: 'I', weight: 8 },
            { char: 'İ', weight: 8 },
            { char: 'O', weight: 6 },
            { char: 'Ö', weight: 4 },
            { char: 'U', weight: 6 },
            { char: 'Ü', weight: 4 }
        ],
        consonants: [
            { char: 'B', weight: 4 }, { char: 'C', weight: 2 }, { char: 'Ç', weight: 3 },
            { char: 'D', weight: 5 }, { char: 'F', weight: 1 }, { char: 'G', weight: 3 },
            { char: 'Ğ', weight: 2 }, { char: 'H', weight: 2 }, { char: 'J', weight: 1 },
            { char: 'K', weight: 9 }, { char: 'L', weight: 9 }, { char: 'M', weight: 7 },
            { char: 'N', weight: 8 }, { char: 'P', weight: 2 }, { char: 'R', weight: 9 },
            { char: 'S', weight: 6 }, { char: 'Ş', weight: 5 }, { char: 'T', weight: 8 },
            { char: 'V', weight: 2 }, { char: 'Y', weight: 5 }, { char: 'Z', weight: 3 }
        ]
    },

    getRandomFromWeight(list) {
        const totalWeight = list.reduce((sum, item) => sum + item.weight, 0);
        let random = Math.random() * totalWeight;
        for (const item of list) {
            if (random < item.weight) return item.char;
            random -= item.weight;
        }
        return list[0].char;
    },

    generateWordRound(count = 8) {
        // Fix: dictionary is a Set, needs conversion to Array for filter
        const dictArray = Array.from(window.WordLogic.dictionary);
        const validWords = dictArray.filter(w => w.length >= 6 && w.length <= 8);

        // Safety Fallback
        if (validWords.length === 0) {
            return ["A", "B", "C", "D", "E", "F", "G", "H"].sort(() => Math.random() - 0.5);
        }

        const baseWord = validWords[Math.floor(Math.random() * validWords.length)];

        let letters = baseWord.split('');

        // Fill remaining slots to reach 'count'
        while (letters.length < count) {
            // Fill with random letters but maintain a reasonable vowel/consonant balance
            const needsVowel = letters.filter(l => "AEIİOÖUÜ".includes(l)).length < 3;
            const pool = needsVowel ? this.alphabet.vowels : this.alphabet.consonants;
            letters.push(this.getRandomFromWeight(pool));
        }

        // Final shuffle so the guaranteed word isn't obvious
        return letters.sort(() => Math.random() - 0.5);
    },

    generateMathRound() {
        // Implementation for math round generation (numbers selection)
        // This will be called when user chooses small/big numbers
    }
};

window.Helpers = Helpers;
