import React, { useState } from "react";
import "./App.css";

function App() {
  const [player, setPlayer] = useState("");
  const [result, setResult] = useState("");

  const searchPlayer = () => {
    if (player === "") {
      setResult("Please enter player name");
    } else {
      setResult(`Showing results for ${player}`);
    }
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <h1 className="logo">🏏 Zyntrix CricVerse</h1>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#players">Players</a></li>
          <li><a href="#scores">Scores</a></li>
          <li><a href="#shop">Shop</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button className="login-btn">Login</button>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="hero">
        <div className="overlay">
          <h2>Premium Cricket Portal</h2>
          <p>
            Live Scores • Players • Teams • Cricket Shop • Global Updates
          </p>

          <div className="hero-buttons">
            <button>Explore Players</button>
            <button className="outline-btn">Live Matches</button>
          </div>
        </div>
      </section>

      {/* PLAYERS SECTION */}
      <section id="players" className="section">
        <h2 className="section-title">Search Cricket Players</h2>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search Virat Kohli..."
            value={player}
            onChange={(e) => setPlayer(e.target.value)}
          />

          <button onClick={searchPlayer}>Search</button>
        </div>

        <div className="result-box">
          <h3>{result}</h3>
        </div>
      </section>

      {/* LIVE SCORES */}
      <section id="scores" className="section">
        <h2 className="section-title">Live Cricket Scores</h2>

        <div className="cards">

          <div className="card">
            <h3>India vs Australia</h3>
            <p>IND 245/4</p>
            <span>Live Match</span>
          </div>

          <div className="card">
            <h3>England vs Pakistan</h3>
            <p>ENG 310/7</p>
            <span>2nd Innings</span>
          </div>

          <div className="card">
            <h3>South Africa vs NZ</h3>
            <p>SA 180/3</p>
            <span>Powerplay</span>
          </div>

        </div>
      </section>

      {/* SHOP */}
      <section id="shop" className="section">
        <h2 className="section-title">Cricket Store</h2>

        <div className="cards">

          <div className="card">
            <img
              src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR-OBz3RD_3J0EvlGC7X9JV_SEgCWlQLCa_ui2OpaCvVxoZsgcl9HgKdoUxF-Z54CbMc5l98c-rW9HxncIqCYLdO9RWUDrJFPLXXz7NwJ37iouTglnKsqPe&usqp=CAc"
              alt=""
            />
            <h3>MRF Bat</h3>
            <button>Buy Now</button>
          </div>

          <div className="card">
            <img
              src="data:image/jpeg;base64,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"
              alt=""
            />
            <h3>Cricket Ball</h3>
            <button>Buy Now</button>
          </div>

          <div className="card">
            <img
              src="data:image/jpeg;base64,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"
              alt=""
            />
            <h3>Cricket Shoes</h3>
            <button>Buy Now</button>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2 className="section-title">Contact Us</h2>

        <div className="contact-box">

          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <textarea placeholder="Your Message"></textarea>

          <button>Send Message</button>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Zyntrix CricVerse | Premium Cricket Portal</p>
      </footer>

    </div>
  );
}

export default App;