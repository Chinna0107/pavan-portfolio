import { useState } from 'react'
import './App.css'
import profileImg from './assets/profile.jpeg.jpeg'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <div className="portfolio">
      <nav className="top-nav">
        <img src={profileImg} alt="Profile" className="nav-profile-img" />
        <div className="nav-buttons">
          <button onClick={() => setActiveSection('home')}>Home</button>
          <button onClick={() => setActiveSection('about')}>About</button>
          <button onClick={() => setActiveSection('skills')}>Technical Skills</button>
          <button onClick={() => setActiveSection('projects')}>Projects</button>
          <button onClick={() => setActiveSection('contact')}>Contact</button>
        </div>
      </nav>

      <div className="main-layout">
        <div className="profile-section">
          <img src={profileImg} alt="Profile" className="profile-img" />
          <h1>TANIKONDA PAVANKUMAR</h1>
        </div>

        <div className="content-sections">
          {activeSection === 'home' && (
            <section className="section" id="home">
              <h2>Welcome to My Portfolio</h2>
              <p>Hello! I'm Tanikonda Pavankumar, a passionate and innovative developer specializing in modern web technologies. With a strong foundation in full-stack development, I create seamless, user-friendly applications that solve real-world problems.</p>
              <p>I believe in writing clean, efficient code and staying updated with the latest industry trends. My goal is to build digital experiences that not only meet technical requirements but also delight users.</p>
              <p>Feel free to explore my work, skills, and projects. Let's connect and create something amazing together!</p>
            </section>
          )}

          {activeSection === 'about' && (
            <section className="section" id="about">
              <h2>About Me</h2>
              <p>I am a passionate and dedicated developer with a strong foundation in web technologies. I enjoy creating innovative solutions and building user-friendly applications. With expertise in modern frameworks and a commitment to continuous learning, I strive to deliver high-quality code and exceptional user experiences.</p>
              <p>My journey in software development has equipped me with problem-solving skills and the ability to adapt to new technologies quickly. I focus on writing maintainable, scalable code while keeping user experience at the forefront of every project.</p>
              <p>I'm always eager to take on new challenges and collaborate with teams to bring creative ideas to life. Whether it's frontend design or backend architecture, I approach each task with enthusiasm and attention to detail.</p>
            </section>
          )}

          {activeSection === 'skills' && (
            <section className="section" id="skills">
              <h2>Technical Skills</h2>
              <div className="project">
                <h3><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" className="skill-icon" /> Java</h3>
                <p>Object-oriented programming and backend development</p>
              </div>
              <div className="project">
                <h3><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="skill-icon" /> React</h3>
                <p>Building modern and responsive user interfaces</p>
              </div>
              <div className="project">
                <h3><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="skill-icon" /> JavaScript</h3>
                <p>Dynamic web development and ES6+ features</p>
              </div>
              <div className="project">
                <h3><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="skill-icon" /> Node.js</h3>
                <p>Server-side JavaScript and API development</p>
              </div>
              <div className="project">
                <h3><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS" className="skill-icon" /> CSS</h3>
                <p>Styling and responsive design</p>
              </div>
            </section>
          )}

          {activeSection === 'projects' && (
            <section className="section" id="projects">
              <h2>Projects</h2>
              <div className="project">
                <h3>Project 1</h3>
                <p>Description</p>
              </div>
              <div className="project">
                <h3>Project 2</h3>
                <p>Description</p>
              </div>
            </section>
          )}

          {activeSection === 'contact' && (
            <section className="section" id="contact">
              <h2>Contact</h2>
              <div className="project">
                <h3>Email</h3>
                <p>tanikondapavankumar1202@gmail.com</p>
              </div>
              <div className="project">
                <h3>Phone</h3>
                <p>+91 6281487199</p>
              </div>
              <div className="project">
                <h3>Current Location</h3>
                <p>Bengaluru, Karnataka, India</p>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
