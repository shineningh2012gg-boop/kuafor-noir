"use client";

import { useState } from "react";

const services = [
  { no: "01", title: "Kesim & Şekillendirme", detail: "Yüz hatlarınıza ve tarzınıza özel kesim.", price: "₺650'den" },
  { no: "02", title: "Renk Tasarımı", detail: "Balayage, röfle ve kişiye özel renk.", price: "₺2.000'den" },
  { no: "03", title: "Fön & Styling", detail: "Günlük şıklıktan özel gün hazırlığına.", price: "₺450'den" },
  { no: "04", title: "Saç Bakımı", detail: "Saçınıza ihtiyacı olan profesyonel bakım.", price: "₺900'den" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <main>
      <div className="announcement">KENDİNİZE AYIRDIĞINIZ ZAMANIN EN GÜZEL HALİ <span>✳</span> RANDEVULAR AÇIK</div>
      <header className="header">
        <a className="brand" href="#"><span className="brand-mark">N.</span><span>MAISON <b>NOIR</b><small>HAIR ATELIER</small></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menüyü aç">☰</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={() => setMenuOpen(false)}>Hakkımızda</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Hizmetler</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Galeri</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>İletişim</a>
        </nav>
        <button className="nav-cta" onClick={() => setBookingOpen(true)}>RANDEVU AL <span>↗</span></button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><i /> SAÇINIZIN HİKÂYESİ BURADA BAŞLAR</p>
          <h1>Güzelliğiniz,<br /><em>kendine özgü.</em></h1>
          <p className="hero-text">Her detayında sizi anlatan, zamansız ve özgün bir görünüm için küçük bir mola.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => setBookingOpen(true)}>RANDEVUNU OLUŞTUR <span>↗</span></button>
            <a className="text-link" href="#services">HİZMETLERİ KEŞFET ↓</a>
          </div>
          <div className="hero-note"><span className="note-line" /> <span>İYİ HİSSETMEK, İYİ GÖRÜNMEKLE BAŞLAR.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image" role="img" aria-label="Saçları dalgalı kadın portresi" />
          <div className="image-stamp"><span>YOUR</span><b>beauty</b><span>OUR PASSION ✳</span></div>
          <div className="vertical-caption">KUAFOR NOIR · HAIR ATELIER</div>
          <div className="hero-index">01 <span>—</span> 04</div>
        </div>
        <div className="hero-bottom"><span>01 / 04</span><span>SCROLL TO DISCOVER ↓</span><span>EST. 2024</span></div>
      </section>

      <section className="intro section" id="about">
        <div className="section-kicker">01 — BİZ KİMİZ?</div>
        <div className="intro-content"><h2>Güzellik bir kalıp değil,<br /><em>bir ifade biçimi.</em></h2><div><p>Kuafor Noir’da her saç, kendine ait bir hikâye taşır. Biz o hikâyeyi dinler; uzmanlığımızı, yaratıcılığımızı ve özenimizi bir araya getiririz.</p><a className="text-link dark-link" href="#contact">BİZİ TANIYIN ↗</a></div></div>
      </section>

      <section className="services section" id="services">
        <div className="section-top"><div><div className="section-kicker">02 — DENEYİM</div><h2>Size özel <em>dokunuşlar.</em></h2></div><p>İhtiyacınıza göre tasarlanan, her aşamasında özen barındıran hizmetler.</p></div>
        <div className="service-list">{services.map((s) => <div className="service-row" key={s.no}><span className="service-no">{s.no}</span><div><h3>{s.title}</h3><p>{s.detail}</p></div><span className="service-price">{s.price}</span><span className="service-arrow">↗</span></div>)}</div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="section-top"><div><div className="section-kicker">03 — İLHAM PANOSU</div><h2>Her açıdan <em>siz.</em></h2></div><p>Yeni bir görünüm, bazen kendinize verdiğiniz en güzel hediyedir.</p></div>
        <div className="gallery-grid"><div className="gallery-photo photo-one"><span>01 / SOFT BLONDE</span></div><div className="gallery-photo photo-two"><span>02 / NATURAL TEXTURE</span></div><div className="gallery-photo photo-three"><span>03 / MODERN CUT</span></div></div>
      </section>

      <section className="quote-section"><span className="quote-mark">“</span><p>En güzel stil, içinde<br />kendiniz gibi hissettiğinizdir.</p><span className="quote-by">KUAFOR NOIR MANIFESTO</span></section>

      <footer id="contact">
        <div className="footer-main"><div><div className="section-kicker">04 — BİZE ULAŞIN</div><h2>Biraz <em>kendinize</em><br />zaman ayırın.</h2><button className="primary-btn" onClick={() => setBookingOpen(true)}>RANDEVU AL <span>↗</span></button></div><div className="footer-info"><div><span>ADRES</span><p>Adres bilgisi buraya eklenecek<br />Şehir / Türkiye</p></div><div><span>ÇALIŞMA SAATLERİ</span><p>Salı – Cumartesi<br />10:00 – 19:00</p></div><div><span>İLETİŞİM</span><p>+90 (5__) ___ __ __<br />hello@kuafornoir.com</p></div></div></div>
        <div className="footer-bottom"><a className="brand footer-brand" href="#"><span className="brand-mark">N.</span><span>MAISON <b>NOIR</b><small>HAIR ATELIER</small></span></a><span>© 2026 KUAFOR NOIR. ALL RIGHTS RESERVED.</span><span>POWERED BY EBABİL PRODUCTIONS ✳</span></div>
      </footer>

      {bookingOpen && <div className="modal-backdrop" onClick={() => setBookingOpen(false)}><div className="booking-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setBookingOpen(false)}>×</button>{sent ? <><p className="eyebrow">TEŞEKKÜRLER</p><h2>Talebiniz<br /><em>alındı.</em></h2><p>Bu demo tasarımda form gönderimi örnek olarak gösterilir. Gerçek randevu kaydı sonraki aşamada bağlanacak.</p><button className="primary-btn" onClick={() => { setBookingOpen(false); setSent(false); }}>KAPAT</button></> : <><p className="eyebrow">KUAFOR NOIR · RANDEVU</p><h2>Kendinize<br /><em>bir zaman ayırın.</em></h2><form onSubmit={(e) => { e.preventDefault(); setSent(true); }}><label>ADINIZ<input required placeholder="Adınız Soyadınız" /></label><label>TELEFON<input required type="tel" placeholder="05__ ___ __ __" /></label><label>HİZMET<select defaultValue=""><option value="" disabled>Hizmet seçin</option>{services.map(s => <option key={s.no}>{s.title}</option>)}</select></label><label>TERCİH EDİLEN TARİH<input required type="date" /></label><button className="primary-btn" type="submit">RANDEVU TALEBİ GÖNDER ↗</button></form></>}</div></div>}
    </main>
  );
}