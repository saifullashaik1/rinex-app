import "./index.css"

function Programs() {
  return (
    <section className="programs-section">

      <div className="programs-container">

        <h1>Our Programs</h1>

        <p>
          Rinex offers a wide range of professional technology programs
          designed to prepare learners for modern tech careers.
        </p>

        <div className="program-card">

          <h3>Artificial Intelligence</h3>

          <p>
            Learn how intelligent systems work including neural networks,
            deep learning, natural language processing and computer vision.
            Build AI powered applications and work with modern frameworks.
          </p>

        </div>

        <div className="program-card">

          <h3>Machine Learning</h3>

          <p>
            Understand supervised and unsupervised learning techniques,
            model training, data preprocessing and predictive analytics
            using Python and popular ML libraries.
          </p>

        </div>

        <div className="program-card">

          <h3>Full Stack Web Development</h3>

          <p>
            Master modern web development technologies including HTML,
            CSS, JavaScript, React, Node.js and databases. Build complete
            web applications from frontend to backend.
          </p>

        </div>

        <div className="program-card">

          <h3>Cloud Computing</h3>

          <p>
            Learn how to design, deploy and scale applications using
            cloud platforms. Understand containerization, microservices
            architecture and modern DevOps practices.
          </p>

        </div>

      </div>

    </section>
  )
}

export default Programs