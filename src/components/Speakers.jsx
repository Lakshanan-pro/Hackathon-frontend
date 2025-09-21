import React from 'react';
import './Speakers.css';

const About = () => (
  <section className="about-section">
    <div className="about-container">
      <h2 className="about-title"> About the Hackathon</h2>
      <p className="about-desc">
        The Smart India Hackathon  is a nationwide initiative to provide students with a platform to solve pressing problems of ministries, industries, and society. It aims to inculcate a culture of product innovation and problem-solving among students.
      </p>

      <div className="goals">
        <h3 className="goals-title"> Goals:</h3>
        <ul>
          <li> Promote innovation in the youth</li>
          <li> Solve real-time government and industry challenges</li>
          <li> Encourage interdisciplinary collaboration</li>
        </ul>
      </div>

      <div className="problems-advanced">
  <h3 className="problems-title"> Mission Briefings</h3>
  <div className="mission-grid">
    <div className="mission-card">
      <div className="mission-header"> AGRI-TECH OPS</div>
      <div className="mission-body">
        Deploy IoT nodes to automate irrigation based on soil and climate data.
      </div>
    </div>
    <div className="mission-card">
      <div className="mission-header"> EDU-AI INTEL</div>
      <div className="mission-body">
        Implement a facial recognition system to track and log student attendance securely.
      </div>
    </div>
    <div className="mission-card">
      <div className="mission-header"> MEDI-LINK</div>
      <div className="mission-body">
        Bridge rural health gaps via a responsive mobile app that connects to urban hospitals.
      </div>
    </div>
    <div className="mission-card">
      <div className="mission-header"> CYBER SHIELD</div>
      <div className="mission-body">
        Develop a browser extension to identify phishing patterns and alert users in real time.
      </div>
    </div>
    <div className="mission-card">
      <div className="mission-header"> CLEAN CITIES COMMAND</div>
      <div className="mission-body">
        Build a smart waste segregation system using computer vision to promote cleaner urban spaces.
      </div>
    </div>
    <div className="mission-card">
      <div className="mission-header"> SAFEGUARD WATCH</div>
      <div className="mission-body">
        Design a wearable SOS device for women’s safety with GPS tracking and emergency alerts.
      </div>
    </div>
  </div>
</div>

    </div>
  </section>
);

export default About;
