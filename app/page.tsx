"use client";
import BookingModal from "./booking-modal";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
type SalonService = { id:string; name:string; price:number; duration_minutes:number; };
type SalonGallery = { id:string; image_url:string; alt_text:string; };
type SalonReview = { id:string; customer_name:string; review_text:string; rating:number; };
type SalonBusiness = { id:string; name:string; phone:string|null; address:string|null; description:string|null; opening_hours:Record<string,string>|null; };

const defaultServices = [
  { no: "01", title: "Kesim & Şekillendirme", detail: "Yüz hatlarınıza ve tarzınıza özel kesim.", price: "₺650'den" },
  { no: "02", title: "Renk Tasarımı", detail: "Balayage, röfle ve kişiye özel renk.", price: "₺2.000'den" },
  { no: "03", title: "Fön & Styling", detail: "Günlük şıklıktan özel gün hazırlığına.", price: "₺450'den" },
  { no: "04", title: "Saç Bakımı", detail: "Saçınıza ihtiyacı olan profesyonel bakım.", price: "₺900'den" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [serviceList, setServiceList] = useState<SalonService[]>([]);
  const [galleryItems, setGalleryItems] = useState<SalonGallery[]>([]);
  const [reviews, setReviews] = useState<SalonReview[]>([]);
  const [business, setBusiness] = useState<SalonBusiness | null>(null);
  useEffect(() => { let active = true; async function loadPublicContent() { if (!supabase) return; const { data: b } = await supabase.from("businesses").select("id,name,phone,address,description,opening_hours").eq("slug","kuafor-noir").eq("is_published",true).maybeSingle(); if (!b || !active) return; setBusiness(b as SalonBusiness); const [servicesResult,galleryResult,reviewsResult] = await Promise.all([supabase.from("services").select("id,name,price,duration_minutes").eq("business_id",b.id).eq("is_active",true).order("name"),supabase.from("gallery_images").select("id,image_url,alt_text").eq("business_id",b.id).eq("is_published",true).order("sort_order"),supabase.from("customer_reviews").select("id,customer_name,review_text,rating").eq("business_id",b.id).eq("is_published",true).order("created_at",{ascending:false}).limit(6)]); if (!active) return; if (servicesResult.data) setServiceList(servicesResult.data as SalonService[]); if (galleryResult.data) setGalleryItems(galleryResult.data as SalonGallery[]); if (reviewsResult.data) setReviews(reviewsResult.data as SalonReview[]); } void loadPublicContent(); return () => { active = false; }; }, []);

  return (
    <main>
      <div className="announcement">KENDİNİZE AYIRDIĞINIZ ZAMANIN EN GÜZEL HALİ <span>✳</span> RANDEVULAR AÇIK</div>
      <header className="header">
        <a className="brand" href="#"><span className="brand-mark">N.</span><span>KUAFOR <b>NOIR</b><small>HAIR ATELIER</small></span></a>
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
        <div className="intro-content"><h2>Güzellik bir kalıp değil,<br /><em>bir ifade biçimi.</em></h2><div><p>{business?.description || "Kuafor Noir’da her saç, kendine ait bir hikâye taşır. Biz o hikâyeyi dinler; uzmanlığımızı, yaratıcılığımızı ve özenimizi bir araya getiririz."}</p><a className="text-link dark-link" href="#contact">BİZİ TANIYIN ↗</a></div></div>
      </section>

      <section className="services section" id="services">
        <div className="section-top"><div><div className="section-kicker">02 — DENEYİM</div><h2>Size özel <em>dokunuşlar.</em></h2></div><p>İhtiyacınıza göre tasarlanan, her aşamasında özen barındıran hizmetler.</p></div>
        <div className="service-list">{(serviceList.length ? serviceList : defaultServices).map((s, index) => <div className="service-row" key={"id" in s ? s.id : s.no}><span className="service-no">{String(index+1).padStart(2,"0")}</span><div><h3>{"name" in s ? s.name : s.title}</h3><p>{"duration_minutes" in s ? `${s.duration_minutes} dakika` : s.detail}</p></div><span className="service-price">{"price" in s && typeof s.price === "number" ? `${s.price.toLocaleString("tr-TR")} ₺` : s.price}</span><span className="service-arrow">↗</span></div>)}</div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="section-top"><div><div className="section-kicker">03 — İLHAM PANOSU</div><h2>Her açıdan <em>siz.</em></h2></div><p>Yeni bir görünüm, bazen kendinize verdiğiniz en güzel hediyedir.</p></div>
        <div className="gallery-grid">{galleryItems.length ? galleryItems.map((item,index)=><div className="gallery-photo" key={item.id} style={{backgroundImage:`url("${item.image_url}")`}}><span>{String(index+1).padStart(2,"0")} / {item.alt_text || "KUAFOR NOIR"}</span></div>) : <><div className="gallery-photo photo-one"><span>01 / SOFT BLONDE</span></div><div className="gallery-photo photo-two"><span>02 / NATURAL TEXTURE</span></div><div className="gallery-photo photo-three"><span>03 / MODERN CUT</span></div></>}</div>
      </section>

      {reviews.length > 0 && <section className="reviews-section section"><div className="section-top"><div><div className="section-kicker">04 — MİSAFİR YORUMLARI</div><h2>Güzel sözler,<br/><em>güzel anılar.</em></h2></div><p>Salon deneyimini paylaşan misafirlerimizin yorumları.</p></div><div className="review-grid">{reviews.map(item=><article className="review-card" key={item.id}><div className="review-stars">{"★".repeat(item.rating)}</div><p>“{item.review_text}”</p><strong>{item.customer_name}</strong></article>)}</div></section>}
      <section className="quote-section"><span className="quote-mark">“</span><p>En güzel stil, içinde<br />kendiniz gibi hissettiğinizdir.</p><span className="quote-by">KUAFOR NOIR MANIFESTO</span></section>

      <footer id="contact">
        <div className="footer-main"><div><div className="section-kicker">04 — BİZE ULAŞIN</div><h2>Biraz <em>kendinize</em><br />zaman ayırın.</h2><button className="primary-btn" onClick={() => setBookingOpen(true)}>RANDEVU AL <span>↗</span></button></div><div className="footer-info"><div><span>ADRES</span><p>{business?.address || "Adres bilgisi yakında eklenecek"}<br />Türkiye</p></div><div><span>ÇALIŞMA SAATLERİ</span><p>{business?.opening_hours ? Object.entries(business.opening_hours).filter(([,v])=>v!=="closed").slice(0,6).map(([day,v])=>`${["","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi","Pazar"][Number(day)]}: ${v}`).join(" · ") : "Çalışma saatleri yakında eklenecek"}</p></div><div><span>İLETİŞİM</span><p>{business?.phone || "Telefon bilgisi yakında eklenecek"}<br />hello@kuafornoir.com</p></div></div></div>
        <div className="footer-bottom"><a className="brand footer-brand" href="#"><span className="brand-mark">N.</span><span>KUAFOR <b>NOIR</b><small>HAIR ATELIER</small></span></a><span>© 2026 KUAFOR NOIR. ALL RIGHTS RESERVED.</span><span>POWERED BY EBABİL PRODUCTIONS ✳</span></div>
      </footer>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </main>
  );
}