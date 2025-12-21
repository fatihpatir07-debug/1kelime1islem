const Host = {
    phrases: {
        welcome: ["Bir Kelime Bir İşlem'e hoş geldiniz!", "Yarışmamız başlıyor, başarılar dilerim."],
        wordStart: ["Kelime turları başlasın. 45 saniyeniz var.", "Harfler gelsin, bakalım kim daha uzun kelime bulacak?"],
        mathStart: ["Şimdi işlem zamanı. Hedef sayıya yaklaşmaya çalışın.", "Matematiksel zekalar konuşsun! Hedef sayı geliyor."],
        aiThinking: ["Yapay zeka düşünüyor...", "Bakalım yapay zeka ne bulacak?"],
        resultGood: ["Harika bir sonuç!", "Tebrikler, çok güzel bir cevap."],
        resultBad: ["Maalesef bu sefer olmadı.", "Daha iyisini yapabilirdiniz."],
        gameEnd: ["Yarışmamız sona erdi. Puanları görelim.", "Harika bir yarışmaydı, tebrikler!"]
    },

    speak(text) {
        if (!window.App.state.isSoundOn) return;

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'tr-TR';
        utterance.rate = 1.0;
        utterance.pitch = 1.0;

        const getTurkishVoice = () => {
            const allVoices = window.speechSynthesis.getVoices();
            const trVoices = allVoices.filter(v => v.lang.includes('tr'));

            if (trVoices.length === 0) return null;

            const targetGender = window.App.state.hostGender; // 'male' or 'female'

            // Comprehensive keywords for different platforms (Google, Apple, Microsoft)
            const maleKeywords = ['tolga', 'yavuz', 'pavel', 'microsoft tolga', 'male', 'erkek'];
            const femaleKeywords = ['emely', 'seda', 'zeynep', 'sibel', 'filiz', 'google türkçe', 'microsoft seda', 'female', 'kadın', 'hanım'];

            let selected = trVoices.find(v => {
                const name = v.name.toLowerCase();
                if (targetGender === 'female') {
                    return femaleKeywords.some(key => name.includes(key));
                } else {
                    return maleKeywords.some(key => name.includes(key));
                }
            });

            // If no match found by keywords, try a harder heuristic
            if (!selected) {
                if (targetGender === 'female') {
                    // Avoid known male names
                    selected = trVoices.find(v => !v.name.toLowerCase().includes('tolga') && !v.name.toLowerCase().includes('yavuz')) || trVoices[0];
                } else {
                    // Try to find a known male name, otherwise take the first and hope for the best (or take the second if it exists)
                    selected = trVoices.find(v => v.name.toLowerCase().includes('tolga') || v.name.toLowerCase().includes('yavuz')) || trVoices[trVoices.length - 1];
                }
            }

            return selected;
        };

        const voice = getTurkishVoice();
        if (voice) {
            utterance.voice = voice;
        }

        window.speechSynthesis.speak(utterance);
    },

    say(category, customText = null) {
        const text = customText || this.phrases[category][Math.floor(Math.random() * this.phrases[category].length)];

        // Update UI
        const hostUI = document.getElementById('host-msg');
        if (hostUI) {
            hostUI.textContent = text;
            hostUI.parentElement.classList.remove('hidden');
        }

        this.speak(text);
    },

    clear() {
        const hostUI = document.getElementById('host-msg');
        if (hostUI) hostUI.parentElement.classList.add('hidden');
    }
};

// Initial voice load trigger
if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.getVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
}

window.Host = Host;
