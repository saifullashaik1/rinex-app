import "./index.css"

function Careers() {
  return (
    <section className="careers-section">

      <div className="careers-container">

        <h1>Careers at Rinex</h1>

        <p>
          At Rinex we are passionate about building the future of
          technology education. We are always looking for talented
          individuals who want to inspire learners and build innovative
          learning experiences.
        </p>

        <h2>Why Work With Us</h2>

        <ul>
          <li>Work on impactful education technology products</li>
          <li>Collaborate with talented engineers and educators</li>
          <li>Flexible and supportive work environment</li>
          <li>Opportunities for career growth</li>
          <li>Competitive compensation</li>
        </ul>

        <h2>Open Positions</h2>

        <div className="job-card">

          <h3>Frontend Developer</h3>

          <p>
            We are looking for a React developer who is passionate about
            building intuitive and responsive user interfaces.
          </p>

        </div>

        <div className="job-card">

          <h3>Backend Developer</h3>

          <p>
            Join our backend team to design scalable APIs and build
            powerful learning platform services.
          </p>

        </div>

        <div className="job-card">

          <h3>Machine Learning Engineer</h3>

          <p>
            Work on intelligent systems that personalize learning
            experiences for thousands of students.
          </p>

        </div>

      </div>

    </section>
  )
}

export default Careers