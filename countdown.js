/* ==========================================================================
   STARKNET L1 · POST-QUANTUM CHRONOMETER ENGINE
   Live UTC Countdown · EN/TR i18n · Horological Canvas · Web Crypto Hash Lab
   ========================================================================== */

(() => {
  'use strict';

  // Exact announcement timestamp decoded from X Snowflake ID 2128529650976473282
  const ANNOUNCEMENT_MS = Date.parse('2026-12-03T16:39:49Z');
  const TARGETS = {
    testnet: {
      ms: Date.parse('2027-01-17T16:39:49Z'), // Exactly +45 days from Dec 3, 2026 16:39:49 UTC
      totalDays: 45,
      iso: '2027-01-17T16:39:49Z',
    },
    mainnet: {
      ms: Date.parse('2027-03-31T23:59:59Z'), // End of Q1 2027 target window
      totalDays: 118,
      iso: '2027-03-31T23:59:59Z',
    },
  };

  // Bilingual dictionary (English + Turkish)
  const I18N = {
    en: {
      pageTitle: 'Starknet L1 · Post-Quantum Countdown',
      navManifesto: 'Vision',
      navCrypto: 'PQAI Architecture',
      navPillars: 'Four Rules',
      navRoadmap: 'Roadmap',
      navOfficial: 'starknet.io/L1',
      metaTrack: 'PQAI BASE LAYER',
      metaAnnounced: 'DEC 03, 2026 ANNOUNCEMENT',
      metaHorizon: '100-YEAR HORIZON',
      heroTitleMain: 'Starknet L1',
      heroTitleSub: 'Post-Quantum, AI\u2011Ready.',
      heroLead:
        'An independent, hash-based base layer for <strong>STRK</strong> and real-world assets — engineered with ZK-STARK verification to keep money safe for a hundred years.',
      tabTestnet: 'Public Testnet',
      tabTestnetTag: '45 DAYS',
      tabMainnet: 'L1 Mainnet',
      tabMainnetTag: 'Q1 2027',
      tzLocal: 'LOCAL',
      unitDays: 'Days',
      unitHours: 'Hours',
      unitMinutes: 'Minutes',
      unitSeconds: 'Seconds',
      progressCaptionTestnet: '45-day sprint elapsed since Dec 3, 2026 announcement',
      progressCaptionMainnet: 'Q1 2027 mainnet horizon elapsed since Dec 3, 2026 announcement',
      targetLabelTestnet: "Estimated Public Testnet Target (+45d from Eli's post)",
      targetLabelMainnet: 'Q1 2027 Mainnet Target Horizon (End of Q1 Window)',
      targetReachedTestnet: '45-day public testnet target reached · check official Starknet channels',
      targetReachedMainnet: 'Q1 2027 target window reached · check official Starknet channels',
      dayCounter: (day, total) => `DAY ${String(day).padStart(2, '0')} / ${total}`,
      btnShareX: 'Share on X',
      btnCalendar: 'Add .ics',
      btnCopy: 'Copy Link',
      toastCopied: 'Countdown link copied to clipboard',
      toastCalendar: 'Calendar reminder (.ics) downloaded',
      shareTweetTestnet: (d, h) =>
        `${d}d ${h}h until Starknet L1's 45-day post-quantum public testnet target. Hash-based signatures & ZK-STARKs built to keep assets safe for 100 years. @Starknet @EliBenSasson`,
      shareTweetMainnet: (d, h) =>
        `${d}d ${h}h left in the Q1 2027 target window for Starknet L1's post-quantum mainnet launch. @Starknet @EliBenSasson`,
      sig45: 'Public testnet launch target from Dec 3, 2026 announcement',
      sigMainnet: 'Target window for Starknet L1 post-quantum mainnet',
      sigVote: 'STRK voting power supporting independent L1 research (Oct 2026)',
      sigVolume: 'Transaction volume secured by STARK proofs since June 2020',
      sec01Kicker: 'THE INFLECTION',
      sec01Title: 'The world we all thought we knew is over.',
      sec01Sub:
        'AI is accelerating mathematical research and software exploitation alike. Financial infrastructure built on elliptic-curve assumptions cannot wait until after a breakthrough to migrate.',
      eliVisionQuote:
        '“I feel like the ground is falling from beneath our feet, because AI is challenging the math and code assumptions I once held sacred.”',
      eliRole: 'StarkWare Co-Founder · Co-Inventor of ZK-STARKs',
      tweetBody:
        '“I\'ve spent my career in cryptography. AI is challenging the security of our financial systems. We\'ve prepared for this day for the past 8 years. <strong>In 45 days, the testnet for Starknet L1 will launch: Quantum-resistant, to keep assets safe for 100 years.</strong>”',
      linkReadPost: 'Read X announcement',
      linkReadVision: 'Read L1 vision paper',
      sec02Kicker: 'PQAI FOUNDATION',
      sec02Title: 'Why an independent hash-based Layer 1.',
      sec02Sub:
        "A Layer 2 can upgrade its wallets, yet final settlement still moves at the host chain's timetable. Building Starknet L1 gives STRK holders full post-quantum protection across both execution and settlement — years ahead of legacy timelines.",
      compLegacyLabel: 'Legacy Elliptic-Curve Chains',
      compLegacyTitle: "Exposed to Shor's Algorithm & Transition Lag",
      compLegacy1Title: 'Elliptic-curve signature assumptions',
      compLegacy1Desc:
        'Quantum algorithms already show how to derive private keys from public keys; AI-driven algorithmic improvements could lower the hardware threshold unexpectedly.',
      compLegacy2Title: 'Multi-year host-chain migration lag',
      compLegacy2Desc:
        'Ethereum targets post-quantum core readiness around late 2029. Every month spent waiting is a month long-term holders lose to migrate safely.',
      compLegacy3Title: 'Complex base-layer attack surface',
      compLegacy3Desc:
        'Monolithic execution on L1 expands protocol complexity, making formal verification harder as AI accelerates vulnerability discovery.',
      compStarkLabel: 'Starknet L1 · Post-Quantum Base Layer',
      compStarkTitle: 'Hash-Based Signatures & ZK-STARK Settlement',
      compStark1Title: '100% hash-based authorization from genesis',
      compStark1Desc:
        'Every base-layer signature uses cryptographic hash functions — the same post-quantum primitive that has powered STARK proofs since 2020.',
      compStark2Title: 'Independent settlement with STRK hard cap',
      compStark2Desc:
        'STRK becomes the native L1 asset securing both the vault layer and L2s above it, with issuance declining over time toward a hard cap.',
      compStark3Title: 'Applications stay on Starknet L2',
      compStark3Desc:
        'Programmable privacy and high-throughput apps remain on L2 while settling ZK-STARK proofs directly onto the lean, auditable L1 vault.',
      labTitle: 'Interactive Hash-Based Authorization & Deliberation Preview',
      labBadge: 'LIVE WEB CRYPTO · SHA-256 COMMITMENT',
      labPayloadLabel: 'Base-Layer Transfer Intent',
      labDelayLabel: 'Deliberation Finality Delay (Rule 02)',
      labKeyLeaf: 'Hash-Based Authorization Leaf (SHA-256)',
      labKeyRoot: 'STARK Commitment Root (Payload + Delay Policy)',
      labKeyFinality: 'Finality Window & Defense Status',
      labFinalityInstant: 'Immediate finality · 0h intervention window · No Elliptic Curves',
      labFinalityDelayed: (hours, timeStr) =>
        `${hours}h cancellation guard · Finalizes ${timeStr} · Shor-immune hash scheme`,
      sec03Kicker: 'DESIGN PRINCIPLES',
      sec03Title: 'Four rules govern Starknet L1.',
      sec03Sub:
        'Lean, decentralized, and permissionless by construction — engineered so the protocol can adapt its cryptography without ever freezing your sovereignty.',
      pillar1Title: 'Simplicity',
      pillar1Desc:
        'The base layer strictly holds and moves assets. Complex applications and financial services run on layers above it — keeping L1 small, leaving less code to attack and enabling rigorous verification.',
      pillar1Spec: 'MINIMAL ATTACK SURFACE · L2 EXECUTION · ZK-STARK VERIFICATION',
      pillar2Title: 'Deliberation',
      pillar2Desc:
        'You choose how long an outgoing transfer must wait before becoming final. If you detect an unauthorized move, that time-lock gives you the window to cancel it before funds leave your control.',
      pillar2Spec: 'USER-DEFINED FINALITY DELAY · PRE-SETTLEMENT INTERVENTION',
      pillar3Title: 'Agility',
      pillar3Desc:
        'The protocol natively supports multiple signature schemes. If any scheme ever comes under cryptographic threat, holders can transition cleanly to stronger schemes as research advances.',
      pillar3Spec: 'CRYPTO-AGILE MULTI-SCHEME · FUTURE-PROOF UPGRADEABILITY',
      pillar4Title: 'Vigilance',
      pillar4Desc:
        'Security teams can broadcast real-time cryptographic alerts. You decide which teams to trust and whether their warnings automatically extend delays on your pending transfers.',
      pillar4Spec: 'OPT-IN SECURITY ALERTS · ADAPTIVE DEFENSIVE DELAYS',
      sec04Kicker: 'DEPLOYMENT TIMELINE',
      sec04Title: 'From governance signal to post-quantum mainnet.',
      sec04Sub:
        'Every milestone leading to an open-source, community-governed post-quantum base layer for STRK and settling L2s.',
      statusCompleted: 'Completed',
      statusInProgress: 'In Progress',
      statusActive: 'Active Countdown',
      statusUpcoming: 'Upcoming',
      statusTarget: 'Mainnet Target',
      rm1Date: 'Oct 15–22, 2026',
      rm1Title: 'Community Snapshot Signal',
      rm1Desc:
        '93.52% of STRK voting power backed researching an independent, post-quantum Layer 1 settlement chain.',
      rm2Date: 'Dec 03, 2026',
      rm2Title: 'Vision Paper & 45-Day Countdown Announced',
      rm2Desc:
        'Eli Ben-Sasson and Starknet unveiled starknet.io/L1 and set a 45-day public testnet target alongside a Q1 2027 mainnet goal.',
      rm3Date: 'Dec 2026',
      rm3Title: 'Open-Source Repository & Technical Specs',
      rm3Desc:
        'Release of open-source testnet code and technical papers covering L1 architecture, STRK hard-cap supply rules, and governance votes.',
      rm4Date: '~Jan 17, 2027',
      rm4Title: 'Starknet L1 Public Testnet Target (45 Days)',
      rm4Desc:
        'Estimated 45 days after the Dec 3, 2026 announcement. Public testing of hash-based signatures, deliberation delays, and STARK verification.',
      rm5Date: 'Early 2027',
      rm5Title: 'Governance Vote & Starknet L2 Settlement',
      rm5Desc:
        'STRK holders vote on final mainnet parameters while Starknet L2 prepares ZK-STARK proof settlement onto the new L1.',
      rm6Date: 'Q1 2027',
      rm6Title: 'Starknet L1 Mainnet Launch',
      rm6Desc:
        'Starknet L1 becomes the post-quantum source of truth for STRK ownership, with declining issuance converging toward a hard cap.',
      closingQuote:
        '“The technology protecting your money may change many times in your lifetime. The decision about how to spend it should still be yours.”',
      ctaVision: 'Explore Starknet L1 Vision ↗',
      ctaTweet: 'Eli Ben-Sasson on X ↗',
      footerDisclaimer:
        "Community-built countdown tracker. The public testnet estimate adds exactly 45 days to Eli Ben-Sasson's December 3, 2026 16:39:49 UTC announcement (Jan 17, 2027 16:39:49 UTC), and the mainnet tab tracks the Q1 2027 target window (ending Mar 31, 2027). Proposed designs and launch targets remain subject to further development, audits, and STRK governance votes. Not financial or investment advice.",
    },
    tr: {
      pageTitle: 'Starknet L1 · Kuantum Dayanıklı Geri Sayım',
      navManifesto: 'Vizyon',
      navCrypto: 'PQAI Mimarisi',
      navPillars: '4 Temel Kural',
      navRoadmap: 'Yol Haritası',
      navOfficial: 'starknet.io/L1',
      metaTrack: 'PQAI TEMEL KATMANI',
      metaAnnounced: '3 ARALIK 2026 DUYURUSU',
      metaHorizon: '100 YILLIK GÜVENLİK',
      heroTitleMain: 'Starknet L1',
      heroTitleSub: 'Kuantum Sonrası, Yapay Zekaya Hazır.',
      heroLead:
        '<strong>STRK</strong> ve gerçek dünya varlıkları için bağımsız, hash tabanlı bir temel katman — varlıkları yüz yıl boyunca güvende tutmak için ZK-STARK doğrulamasıyla tasarlandı.',
      tabTestnet: 'Açık Testnet',
      tabTestnetTag: '45 GÜN',
      tabMainnet: 'L1 MAINNET',
      tabMainnetTag: 'Q1 2027',
      tzLocal: 'YEREL',
      unitDays: 'Gün',
      unitHours: 'Saat',
      unitMinutes: 'Dakika',
      unitSeconds: 'Saniye',
      progressCaptionTestnet: '3 Aralık 2026 duyurusundan bu yana geçen 45 günlük süreç',
      progressCaptionMainnet: '3 Aralık 2026 duyurusundan Q1 2027 mainnet ufkuna ilerleme',
      targetLabelTestnet: 'Tahmini Açık Testnet Hedefi (Eli duyurusu + 45 gün)',
      targetLabelMainnet: 'Q1 2027 Mainnet Hedef Penceresi (Çeyrek Sonu)',
      targetReachedTestnet: '45 günlük açık testnet hedefine ulaşıldı · resmi Starknet duyurularını kontrol edin',
      targetReachedMainnet: 'Q1 2027 mainnet hedef penceresine ulaşıldı · resmi Starknet duyurularını kontrol edin',
      dayCounter: (day, total) => `${String(day).padStart(2, '0')}. GÜN / ${total}`,
      btnShareX: "X'te Paylaş",
      btnCalendar: 'Takvime Ekle',
      btnCopy: 'Linki Kopyala',
      toastCopied: 'Geri sayım bağlantısı panoya kopyalandı',
      toastCalendar: 'Takvim hatırlatıcısı (.ics) indirildi',
      shareTweetTestnet: (d, h) =>
        `Kuantuma dayanıklı Starknet L1 açık testnet hedefine ${d} gün ${h} saat kaldı! Hash tabanlı imzalar ve ZK-STARK ile 100 yıllık güvenlik. @Starknet @EliBenSasson`,
      shareTweetMainnet: (d, h) =>
        `Starknet L1 kuantum dayanıklı mainnet Q1 2027 hedef penceresinde ${d} gün ${h} saat kaldı. @Starknet @EliBenSasson`,
      sig45: '3 Aralık 2026 duyurusundan itibaren açık testnet hedef süresi',
      sigMainnet: 'Kuantuma dayanıklı Starknet L1 mainnet hedef penceresi',
      sigVote: 'Bağımsız L1 araştırmasına destek veren STRK oy oranı (Ekim 2026)',
      sigVolume: 'Haziran 2020’den beri STARK kanıtlarıyla korunan işlem hacmi',
      sec01Kicker: 'KIRILMA NOKTASI',
      sec01Title: 'Bildiğimizi sandığımız dünya sona erdi.',
      sec01Sub:
        'Yapay zeka hem matematiksel kırılımları hem de yazılım açıklarının keşfini hızlandırıyor. Eliptik eğri varsayımlarına dayalı finansal altyapı, tehdit gerçekleştikten sonra geçiş yapmayı bekleyemez.',
      eliVisionQuote:
        '“Ayaklarımın altından zeminin kaydığını hissediyorum; çünkü yapay zeka bir zamanlar kutsal saydığım matematik ve kod varsayımlarına meydan okuyor.”',
      eliRole: 'StarkWare Kurucu Ortağı · ZK-STARK Eş Mucidi',
      tweetBody:
        '“Kariyerimi kriptografide geçirdim. Yapay zeka finansal sistemlerimizin güvenliğini zorluyor. Son 8 yıldır bu güne hazırlandık. <strong>45 gün içinde Starknet L1 testneti başlıyor: Varlıkları 100 yıl güvende tutacak kuantuma dayanıklı temel katman.</strong>”',
      linkReadPost: 'X duyurusunu oku',
      linkReadVision: 'L1 vizyon belgesini oku',
      sec02Kicker: 'PQAI TEMELİ',
      sec02Title: 'Neden bağımsız, hash tabanlı bir Layer 1?',
      sec02Sub:
        'Bir Layer 2 kendi cüzdanlarını güçlendirebilir ancak nihai mutabakat hâlâ ana ağın takvimine bağlı kalır. Bağımsız Starknet L1, STRK sahiplerine hem yürütme hem mutabakat katmanında yıllar öncesinden tam kuantum koruması sağlar.',
      compLegacyLabel: 'Geleneksel Eliptik Eğri Ağları',
      compLegacyTitle: 'Shor Algoritması ve Geçiş Gecikmesi Riski',
      compLegacy1Title: 'Eliptik eğri imza varsayımları',
      compLegacy1Desc:
        'Kuantum algoritmaları açık anahtardan özel anahtar elde etmenin yolunu zaten gösteriyor; yapay zeka destekli iyileştirmeler donanım eşiğini beklenenden erken düşürebilir.',
      compLegacy2Title: 'Yıllar süren ana ağ geçiş gecikmesi',
      compLegacy2Desc:
        'Ethereum çekirdek kuantum dönüşümü için 2029 sonunu hedefliyor. Beklenen her ay, uzun vadeli varlık sahiplerinin güvenli geçiş süresinden eksiliyor.',
      compLegacy3Title: 'Karmaşık temel katman saldırı yüzeyi',
      compLegacy3Desc:
        'L1 üzerinde monolitik yürütme kod tabanını büyütür; yapay zeka açık keşfini hızlandırırken formal doğrulamayı zorlaştırır.',
      compStarkLabel: 'Starknet L1 · Kuantum Sonrası Temel Katman',
      compStarkTitle: 'Hash Tabanlı İmzalar ve ZK-STARK Mutabakatı',
      compStark1Title: 'Başlangıçtan itibaren %100 hash tabanlı imza',
      compStark1Desc:
        'Temel katmandaki her imza kriptografik hash fonksiyonlarına dayanır — 2020’den beri STARK kanıtlarına güç veren kuantum dayanıklı matematik.',
      compStark2Title: 'Üst sınırlı STRK ile bağımsız mutabakat',
      compStark2Desc:
        'STRK, hem L1 kasasını hem üzerindeki L2’leri güvence altına alan yerel varlık olur; ihraç oranı zamanla azalarak sabit bir arz tavanına yaklaşır.',
      compStark3Title: 'Uygulamalar Starknet L2’de kalır',
      compStark3Desc:
        'Programlanabilir gizlilik ve ölçeklenebilir uygulamalar L2’de çalışmaya devam eder, ZK-STARK kanıtları yalın L1 katmanında doğrulanır.',
      labTitle: 'Canlı Hash Tabanlı Yetkilendirme ve Düşünme Süresi Önizlemesi',
      labBadge: 'CANLI WEB CRYPTO · SHA-256 TAAHHÜDÜ',
      labPayloadLabel: 'Temel Katman Transfer Niyeti',
      labDelayLabel: 'Düşünme Süresi / Kesinleşme Gecikmesi (Kural 02)',
      labKeyLeaf: 'Hash Tabanlı İmza Yaprağı (SHA-256)',
      labKeyRoot: 'STARK Taahhüt Kökü (İşlem + Gecikme Politikası)',
      labKeyFinality: 'Kesinleşme Penceresi ve Savunma Durumu',
      labFinalityInstant: 'Anında kesinleşme · 0 saat müdahale penceresi · Eliptik Eğri Yok',
      labFinalityDelayed: (hours, timeStr) =>
        `${hours} saat iptal kalkanı · Kesinleşme: ${timeStr} · Shor-dayanıklı hash şeması`,
      sec03Kicker: 'TASARIM İLKELERİ',
      sec03Title: 'Starknet L1’i yöneten dört temel kural.',
      sec03Sub:
        'Yalın, merkeziyetsiz ve izinsiz mimari — kriptografi değişirken paranız üzerindeki egemenliğiniz hiç kesintiye uğramasın diye tasarlandı.',
      pillar1Title: 'Sadelik (Simplicity)',
      pillar1Desc:
        'Temel katman yalnızca varlıkları tutar ve taşır. Karmaşık uygulamalar ve finansal servisler üst katmanlarda çalışır; daha az kod, daha küçük saldırı yüzeyi ve sıkı denetim sağlar.',
      pillar1Spec: 'MİNİMAL SALDIRI YÜZEYİ · L2 YÜRÜTME · ZK-STARK DOĞRULAMA',
      pillar2Title: 'Düşünme Süresi (Deliberation)',
      pillar2Desc:
        'Bir transferin kesinleşmeden önce ne kadar bekleyeceğini siz belirlersiniz. Yetkisiz bir hareket fark ederseniz, varlıklar çıkmadan işlemi durdurma şansınız olur.',
      pillar2Spec: 'KULLANICI TANIMLI GECİKME · KESİNLEŞME ÖNCESİ MÜDAHALE',
      pillar3Title: 'Çeviklik (Agility)',
      pillar3Desc:
        'Protokol aynı anda birden fazla imza şemasını destekler. Bir algoritma tehdit altına girerse, sistem durmadan daha güçlü şemalara geçiş yapılabilir.',
      pillar3Spec: 'ÇOKLU İMZA ŞEMASI · GELECEĞE UYUMLU KRİPTO-ÇEVİKLİK',
      pillar4Title: 'Teyakkuz (Vigilance)',
      pillar4Desc:
        'Güvenlik ekipleri canlı tehdit uyarıları yayınlayabilir. Hangi ekiplere güveneceğinizi ve uyarılarının bekleyen transfer gecikmenizi otomatik uzatıp uzatmayacağını siz seçersiniz.',
      pillar4Spec: 'İSTEĞE BAĞLI GÜVENLİK UYARILARI · ADAPTİF SAVUNMA GECİKMESİ',
      sec04Kicker: 'YOL HARİTASI',
      sec04Title: 'Topluluk oylamasından kuantum dayanıklı mainnete.',
      sec04Sub:
        'STRK ve üst katman ağlar için açık kaynaklı, topluluk yönetişimli kuantum dayanıklı L1’e giden kilometre taşları.',
      statusCompleted: 'Tamamlandı',
      statusInProgress: 'Devam Ediyor',
      statusActive: 'Aktif Geri Sayım',
      statusUpcoming: 'Yaklaşan',
      statusTarget: 'Mainnet Hedefi',
      rm1Date: '15–22 Eki 2026',
      rm1Title: 'Topluluk Snapshot Oylaması',
      rm1Desc:
        'STRK oy gücünün %93,52’si bağımsız ve kuantuma dayanıklı bir Layer 1 mutabakat ağı araştırılmasını onayladı.',
      rm2Date: '03 Ara 2026',
      rm2Title: 'Vizyon Belgesi ve 45 Günlük Geri Sayım',
      rm2Desc:
        'Eli Ben-Sasson ve Starknet, starknet.io/L1 vizyonunu yayınlayarak 45 günlük açık testnet ve Q1 2027 mainnet hedefini açıkladı.',
      rm3Date: 'Aralık 2026',
      rm3Title: 'Açık Kaynak Kod ve Teknik Belgeler',
      rm3Desc:
        'Testnet reposunun açık kaynak olarak yayınlanması; L1 mimarisi, STRK sabit arz tavanı kuralları ve yönetişim oylamalarının paylaşılması.',
      rm4Date: '~17 Oca 2027',
      rm4Title: 'Starknet L1 Açık Testnet Hedefi (45 Gün)',
      rm4Desc:
        '3 Aralık 2026 duyurusundan tam 45 gün sonrası. Hash tabanlı imzalar, düşünme süresi kalkanı ve STARK doğrulamasının herkese açık testi.',
      rm5Date: '2027 Başı',
      rm5Title: 'Yönetişim Oylaması ve L2 Mutabakat Geçişi',
      rm5Desc:
        'STRK sahipleri nihai mainnet tasarımını oylar; Starknet L2, ZK-STARK kanıtlarını yeni L1 üzerinde doğrulamaya hazırlanır.',
      rm6Date: 'Q1 2027',
      rm6Title: 'Starknet L1 Mainnet Başlangıcı',
      rm6Desc:
        'Starknet L1, STRK sahipliğinin kuantum dayanıklı ana kayıt katmanı olur; ihraç oranı azalarak sabit arz üst sınırına yaklaşır.',
      closingQuote:
        '“Paranızı koruyan teknoloji ömrünüz boyunca birçok kez değişebilir. Onu nasıl harcayacağınıza dair karar ise her zaman size ait kalmalıdır.”',
      ctaVision: 'Starknet L1 Vizyonunu İncele ↗',
      ctaTweet: "Eli Ben-Sasson X Duyurusu ↗",
      footerDisclaimer:
        'Topluluk tarafından geliştirilen takip sayacıdır. Açık testnet tahmini, Eli Ben-Sasson’ın 3 Aralık 2026 16:39:49 UTC duyurusuna tam 45 gün eklenerek (17 Ocak 2027 16:39:49 UTC) hesaplanmıştır; mainnet sekmesi Q1 2027 hedef penceresini (31 Mart 2027 sonu) izler. Tasarımlar ve tarihler geliştirme, güvenlik denetimleri ve STRK yönetişim oylamalarına bağlı olarak değişebilir. Yatırım tavsiyesi değildir.',
    },
  };

  // Application state
  const state = {
    lang: resolveInitialLang(),
    mode: 'testnet', // 'testnet' | 'mainnet'
    tz: 'utc', // 'utc' | 'local'
    delayHours: 24,
    lastRemaining: { d: 0, h: 0, m: 0, s: 0 },
    pointer: { x: 0, y: 0, targetX: 0, targetY: 0 },
  };

  function resolveInitialLang() {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'tr' || param === 'en') return param;
    try {
      const saved = window.localStorage.getItem('starknet_l1_lang');
      if (saved === 'tr' || saved === 'en') return saved;
    } catch (_) {
      // Ignore storage access restrictions
    }
    const navLang = (navigator.language || '').toLowerCase();
    return navLang.startsWith('tr') ? 'tr' : 'en';
  }

  // DOM references
  const dom = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    minutes: document.getElementById('cd-minutes'),
    seconds: document.getElementById('cd-seconds'),
    progressBar: document.getElementById('progress-bar'),
    progressFill: document.getElementById('progress-fill'),
    progressPct: document.getElementById('progress-pct'),
    progressCaption: document.getElementById('progress-caption'),
    targetLabel: document.getElementById('target-label'),
    targetTime: document.getElementById('target-time'),
    dayCounter: document.getElementById('day-counter'),
    dialSubsecond: document.getElementById('dial-subsecond'),
    tabTestnet: document.getElementById('tab-testnet'),
    tabMainnet: document.getElementById('tab-mainnet'),
    tzUtc: document.getElementById('tz-utc'),
    tzLocal: document.getElementById('tz-local'),
    langEn: document.getElementById('lang-en'),
    langTr: document.getElementById('lang-tr'),
    btnShareX: document.getElementById('btn-share-x'),
    btnCalendar: document.getElementById('btn-calendar'),
    btnCopyLink: document.getElementById('btn-copy-link'),
    labPayload: document.getElementById('lab-payload'),
    labLeafHash: document.getElementById('lab-leaf-hash'),
    labRootHash: document.getElementById('lab-root-hash'),
    labFinalityStatus: document.getElementById('lab-finality-status'),
    delayButtons: Array.from(document.querySelectorAll('.delay-btn')),
    toast: document.getElementById('toast'),
    canvas: document.getElementById('chronometer-canvas'),
  };

  let toastTimer = null;
  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      dom.toast.classList.remove('is-visible');
    }, 2600);
  }

  // Format date in UTC or user local time for current language
  function formatDateTime(ms) {
    const locale = state.lang === 'tr' ? 'tr-TR' : 'en-GB';
    const isUtc = state.tz === 'utc';
    const d = new Date(ms);

    const datePart = new Intl.DateTimeFormat(locale, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: isUtc ? 'UTC' : undefined,
    }).format(d);

    const timePart = new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: isUtc ? 'UTC' : undefined,
    }).format(d);

    let zoneLabel = 'UTC';
    if (!isUtc) {
      try {
        const parts = new Intl.DateTimeFormat(locale, {
          timeZoneName: 'short',
        }).formatToParts(d);
        const tzPart = parts.find((p) => p.type === 'timeZoneName');
        zoneLabel = tzPart ? tzPart.value : 'LOCAL';
      } catch (_) {
        zoneLabel = 'LOCAL';
      }
    }

    return `${datePart} · ${timePart} ${zoneLabel}`;
  }

  // Apply active language across static & dynamic strings
  function applyLanguage() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = dict[key];
      if (typeof val !== 'string') return;
      if (val.includes('<strong>')) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    dom.langEn.setAttribute('aria-pressed', String(state.lang === 'en'));
    dom.langTr.setAttribute('aria-pressed', String(state.lang === 'tr'));

    updateCountdown(true);
    updateHashLab();
  }

  // Update individual digit cell with subtle tick animation
  function setDigit(el, value, animate) {
    const formatted = String(value).padStart(2, '0');
    if (el.textContent === formatted) return;
    el.textContent = formatted;
    if (animate) {
      el.classList.add('is-ticking');
      window.setTimeout(() => el.classList.remove('is-ticking'), 140);
    }
  }

  function updateCountdown(forceLabelRefresh = false) {
    const dict = I18N[state.lang];
    const cfg = TARGETS[state.mode];
    const now = Date.now();
    const diffMs = Math.max(0, cfg.ms - now);
    const totalSec = Math.ceil(diffMs / 1000);

    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    const animate = !forceLabelRefresh;
    setDigit(dom.days, days, animate);
    setDigit(dom.hours, hours, animate);
    setDigit(dom.minutes, minutes, animate);
    setDigit(dom.seconds, seconds, animate);

    state.lastRemaining = { d: days, h: hours, m: minutes, s: seconds };

    const spanMs = cfg.ms - ANNOUNCEMENT_MS;
    const elapsedRatio = Math.min(1, Math.max(0, (now - ANNOUNCEMENT_MS) / spanMs));
    const elapsedPct = (elapsedRatio * 100).toFixed(2);
    const currentDay = Math.min(
      cfg.totalDays,
      Math.max(1, Math.floor((now - ANNOUNCEMENT_MS) / 86400000) + 1)
    );

    dom.progressFill.style.width = `${elapsedPct}%`;
    dom.progressPct.textContent = `${elapsedPct}%`;
    dom.progressBar.setAttribute('aria-valuenow', elapsedPct);
    dom.dayCounter.textContent = dict.dayCounter(currentDay, cfg.totalDays);

    dom.progressCaption.textContent =
      state.mode === 'testnet' ? dict.progressCaptionTestnet : dict.progressCaptionMainnet;

    if (totalSec > 0) {
      dom.targetLabel.textContent =
        state.mode === 'testnet' ? dict.targetLabelTestnet : dict.targetLabelMainnet;
    } else {
      dom.targetLabel.textContent =
        state.mode === 'testnet' ? dict.targetReachedTestnet : dict.targetReachedMainnet;
    }

    dom.targetTime.dateTime = cfg.iso;
    dom.targetTime.textContent = formatDateTime(cfg.ms);
  }

  function scheduleNextTick() {
    const cfg = TARGETS[state.mode];
    const now = Date.now();
    const delay = ((cfg.ms - now) % 1000 + 1000) % 1000 || 1000;
    window.setTimeout(() => {
      updateCountdown(false);
      scheduleNextTick();
    }, Math.min(delay + 15, 1000));
  }

  // Pure-JS SHA-256 fallback if SubtleCrypto is unavailable on insecure origins
  function sha256Fallback(ascii) {
    const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
    const maxWord = Math.pow(2, 32);
    let result = '';
    const words = [];
    const asciiBitLength = ascii.length * 8;
    const hash = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ];
    const k = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];

    let str = unescape(encodeURIComponent(ascii));
    str += '\x80';
    while ((str.length % 64) - 56) str += '\x00';
    for (let i = 0; i < str.length; i++) {
      words[i >> 2] |= str.charCodeAt(i) << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;

    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = hash[0];
        const e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }

  async function computeSha256(text) {
    if (window.crypto && window.crypto.subtle) {
      try {
        const buf = new TextEncoder().encode(text);
        const digest = await window.crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      } catch (_) {
        // Fallback below
      }
    }
    return sha256Fallback(text);
  }

  async function updateHashLab() {
    if (!dom.labPayload) return;
    const dict = I18N[state.lang];
    const payload = dom.labPayload.value.trim() || 'EMPTY_INTENT';
    const leafHex = await computeSha256(`STARKNET_L1_HASH_SIG_V1::${payload}`);
    const rootHex = await computeSha256(
      `ZK_STARK_COMMITMENT::${leafHex}::DELIBERATION_${state.delayHours}H`
    );

    dom.labLeafHash.textContent = `0x${leafHex}`;
    dom.labRootHash.textContent = `0x${rootHex}`;

    if (state.delayHours === 0) {
      dom.labFinalityStatus.textContent = dict.labFinalityInstant;
    } else {
      const finalizeMs = Date.now() + state.delayHours * 3600000;
      dom.labFinalityStatus.textContent = dict.labFinalityDelayed(
        state.delayHours,
        formatDateTime(finalizeMs)
      );
    }
  }

  // Generate RFC 5545 .ics calendar reminder
  function downloadIcs() {
    const isTestnet = state.mode === 'testnet';
    const cfg = TARGETS[state.mode];
    const start = new Date(cfg.ms);
    const end = new Date(cfg.ms + 3600000);
    const fmtIcs = (d) =>
      d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

    const title = isTestnet
      ? 'Starknet L1 Post-Quantum Public Testnet Target (45 Days)'
      : 'Starknet L1 Post-Quantum Mainnet Target (Q1 2027 Horizon)';
    const description = isTestnet
      ? 'Estimated 45-day public testnet launch target announced by Eli Ben-Sasson on Dec 3, 2026. Vision: https://www.starknet.io/L1/ | Announcement: https://x.com/EliBenSasson/status/2128529650976473282'
      : 'End of Q1 2027 mainnet target window for Starknet L1 post-quantum base layer. Vision: https://www.starknet.io/L1/';

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Starknet L1 Countdown//PQAI Chronometer//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:starknet-l1-${state.mode}-${start.getTime()}@binharold.github.io`,
      `DTSTAMP:${fmtIcs(new Date())}`,
      `DTSTART:${fmtIcs(start)}`,
      `DTEND:${fmtIcs(end)}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      'URL:https://www.starknet.io/L1/',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = isTestnet ? 'starknet-l1-testnet-target.ics' : 'starknet-l1-mainnet-q1-2027.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(I18N[state.lang].toastCalendar);
  }

  // ========================================================================
  // BESPOKE SWISS HOROLOGICAL ASTROLABE & HASH-LATTICE CANVAS
  // ========================================================================

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let canvasCtx = null;
  let canvasSize = 0;

  function resizeCanvas() {
    if (!dom.canvas) return;
    const rect = dom.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasSize = Math.max(240, Math.min(rect.width, rect.height));
    dom.canvas.width = Math.round(canvasSize * dpr);
    dom.canvas.height = Math.round(canvasSize * dpr);
    canvasCtx = dom.canvas.getContext('2d');
    if (canvasCtx) {
      canvasCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function renderChronometerDial(nowMs) {
    if (!canvasCtx || !canvasSize) return;
    const ctx = canvasCtx;
    const s = canvasSize;
    const cx = s / 2 + state.pointer.x * 5;
    const cy = s / 2 + state.pointer.y * 5;
    const r = s * 0.44;

    // Smooth pointer ease
    state.pointer.x += (state.pointer.targetX - state.pointer.x) * 0.08;
    state.pointer.y += (state.pointer.targetY - state.pointer.y) * 0.08;

    ctx.clearRect(0, 0, s, s);

    // Subtle atmospheric core halo
    const halo = ctx.createRadialGradient(cx, cy, r * 0.05, cx, cy, r * 1.05);
    halo.addColorStop(0, 'rgba(90, 216, 230, 0.075)');
    halo.addColorStop(0.55, 'rgba(90, 216, 230, 0.018)');
    halo.addColorStop(1, 'rgba(12, 14, 18, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.05, 0, Math.PI * 2);
    ctx.fill();

    // 1. Outer precision degree ring (180 fine ticks)
    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 120; i++) {
      const angle = (i / 120) * Math.PI * 2 - Math.PI / 2;
      const isMajor = i % 10 === 0;
      const isCardinal = i % 30 === 0;
      const inner = isCardinal ? r * 0.90 : isMajor ? r * 0.93 : r * 0.96;
      ctx.strokeStyle = isCardinal
        ? 'rgba(242, 239, 233, 0.58)'
        : isMajor
          ? 'rgba(242, 239, 233, 0.28)'
          : 'rgba(242, 239, 233, 0.11)';
      ctx.lineWidth = isCardinal ? 1.4 : 0.9;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
      ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
      ctx.stroke();
    }

    // Outer hairline frame
    ctx.strokeStyle = 'rgba(242, 239, 233, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    // 2. Progress Arc (glacial ice-cyan) reflecting active countdown sprint
    const cfg = TARGETS[state.mode];
    const progress = Math.min(1, Math.max(0.015, (nowMs - ANNOUNCEMENT_MS) / (cfg.ms - ANNOUNCEMENT_MS)));
    const arcR = r * 0.855;

    ctx.strokeStyle = 'rgba(242, 239, 233, 0.08)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, arcR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#5ad8e6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, arcR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
    ctx.stroke();

    // 3. Harmonic rotating hash-lattice astrolabe rings
    const secCycle = (nowMs % 60000) / 60000;
    const slowRot = reducedMotion.matches ? 0.35 : (nowMs / 48000) * Math.PI * 2;
    const counterRot = reducedMotion.matches ? -0.25 : -(nowMs / 72000) * Math.PI * 2;

    // Astrolabe off-center meridian ring
    ctx.save();
    ctx.rotate(slowRot * 0.35);
    ctx.strokeStyle = 'rgba(242, 239, 233, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, -r * 0.14, r * 0.56, 0, Math.PI * 2);
    ctx.stroke();

    // Secondary elliptical quantum orbit
    ctx.strokeStyle = 'rgba(90, 216, 230, 0.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.72, r * 0.36, Math.PI / 6, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(242, 239, 233, 0.14)';
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.72, r * 0.36, -Math.PI / 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 4. Inner Merkle / STARK commitment polygon (8 hash nodes)
    ctx.save();
    ctx.rotate(counterRot * 0.5);
    const polyR = r * 0.44;
    const nodes = 8;
    ctx.strokeStyle = 'rgba(242, 239, 233, 0.16)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    for (let i = 0; i <= nodes; i++) {
      const a = (i / nodes) * Math.PI * 2;
      const x = Math.cos(a) * polyR;
      const y = Math.sin(a) * polyR;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Cross-chords symbolizing STARK hash folding
    ctx.strokeStyle = 'rgba(90, 216, 230, 0.14)';
    for (let i = 0; i < nodes / 2; i++) {
      const a1 = (i / nodes) * Math.PI * 2;
      const a2 = ((i + nodes / 2) / nodes) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a1) * polyR, Math.sin(a1) * polyR);
      ctx.lineTo(Math.cos(a2) * polyR, Math.sin(a2) * polyR);
      ctx.stroke();
    }

    // Subtle node markers
    for (let i = 0; i < nodes; i++) {
      const a = (i / nodes) * Math.PI * 2;
      ctx.fillStyle = i % 2 === 0 ? '#5ad8e6' : 'rgba(242, 239, 233, 0.55)';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * polyR, Math.sin(a) * polyR, i % 2 === 0 ? 2.4 : 1.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 5. Center Starknet L1 precision star-core
    ctx.strokeStyle = 'rgba(90, 216, 230, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.14, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#f2efe9';
    ctx.beginPath();
    const starOuter = r * 0.085;
    const starInner = r * 0.028;
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? starOuter : starInner;
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();

    // 6. Live sweeping horological second hand & Stark coral-vermilion dot
    const sweepAngle = reducedMotion.matches
      ? -Math.PI / 4
      : secCycle * Math.PI * 2 - Math.PI / 2;
    const dotX = Math.cos(sweepAngle) * arcR;
    const dotY = Math.sin(sweepAngle) * arcR;

    ctx.strokeStyle = 'rgba(238, 108, 91, 0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(sweepAngle) * (r * 0.18), Math.sin(sweepAngle) * (r * 0.18));
    ctx.lineTo(dotX, dotY);
    ctx.stroke();

    ctx.fillStyle = '#ee6c5b';
    ctx.beginPath();
    ctx.arc(dotX, dotY, 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Update live sub-second telemetry readout
    if (dom.dialSubsecond) {
      const secFloat = ((nowMs % 60000) / 1000).toFixed(2).padStart(5, '0');
      dom.dialSubsecond.textContent = `${secFloat} s · UTC`;
    }
  }

  let rafId = null;
  function animateDial() {
    renderChronometerDial(Date.now());
    if (!reducedMotion.matches) {
      rafId = window.requestAnimationFrame(animateDial);
    }
  }

  // Event listeners
  function bindEvents() {
    // Language toggle
    [dom.langEn, dom.langTr].forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-lang');
        if (next === state.lang) return;
        state.lang = next;
        try {
          window.localStorage.setItem('starknet_l1_lang', next);
        } catch (_) {
          // Ignore
        }
        applyLanguage();
      });
    });

    // Target mode switcher (Testnet 45d vs Mainnet Q1 2027)
    [dom.tabTestnet, dom.tabMainnet].forEach((tab) => {
      tab.addEventListener('click', () => {
        const nextMode = tab.getAttribute('data-target-mode');
        if (nextMode === state.mode) return;
        state.mode = nextMode;
        dom.tabTestnet.setAttribute('aria-selected', String(nextMode === 'testnet'));
        dom.tabMainnet.setAttribute('aria-selected', String(nextMode === 'mainnet'));
        updateCountdown(true);
        if (reducedMotion.matches) renderChronometerDial(Date.now());
      });
    });

    // Timezone toggle (UTC vs Local)
    [dom.tzUtc, dom.tzLocal].forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTz = btn.getAttribute('data-tz');
        if (nextTz === state.tz) return;
        state.tz = nextTz;
        dom.tzUtc.setAttribute('aria-pressed', String(nextTz === 'utc'));
        dom.tzLocal.setAttribute('aria-pressed', String(nextTz === 'local'));
        updateCountdown(true);
        updateHashLab();
      });
    });

    // Share on X
    dom.btnShareX.addEventListener('click', () => {
      const dict = I18N[state.lang];
      const { d, h } = state.lastRemaining;
      const text =
        state.mode === 'testnet'
          ? dict.shareTweetTestnet(d, h)
          : dict.shareTweetMainnet(d, h);
      const url = window.location.href.split('?')[0];
      const intent = `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
      window.open(intent, '_blank', 'noopener,noreferrer');
    });

    // Download .ics calendar file
    dom.btnCalendar.addEventListener('click', downloadIcs);

    // Copy link
    dom.btnCopyLink.addEventListener('click', async () => {
      const url = window.location.href;
      try {
        await navigator.clipboard.writeText(url);
        showToast(I18N[state.lang].toastCopied);
      } catch (_) {
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        input.remove();
        showToast(I18N[state.lang].toastCopied);
      }
    });

    // Interactive Hash Lab
    dom.labPayload.addEventListener('input', () => {
      updateHashLab();
    });

    dom.delayButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.delayHours = Number(btn.getAttribute('data-delay'));
        dom.delayButtons.forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn))
        );
        updateHashLab();
      });
    });

    // Subtle canvas pointer parallax
    if (dom.canvas) {
      dom.canvas.addEventListener('pointermove', (e) => {
        const rect = dom.canvas.getBoundingClientRect();
        state.pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        state.pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      });
      dom.canvas.addEventListener('pointerleave', () => {
        state.pointer.targetX = 0;
        state.pointer.targetY = 0;
      });
    }

    window.addEventListener('resize', () => {
      resizeCanvas();
      renderChronometerDial(Date.now());
    });

    reducedMotion.addEventListener('change', () => {
      window.cancelAnimationFrame(rafId);
      animateDial();
    });
  }

  // Initialize
  resizeCanvas();
  bindEvents();
  applyLanguage();
  scheduleNextTick();
  animateDial();
})();
