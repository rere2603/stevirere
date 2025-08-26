import { useState } from 'react'
import './App.css'

  function App() {
  return (
    <>
    <div class="cover"></div>
    {/* Header */}
      <header className="header">
        <h1> Stevi rere m </h1>
        <p>kenalan sini yuk</p>
        <nav>
          <a href="#about">Tentang</a>
          <a href="#hobidantidakdisukai">Hobi</a>
        </nav>
      </header>

      {/* Tentang aku */}
      <section id="about" className="section">
        <img src="ftrere.jpg" alt="rere" />
        <h2>Tentang aku</h2>
        <p>
          hai teman-teman yang baik, namaku stevi rere maulidia panggil aja rere,umurku 17 tahun aku udah bikin ktp loh,aku lahir di malang.
        </p>
      </section>

      {/* Hobi */}
      <section id="project" className="section">
        <h2>Hobi dan Tidak disukai</h2>
        <div className="project">
          <div className="project-card">
            <h3>Hobi</h3>
            <p>hobiku yaitu memasak suka banget masak masak sama kakak kaya buat resep baru.</p>
          </div>
          <div className="project-card">
            <h3>Tidak disukai</h3>
            <p>aku tidak suka hewan yaitu cicak dan tidak suka banyak tugas.</p>
          </div>
        </div>
      </section>

      {/* kontak */}
      <section id="contact"className="section">
        <h2> ini sosmedkuuu</h2>
        <ul className="social-links">
          <li><a href="https://www.tiktok.com/@reremau.lidiaja?_t=ZS-8yoetadhy77&_r=1">tiktok</a></li>
          <li><a href="https://www.instagram.com/rrestvy?igsh=MTRycHRuZWR4b2E0MQ==">instagram</a></li>
        </ul>
      </section>

      {/* footer */}
      <footer className="footer">
        <p>sampai jumpa lagi</p>
      </footer>
    </>
  
  )
}


export default App
