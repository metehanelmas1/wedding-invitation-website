// ──────────────────────────────────────────────────────────────────────────
// DÜĞÜN DAVETİYESİ AYARLARI
// Buradaki tüm bilgileri kendine göre düzenleyebilirsin.
// ──────────────────────────────────────────────────────────────────────────

export const config = {
  // Çiftin isimleri
  bride: {
    name: "Gizem",
    role: "Gelin",
    parents: "Mustafa & Sema",
    initial: "G",
  },
  groom: {
    name: "Emir",
    role: "Damat",
    parents: "Ali & Elif",
    initial: "E",
  },

  // Düğün tarihi (geri sayım bu tarihe göre çalışır) — ISO formatı
  weddingDate: "2026-08-27T19:00:00",
  weddingDateLabel: "27 Ağustos 2026",

  // Açılış bölümü
  hero: {
    eyebrow: "DÜĞÜNÜMÜZ VAR",
    subtitle: "EVLENİYORUZ",
  },

  // Biz bölümü
  about: {
    eyebrow: "ALLAHIN EMRİYLE",
    title: "Bismillahirrahmannirrahiim.",
    text: '"Allah\'ın izni, rızası ve bereketiyle; evlatlarımızın bu kutsal evlilik bağında iki kalbi birleştireceğimiz mutlu günümüzde sizleri de aramızda görmekten onur duyarız."',
  },

  // Geri sayım altındaki ayet
  verse: {
    text: '"Kendileriyle huzur bulasınız diye sizin için türünüzden eşler yaratması ve aranızda bir sevgi ve merhamet var etmesi de O\'nun varlığının delillerindendir."',
    source: "- RÛM SURESİ: 21",
  },

  // Etkinlikler
  events: [
    {
      title: "KINA GECESİ",
      date: "PAZAR, 26 AĞUSTOS 2026",
      time: "Saat: 19:00'dan İtibaren",
      venue: "MASAL DAVET EVİ",
      address: ["Sarı caddesi", "204. sokak No:4 Beşiktaş/İstanbul"],
      icon: "henna",
    },
    {
      title: "DÜĞÜN",
      date: "PAZAR, 27 AĞUSTOS 2026",
      time: "Saat: 19:00'dan İtibaren",
      venue: "MASAL DÜĞÜN SALONU",
      address: ["Mavi caddesi", "205. sokak No:6 Beşiktaş/İstanbul"],
      icon: "wedding",
    },
  ],

  // Konum / Ulaşım
  location: {
    title: "Dijital Harita Navigasyonu",
    description:
      "Düğün törenimizin gerçekleşeceği mekana kolayca ulaşmak ve yol tarifi almak için aşağıdaki butona tıklayarak Google Maps navigasyon uygulamasını açabilirsiniz.",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Beşiktaş+İstanbul",
    routes: [
      { label: "Taksim metrosuna", value: "5 dakika" },
      { label: "Ramada hotelin", value: "sağında" },
      { label: "Dönercinin", value: "karşısı" },
    ],
  },

  // Hediye & Takı (IBAN bilgileri)
  gifts: {
    description:
      "Mutluluğumuzu paylaşmak adına düğün hediyesi veya dijital takı göndermek isteyen değerli misafirlerimiz, aşağıdaki hesap bilgilerini kullanabilirler:",
    accounts: [
      { label: "BANKA", iban: "TR12 0001 2345 6789 0000 0001 01", owner: "GİZEM" },
      { label: "BANKA", iban: "TR98 0001 7600 0734 4581 0000 02", owner: "EMİR" },
    ],
    notes: [
      {
        title: "En Güzel Dilekleriniz",
        text: "Bizler için en büyük hediye; varlığınız, dualarınız ve güzel dilekleriniz.",
      },
      {
        title: "Arzu Edenler İçin",
        text: "Hediye gönderimi tamamen siz değerli misafirlerimizin arzusuna bağlıdır.",
      },
    ],
  },

  // Kapanış mesajı
  closing: {
    text: "Bu mutlu günümüzde bizleri yalnız bırakmayarak sevincimize ve dualarımıza ortak olmanız, bizim için paha biçilemez bir onur ve mutluluk kaynağıdır.",
    signature: "Selam ve Dua İle...",
    couple: "GİZEM & EMİR",
  },
}

export type AppConfig = typeof config
