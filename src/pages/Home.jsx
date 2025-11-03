import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to Readify 📖</h1>
        <p>Your destination for inspiring reads and stories.</p>

        <div className="cards-container">
          <div className="card">
            <h3>Adventure Stories</h3>
            <p>Exciting journeys across lands and seas.</p>
          </div>

          <div className="card">
            <h3>Science Documentaries</h3>
            <p>Explore the wonders of science.</p>
          </div>

          <div className="card">
            <h3>Classic Novels</h3>
            <p>Timeless stories that shaped literature.</p>
          </div>
        </div>
      </div>

      <footer className="footer">
        © 2025 Readify | Made with ❤️ by Hamza
      </footer>
    </div>
  );
}

export default Home;
