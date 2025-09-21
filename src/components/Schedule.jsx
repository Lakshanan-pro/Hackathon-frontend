import React from 'react';
import './Schedule.css';

const Schedule = () => (
  <section className="schedule-parallax">
    <div className="schedule-glass">
      <h2 className="neon-heading">⚡ Hackathon 2025 Schedule</h2>
      <p className="subtext">Plan your 24-hour coding journey with style </p>

      <div className="timeline">
        <div className="event"><span>10:00 AM</span> Opening Ceremony </div>
        <div className="event"><span>11:00 AM</span> Keynote by Industry Leaders </div>
        <div className="event"><span>12:30 PM</span> Team Formation & Icebreaker </div>
        <div className="event"><span>01:00 PM</span> Hacking Starts </div>
        <div className="event"><span>06:00 PM</span> Snacks Break </div>
        <div className="event"><span>09:00 PM</span> Fun Activities </div>
        <div className="event"><span>08:00 AM</span> Final Submission </div>
        <div className="event"><span>09:30 AM</span> Demo Presentations </div>
        <div className="event"><span>11:00 AM</span> Closing & Awards </div>
      </div>
    </div>
  </section>
);

export default Schedule;
