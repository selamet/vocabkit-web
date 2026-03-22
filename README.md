# VocabKit

Kelime ve kavram öğrenmek için aralıklı tekrar destekli flashcard uygulaması. Dört farklı çalışma modu, XP sistemi ve ilerleme takibi ile öğrenmeyi oyunlaştırır.

---

## Özellikler

- **4 Çalışma Modu** — Flashcard (3D çevirme), Quiz (çoktan seçmeli), Match (eşleştirme), Write (yazarak yanıtlama)
- **Aralıklı Tekrar** — SM-2 tabanlı kart puanlama (Again / Hard / Good / Easy)
- **XP & Seviye Sistemi** — Doğru cevap başına XP, seviye atlama, streak takibi
- **Başarımlar** — Bronze / Silver / Gold / Platinum rozet sistemi
- **Deck Keşfi** — Kategori, dil ve sıralama filtreleriyle topluluk destesi arama
- **Deck Editörü** — Sürükle-bırak kart sıralama, emoji & renk seçici, canlı önizleme
- **Profil Sayfası** — Oturum geçmişi, istatistikler, kazanılmış başarımlar
- **Tam Responsive** — Mobil sidebar drawer, küçük ekran düzeni
- **Erişilebilirlik** — `aria-*` etiketleri, klavye navigasyonu, focus-visible stilleri

---

## Teknoloji Yığını

| Katman | Teknoloji |
|---|---|
| UI Framework | React 19 + TypeScript |
| Build Tool | Vite 8 |
| Stil | Tailwind CSS v4 (`@theme` token sistemi) |
| Animasyon | Framer Motion v12 |
| State | Zustand v5 |
| Routing | React Router v7 |
| İkonlar | Lucide React |
| Yardımcılar | clsx + tailwind-merge |
| Font | Outfit (display) + DM Sans (body) |

---

## Başlangıç

```bash
# Bağımlılıkları kur
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build
npm run build

# Lint
npm run lint
```

---

## Proje Yapısı

```
src/
├── components/
│   ├── common/          # DeckCard, StudyModeButton, MasteryRing, XpToast, StreakBadge
│   ├── layout/          # Sidebar, AppHeader, PublicHeader, PublicFooter
│   └── ui/              # Button, Input, Modal, Tabs, Badge, Progress, Card...
├── constants/           # routes.ts, theme.ts
├── hooks/               # useAsync, useDebounce, usePageTitle, useScrollToTop
├── layouts/             # PublicLayout, AuthLayout, AppLayout
├── mock/                # Geliştirme için sahte veri (decks, cards, users...)
├── pages/
│   ├── auth/            # SignIn, SignUp, ForgotPassword
│   ├── dashboard/       # WelcomeSection, ContinueStudying, XpLevelCard...
│   ├── deck/            # DeckForm (create/edit), CreateDeckPage, EditDeckPage
│   ├── landing/         # Hero, Features, StudyModes, Stats, Testimonials...
│   ├── myDecks/         # DeckListRow
│   └── study/           # Flashcards, Quiz, Match, Write, StudyComplete
├── routes/              # AppRouter.tsx
├── services/            # deckService, cardService, studyService, achievementService...
├── store/               # authStore (Zustand), uiStore (Zustand)
└── types/               # User, Deck, Flashcard, StudySession, Achievement...
```

---

## Backend Entegrasyonu

Uygulama şu an mock verilerle çalışmaktadır. Gerçek bir API'ya bağlamak için:

1. `.env.example` dosyasını `.env.local` olarak kopyala
2. `VITE_API_URL` değişkenine API base URL'ini yaz
3. `src/services/` altındaki her serviste mock veriyi `http.get/post/patch/delete` çağrılarıyla değiştir

```bash
cp .env.example .env.local
# VITE_API_URL=http://localhost:3000/api
```

Her servis dosyası `// TODO(backend):` açıklaması ile hangi endpoint'e bağlanması gerektiğini belirtir:

```ts
// Örnek: src/services/deckService.ts
async getAll(): Promise<Deck[]> {
  await delay(400)           // ← kaldır
  return MOCK_DECKS          // ← return http.get<Deck[]>('/decks') ile değiştir
},
```

---

## Ortam Değişkenleri

| Değişken | Açıklama | Varsayılan |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `""` (mock mod) |

---

## Sayfalar

| Sayfa | Yol | Açıklama |
|---|---|---|
| Ana Sayfa | `/` | Landing — hero, özellikler, çalışma modu önizlemeleri |
| Fiyatlandırma | `/pricing` | Ücretsiz vs Pro karşılaştırması, SSS |
| Giriş | `/sign-in` | E-posta + şifre |
| Kayıt | `/sign-up` | Şifre güç göstergesi |
| Şifremi Unuttum | `/forgot-password` | Başarı animasyonlu sıfırlama ekranı |
| Dashboard | `/dashboard` | Devam et, desteler, öneriler, XP kartı |
| Keşfet | `/discover` | Debounce arama, kategori/dil filtreleri |
| Destelerim | `/my-decks` | Grid/liste toggle, Tabs, anlık arama |
| Deste Detayı | `/decks/:id` | Kart listesi, ilerleme, çalışma modu butonları |
| Deste Oluştur | `/decks/new` | Form + sürükle-bırak kart editörü |
| Deste Düzenle | `/decks/:id/edit` | Mevcut kart ve meta verisi düzenleme |
| Flashcard | `/study/:id/flashcards` | 3D çevirme, SM-2 puanlama |
| Quiz | `/study/:id/quiz` | Çoktan seçmeli, otomatik ilerleme |
| Match | `/study/:id/match` | Eşleştirme oyunu, zamanlayıcı |
| Write | `/study/:id/write` | Serbest metin girişi, normalize karşılaştırma |
| Profil | `/profile` | İstatistikler, oturum geçmişi, başarımlar |
| 404 | `*` | Animasyonlu bulunamadı sayfası |

---

## Geliştirme Notları

- Auth store başlangıçta mock kullanıcıyla giriş yapılmış durumda — tüm uygulama sayfaları direkt erişilebilir
- `src/mock/` dizini sadece geliştirme içindir; backend entegrasyonunda kaldırılabilir
- `src/services/http.ts` içindeki `delay()` fonksiyonu ağ gecikmesini simüle eder
