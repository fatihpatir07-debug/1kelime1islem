const InfoModal = {
    init() {
        this.modal = document.getElementById('info-modal');
        this.closeBtn = this.modal ? this.modal.querySelector('.close-btn') : null;
        this.content = this.modal ? this.modal.querySelector('.info-content') : null;

        if (this.closeBtn) this.closeBtn.onclick = () => this.hide();
        if (this.modal) {
            this.modal.onclick = (e) => {
                if (e.target === this.modal) this.hide();
            };
        }

        this.renderContent();
    },

    show() {
        this.modal.classList.remove('hidden');
    },

    hide() {
        this.modal.classList.add('hidden');
    },

    renderContent() {
        if (!this.content) return;
        this.content.innerHTML = `
            <div style="text-align: center; margin-bottom: 20px;">
                <h2 style="color: var(--accent-color); font-size: 2rem;">ℹ️ NASIL OYNANIR?</h2>
            </div>
            
            <section style="margin-bottom: 25px;">
                <h3 style="color: var(--accent-color); border-left: 4px solid var(--accent-color); padding-left: 10px; margin-bottom: 15px;">🎮 OYUNUN AMACI</h3>
                <p>Kelime ve işlem turlarında en yüksek puanı toplayarak rakibini veya yapay zekayı mağlup etmektir.</p>
            </section>

            <section style="margin-bottom: 25px;">
                <h3 style="color: var(--accent-color); border-left: 4px solid var(--accent-color); padding-left: 10px; margin-bottom: 15px;">🔤 BİR KELİME</h3>
                <ul style="padding-left: 20px;">
                    <li>8 rastgele harf içinden en az 3 harfli anlamlı Türkçe kelimeler türetilir.</li>
                    <li><strong>Puanlama:</strong> Harf sayısı kadar puan kazanırsınız.</li>
                    <li>Sözlüğümüz binlerce güncel Türkçe kelimeyi kapsar.</li>
                </ul>
            </section>

            <section style="margin-bottom: 25px;">
                <h3 style="color: var(--accent-color); border-left: 4px solid var(--accent-color); padding-left: 10px; margin-bottom: 15px;">🔢 BİR İŞLEM</h3>
                <ul style="padding-left: 20px;">
                    <li>6 sayı kullanarak hedef sayıya ulaşmaya çalışın.</li>
                    <li><strong>Geri/İleri Al:</strong> Hatalı işlemleri geri alabilir veya ileri sarabilirsiniz.</li>
                    <li><strong>Sayı Kullanımı:</strong> Her sayıyı sadece bir kez kullanabilirsiniz.</li>
                    <li><strong>Puanlama:</strong> Tam sonuç 10 puan, ±9 farka kadar azalan puanlar verilir.</li>
                </ul>
            </section>

            <section style="margin-bottom: 25px;">
                <h3 style="color: var(--accent-color); border-left: 4px solid var(--accent-color); padding-left: 10px; margin-bottom: 15px;">⚙️ ÖZELLİKLER</h3>
                <ul style="padding-left: 20px;">
                    <li><strong>Ayarlar:</strong> Tur sayısını (1-10) değiştirebilir, tema seçebilir ve sesleri kapatabilirsiniz.</li>
                    <li><strong>Zeki Çözücü:</strong> Sunucu ve AI, turlar sonunda size en iyi çözüm adımlarını gösterir.</li>
                </ul>
            </section>

            <footer style="margin-top: 2rem; border-top: 1px solid var(--glass-border); padding-top: 1.5rem; text-align: center;">
                <p style="color: var(--accent-color); font-weight: 700; margin-bottom: 0.2rem;">Programcı: Fatih PATIR</p>
                <p style="font-size: 0.85rem; opacity: 0.8;">Bilişim Teknolojileri Öğretmeni &copy; 2025</p>
            </footer>
        `;
    }
};

window.InfoModal = InfoModal;
