# KUAFOR NOIR

Kadın kuaförleri için Next.js tabanlı, randevu ve işletme yönetimi destekli web sitesi.

## Özellikler
- Salon tanıtım sayfası; hizmetler, galeri, yorumlar ve iletişim bilgileri Supabase'den yüklenir.
- Online randevu: hizmet seçimi, önümüzdeki 10 gün, gerçek uygun saatler ve çakışma kontrolü.
- Randevu talebi oluşturma, takip kodu, durum sorgulama ve müşteri tarafından iptal.
- `/admin` işletme paneli: randevular, hizmet/fiyat/süre, çalışma saatleri, profil, yorumlar, galeri ve bakım listesi.
- Randevu geldiğinde işletme sahibine, durum değiştiğinde müşteriye web push bildirimi (VAPID ayarları gerekir).

## Kurulum sırası
1. Supabase projesi oluştur.
2. SQL Editor'de sırasıyla `supabase/schema.sql`, `supabase/booking.sql` ve `supabase/setup-kuafor-noir.sql` dosyalarını çalıştır.
3. Supabase Authentication bölümünden işletme sahibi için kullanıcı oluştur.
4. `setup-kuafor-noir.sql` sonundaki örnek `business_members` sorgusunda `OWNER_AUTH_USER_UUID` yerine kullanıcının UUID'sini yazıp çalıştır.
5. Proje ortam değişkenlerini ayarla (`.env.example`). Service role anahtarını asla `NEXT_PUBLIC_` ile tanımlama.
6. `npm install` ve `npm run dev` komutlarını çalıştır.

## Ortam değişkenleri
`NEXT_PUBLIC_SUPABASE_URL` ve `NEXT_PUBLIC_SUPABASE_ANON_KEY` (veya `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) zorunludur. Web push için `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` ve `VAPID_SUBJECT` gerekir. Push değişkenleri yoksa randevu kaydı yine çalışır; yalnızca bildirimler devre dışı kalır.

## Önemli
- Başlangıç hizmet ücretleri örnektir; `/admin` panelinden gerçek fiyat ve sürelerle düzenlenmelidir.
- İşletme bilgileri ve yayın durumu `/admin` panelinden ayarlanır.
- Randevular varsayılan olarak `pending` durumunda açılır; işletme onaylayınca `confirmed` olur.
- Takip kodu müşteriye gösterilir; kodu kaybetmemesi gerekir.