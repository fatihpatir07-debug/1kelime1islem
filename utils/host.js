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

        // Text-to-Speech
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'tr-TR';
        utterance.rate = 1.0;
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

window.Host = Host;
