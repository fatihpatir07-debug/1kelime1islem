const InfoModal = {
    init() {
        this.modal = document.getElementById('info-modal');
        this.closeBtn = this.modal.querySelector('.close-btn');
        this.content = this.modal.querySelector('.info-content');

        this.closeBtn.onclick = () => this.hide();
        this.modal.onclick = (e) => {
            if (e.target === this.modal) this.hide();
        };

        this.renderContent();
    },

    show() {
        this.modal.classList.remove('hidden');
    },

    hide() {
        this.modal.classList.add('hidden');
    },

    renderContent() {
        this.content.innerHTML = `
            <h2>ℹ️ NASIL OYNANIR?</h2>
            <h3>🎮 OYUNUN AMACI</h3>
            <p>Bir Kelime Bir İşlem, kelime bilgisi ve matematiksel düşünme becerilerini ölçen, iki bölümden oluşan bir zeka oyunudur. Amaç, her bölümde en yüksek puanı toplayarak rakibini geçmektir.</p>
            
            <h3>🔤 1. BÖLÜM: BİR KELİME</h3>
            <ul>
                <li>Sistem tarafından 8 harf verilir.</li>
                <li>Harflerin en az 3 tanesi ünlüdür.</li>
                <li>Süre içinde (30sn) anlamlı bir Türkçe kelime oluşturulur.</li>
                <li>Kelimenin harf sayısı kadar puan kazanırsınız.</li>
            </ul>

            <h3>🔢 2. BÖLÜM: BİR İŞLEM</h3>
            <ul>
                <li>6 sayı ve 100-999 arası bir hedef sayı verilir.</li>
                <li>Toplama, çıkarma, çarpma ve bölme (+, -, ×, ÷) kullanılır.</li>
                <li>Hedef sayıya yaklaştıkça puanınız artar (Tam: 10 puan, ±1: 9 puan).</li>
            </ul>

            <h3>🤖 OYUN MODLARI</h3>
            <p><strong>2 Kişi:</strong> Aynı telefonda sırayla oynanır.</p>
            <p><strong>Yapay Zekâ:</strong> Sistem rakibine karşı 3 zorluk seviyesinde yarışılır.</p>

            <footer style="margin-top: 2rem; border-top: 1px solid var(--glass-border); padding-top: 1rem; text-align: center;">
                <p style="color: var(--accent-color); font-weight: bold; margin-bottom: 0.2rem;">Programcı: Fatih PATIR</p>
                <p style="font-size: 0.8rem;">Bilişim Teknolojileri Öğretmeni &copy; 2025</p>
            </footer>
        `;
    }
};

window.InfoModal = InfoModal;
