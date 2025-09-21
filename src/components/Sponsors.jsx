import React from 'react';
import './Sponsors.css';

const Sponsors = () => (
  <section className="sponsors-section">
    <h2 className="sponsors-title">🏆 Our Proud Sponsors</h2>
    
    <div className="sponsor-group">
      <h3>Sponsors</h3>
      <ul className="sponsor-list">
        <li className="glow">Google</li>
        <li className="glow">Zoho</li>
        <li className="glow">TCS iON</li>
        <li className="glow">GitHub</li>
        <li className="glow">Smart India Hackathon</li>
      </ul>
    </div>

    <div className="sponsor-group">
      <h3>College Collaborators</h3>
      <ul className="sponsor-list">
        <li className="glow-alt">Thiagarajar College of Engineering</li>
        <li className="glow-alt">PSG Tech</li>
        <li className="glow-alt">IIIT-Hyderabad</li>
      </ul>
    </div>
  </section>
);

export default Sponsors;
