import React from 'react';
import './Organizers.css';

const Organizers = () => (
  <section className="organizers-section">
    <div className="container">
      <h2 className="section-title"> Venue</h2>
      <p className="location">
        <strong>XYZ College of Engineering, Innovation Hall</strong><br />
        Location: ABC Road, Tech City, India
      </p>

      <h2 className="section-title"> Organizers & Affiliations</h2>
      <ul className="org-list">
        <li><strong>Conducted by:</strong> Dept. of Computer Science, XYZ College</li>
        <li><strong>In association with:</strong> Ministry of Education's Innovation Cell, AICTE</li>
        <li><strong>Innovation Partner:</strong> Smart India Hackathon Community</li>
      </ul>
    </div>
  </section>
);

export default Organizers;
