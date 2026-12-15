import Image from "next/image";

const teamRoles = [
  "Kulüp Başkanı",
  "Kulüp Başkan Yardımcısı",
  "Kulüp Sekreteri",
  "Sosyal Medya Sorumlusu",
  "Sosyal Medya Sorumlusu",
  "İletişim Koordinatörlüğü",
  "İletişim Koordinatörlüğü",
  "Sosyal Etkinlik Koordinatörlüğü",
  "Sosyal Etkinlik Koordinatörlüğü",
  "Finans ve Sponsor Koordinatörlüğü",
  "Finans ve Sponsor Koordinatörlüğü",
  "Finans ve Sponsor Koordinatörlüğü",
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Ana navigasyon">
        <a className="brand" href="#" aria-label="KAÖT ana sayfa">
          <Image
            className="brand-logo"
            src="/kaot-logo.png"
            alt="KAÖT logosu"
            width={56}
            height={56}
            priority
          />
        </a>
        <div className="nav-links">
          <a href="#misyon-vizyon">Hakkımızda</a>
          <a href="#etkinlikler">Etkinlikler</a>
          <a href="#ekibimiz">Ekibimiz</a>
        </div>
        <a className="nav-button" href="https://chat.whatsapp.com/DtJjMfHhbNY3GsR3XvU8sQ">Bize Katıl</a>
      </nav>

      <section className="hero">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-content">
          <h1>
            Kültürler
            <br />
            <em>buluşuyor.</em>
          </h1>
          <p className="hero-copy">
            Kültürler arası bağlantılar kuruyor, yeni bakış açıları keşfediyor
            ve kampüsün her köşesinde birlikte öğreniyoruz.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="https://chat.whatsapp.com/DtJjMfHhbNY3GsR3XvU8sQ">
              Topluluğa katıl
              <span className="button-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </a>
            <a className="text-button" href="#etkinlikler">
              Etkinlikleri keşfet
              <span className="text-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 5v14m-6-6 6 6 6-6" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        <div className="hero-art" aria-label="Kültürlerarası Öğrenci Topluluğu">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="world-card">
            <div className="world-grid" />
            <span className="world-line world-line-one" />
            <span className="world-line world-line-two" />
            <span className="world-line world-line-three" />
          </div>
          <div className="art-label art-label-one">
            <span>TR</span>
          </div>
          <div className="art-label art-label-two">
            <span>EN</span>
          </div>
          <div className="art-label art-label-three">
            <span>FR</span>
          </div>
          <div className="art-label art-label-four">
            <span>ES</span>
          </div>
          <div className="art-label art-label-five">
            <span>DE</span>
          </div>
          <div className="art-label art-label-six">
            <span>AR</span>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Kulüp değerleri">
        <div className="ticker-track">
          <span>KÜLTÜREL BİRLİK <b>✦</b></span>
          <span>YENİ DOSTLUKLAR <b>✦</b></span>
          <span>ORTAK HİKÂYELER <b>✦</b></span>
          <span>YARATICI FİKİRLER <b>✦</b></span>
        </div>
      </section>

      <section className="about" id="hakkimizda">
        <div>
          <p className="section-kicker">Bizi biz yapan şey</p>
          <h2>Birbirimizden<br />öğreniyoruz.</h2>
        </div>
        <div className="about-copy">
          <p>
            KAÖT, öğrencilerin kültürel çeşitliliği deneyimleyebileceği,
            kaynaştığı ve kendini ifade edebileceği sıcak bir topluluktur.
          </p>
          <a href="#ekibimiz">Bizi tanıyın <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="events" id="etkinlikler">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Bir araya geliyoruz</p>
            <h2>Yaklaşan etkinlikler</h2>
          </div>
        </div>

        <article className="event-poster" aria-label="Game Night etkinlik hatırlatması">
          <div className="poster-date">
            <span className="poster-day">21</span>
            <span className="poster-month">ARALIK</span>
            <span className="poster-weekday">PAZARTESİ</span>
          </div>
          <div className="poster-details">
            <p className="poster-kicker">Takvimine not et · KAÖT buluşması</p>
            <h3>GAME<br /><span>NIGHT</span></h3>
            <div className="poster-rule" />
            <div className="poster-meta">
              <p><span>SAAT</span>19.00</p>
              <p><span>YER</span>Meeple Board Game Cafe</p>
            </div>
          </div>
          <div className="poster-stamp" aria-hidden="true">OYUN<br />BAŞLASIN</div>
        </article>
        <article className="event-poster event-poster-party" aria-label="24 Aralık Perşembe Yılbaşı Partisi">
          <div className="poster-date">
            <span className="poster-day">24</span>
            <span className="poster-month">ARALIK</span>
            <span className="poster-weekday">PERŞEMBE</span>
          </div>
          <div className="poster-details">
            <p className="poster-kicker">KAÖT yılbaşı buluşması</p>
            <h3 className="poster-title-long">YILBAŞI<br /><span>PARTİSİ</span></h3>
            <div className="poster-rule" />
            <div className="poster-meta">
              <p><span>SAAT</span>20.00</p>
              <p><span>YER</span>2020 Club</p>
            </div>
          </div>
          <div className="poster-stamp" aria-hidden="true">YENİ YIL<br />BULUŞMASI</div>
        </article>
      </section>

      <section className="values" id="misyon-vizyon" aria-labelledby="values-title">
        <div className="values-heading">
          <p className="section-kicker">Ortak bir gelecek için</p>
          <h2 id="values-title">Misyonumuz &amp; Vizyonumuz</h2>
        </div>
        <div className="values-grid">
          <article className="value-card">
            <div className="value-card-top">
              <span className="value-symbol" aria-hidden="true">✦</span>
            </div>
            <h3>Misyonumuz</h3>
            <p>
              Farklı coğrafyalardan, dillerden ve yaşam tarzlarından gelen
              öğrencileri aynı çatı altında buluşturarak kampüste gerçek bir
              paylaşım kültürü inşa etmek. Düzenlediğimiz söyleşiler, kültür
              günleri, sanat atölyeleri ve sosyal etkinliklerle ön yargıları
              kırmayı; her öğrencinin kendini ifade edebileceği kapsayıcı,
              samimi ve üretken bir ortam sunmayı hedefliyoruz.
            </p>
          </article>
          <article className="value-card">
            <div className="value-card-top">
              <span className="value-symbol" aria-hidden="true">✦</span>
            </div>
            <h3>Vizyonumuz</h3>
            <p>
              Kültürel çeşitliliği yalnızca bir tema değil, üniversite yaşamının
              en güçlü dinamiği haline getiren öncü bir öğrenci topluluğu olmak.
              Yerli ve uluslararası öğrenciler arasında kalıcı dostluklar
              kurulan, farklı fikirlerin ortak projelere dönüştüğü ve kampüs
              sınırlarını aşan ilham verici bir etkileşim ağı yaratmak.
            </p>
          </article>
        </div>
      </section>

      <section className="join" id="katil">
        <div className="join-mark" aria-hidden="true">
          <Image
            src="/kaot-logo.png"
            alt=""
            width={260}
            height={260}
          />
        </div>
        <div className="join-copy">
          <p className="section-kicker">Sen de aramıza katıl</p>
          <h2>Yeni hikâyene<br />birlikte başlayalım.</h2>
          <a className="primary-button primary-button-light" href="https://chat.whatsapp.com/DtJjMfHhbNY3GsR3XvU8sQ">
            İletişime geç
            <span className="button-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </a>
        </div>
      </section>

      <section className="team" id="ekibimiz" aria-labelledby="team-title">
        <div className="team-heading">
          <p className="section-kicker">Birlikte üretiyor, birlikte büyüyoruz</p>
          <h2 id="team-title">EKİBİMİZ</h2>
        </div>
        <div className="team-grid">
          {teamRoles.map((role, index) => (
            <article className="team-card" key={`${role}-${index}`}>
              <div className="team-photo" role="img" aria-label={`${role} için fotoğraf alanı`}>
              </div>
              <h3>{role}</h3>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#">
          <Image
            className="brand-logo"
            src="/kaot-logo.png"
            alt="KAÖT logosu"
            width={56}
            height={56}
          />
        </a>
        <p>Farklı kültürlerden, ortak bir gelecek için.</p>
        <div className="footer-links">
          <a href="https://www.instagram.com/esogukaot/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.linkedin.com/in/kültürlerarası-öğrenci-topluluğu-14ba0a455/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://www.youtube.com/@esogükaöt" target="_blank" rel="noopener noreferrer">YouTube</a>
          <a href="mailto:esogukaot@gmail.com">E-posta</a>
        </div>
      </footer>
    </main>
  );
}
