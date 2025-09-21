import React from 'react';
import './Landing.css';

const Landing = () => (
  <section className="landing-section">
    <div className="floating-shapes">
      <span className="shape circle"></span>
      <span className="shape triangle"></span>
      <span className="shape square"></span>
    </div>

    <div className="landing-content">
    <h1 className="glow-text" data-text="Hackathon 2025">Hackathon 2025</h1>

      <p className="tagline">Innovate. Build. Inspire. <br />24 Hours of Non-Stop Creation!</p>

      <p className="subtext">
        Join us for a one-of-a-kind hackathon experience featuring top speakers, intense coding sessions,
        fun late-night games, workshops, and an incredible prize pool! Build real-world solutions and 
        collaborate with innovators from around the globe.
      </p>

      <ul className="key-points">
        <li> Global Participants</li>
        <li> 24hr Idea Sprint</li>
        <li> Live Talks & Workshops</li>
        <li> ₹1,00,000+ in Prizes</li>
        <li> Swags for All</li>
      </ul>

      <button className="glow-button">Register Today</button>
    </div>
  </section>
);

export default Landing;
