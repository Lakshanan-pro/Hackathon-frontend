import React from 'react';
import './Rules.css';

const Rules = () => (
  <section className="rules-section">
    <h2>Rules & Regulations</h2>
    <ul>
      <li>No plagiarism</li>
      <li>Respect all participants</li>
      <li>Follow deadlines strictly</li>
    </ul>

    <div className="rules-extra-content">
      <h3>Why These Rules Matter</h3>
      <p>
        These rules are set to ensure a fair, respectful, and productive environment for everyone.
        By following them, we create a space where creativity thrives and collaboration becomes easier.
      </p>
      <p>
        Always double-check your work before submission, maintain respectful communication, and don't hesitate
        to ask for help if you're unsure about anything.
      </p>
    </div>
  </section>
);

export default Rules;
