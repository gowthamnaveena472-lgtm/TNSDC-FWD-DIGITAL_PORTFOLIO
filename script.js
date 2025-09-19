<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Naveena | Student Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1 id="studentName">Naveena</h1>
    <p>Computer Science Student | Web Developer | Java Enthusiast</p>
    <button id="themeToggle">🎨 Change Theme</button>
  </header>

  <section id="about">
    <h2>About Me</h2>
    <p id="aboutText">
      Hello! I’m <strong>Naveena</strong>, a passionate Computer Science student.
      I love building clean, user-friendly websites, coding in Java,
      and exploring new technologies. I also enjoy competitive programming
      and designing creative UI/UX projects.
    </p>
  </section>

  <section id="skills">
    <h2>Skills</h2>
    <div class="skills-grid">
      <div class="skill">HTML & CSS – <span class="percent">95%</span></div>
      <div class="skill">JavaScript – <span class="percent">85%</span></div>
      <div class="skill">Java Programming – <span class="percent">80%</span></div>
      <div class="skill">UI/UX Design – <span class="percent">75%</span></div>
    </div>
  </section>

  <section id="projects">
    <h2>Projects</h2>
    <div class="projects-grid">
      <div class="project">
        <h3>Portfolio Website</h3>
        <p>A responsive personal portfolio built with HTML, CSS, and JS.</p>
      </div>
      <div class="project">
        <h3>Student Management System</h3>
        <p>Java-based system to manage student records and grades.</p>
      </div>
      <div class="project">
        <h3>Event Planner App</h3>
        <p>Interactive web app to plan and RSVP for student events.</p>
      </div>
    </div>
  </section>

  <section id="contact">
    <h2>Contact</h2>
    <form id="contactForm">
      <input type="text" id="name" placeholder="Your Name" required>
      <input type="email" id="email" placeholder="Your Email" required>
      <textarea id="message" placeholder="Write a message for Naveena..." required></textarea>
      <button type="submit">Send</button>
    </form>
    <p id="formResponse"></p>
  </section>

  <footer>
    <p>© 2025 Naveena • Student Digital Portfolio</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
