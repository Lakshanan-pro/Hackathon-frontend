import React from 'react';
import './Prizes.css';

const Prizes = () => (
  <section className="prizes-section">
    <div className="parallax-bg"></div>
    <h2 className="prizes-title">🏆 Prize Pool</h2>
    <ul className="prizes-list">
      <li className="prize-card gold bounce">
        <h3>🥇 1st Prize</h3>
        <p>₹1,00,000 + Trophy + Swags</p>
      </li>
      <li className="prize-card silver bounce">
        <h3>🥈 2nd Prize</h3>
        <p>₹75,000 + Certificate + Goodies</p>
      </li>
      <li className="prize-card bronze bounce">
        <h3>🥉 3rd Prize</h3>
        <p>₹50,000 + Certificate</p>
      </li>
      <li className="prize-card innovate bounce">
        <h3>✨ Best Innovation Award</h3>
        <p>₹25,000</p>
      </li>
      <li className="prize-card everyone bounce">
        <h3>🎁 For All Participants</h3>
        <p>Certificate + Goodies</p>
      </li>
    </ul>
  </section>
);

export default Prizes;
