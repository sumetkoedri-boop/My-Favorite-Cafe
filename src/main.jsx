import { createRoot } from 'react-dom/client'
import './style.css'

const menuItems = [
  {
    name: 'Pork steak',
    thai: 'สเต็กหมู',
    price: '฿ 85',
    image: '/pork.jpg',
  },
  {
    name: 'Ramen',
    thai: 'ราเมง',
    price: '฿ 75',
    image: '/rameng.jpg',
  },
  {
    name: 'Pink Milk',
    thai: 'นมชมพู',
    price: '฿ 50',
    image: '/water.jpg',
  },
]

function App() {
  return (
    <>
      <header className="site-header">
        <a className="logo" href="#home" aria-label="My Favorite Cafe home">
          <span className="logo-mark">✦</span>
          <span>My Favorite<br /><em>Cafe</em></span>
        </a>
        <nav aria-label="เมนูหลัก">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="header-cta">Visit us <span>↗</span></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">• </p>
            <h1>HOMU Cafe<br /><i>ほむカフェ.</i></h1>
            <p className="hero-text">เช้านี้ให้กาแฟหอม ๆ และมัทฉะดี ๆ เป็นจุดเริ่มต้นของวัน 🌿
แวะมานั่งพัก เติมพลัง หรือหามุมสงบ ๆ ที่โฮมุคาเฟ่กันได้เลย</p>
            <a className="primary-button" href="#menu">Explore our menu <span>↓</span></a>
          </div>
          <div className="hero-visual">
            <img src="/home.jpg" alt="มุมอบอุ่นภายในร้าน My Favorite Cafe" />
            <div className="sun">✳</div>
            <div className="open-note"><span>OPEN DAILY</span><strong>8:30 AM — 5:30 PM</strong></div>
          </div>
          <p className="hero-side"></p>
        </section>

        <section className="about" id="about">
          <div className="about-image">
            <img src="/sd.jpg" alt="บรรยากาศร้านกาแฟ" />
            <div className="circle-stamp">GOOD<br />THINGS<br />INSIDE <b>✦</b></div>
          </div>
          <div className="about-copy">
            <p className="eyebrow"> — ABOUT THE CAFE</p>
            <h2>A little place<br />with a <i>big heart.</i></h2>
            <p>My Favorite Cafe ホーム カフェ 🎏 โฮมุ ชื่อร้านมาจากภาษาญี่ปุ่น 🇯🇵 แปลว่า บ้าน 🏠 ที่ร้านมีกาแฟเบเกอรี่พร้อมให้บริการค่ะ</p>
            <div className="details">
              <div><span>OUR SPECIALTY</span><strong>กาแฟ & โฮมเมดเบเกอรี่ & สเต็ก & อาหารตามสั่ง</strong></div>
            </div>
          </div>
        </section>

        <section className="menu-section" id="menu">
          <div className="section-heading">
            <div><p className="eyebrow"> — MADE WITH LOVE</p><h2>Our <i>favorites.</i></h2></div>
            <p>เมนูที่เราภูมิใจนำเสนอ<br />เรียบง่าย แต่เต็มไปด้วยความตั้งใจ</p>
          </div>
          <div className="menu-grid">
            {menuItems.map((item, index) => (
              <article className="menu-card" key={item.name}>
                <div className="card-image"><img src={item.image} alt={item.thai} /><span>0{index + 1}</span></div>
                <div className="card-info"><div><h3>{item.name}</h3><p>{item.thai}</p></div><strong>{item.price}</strong></div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div>
            <p className="eyebrow"> — COME JOIN US</p>
            <h2>See you<br />at the <i>cafe.</i></h2>
          </div>
          <div className="contact-details">
            <div><span>ADDRESS</span><p>491 ถ. สุวรรณศร ตำบล วิหารแดง อำเภอวิหารแดง สระบุรี ประเทศไทย 18150 สระบุรี</p></div>
            <div><span>OPENING HOURS</span><p>ทุกวัน 08:30 — 17:30 น.</p></div>
            <div><span>GET IN TOUCH</span><p>โทร : 099-185-7776<br />Line : 099-1857776</p></div>
          </div>
          <a className="round-link" href="https://www.facebook.com/p/%E0%B9%82%E0%B8%AE%E0%B8%A1%E0%B8%B8-%E0%B8%84%E0%B8%B2%E0%B9%80%E0%B8%9F%E0%B9%88-HOMU-Cafe-%E3%81%BB%E3%82%80%E3%82%AB%E3%83%95%E3%82%A7-61586011918499/" target="_blank" rel="noreferrer" aria-label="Instagram">↗</a>
        </section>
      </main>

      <footer><span>© 2026 My Favorite Cafe</span><span>Made for slow days ✦</span></footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
