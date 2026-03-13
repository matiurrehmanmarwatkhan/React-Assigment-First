import { useState } from "react";
import "./App.css";

function App() {
  return (
    <>
      <div className="profile-container">
        {/* Main heading - Your Name */}
        <h1 className="name-heading">Mati Ur Rehman</h1>

        {/* Short introduction paragraph */}
        <p className="bio">
          Hi there! I'm a passionate web developer with a love for creating
          beautiful and functional websites. I enjoy learning new technologies
          and solving real-world problems through code.
        </p>

        {/* Skills section */}
        <div className="skills-section">
          <h2 className="skills-title">Skills</h2>
          <ul className="skills-list">
            <li className="skill-item">HTML5</li>
            <li className="skill-item">CSS3</li>
            <li className="skill-item">JavaScript (ES6+)</li>
            <li className="skill-item">React.js</li>
            <li className="skill-item">Responsive Design</li>
          </ul>
        </div>

        {/* Profile Image */}
        <div className="image-container">
          <img
            src="../public/protfolio_image.png"
            alt="Mati Ur Rehman - Profile"
            className="profile-image"
          />
        </div>
        {/* <img src="../../public/protfolio_image.png" alt="" /> */}
        {/* Footer message */}
        <footer className="footer">
          <p>© 2026 Mati Ur Rehman. All rights reserved. | Built with React</p>
        </footer>
      </div>
    </>
  );
}

export default App;
