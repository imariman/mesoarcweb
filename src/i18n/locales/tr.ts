import type { SiteCopy } from "../types";

export const tr: SiteCopy = {
  meta: {
    title: "MesoArc — Antrenman Dönemleri, Haftalık Değerlendirme & Gelişim",
    description:
      "Kendi programını dönemler halinde uygulayanlar için gizlilik odaklı antrenman günlüğü. Dönemini planla, haftada bir değerlendir, neyin değiştiğini gör.",
  },
  a11y: {
    skipToContent: "İçeriğe geç",
    homeAria: "MesoArc ana sayfa",
    primaryNavAria: "Ana menü",
    legalNavAria: "Yasal ve destek bağlantıları",
    langSwitchAria: "Dil değiştir",
    themeToggleToLight: "Açık temaya geç",
    themeToggleToDark: "Koyu temaya geç",
    menuOpen: "Menüyü aç",
    menuClose: "Menüyü kapat",
  },
  nav: {
    features: "Özellikler",
    howItWorks: "Nasıl çalışır",
    privacy: "Gizlilik",
    faq: "SSS",
    download: "Uygulamayı edin",
  },
  store: {
    appleSmall: "İndirin",
    appleName: "App Store",
    appleComingSoonAria: "MesoArc App Store'da yakında",
    appleLiveAria: "MesoArc'ı App Store'dan indir",
    googleSmall: "Edinin",
    googleName: "Google Play",
    googleComingSoonAria: "MesoArc Google Play'de yakında",
    googleLiveAria: "MesoArc'ı Google Play'den indir",
    comingSoon: "Yakında",
  },
  hero: {
    badge: "iOS · Android · Apple Watch · Wear OS",
    titleLine1: "Programını takip et.",
    titleLine2: "Değişimi gör.",
    subtitle:
      "Salonda set set veri girmeni isteyen bir takipçi değil. Antrenman dönemini planla, haftada bir değerlendir, her programın sende neyi değiştirdiğini gör.",
    facts: ["Hesap gerektirmez", "876 hareket çevrimdışı", "17 dil desteği"],
    calloutLabel: "Aktif dönem",
    calloutValue: "4. / 8 hafta",
    calloutMeta: "%75 tutarlılık · 20 haftalık set",
    heroScreenAlt:
      "MesoArc Özet ekranı: 8 haftalık aktif antrenman döneminin 4. haftası, yüzde 75 tutarlılık, bu haftaki antrenmanlar ve kas haritası.",
  },
  metrics: [
    { value: "876", label: "Fotoğraflı hareket, tamamen çevrimdışı" },
    { value: "Haftada 1", label: "Sakin değerlendirme, salonda dikkat dağınıklığı yok" },
    { value: "17", label: "Uygulama dili, metrik ve emperyal birimler" },
    { value: "0", label: "Hesap, takipçi, reklam veya günlük sunucusu" },
  ],
  philosophy: {
    eyebrow: "Programını dönemler halinde yürütenler için",
    statement:
      "Set aralarında antrenmanını yap. Hafta sonunda gerçek sinyale bak.",
    sub: "MesoArc, antrenman planını gerçekten önemli sonuçlarla birleştirir — vücut ağırlığı, ölçüler, gelişim fotoğrafları ve referans hareketler — üstelik her seti veri girişine çevirmeden.",
  },
  showcase: {
    eyebrow: "MesoArc'ın içi",
    title: "Her dönem, sakin bir odakta.",
    subtitle:
      "MesoArc'tan gerçek ekranlar. Planlama, haftalık değerlendirme ve dönemler arası grafiklerin nasıl birleştiğini görmek için bir adımı seç.",
    slides: [
      {
        id: "overview",
        tabLabel: "Özet",
        eyebrow: "01 · Aktif dönem",
        title: "Döneminin neresinde olduğunu tek bakışta gör.",
        body: "Ana ekranı aktif antrenman dönemin yönetir: hafta şeridi, kayıtlı tutarlılık, bu haftanın antrenmanları ve kas haritası üzerindeki haftalık set dağılımı.",
        bullets: [
          "Aynı anda bir aktif dönem; sonraki planlarını taslak olarak sakla",
          "Hafta hücreleri tamamlanan haftalarla içinde bulunduğun haftayı net ayırır",
          "Günün antrenmanına tek dokunuşla aç veya erken değerlendirme yap",
        ],
        screenFile: "overview.webp",
        screenAlt:
          "MesoArc Özet ekranı: aktif antrenman dönemi, hafta şeridi, tutarlılık, haftalık antrenmanlar ve kas haritası önizlemesi.",
      },
      {
        id: "workout",
        tabLabel: "Günün Antrenmanı",
        eyebrow: "02 · Antrenman",
        title: "Bugünün antrenmanı tek dokunuş uzağında.",
        body: "Özet ekranından herhangi bir güne dokun: hareketler, set ve tekrar aralıkları, alternatif hareket ve notların hazır. Bitirdiğinde tek dokunuşla işaretle.",
        bullets: [
          "Set × tekrar hedefleri düzenli sayısal tipografiyle; dinlenme, RIR ve teknik etiketleriyle",
          "Herhangi bir hareket satırından doğrudan referans kaldırış kaydet",
          "İstersen antrenmanı Apple Watch veya Wear OS saatinden işaretle",
        ],
        screenFile: "workout-sheet.webp",
        screenAlt:
          "MesoArc antrenman sayfası: hareket listesi, set ve tekrar aralıkları, alternatif hareket, notlar ve tamamlandı düğmesi.",
      },
      {
        id: "plan",
        tabLabel: "Plan & Kas Haritası",
        eyebrow: "03 · Program oluşturucu",
        title: "Gerçek dönemler için kurgulanmış planlar.",
        body: "Düzenlenebilir tüm vücut, üst/alt, dambıl veya itiş/çekiş/bacak şablonlarıyla başla — ya da elindeki programı düz metin olarak yapıştır.",
        bullets: [
          "Kas haritası üst/alt göğüs ve omuz başları dahil haftalık planlanan setleri gösterir",
          "Set ve tekrarlarını kaybetmeden aynı hareket kalıbından alternatifle değiştir",
          "Yeni döneme geçerken yardımcı hareketleri akıllı rotasyonla yenile",
        ],
        screenFile: "program-workouts.webp",
        screenAlt:
          "MesoArc program detayı: haftalık antrenmanlar, hareket hedefleri ve ön/arka kas haritasında planlanan haftalık setler.",
      },
      {
        id: "checkin",
        tabLabel: "Haftalık Değerlendirme",
        eyebrow: "04 · Değerlendir",
        title: "Haftada bir sakin değerlendirme.",
        body: "Tamamlanan antrenmanları, vücut ağırlığını, seçtiğin vücut ölçülerini, enerji, toparlanma ve notlarını kaydet. Tüm alanlar isteğe bağlıdır.",
        bullets: [
          "Apple Health veya Health Connect'ten isteğe bağlı salt okunur otomatik doldurma",
          "Değerlendirme formunda hangi vücut ölçülerinin görüneceğini sen seç",
          "Önceki haftaları program geçmişinden istediğin zaman düzenle",
        ],
        screenFile: "checkin.webp",
        screenAlt:
          "MesoArc haftalık değerlendirme formu: tamamlanan antrenmanlar, vücut ağırlığı, bel, göğüs, kol ve yağ oranı alanları.",
      },
      {
        id: "progress",
        tabLabel: "Gelişim & Kaldırışlar",
        eyebrow: "05 · Sonuçlar",
        title: "Dönemler boyunca hikâyeyi anlatan rakamlar.",
        body: "Vücut ağırlığını, ölçülerini ve referans hareketlerini tek bir dönem içinde veya tüm geçmişin boyunca yargısız, tarafsız özetlerle takip et.",
        bullets: [
          "Haftalık değişim hızı (vücut ağırlığının yüzdesi ve haftalık kg/lb)",
          "Ağırlık, tekrar ve RIR ile tahmini 1RM gelişimini izle",
          "Dönemi kısa bir özet, dönem karşılaştırması ve temiz PDF raporuyla kapat",
        ],
        screenFile: "progress-weight.webp",
        screenAlt:
          "MesoArc Gelişim ekranı: vücut ağırlığı grafiği, son ölçüm, ilk kayıttan bu yana değişim ve haftalık değişim hızı.",
        secondaryScreenFile: "progress-lifts.webp",
        secondaryScreenAlt:
          "MesoArc Gelişim ekranı: referans hareket (Bench press) ağırlık grafiği ve dönemler arası değişim.",
        primaryToggleLabel: "Vücut ağırlığı",
        secondaryToggleLabel: "Referans hareketler",
      },
    ],
  },
  loop: {
    eyebrow: "Haftalık ritim",
    title: "Üç adım. Sıfır sürtünme.",
    subtitle:
      "Mezosiklüs mantığıyla kurulmuş bir sistem — çünkü gerçek fizik ve güç değişimi tek bir günde değil, 6 ila 12 haftalık dönemlerde ortaya çıkar.",
    steps: [
      {
        number: "01",
        title: "Dönemi planla",
        body: "2, 3, 4 veya 6 günlük bir şablon seç, sıfırdan oluştur ya da mevcut programını yapıştır. İlk günden önce kas haritasında haftalık hacmini gör.",
      },
      {
        number: "02",
        title: "Antrenman yap ve haftalık kaydet",
        body: "Antrenmanları telefonundan veya saatinden işaretle. Haftada bir kez kiloyu, seçtiğin ölçüleri, gelişim fotoğraflarını ve referans hareketleri gir.",
      },
      {
        number: "03",
        title: "Karşılaştır ve yeni döneme geç",
        body: "Dönemi bir özet ve PDF raporuyla kapat, önceki dönemlerle yan yana karşılaştır ve akıllı hareket rotasyonuyla yeni blokunu başlat.",
      },
    ],
  },
  bento: {
    eyebrow: "Tüm ekosistemin için tasarlandı",
    title: "Antrenman yaptığın her yerde sessizce yanında.",
    subtitle:
      "Yerel saat uygulamaları, düşünceli araçlar ve tam veri taşınabilirliği — sosyal akışlar veya karmaşık paneller olmadan.",
    items: [
      {
        icon: "watch",
        eyebrow: "Bilek eşlikçisi",
        title: "Apple Watch & Wear OS",
        body: "Aktif dönemini, haftanı, hareketlerini ve set/tekrar hedeflerini bileğinde gör. Yerleşik dinlenme sayacı, çevrimdışı tamamlama kuyruğu ve Uygulama Kilidi açıkken otomatik gizleme.",
        span: "wide",
      },
      {
        icon: "health",
        eyebrow: "İsteğe bağlı ve salt okunur",
        title: "Apple Health & Health Connect",
        body: "Haftalık değerlendirmeyi kilo, yağ oranı ve (Apple Health'te) bel ölçüsüyle otomatik doldur veya grafik için geçmiş kiloyu içe aktar. Sağlık uygulamasına veri yazmaz, cihazdan çıkmaz.",
      },
      {
        icon: "catalog",
        eyebrow: "Çevrimdışı kütüphane",
        title: "876 hareket & akıllı değişim",
        body: "Kas grubu, göğüs/omuz başı ve ekipmana göre filtrelenen fotoğraflı kataloğa göz at veya kendi hareketini ekle. Hareket kalıbına göre set ve tekrarını bozmadan alternatif seç.",
      },
      {
        icon: "camera",
        eyebrow: "Hayalet poz rehberi",
        title: "Tahminsiz gelişim fotoğrafları",
        body: "Hizalama çizgileri ve önceki fotoğrafının hayalet katmanıyla tutarlı kareler çek; yan yana veya katman kaydırıcıyla karşılaştır. Kamera EXIF verileri otomatik temizlenir.",
        span: "wide",
      },
      {
        icon: "widget",
        eyebrow: "Ritmini koru",
        title: "Ana ekran araç takımı & yerel hatırlatıcı",
        body: "Bu haftanın dönem durumunu ana ekranından takip et; haftada tek bir yerel bildirimle değerlendirmeni kaçırma.",
      },
      {
        icon: "export",
        eyebrow: "Verin senin dosyan",
        title: "PDF özetleri, CSV & şifreli yedekler",
        body: "Temiz dönem özetlerini PDF, ham kayıtları CSV olarak dışa aktar; iOS ile Android arasında istediğin zaman AES-256-GCM parola korumalı yedekle taşın.",
      },
    ],
  },
  privacySection: {
    eyebrow: "Tasarımdan gelen gizlilik",
    title: "Günlüğün bizim sunucularımızda değil, kendi cihazında durur.",
    subtitle:
      "Gelişim fotoğrafları ve vücut ölçüleri son derece kişiseldir. MesoArc en başından beri yerel öncelikli (local-first) kuruldu.",
    pillars: [
      {
        icon: "device",
        title: "Hesap yok, günlük sunucusu yok",
        body: "Uygulamayı aç ve hemen başla. Bir arka uç veritabanı işletmiyoruz; kayıtlarını, ölçülerini ve fotoğraflarını asla görmüyoruz.",
        detail: "%100 yerel depolama",
      },
      {
        icon: "shield",
        title: "İsteğe bağlı uçtan uca şifreli eşitleme",
        body: "Başlangıçta kapalıdır. iOS cihazlarında kendi özel iCloud'unla, Android'de Google Drive uygulama verinle yüklenmeden önce şifrelenerek eşitlenir.",
        detail: "XChaCha20-Poly1305 · 12 kelimelik BIP-39 anahtarı",
      },
      {
        icon: "lock",
        title: "Biyometrik kilit & uygulama değiştirici gizliliği",
        body: "Günlüğünü Face ID, Touch ID, parmak izi veya cihaz parolasıyla kilitle; uygulama değiştiricide içerik otomatik gizlensin.",
        detail: "Yalnızca cihaz içi kimlik doğrulama",
      },
      {
        icon: "eyeOff",
        title: "Sıfır reklam, sıfır analitik SDK",
        body: "Reklam kimliği, davranışsal telemetri veya üçüncü taraf izleyici yok — ne uygulamada ne de bu web sitesinde.",
        detail: "Yerel yazı tipleri · Sıfır takip çerezi",
      },
    ],
    policyLinkLabel: "Gizlilik Politikasının tamamını oku",
  },
  pricing: {
    eyebrow: "Şeffaf model",
    title: "Bugün ücretsiz. Yarın da net.",
    subtitle:
      "Mevcut sürüm, reklam veya uygulama içi satın alma olmadan yerel antrenman günlüğünün tamamını içerir.",
    free: {
      tag: "Mevcut sürüm",
      title: "MesoArc Ücretsiz",
      price: "Ücretsiz",
      caption: "Hesap yok · Reklam yok · Bu sürümde satın alma yok",
      points: [
        "Sınırsız yerel antrenman dönemi, şablonlar ve düz metin içe aktarma",
        "876 çevrimdışı hareket, kas haritası ve haftalık değerlendirmeler",
        "Vücut ağırlığı, ölçüler, referans hareketler ve gelişim fotoğrafları",
        "Apple Watch & Wear OS saat uygulamaları, widget ve Sağlık bağlantısı",
        "Uygulama kilidi, PDF özetleri, CSV dışa aktarım ve şifreli yedekler",
      ],
    },
    pro: {
      tag: "Planlanan yükseltme",
      title: "MesoArc Pro",
      price: "Planlanıyor",
      caption: "İsteğe bağlı gelecek yükseltme — yayınlanmadan önce uygulamada netçe gösterilir",
      points: [
        "Gelişmiş dönemler arası analizler, poz katmanları ve bulut eşitleme için planlanıyor",
        "Fiyat ve koşullar satın alma öncesinde App Store ve Google Play'de açıkça yer alır",
        "Temel yerel günlük ücretsiz kalır; Pro bittiğinde tüm verilerin sende kalır",
      ],
      note: "Mevcut sürümde hiçbir ücret alınmaz. Kart bilgisi veya gizli deneme yok.",
    },
  },
  faq: {
    eyebrow: "Sorular",
    title: "Bilmen gereken her şey.",
    subtitle:
      "MesoArc'ın nasıl çalıştığına dair net, dürüst yanıtlar — abartı ve küçük punto yok.",
    moreHelpPrefix: "Sorun giderme veya e-posta desteği mi arıyorsun?",
    moreHelpLink: "Destek sayfasına git",
    items: [
      {
        question: "Neden salonda set set kayıt yerine haftalık değerlendirme?",
        answer:
          "Programını bilen pek çok sporcu set aralarında telefona tek tek tekrar girmek istemez. MesoArc antrenman listeni ve hedeflerini elinin altında tutar, seansları telefondan veya saatten işaretlemeni sağlar ve gelişimi vücut ağırlığı, ölçüler, fotoğraflar ve referans kaldırışlarla sakin bir haftalık değerlendirmede toplar.",
      },
      {
        question: "MesoArc'ı kullanmak için hesap açmam gerekir mi?",
        answer:
          "Hayır. MesoArc hesabı veya kayıt duvarı yoktur. Uygulamayı aç, hedefini ve haftalık düzenini seç, cihazında hemen kaydetmeye başla.",
      },
      {
        question: "İsteğe bağlı bulut eşitleme cihazlar arasında nasıl çalışır?",
        answer:
          "Bulut eşitleme başlangıçta kapalıdır. Açtığında iOS cihazların kendi özel iCloud veritabanınla, Android cihazların ise Google Drive'ındaki gizli MesoArc uygulama veri klasörüyle (drive.appdata) eşitlenir. Veriler yüklenmeden önce yalnızca sende bulunan 12 kelimelik kurtarma ifadesinden türetilen anahtarla XChaCha20-Poly1305 kullanılarak şifrelenir. iCloud ile Google Drive birbiriyle eşitlenmez; iOS ve Android arasında geçiş için şifreli yedek dosyası kullanılır.",
      },
      {
        question: "Apple Health ve Health Connect bağlantısı nasıl çalışır?",
        answer:
          "İsteğe bağlıdır, başlangıçta kapalıdır ve kesinlikle salt okunurdur. MesoArc haftalık değerlendirmeni doldurmak için vücut ağırlığı, yağ oranı ve (Apple Health'te) bel ölçüsünü okuyabilir, istersen grafik için geçmiş kilo kayıtlarını içe aktarabilir. Sağlık uygulamasına veri yazmaz ve sağlık verilerini hiçbir sunucuya göndermez.",
      },
      {
        question: "Apple Watch ve Wear OS uygulamaları ne yapar?",
        answer:
          "Eşleştirilmiş saatin aktif dönemindeki antrenman günlerini, hareketleri, set/tekrar hedeflerini ve bu haftanın durumunu gösterir; böylece seansları bileğinden işaretleyebilir ve dinlenme sayacını çevrimdışı bile kullanabilirsin. Ölçüler, fotoğraflar, profil bilgileri ve notlar telefondan çıkmaz; Uygulama Kilidi açıkken saat program içeriğini gizler. Saat arayüzü şu an Türkçe ve İngilizce sunulur.",
      },
      {
        question: "MesoArc ücretsiz mi? MesoArc Pro ne durumda?",
        answer:
          "Mevcut sürüm tamamen ücretsizdir; reklam ve uygulama içi satın alma içermez. İleride isteğe bağlı bir MesoArc Pro yükseltmesi planlanmaktadır; herhangi bir satın alma açılmadan önce kapsamı ve fiyatı uygulamada açıkça gösterilecek ve günlüğün her zaman sende kalacaktır.",
      },
    ],
  },
  cta: {
    eyebrow: "Bir sonraki antrenman dönemine hazır mısın?",
    title: "Dönemi planla. Neyin değiştiğini gör.",
    subtitle:
      "iPhone, iPad, Android, Apple Watch ve Wear OS için gizlilik odaklı, çevrimdışı çalışan antrenman günlüğü.",
  },
  footer: {
    tagline:
      "Kendi programını dönemler halinde uygulayanlar için sakin, gizlilik odaklı antrenman günlüğü.",
    productHeading: "Ürün",
    legalHeading: "Yasal & Destek",
    backHome: "Ana sayfa",
    support: "Destek",
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Koşulları",
    contact: "İletişim",
    disclaimer:
      "MesoArc kişisel bir antrenman günlüğüdür; tıbbi hizmet, tıbbi cihaz veya kişiye özel koçluk değildir. Şablonlar düzenlenebilir örneklerdir; grafikler girdiğin kayıtları özetler.",
    copyright: "© 2026 MesoArc · Metehan Arıman.",
  },
  legal: {
    privacy: {
      metaTitle: "Gizlilik Politikası — MesoArc",
      metaDescription:
        "MesoArc gizlilik politikası: yerel öncelikli antrenman günlüğü, isteğe bağlı uçtan uca şifreli bulut eşitleme, salt okunur Sağlık bağlantısı, eşleştirilmiş saat uygulamaları; hesap, reklam ve analitik yok.",
      eyebrow: "Yasal",
      title: "Gizlilik Politikası",
      updatedLabel: "Son güncelleme: 12 Aralık 2026",
      leadHtml:
        'Bu Gizlilik Politikası, <strong>MesoArc</strong> mobil uygulamasının ve eşleştirilmiş saat uygulamalarının ("Uygulama", "biz") bilgilerinizi nasıl ele aldığını açıklar. Kısaca: <strong>antrenman günlüğünüz cihazınızda saklanır.</strong> MesoArc hesabı, geliştirici tarafından işletilen bir günlük sunucusu, reklam veya analitik SDK\'sı yoktur. Bulut eşitleme ve Sağlık bağlantısı isteğe bağlıdır, başlangıçta kapalıdır ve kontrolünüz altındadır.',
      tocLabel: "Bu sayfada",
      sections: [
        {
          id: "local-storage",
          heading: "1. Cihazınızda saklanan veriler",
          blocks: [
            {
              type: "p",
              html: "MesoArc aşağıdakileri cihazınızdaki yerel uygulama depolama alanında tutar:",
            },
            {
              type: "ul",
              items: [
                "Profil adınız, hedefiniz ve tercihleriniz (birimler, dil, görünüm, hatırlatma saati ve uygulama kilidi ayarı)",
                "Antrenman programları: antrenman günleri, hareketler, setler, tekrar aralıkları, teknikler, dinlenme hedefleri, RIR, alternatif hareketler ve notlar",
                "Tamamlanan antrenmanlar ve haftalık değerlendirmeler; vücut ağırlığı, vücut ölçüleri, enerji, toparlanma ve notlar dahil",
                "Referans hareket kayıtları (ağırlık, tekrar ve RIR) ve Uygulamanın bunlardan hesapladığı özetler",
                "Seçtiğiniz gelişim fotoğrafları; Uygulamanın özel klasörüne kopyalanır, tarih, poz etiketi ve notlarıyla birlikte saklanır",
              ],
            },
            {
              type: "p",
              html: "Uygulamayı hesap açmadan kullanabilirsiniz. Günlük içeriği bize gönderilmez; bu içeriği göremez, erişemez ve kurtaramayız.",
            },
          ],
        },
        {
          id: "no-tracking",
          heading: "2. Hesap, analitik ve reklam yoktur",
          blocks: [
            {
              type: "ul",
              items: [
                "MesoArc'ta kullanıcı hesabı veya kayıt yoktur.",
                "Günlüğünüzü alan bir sunucu işletmeyiz.",
                "Uygulamada reklam SDK'sı, reklam tanımlayıcısı veya analitik SDK'sı bulunmaz.",
                "Adınızı, e-posta adresinizi, konumunuzu veya kişilerinizi toplamayız.",
                "Bu web sitesinde analitik, reklam veya takip çerezi yoktur. Site, tema seçiminizi hatırlamak için bunu tarayıcınızın yerel depolamasına kaydeder. Yazı tipleri doğrudan bu siteden sunulur; bu nedenle tarayıcınız yazı tiplerini yüklemek için Google'a veya başka bir sağlayıcıya bağlanmaz. Siteyi sunan barındırma sağlayıcısı standart sunucu istek kayıtları tutabilir.",
              ],
            },
          ],
        },
        {
          id: "cloud-sync",
          heading: "3. İsteğe bağlı, uçtan uca şifreli bulut eşitleme",
          blocks: [
            {
              type: "p",
              html: "Bulut eşitleme başlangıçta kapalıdır. Ayarlar'dan açarsanız:",
            },
            {
              type: "ul",
              items: [
                "<strong>iOS:</strong> günlük kayıtları ve fotoğraflar, cihazınızda oturum açılmış iCloud hesabının özel iCloud veritabanı üzerinden eşitlenir. Verileriniz yüklenmeden önce cihazınızda şifrelenir; şifreleme anahtarı yalnızca kendi cihazlarınızda bulunur, bu nedenle Apple iCloud kopyanızın içeriğini okuyamaz.",
                "<strong>Android:</strong> Google Drive'ınızdaki gizli MesoArc uygulama veri klasörüne eşitlenir. Eşitlemeyi açarken Google ile oturum açarsınız; MesoArc yalnızca Uygulamanın kendi uygulama veri klasörünü kapsayan <code>drive.appdata</code> iznini ister.",
                "<strong>Şifreleme:</strong> kayıtlar ve fotoğraflar, size bir kez gösterilen 12 kelimelik BIP-39 kurtarma ifadesinden türetilen bir anahtarla yüklenmeden önce cihazınızda şifrelenir (XChaCha20-Poly1305). İfade hiçbir yerde saklanmaz; her cihaz türetilen anahtarı kendi Keychain veya Keystore alanında tutar. Bulut sağlayıcınız yalnızca şifreli veriyi saklar; ifade veya eşitlenen veriler bize hiçbir zaman ulaşmaz.",
                "Cihaz tercihleri, uygulama kilidi, hatırlatmalar ve içe aktarılan sağlık geçmişi her cihazda ayrı kalır. Eşitleme yalnızca aynı sağlayıcıyı kullanan cihazlar arasında çalışır; iCloud ve Google Drive birbiriyle eşitlenmez.",
                "Apple veya Google, iCloud ya da Google Drive'ı işletmek için gereken hesap ve teknik bilgileri kendi gizlilik politikası kapsamında işler. iOS'ta iCloud, değişiklikleri bildirmek için Uygulamayı sessiz sistem bildirimleriyle uyandırabilir; bunlar ekranda bir şey göstermez ve bildirim izni gerektirmez.",
              ],
            },
            {
              type: "p",
              html: "Kurtarma ifadesi tüm cihazlarda kaybolursa şifreli bulut günlüğü biz dahil hiç kimse tarafından okunamaz.",
            },
          ],
        },
        {
          id: "health",
          heading: "4. Apple Health ve Health Connect",
          blocks: [
            {
              type: "p",
              html: "iOS'ta Apple Health veya Android'de Health Connect bağlantısı isteğe bağlıdır ve başlangıçta kapalıdır. Açıldığında MesoArc, haftalık değerlendirmeleri önceden doldurmak için yalnızca vücut ağırlığı, vücut yağ oranı ve (Apple Health'te) bel ölçüsünü; ayrıca grafik için içe aktarmayı seçerseniz geçmiş vücut ağırlığını okur.",
            },
            {
              type: "p",
              html: "MesoArc, Apple Health veya Health Connect'e hiçbir zaman veri yazmaz ve sağlık verilerini yayıncıya ya da üçüncü taraflara göndermez. İçe aktarılan kilo geçmişi ve bağlantı ayarı cihazınızda kalır; bulut eşitlemeye, MesoArc yedek dosyalarına veya CSV dışa aktarımlarına dahil edilmez. Yalnızca bir haftalık değerlendirmede kaydetmeyi seçtiğiniz değerler günlük kaydına dönüşür ve eşitleme açıksa uçtan uca şifreli olarak eşitlenir.",
            },
            {
              type: "p",
              html: "İçe aktarılan geçmişi Ayarlar'dan kaldırabilir, bağlantıyı kesebilir, Tüm verileri sil ile her şeyi temizleyebilir veya erişimi istediğiniz zaman Apple Health, Health Connect ya da cihaz ayarlarınızdan geri alabilirsiniz.",
            },
          ],
        },
        {
          id: "watch",
          heading: "5. Eşleştirilmiş saat uygulamaları",
          blocks: [
            {
              type: "p",
              html: "MesoArc'ı eşleştirilmiş bir Apple Watch'ta veya Wear OS saatinde kullanırsanız telefon saate aktif programın adını, başlangıç tarihini ve süresini, antrenman günlerini, set ve tekrar hedefleriyle hareketleri, bu haftaki tamamlanan antrenmanları ve uygulama dilini gönderir. Saat en son kopyayı saklar ve tamamlanan antrenmanları telefona geri gönderir. Ölçüler, fotoğraflar, profil, notlar ve performans geçmişi saate gönderilmez.",
            },
            {
              type: "p",
              html: "Uygulama kilidi açıkken saat program içeriği almaz. Uygulama kilidini açtığınızda veya tüm verileri sildiğinizde saat bağlı değilse, yeniden bağlanana kadar önceki kopyasını saklar. MesoArc'ı saatten kaldırmak saatteki kopyayı siler. Wear OS'ta MesoArc'ı telefondan kaldırdığınızda saat uygulaması yüklü kalır; bu yüzden onu saatten de kaldırın.",
            },
          ],
        },
        {
          id: "permissions",
          heading: "6. Cihaz izinleri",
          blocks: [
            {
              type: "ul",
              items: [
                "<strong>Kamera ve fotoğraflar:</strong> kamera erişimi yalnızca MesoArc içinde isteğe bağlı poz rehberiyle gelişim fotoğrafı çekerken kullanılır. Canlı kamera önizleme kareleri yalnızca cihaz belleğinde işlenir, kaydedilmez ve hiçbir yere gönderilmez; kaydedilen fotoğraflar kamera EXIF meta verileri temizlenerek cihazda saklanır. Fotoğraf arşivi erişimi yalnızca arşivinizden fotoğraf seçtiğinizde kullanılır.",
                "<strong>Bildirimler:</strong> isteğe bağlı haftalık hatırlatma için kullanılır; bu, cihazınızda zamanlanan yerel bir bildirimdir ve bunun için push bildirim sunucusu kullanılmaz.",
                "<strong>Cihaz kimlik doğrulaması:</strong> isteğe bağlı uygulama kilidi için kullanılır. MesoArc yalnızca kimlik doğrulama sonucunu alır; parmak izinizi, yüz verilerinizi veya cihaz parolanızı almaz.",
              ],
            },
            {
              type: "p",
              html: "Bu izinleri istediğiniz zaman cihaz ayarlarınızdan değiştirebilirsiniz.",
            },
          ],
        },
        {
          id: "backups",
          heading: "7. Yedekler, dışa aktarım ve paylaşım",
          blocks: [
            {
              type: "p",
              html: "Şifreli yedek dosyaları günlüğünüzü ve fotoğraflarınızı içerir ve seçtiğiniz bir parolayla korunur (PBKDF2-HMAC-SHA256 ile türetilen anahtarla AES-256-GCM). Parola kaydedilmez ve kurtarılamaz. PDF ve CSV raporları şifreli veya parola korumalı değildir.",
            },
            {
              type: "p",
              html: "Yedek, PDF veya CSV dosyası yalnızca siz kaydetmeyi ya da paylaşmayı seçtiğinizde Uygulamadan çıkar. Seçtiğiniz hedefler bu dosyaları kendi gizlilik politikaları kapsamında saklayabilir veya aktarabilir. Cihazınızın ya da işletim sisteminin yedekleme ayarları da yerel uygulama verilerini etkileyebilir.",
            },
          ],
        },
        {
          id: "purchases",
          heading: "8. Satın almalar",
          blocks: [
            {
              type: "p",
              html: "MesoArc'ın mevcut sürümünde uygulama içi satın alma yoktur. İleride isteğe bağlı ücretli bir yükseltme (MesoArc Pro) sunulabilir. Bu durumda ödemeler App Store veya Google Play tarafından işlenir ve satın almalar mümkün olmadan önce, satın alma doğrulaması için kullanılacak hizmeti de belirterek bu politikayı güncelleriz. Günlük kayıtları, ölçüler ve fotoğraflar böyle bir hizmete gönderilmez.",
            },
          ],
        },
        {
          id: "retention",
          heading: "9. Saklama ve silme",
          blocks: [
            {
              type: "p",
              html: "Kayıtlar, siz silene kadar yerel uygulama depolama alanında kalır. <strong>Ayarlar → Tüm verileri sil</strong> yerel günlüğü, uygulamadaki fotoğraf kopyalarını, önbellekteki dışa aktarımları ve tercihleri kaldırır. MesoArc'ta bir fotoğrafı silmek uygulamadaki kopyasını kaldırır; fotoğraf arşivinizdeki aslı korunur.",
            },
            {
              type: "p",
              html: "Eşitleme açıkken kayıt silmeleri bir sonraki başarılı eşitlemede bulut hesabınıza iletilir. Eşitlemeyi kapatmak aktarımları durdurur ve bu cihazdaki eşitleme verilerini ve şifreleme anahtarını kaldırır, ancak bulut kopyalarını silmez. Bir silmenin eşitlenmesi, saklanan bulut geçmişini veya eski fotoğraf dosyalarını fiziksel olarak silmez; MesoArc bulut depolama alanını sağlayıcınız üzerinden (iCloud ayarları veya Google Drive'daki gizli uygulama verileri) yönetebilir ya da kaldırabilirsiniz. Daha önce dışa aktarılan dosyalar, paylaşılan kopyalar, işletim sistemi yedekleri ve fotoğraf arşivindeki asıllar ayrıca silinmelidir.",
            },
          ],
        },
        {
          id: "rights",
          heading: "10. Hukuki sebepler, haklarınız ve yurt dışına aktarım",
          blocks: [
            {
              type: "p",
              html: '<strong>Veri sorumlusu.</strong> Uygulama günlüğünüzü bize göndermez. Metehan Arıman (bireysel geliştirici) yalnızca bize gönderdiğiniz e-postalar için veri sorumlusudur. Destek e-postalarını, yasa daha uzun bir süre öngörmedikçe yalnızca size yanıt vermek ve takip için gereken süre boyunca saklarız. İletişim: <a href="mailto:hello@metehanariman.com">hello@metehanariman.com</a>.',
            },
            {
              type: "p",
              html: "<strong>Hukuki sebepler.</strong> AB veya Birleşik Krallık GDPR'ı, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ya da benzeri yasaların uygulandığı durumlarda şu hukuki sebeplere dayanırız:",
            },
            {
              type: "ul",
              items: [
                "<strong>Meşru menfaat:</strong> destek mesajlarınıza yanıt vermek.",
                "<strong>Açık rıza ve izinler:</strong> bulut eşitleme, Apple Health / Health Connect, kamera ve fotoğraflar, hatırlatıcı ve uygulama kilidi yalnızca siz açtığınızda veya sistem iznini verdiğinizde çalışır. Rızanızı, özelliği Uygulamada kapatarak ya da izni cihaz veya sağlayıcı ayarlarınızdan kaldırarak istediğiniz zaman geri alabilirsiniz; bu, geri almadan önceki işlemeyi etkilemez.",
                "<strong>Hukuki yükümlülük:</strong> yasaların gerektirdiği kayıtları tutmak.",
              ],
            },
            {
              type: "p",
              html: '<strong>İlgili kişi olarak haklarınız.</strong> Yaşadığınız yere bağlı olarak; kişisel verilerinizin işlenip işlenmediğini öğrenme ve bunlara erişme, düzeltilmesini veya silinmesini isteme, bir kopyasını alma, işlemeye itiraz etme veya işlemenin kısıtlanmasını isteme, rızanızı geri alma ve bir veri koruma otoritesine (Türkiye\'de Kişisel Verileri Koruma Kurulu\'na) şikâyette bulunma haklarına sahip olabilirsiniz; KVKK kapsamındaki haklarınız Kanun\'un 11. maddesinde sayılmıştır. Günlüğünüz yalnızca cihazlarınızda ve kendi bulut hesabınızda bulunur; bu nedenle Uygulamada görüntüleyebilir, dışa aktarabilir ve silebilirsiniz; ona erişimimiz yoktur. Talepleriniz için <a href="mailto:hello@metehanariman.com">hello@metehanariman.com</a> adresine yazın. Yürürlükteki hukukun öngördüğü sürelerde (KVKK kapsamında en geç 30 gün içinde) yanıt veririz.',
            },
            {
              type: "p",
              html: "<strong>Hizmet sağlayıcılar ve yurt dışına aktarım.</strong> Uygulama, günlüğünüzü alan hizmet sağlayıcılar kullanmaz. Eşitlemeyi açarsanız Apple (iCloud) veya Google (Google Drive), şifreli verileri kendi gizlilik politikası kapsamında kendi hesabınızda saklar; bu, ülkeniz dışındaki sunucuları içerebilir.",
            },
          ],
        },
        {
          id: "children",
          heading: "11. Çocukların gizliliği",
          blocks: [
            {
              type: "p",
              html: "MesoArc, 16 yaş ve üzeri içindir; daha küçük yaştakilerin kişisel verilerini bilerek işlemiyoruz. MesoArc, çocuklar dahil hiç kimseden kişisel bilgi toplamaz: günlük içeriği cihazda veya kullanıcının kendi bulut hesabında kalır. Sorusu olan ebeveyn veya veliler aşağıdaki adresten bize ulaşabilir.",
            },
          ],
        },
        {
          id: "changes-contact",
          heading: "12. Değişiklikler ve iletişim",
          blocks: [
            {
              type: "p",
              html: "Uygulama veya verileri ele alış biçimi değişirse bu sayfayı ve yukarıdaki tarihi güncelleriz. Önemli değişiklikler ayrıca Uygulamada veya mağaza sürüm notlarında belirtilir.",
            },
            {
              type: "p",
              html: 'Bu politikayla ilgili sorularınız için: <a href="mailto:hello@metehanariman.com">hello@metehanariman.com</a>. Bize yazdığınızda mesajınızı ve eklemeyi seçtiğiniz bilgileri alırız. Bilerek paylaşmayı seçmedikçe gelişim fotoğraflarınızı, ölçülerinizi, parolalarınızı, kurtarma ifadenizi veya yedek dosyalarınızı göndermeyin.',
            },
          ],
        },
      ],
    },
    terms: {
      metaTitle: "Kullanım Koşulları — MesoArc",
      metaDescription:
        "MesoArc kullanım koşulları: lisans, ücretsiz kullanım, planlanan isteğe bağlı Pro, verileriniz ve yedekler, tıbbi tavsiye olmadığı ve sorumluluk sınırı.",
      eyebrow: "Yasal",
      title: "Kullanım Koşulları",
      updatedLabel: "Son güncelleme: 12 Aralık 2026",
      leadHtml:
        'Bu Kullanım Koşulları ("Koşullar"), <strong>MesoArc</strong> mobil uygulamasını ve eşleştirilmiş saat uygulamalarını ("Uygulama") kullanımınızı düzenler. Uygulamayı indirerek veya kullanarak bu Koşulları kabul etmiş olursunuz. İndirme işleminiz için App Store veya Google Play koşulları da geçerlidir.',
      tocLabel: "Bu sayfada",
      sections: [
        {
          id: "not-medical",
          heading: "1. Tıbbi tavsiye veya koçluk değil, bir günlük",
          blocks: [
            {
              type: "p",
              html: "<strong>MesoArc bir antrenman günlüğüdür. Tıbbi hizmet, tıbbi cihaz veya kişiye özel antrenman koçu değildir.</strong> Herhangi bir rahatsızlığa tanı koymaz, tedavi etmez veya önlemez; egzersiz reçete etmez. Şablonlar düzenlenebilir örneklerdir, uymanız gereken talimatlar değildir. Grafikler ve karşılaştırmalar girdiğiniz kayıtları özetler; bir değişimin nedenini açıklamaz ve sonuçlar birçok etkene bağlıdır.",
            },
            {
              type: "p",
              html: "Size uygun antrenmanı seçmek sizin sorumluluğunuzdadır. Yeni bir programa başlamadan önce uzman görüşü almayı düşünün; ağrı veya olağan dışı belirtiler hissederseniz durun ve tıbbi yardım alın.",
            },
          ],
        },
        {
          id: "license",
          heading: "2. Lisans",
          blocks: [
            {
              type: "p",
              html: 'Size, bu Koşullara ve Uygulamayı indirdiğiniz mağazanın kurallarına tabi olmak üzere; sahip olduğunuz veya kontrol ettiğiniz cihazlarda, kişisel ve ticari olmayan kullanım için kişisel, münhasır olmayan, devredilemez ve geri alınabilir bir lisans veriyoruz. Apple platformlarında Apple\'ın <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer" target="_blank">Lisanslı Uygulama Son Kullanıcı Lisans Sözleşmesi (Standart EULA)</a> da geçerlidir; Android\'de indirme ve satın almalarınıza <a href="https://play.google.com/about/play-terms/" rel="noopener noreferrer" target="_blank">Google Play Hizmet Şartları</a> uygulanır.',
            },
          ],
        },
        {
          id: "pricing",
          heading: "3. Ücret ve ileride sunulabilecek satın almalar",
          blocks: [
            {
              type: "ul",
              items: [
                "Uygulamanın mevcut sürümü ücretsizdir; uygulama içi satın alma veya reklam içermez.",
                "İleride isteğe bağlı ücretli bir yükseltme (MesoArc Pro) sunulabilir. Sunulursa özellikleri, fiyatı ve ödeme koşulları satın almadan önce Uygulamada gösterilir ve App Store veya Google Play tarafından onaylanır; bu Koşulları da önceden güncelleriz.",
                "Mağazada açıkça satın alma onayı vermediğiniz sürece sizden hiçbir ücret alınmaz.",
              ],
            },
          ],
        },
        {
          id: "data-backups",
          heading: "4. Verileriniz, yedekler ve eşitleme",
          blocks: [
            {
              type: "p",
              html: 'Günlüğünüz, <a href="/tr/privacy.html">Gizlilik Politikamızda</a> açıklandığı gibi cihazınızda saklanır. Kayıtlarınız ve fotoğraflarınız üzerindeki tüm haklar sizde kalır. Cihazınızdan ve yedeklerinizden siz sorumlusunuz; yalnızca cihazınızda saklanan verileri kurtaramayız.',
            },
            {
              type: "ul",
              items: [
                "Yedek parolanızı ve 12 kelimelik kurtarma ifadenizi güvenle saklayın. İkisi de tarafımızca kurtarılamaz.",
                "Eşitleme kapalıyken bir yedeği geri yüklemek mevcut günlüğün yerini alır; bu yüzden önce mevcut günlüğü yedekleyin. Eşitleme açıkken geri yüklenen yedek mevcut günlükle birleştirilir.",
                "Bulut eşitleme anlık değildir ve yalnızca aynı sağlayıcıyı kullanan cihazlar arasında çalışır (iOS'ta iCloud, Android'de Google Drive).",
                "PDF ve CSV dosyaları şifreli değildir. Nereye kaydedileceğine veya kiminle paylaşılacağına siz karar verirsiniz.",
              ],
            },
          ],
        },
        {
          id: "third-party",
          heading: "5. Üçüncü taraf hizmetleri",
          blocks: [
            {
              type: "p",
              html: "İsteğe bağlı eşitleme kendi iCloud veya Google Drive hesabınızı, isteğe bağlı sağlık bağlantısı Apple Health veya Health Connect'i, saat uygulamaları ise Apple ve Google'ın saat bağlantı hizmetlerini kullanır. Bu hizmetler Apple veya Google tarafından kendi koşullarıyla sunulur. Kullanılabilirlikleri cihazınıza, işletim sisteminize, hesabınıza ve bölgenize bağlı olabilir.",
            },
          ],
        },
        {
          id: "acceptable-use",
          heading: "6. Kabul edilebilir kullanım",
          blocks: [
            {
              type: "p",
              html: "Yasanın açıkça izin verdiği durumlar dışında Uygulamayı tersine mühendisliğe tabi tutmamayı, kopyalamamayı, yeniden satmamayı veya dağıtmamayı; işleyişine müdahale etmemeyi ve yürürlükteki yasalara, mağaza politikalarına veya başkalarının haklarına aykırı kullanmamayı kabul edersiniz.",
            },
          ],
        },
        {
          id: "ip",
          heading: "7. Fikri mülkiyet",
          blocks: [
            {
              type: "p",
              html: "Tasarımı, markası ve kodu dahil Uygulama, geliştiricisinin mülkiyetindedir ve ilgili fikri mülkiyet yasalarıyla korunur. Uygulamadaki hareket kataloğu, kamu malı olan free-exercise-db veri setine dayanır; hareket adları ve açıklamaları özgün İngilizce metinleriyle korunur. Bu Koşullar size MesoArc adı veya logosu üzerinde herhangi bir hak vermez.",
            },
          ],
        },
        {
          id: "warranties",
          heading: "8. Garanti reddi",
          blocks: [
            {
              type: "p",
              html: 'Yasaların izin verdiği azami ölçüde Uygulama, hiçbir garanti verilmeksizin "olduğu gibi" ve "mevcut olduğu şekliyle" sunulur. Uygulamanın kesintisiz veya hatasız çalışacağını, hatırlatmaların her zaman iletileceğini (iletim cihaz ayarlarınıza ve işletim sistemine bağlıdır) ya da eşitleme veya saat aktarımlarının her zaman tamamlanacağını garanti etmeyiz.',
            },
          ],
        },
        {
          id: "liability",
          heading: "9. Sorumluluğun sınırlandırılması",
          blocks: [
            {
              type: "p",
              html: "Yasaların izin verdiği azami ölçüde; dolaylı, arızi, özel veya sonuç niteliğindeki zararlardan ya da Uygulamayı kullanımınızdan kaynaklanan herhangi bir yaralanma, sağlık sonucu veya veri kaybından sorumlu değiliz. Bu Koşullardaki hiçbir hüküm, yürürlükteki yasaya göre sınırlandırılamayan sorumluluğu sınırlamaz.",
            },
          ],
        },
        {
          id: "changes",
          heading: "10. Uygulamada ve bu Koşullarda değişiklikler",
          blocks: [
            {
              type: "p",
              html: "Özellikleri değiştirebilir veya sonlandırabiliriz. Bu Koşulları güncelleyebiliriz; güncel sürüm her zaman tarihiyle birlikte bu sayfada yer alır. Yasanın gerektirdiği durumlarda değişiklikler yürürlüğe girmeden önce ayrıca bildirimde bulunuruz.",
            },
          ],
        },
        {
          id: "consumer-rights",
          heading: "11. Tüketici haklarınız",
          blocks: [
            {
              type: "p",
              html: "Bu Koşullardaki hiçbir hüküm, ikamet ettiğiniz ülkede yasal olarak feragat edilemeyen tüketici haklarınızı veya başvuru yollarınızı ortadan kaldırmaz.",
            },
          ],
        },
        {
          id: "contact",
          heading: "12. İletişim",
          blocks: [
            {
              type: "p",
              html: 'Bu Koşullarla ilgili sorularınız için <a href="mailto:hello@metehanariman.com">hello@metehanariman.com</a> adresine yazabilir veya <a href="/tr/support.html">Destek sayfasını</a> ziyaret edebilirsiniz.',
            },
          ],
        },
      ],
    },
    support: {
      metaTitle: "Destek — MesoArc",
      metaDescription:
        "MesoArc destek: antrenman dönemleri, haftalık değerlendirmeler, Apple Health, bulut eşitleme, yedekler, saat uygulamaları ve iletişim bilgileri.",
      eyebrow: "Yardım Merkezi",
      title: "Destek",
      responseNote: "Genellikle 1–2 iş günü içinde yanıt veririz.",
      introHtml:
        "<strong>MesoArc</strong> ile ilgili yardıma mı ihtiyacın var? Bize ulaşmanın en hızlı yolu e-posta. Lütfen uygulama sürümünü, cihazını ve işletim sistemi sürümünü, soruna yol açan adımlarla birlikte yaz.",
      emailButton: "E-posta ile destek al",
      emailSubject: "MesoArc destek",
      emailNotice:
        "Bilerek paylaşmayı seçmedikçe gelişim fotoğraflarını, ölçülerini, parolalarını, kurtarma ifadeni veya yedek dosyalarını gönderme.",
      faqTitle: "Sık sorulan sorular",
      faqs: [
        {
          question: "Bir antrenman dönemine nasıl başlarım?",
          answerHtml:
            "<strong>Programlar → Yeni program</strong> bölümünü aç, bir plan seç ve antrenmanları kendine göre düzenle. Sıfırdan program oluşturabilir veya bir antrenman planını metin olarak yapıştırabilirsin. Aynı anda yalnızca bir program aktif olabilir; başlangıç ölçüleri isteğe bağlıdır.",
        },
        {
          question: "Haftalık değerlendirme nasıl çalışır?",
          answerHtml:
            "<strong>Özet</strong> ekranında tamamladığın antrenmanları işaretle ve haftalık değerlendirmeyi kaydet. Kilo, vücut ölçüleri, enerji, toparlanma ve notların hepsi isteğe bağlıdır. Önceki haftaları program geçmişinden düzenleyebilirsin.",
        },
        {
          question: "Apple Health veya Health Connect nasıl bağlanır?",
          answerHtml:
            "<strong>Ayarlar</strong> bölümünden Apple Health (iOS) veya Health Connect (Android) bağlantısını açabilirsin. Bağlantı kesinlikle salt okunurdur: MesoArc haftalık değerlendirmeni kilo, yağ oranı ve (iOS'ta) bel ölçüsüyle önceden doldurabilir ve istersen grafik için geçmiş kilo verisini cihaz dışına çıkarmadan içe aktarabilir.",
        },
        {
          question: "Yeni bir cihaza nasıl geçerim?",
          answerHtml:
            "Aynı platformdaki başka bir cihaz için <strong>Ayarlar</strong>'dan bulut eşitlemeyi aç; iOS'ta aynı iCloud hesabını, Android'de aynı Google hesabını kullan. Ardından yeni cihazda kurulum sırasında eşitlemeyi açıp kurtarma ifadeni gir. İki cihazda da eşitleme bitene kadar MesoArc'ı açık tut. iCloud ve Google Drive birbiriyle eşitlenmez; iPhone ile Android arasında geçiş için Ayarlar'da şifreli bir yedek oluştur, kontrolündeki bir yere kaydet ve yeni cihazda geri yükle. PDF ve CSV dosyaları rapordur; bunlardan geri yükleme yapılamaz.",
        },
        {
          question: "Kurtarma ifademi veya yedek parolamı kaybettim",
          answerHtml:
            "İkisi de kurtarılamaz; bunlar bize hiçbir zaman ulaşmaz. Zaten eşitlenen cihazlar anahtarlarını korur ve eşitlemeye devam eder, ancak yeni bir cihaz ifade olmadan katılamaz. Baştan başlamak için eşitlemeyi kapat, iCloud ayarlarından veya Google Drive'daki gizli uygulama verilerinden MesoArc verilerini kaldır, ardından günlüğünün bulunduğu bir cihazda eşitlemeyi yeniden aç ve gösterilen kurtarma ifadesini kaydet. Parolası olmayan bir yedek geri yüklenemez; bu yüzden parolayı ayrı bir yerde sakla.",
        },
        {
          question: "Fotoğraflar açılmıyor veya kamera engelli",
          answerHtml:
            "Erişim reddedildiyse cihaz ayarlarından MesoArc için kamera veya fotoğraf erişimine izin verip tekrar dene. MesoArc'ta bir fotoğrafı silmek uygulamadaki kopyasını kaldırır; fotoğraf arşivindeki aslı korunur.",
        },
        {
          question: "Hatırlatmalarım görünmüyor",
          answerHtml:
            "Haftalık hatırlatma yerel bir bildirimdir. MesoArc için bildirimlere izin verildiğinden ve Odak ya da Rahatsız Etme modunun onları sessize almadığından emin ol. Bildirimlerin ulaşması cihaz ayarlarına bağlıdır.",
        },
        {
          question: 'Saatte hiçbir şey görünmüyor veya tamamlama "bekliyor" diyor',
          answerHtml:
            'Telefonda aktif bir dönemle MesoArc\'ı aç; mevcut hafta saate gönderilir. Uygulama kilidi açıkken saat bilerek program içeriği göstermez. "Bekliyor", saatin tamamlamayı kaydettiği ama telefonun henüz onaylamadığı anlamına gelir; aktarımı bitirmek için telefondaki uygulamayı aç.',
        },
        {
          question: "Ücretli bir sürüm var mı?",
          answerHtml:
            "Henüz yok. Mevcut sürümde uygulama içi satın alma bulunmuyor. İsteğe bağlı bir MesoArc Pro planlanıyor; ayrıntıları, herhangi bir satın alma mümkün olmadan önce uygulamada gösterilecek.",
        },
      ],
      contactTitle: "Doğrudan iletişim",
      contactBody: "Metehan Arıman · hello@metehanariman.com",
    },
  },
};
