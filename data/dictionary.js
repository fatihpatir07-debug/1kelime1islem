const DICTIONARY = [
    "ELMA", "ARMUT", "KALEM", "KİTAP", "BİLGİ", "ZEKA", "KELİME", "İŞLEM",
    "TÜRKİYE", "ANKARA", "YAZILIM", "ÜRETİM", "BAŞARI", "OYUN", "DENEME",
    "GÜZEL", "HARİKA", "KODLAMA", "ZAMAN", "SÜRE", "HEDEF", "PUAN", "YARIŞ",
    "BİLGİSAYAR", "MATEMATİK", "GELECEK", "EĞİTİM", "OKUL", "ÖĞRENCİ", "ÖĞRETMEN",
    "OKUL", "SINIF", "KÜTÜPHANE", "LABORATUVAR", "KANTİN", "SPOR", "BEDEN", "MÜZİK",
    "DERS", "SINAV", "ZEKİ", "AKIL", "MANTIK", "STRATEJİ", "MODERN", "MOBİL",
    "DOKTOR", "HEMŞİRE", "HASTANE", "ECZANE", "İLAÇ", "REÇETE", "MUAYENE", "TEDAVİ",
    "BARIŞ", "SEVGİ", "SAYGI", "HUZUR", "MUTLU", "YAŞAM", "DÜNYA", "EVREN",
    "AVUKAT", "HAKİM", "ADLİYE", "MAHKEME", "DAVA", "HUKUK", "ADALET", "HAK",
    "GÜNEŞ", "YILDIZ", "DENİZ", "ORMAN", "TOPRAK", "HAVA", "ATEŞ", "DOĞA",
    "EKONOMİ", "TİCARET", "BANKA", "PARA", "BORSA", "ALTIN", "DOVİZ", "YATIRIM",
    "KÜLTÜRK", "SANAT", "MÜZİK", "RESİM", "TİYATRO", "SİNEMA", "KİTAPLIK",
    "SANAYİ", "FABRİKA", "ÜRETİM", "İHRACAT", "İTHALAT", "LOJİSTİK", "NAKLİYE",
    "BAHÇE", "ÇİÇEK", "BÖCEK", "KUŞLAR", "BALIK", "HAYVAN", "İNSAN", "DOST",
    "TURİZM", "OTEL", "TATİL", "DENİZ", "KUM", "GÜNEŞ", "REZERVASYON", "GEZİ",
    "KARDEŞ", "ANNE", "BABA", "AİLE", "ÇOCUK", "GENÇ", "YAŞLI", "SAĞLIK",
    "TARIM", "ÇİFTÇİ", "TARLA", "HASAT", "TOHUM", "GÜBRE", "SULAMA", "TRAKTÖR",
    "SABAH", "AKŞAM", "GECE", "GÜNDÜZ", "HAFTA", "AYLAR", "MEVSİM", "BAHAR",
    "SİYASET", "MECLİS", "PARTİ", "SEÇİM", "OYLAMA", "BAŞKAN", "BAKAN", "MİLLET",
    "YEMEK", "EKMEK", "SUYLA", "MEYVE", "SEBZE", "MUTFAK", "SOFRA", "TABAK",
    "KAŞIK", "ÇATAL", "BIÇAK", "BARDAK", "SÜRAHİ", "DOLAP", "MASALAR", "SANDALYE",
    "KAPI", "PENCERE", "DUVAR", "TAVAN", "TABAN", "LAMBA", "AYNA", "HALI",
    "PERDE", "YATAK", "YORGAN", "YASTIK", "HAVLU", "SABUN", "ŞAMPUAN", "FIRÇA",
    "TARAK", "AYNA", "GÖZLÜK", "SAAT", "YÜZÜK", "KOLYE", "KÜPE", "BİLEZİK",
    "ÇANTA", "AYAKKABI", "TERLİK", "ÇORAP", "PANTOLON", "GÖMLEK", "CEKET", "KAZAK",
    "HIRKA", "YELEK", "MANTO", "PALTO", "ŞAPKA", "ELDİVEN", "ATKI", "BERE",
    "ARABA", "OTOBÜS", "TREN", "UÇAK", "GEMİ", "BİSİKLET", "MOTOR", "YOLCU",
    "DURAK", "LİMAN", "HAVAALANI", "İSTASYON", "BİLET", "YOLCULUK", "TATİL", "GEZİ",
    "ŞEHİR", "KÖYÜM", "KASABA", "SOKAK", "CADDE", "MEYDAN", "PARKLAR", "KÖPRÜ",
    "DENİZCİ", "ASKER", "POLİS", "DOKTOR", "HEMŞİRE", "MÜHENDİS", "MİMAR", "AVUKAT",
    "HAKİM", "SAVCI", "YAZAR", "ŞAİR", "RESSAM", "HEYKEL", "MÜZE", "KALE",
    "SARAY", "CAMİ", "KİLİSE", "HAVRA", "OKULDA", "HASTANE", "POSTANE", "BANKA",
    "FABRİKA", "DÜKKAN", "MARKET", "PAZAR", "MANAV", "KASAP", "FIRIN", "KAHVE",
    "TAVŞAN", "KAPLAN", "ASLAN", "ZÜRAFA", "FİLLER", "MAYMUN", "KÖPEK", "KEDİCİ",
    "ÖRDREK", "TAVUK", "HOROZ", "KAZLAR", "KARTAL", "ŞAHİN", "DOĞAN", "SERÇE"
];

if (window.WordLogic && window.WordLogic.init) {
    window.WordLogic.init(DICTIONARY);
} else {
    console.error("WordLogic NOT FOUND during Dictionary load!");
    document.addEventListener('DOMContentLoaded', () => {
        if (window.WordLogic && window.WordLogic.init) window.WordLogic.init(DICTIONARY);
    });
}
