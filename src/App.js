// App.js
import React, { useState } from 'react';
import Header from './Header';
import './App.css';

const App = () => {
  const [activeSection, setActiveSection] = useState('home'); // State to control which section is visible

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert('Login successful (dummy)');
    e.target.reset(); // Reset the form after submission
  };

  // Helper function to render a section's content
  const renderSection = (id) => {
    if (activeSection !== id) return null;

    switch (id) {
      case 'home':
        return (
          <section id="home">
            <div className="section-content">
              <img src="https://i.pinimg.com/1200x/5a/7d/ad/5a7dadbde975961a4c204cf3a0120c9e.jpg" alt="Home page visual" />
              <div>
                <h1>Welcome to Civilsphere</h1>
                <p>Your one-stop portal for UPSC preparation. Explore resources, previous year papers, AIR ranks, and syllabus details to plan your study effectively.</p>
              </div>
            </div>
          </section>
        );
      case 'about':
        return (
          <section id="about">
            <div className="section-content" style={{ flexDirection: 'row-reverse' }}>
              <img src="https://i.pinimg.com/736x/ec/f5/b8/ecf5b8ae9d8a89ffbf32d2f6fdb9897a.jpg" alt="About Us visual" />
              <div>
                <h2>About Civilsphere</h2>
                <p>Civilsphere helps UPSC aspirants with guidance, strategy, and quality resources. Our mission is to make your preparation organized and effective.</p>
                <ul>
                  <li>Previous Year Papers (Prelims & Mains)</li>
                  <li>AIR Toppers’ Rank Lists & Strategy</li>
                  <li>Detailed UPSC Syllabus & Tips</li>
                  <li>Study Plans and Answer Writing Guidance</li>
                </ul>
              </div>
            </div>
          </section>
        );
      case 'contact':
        return (
          <section id="contact">
            <div className="section-content">
              <img src="https://i.pinimg.com/1200x/cb/dc/c9/cbdcc95a8c2a95baded7439bd60c8059.jpg" alt="Contact Us visual" />
              <div>
                <h2>Contact Us</h2>
                <ul>
                  <li>Email: support@civilsphere.com</li>
                  <li>Phone: +91 98765 43210</li>
                  <li>Address: 123 Civil Lane, New Delhi, India</li>
                </ul>
              </div>
            </div>
          </section>
        );
      case 'papers':
        return (
          <section id="papers">
            <div className="section-content" style={{ flexDirection: 'row-reverse' }}>
              <img src="https://i.pinimg.com/736x/9a/dc/54/9adc54a778d61390284000263b1410dd.jpg" alt="Previous Papers visual" />
              <div>
                <h2>Previous Papers</h2>
                <ul>
                  <li><a href="https://upsc.gov.in/examinations/civil%20services%20%28preliminary%29%20examination%2C%202022" target="_blank" rel="noopener noreferrer">Prelims 2022</a></li>
                  <li><a href="https://upsc.gov.in/examinations/Civil%20Services%20%28Main%29%20Examination%2C%202022" target="_blank" rel="noopener noreferrer">Mains 2022</a></li>
                  <li><a href="https://upsc.gov.in/examinations/Civil%20Services%20(Preliminary)%20Examination,%202023" target="_blank" rel="noopener noreferrer">Prelims 2023</a></li>
                  <li><a href="https://vajiramandravi.com/upsc-exam/upsc-mains-question-paper-2023/" target="_blank" rel="noopener noreferrer">Mains 2023</a></li>
                </ul>
              </div>
            </div>
          </section>
        );
      case 'air':
        return (
          <section id="air">
            <div className="section-content">
              <img src="https://i.pinimg.com/1200x/f6/39/d9/f639d946c98fdbcc1247eddc53245f06.jpg" alt="AIR Ranks visual" />
              <div>
                <h2>All India Ranks (AIR)</h2>
                <ul>
                  <li><a href="https://www.pw.live/upsc/exams/shakti-dubey-upsc-topper" target="_blank" rel="noopener noreferrer">Rank 1: Shakti Dubey</a></li>
                  <li><a href="https://www.instagram.com/p/B_nBxGpJ_Bn/" target="_blank" rel="noopener noreferrer">Rank 2: Akshat Jain</a></li>
                  <li><a href="https://exambinge.com/upsc/toppers/pari-bishnoi-upsc-2019-air-30-biography" target="_blank" rel="noopener noreferrer">Rank 4: Pari Bishoni</a></li>
                  <li>Rank 5: Shrusti Deshmukh</li>
                </ul>
              </div>
            </div>
          </section>
        );
      case 'syllabus':
        return (
          <section id="syllabus">
            <div className="section-content" style={{ flexDirection: 'row-reverse' }}>
              <img src="https://i.pinimg.com/736x/c2/92/88/c292884047fd04e74f487508ffdde0b3.jpg" alt="Syllabus visual" />
              <div>
                <h2>UPSC Syllabus</h2>
                <ul>
                  <li><a href="https://vajiramandravi.com/upsc-exam/upsc-syllabus/" target="_blank" rel="noopener noreferrer">Prelims: GS Paper 1 & CSAT Paper 2</a></li>
                  <li><a href="https://www.insightsonindia.com/2025/09/04/upsc-mains-2025-question-papers-with-complete-synopsis-analysis-gs-1-4-essay/" target="_blank" rel="noopener noreferrer">Mains: Essay, GS Papers 1-4, Optional Subjects</a></li>
                </ul>
              </div>
            </div>
          </section>
        );
      case 'login':
        return (
          <section id="login">
            <div className="section-content" style={{ flexDirection: 'column', alignItems: 'center' }}>
              <img src="https://images.shiksha.com/mediadata/images/articles/1748504300php38SHzz.jpeg" alt="Login visual" />
              <div style={{ width: '300px' }}>
                <h2>Login</h2>
                <form onSubmit={handleLoginSubmit}>
                  <input type="email" placeholder="Email" required />
                  <input type="password" placeholder="Password" required />
                  <button type="submit">Login</button>
                </form>
              </div>
            </div>
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />

      <main className="main">
        {renderSection('home')}
        {renderSection('about')}
        {renderSection('contact')}
        {renderSection('papers')}
        {renderSection('air')}
        {renderSection('syllabus')}
        {renderSection('login')}
      </main>

      <footer className="footer">
        &copy; 2025 Civilsphere. All Rights Reserved.
      </footer>
    </>
  );
};

export default App;