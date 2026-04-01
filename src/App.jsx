import React, { useState } from "react";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";

// IMPORT IMAGES FROM ASSETS
import runImg from "./assets/run.jpg";
import casImg from "./assets/cas.jpg";
import eabImg from "./assets/eab.jpg";
import tiilImg from "./assets/tiil.jpg";

function App() {
  const [page, setPage] = useState("shop");

  return (
    <div className="app-wrapper">
      {/* INTERNAL CSS */}
      <style>{`
        .app-wrapper {
          margin: 0;
          font-family: 'Inter', -apple-system, sans-serif;
          background: #0d0d0d;
          color: white;
          min-height: 100vh;
        }

        /* NAVBAR */
        nav {
          background: #000;
          padding: 20px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 100;
          border-bottom: 1px solid #222;
        }

        .logo {
          font-size: 18px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .menu button {
          margin-left: 20px;
          background: none;
          border: none;
          color: #888;
          cursor: pointer;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          transition: 0.3s;
        }
        
        .menu button:hover {
          color: orange;
        }

        /* SHOP SECTION */
        .shop-container {
          padding: 50px 40px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 25px;
        }

        .product-card {
          background: #161616;
          border-radius: 12px;
          overflow: hidden;
          transition: transform 0.3s ease;
        }

        .image-box {
          width: 100%;
          height: 400px; 
          overflow: hidden;
        }

        .product-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .product-card:hover .product-img {
          transform: scale(1.1);
        }

        .info-box {
          padding: 20px;
          text-align: center;
        }

        /* --- REDESIGNED ABOUT SECTION --- */
        .about-section {
          max-width: 1100px;
          margin: 60px auto;
          padding: 0 40px 100px;
        }

        .about-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .about-header h2 {
          font-size: 3.5rem;
          font-weight: 900;
          margin: 0;
          letter-spacing: -2px;
        }

        .about-header span {
          color: orange;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          grid-template-rows: auto auto;
          gap: 20px;
        }

        .about-box {
          background: #161616;
          padding: 40px;
          border-radius: 24px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          border: 1px solid #222;
        }

        .about-box h3 {
          color: orange;
          font-size: 1.5rem;
          margin-bottom: 15px;
        }

        .about-box p {
          color: #aaa;
          line-height: 1.7;
          font-size: 1.05rem;
          margin: 0;
        }

        .about-box.dark {
          background: orange;
          color: black;
          border: none;
        }

        .about-box.dark h3, .about-box.dark p {
          color: black;
        }

        .about-image-small {
          width: 100%;
          height: 300px;
          border-radius: 24px;
          object-fit: cover;
          border: 1px solid #222;
        }

        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
          .about-header h2 { font-size: 2.5rem; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav>
        <div className="logo">FOOTWEAR GALLERY</div>
        <div className="menu">
          <button onClick={() => setPage("shop")}>Collection</button>
          <button onClick={() => setPage("about")}>Our Story</button>
        </div>
      </nav>

      {/* SHOP PAGE */}
      {page === "shop" && (
        <div className="shop-container">
          <div className="products-grid">
            <div className="product-card">
              <div className="image-box">
                <img src={runImg} alt="Running" className="product-img" />
              </div>
              <div className="info-box">
                <h3>Pro-Performance Runner</h3>
              </div>
            </div>

            <div className="product-card">
              <div className="image-box">
                <img src={casImg} alt="Casual" className="product-img" />
              </div>
              <div className="info-box">
                <h3>Urban Street Classic</h3>
              </div>
            </div>

            <div className="product-card">
              <div className="image-box">
                <img src={eabImg} alt="Sport" className="product-img" />
              </div>
              <div className="info-box">
                <h3>Elite Trainer Series</h3>
              </div>
            </div>

            <div className="product-card">
              <div className="image-box">
                <img src={tiilImg} alt="Slides" className="product-img" />
              </div>
              <div className="info-box">
                <h3>Essential Comfort Slides</h3>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ABOUT PAGE (NEW MODERN DESIGN) */}
      {page === "about" && (
        <div className="about-section">
          <div className="about-header">
            <h2>THE <span>VISION</span> OF STYLE.</h2>
          </div>

          <div className="about-grid">
            {/* LARGE TEXT BOX */}
            <div className="about-box">
              <h3>More Than Footwear</h3>
              <p>
                We started with a simple goal: to curate a collection that defines 
                the modern era. We don't just follow trends; we select pieces 
                that represent a balance of technical engineering and 
                unmatched aesthetic appeal.
              </p>
            </div>

            {/* SMALL IMAGE BOX */}
            <img src={runImg} className="about-image-small" alt="Vision" />

            {/* DECORATIVE TEXT BOX */}
            <img src={casImg} className="about-image-small" alt="Craft" />

            <div className="about-box dark">
              <h3>Our Philosophy</h3>
              <p>
                <b>Quality First.</b> We believe that every step you take should 
                be supported by premium materials and timeless design that 
                lasts a lifetime.
              </p>
            </div>
          </div>
        </div>
      )}

      <Chatbot />
      <Footer />
    </div>
  );
}

export default App;