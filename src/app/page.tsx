import Image from "next/image";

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
          <a href="#hakkimizda">Hakkımızda</a>
          <a href="#etkinlikler">Etkinlikler</a>
          <a href="#ekibimiz">Ekibimiz</a>
        </div>
        <a className="nav-button" href="https://chat.whatsapp.com/DtJjMfHhbNY3GsR3XvU8sQ">Bize Katıl</a>
      </nav>

      <section className="hero">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Her kültürden bir hikâye
          </div>
          <h1>
            Farklılıkta
            <br />
            <em>birlikteyiz.</em>
          </h1>
          <p className="hero-copy">
            Kültürler arası bağlantılar kuruyor, yeni bakış açıları keşfediyor
            ve kampüsün her köşesinde birlikte öğreniyoruz.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="https://chat.whatsapp.com/DtJjMfHhbNY3GsR3XvU8sQ">
              Topluluğa katıl
              <span aria-hidden="true">↗</span>
            </a>
            <a className="text-button" href="#etkinlikler">
              Etkinlikleri keşfet <span aria-hidden="true">↓</span>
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
        </div>
      </section>

      <section className="ticker" aria-label="Kulüp değerleri">
        <div className="ticker-track">
          <span>KÜLTÜREL BİRLIK</span><b>✦</b>
          <span>YENİ DOSTLUKLAR</span><b>✦</b>
          <span>ORTAK HIKAYELER</span><b>✦</b>
          <span>YARATICI FIKIRLER</span><b>✦</b>
          <span>KÜLTÜREL BIRLIK</span><b>✦</b>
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
          <span className="outline-button">Tüm etkinlikler</span>
        </div>

        <div className="coming-soon">ÇOK YAKINDA</div>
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
            İletişime geç <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer id="ekibimiz">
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
          <a href="mailto:kaot@universite.edu">E-posta</a>
        </div>
      </footer>
    </main>
  );
}
