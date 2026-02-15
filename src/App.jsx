// App.jsx
import "./App.css";

const projects = [
  {
    title: "Power BI Agricultural Business Intelligence Dashboard (Capstone Project)",
    bullets: [
      "Collaborated with a real-world client, the Moose Jaw Farm & Food Partnership (MJFFP), to support data-driven decision-making for the agriculture sector",
      "Reviewed and refined a SurveyMonkey survey used to collect data from agricultural producers, processors, and partners",
      "Processed raw survey data exported in Excel/CSV format, including data cleaning, normalization, and transformation",
      "Designed and built an interactive Power BI dashboard with visualizations such as charts, key metrics, and summary insights",
      "Presented findings through clear reports to support strategic planning, collaboration, and regional economic development",
    ],
  },
  {
    title: "Java Multi-Tier Song Management System",
    bullets: [
      "Designed and developed a full client–server application using Java Swing, JDBC, networking, and multithreading concepts",
      "Implemented a multi-tier architecture with clear separation between user interface, business logic, and database access layers",
      "Built full CRUD functionality using DAO design patterns to manage song records efficiently and securely",
      "Integrated server-side logging and a monitoring interface to track client requests and system activity in real time",
      "Strengthened understanding of object-oriented programming, database connectivity, and concurrent processing",
    ],
  },
  {
    title: "AWS Serverless Image Processing Pipeline",
    bullets: [
      "Designed and implemented a serverless cloud architecture using AWS S3, Lambda, Step Functions, and API Gateway",
      "Developed Lambda functions to automatically process and resize uploaded images based on predefined workflows",
      "Configured event-driven automation to trigger processing when files were uploaded to cloud storage",
      "Ensured scalability and cost efficiency by using managed cloud services without dedicated servers",
      "Documented system design, workflows, and deployment steps and published the project on GitHub",
    ],
  },
  {
    title: "Python CNN Image Classifier (CIFAR-10)",
    bullets: [
      "Developed and trained a convolutional neural network (CNN) using TensorFlow and Keras for image classification tasks",
      "Prepared and preprocessed image data, including normalization and data augmentation, to improve model performance",
      "Evaluated model accuracy using confusion matrices and performance metrics to identify strengths and limitations",
      "Experimented with model parameters to enhance classification accuracy and training efficiency",
      "Documented results and learning outcomes to demonstrate practical understanding of machine learning workflows",
    ],
  },
];

export default function App() {
  const githubUrl = "https://github.com/BiigLuk/"; // <-- put your real GitHub link here
  const linkedInUrl = "https://www.linkedin.com/in/lukman-ibrahim-691335327";

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <div className="logo" title="Lukman Ibrahim">
            LI
          </div>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About Me</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* HOME */}
      <header id="home" className="hero">
        <div className="hero-inner">
          <div className="hero-badge">LI</div>

          <h1 className="hero-title">Lukman Ibrahim</h1>

          <p className="hero-subtitle">
            Business Information Systems student combining business and IT to build practical
            solutions using data, software, and cloud tools.
          </p>

          <p className="hero-note">You can view my work and profile here:</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href={githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>

            <a className="btn btn-ghost" href={linkedInUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>

          <div className="hero-hint">Scroll or use the menu to view About, Projects, and Contact.</div>
        </div>
      </header>

      {/* ABOUT (comes before Projects and Contact) */}
      <section id="about" className="section section-alt">
        <div className="section-inner">
          <h2 className="section-title">About Me</h2>

          <div className="about-box">
            <p>
              Lukman Ibrahim is a Business Information Systems student based in Saskatchewan. He
              began his academic journey with one year of Economics at Bishop’s University in
              Quebec, where he built a strong foundation in economic thinking and business
              analysis. He later moved to Saskatchewan to pursue a Business Information Systems
              (BIS) program, expanding his studies to include both business and information
              technology, which allows him to understand problems from both a technical and a
              business perspective.
            </p>

            <p>
              Through hands-on projects, Lukman has worked with data analytics, web applications,
              Java client-server systems, cloud solutions on AWS, and business intelligence tools
              like Power BI. He enjoys building practical solutions that support real decision-making,
              not just writing code. Lukman is interested in opportunities where technology and
              business meet, and where he can contribute, learn, grow as a professional, and relocate
              as needed.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <div className="section-inner">
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            A few practical projects that combine business thinking and technical execution.
          </p>

          <div className="cards">
            {projects.map((p) => (
              <article key={p.title} className="card">
                <h3 className="card-title">{p.title}</h3>
                <ul className="card-list">
                  {p.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT (LinkedIn removed from here) */}
      <section id="contact" className="section">
        <div className="section-inner">
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">Let’s connect for opportunities, collaboration, or questions.</p>

          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-label">Location</div>
              <div className="contact-value"> Saskatchewan, Canada</div>
            </div>

            <div className="contact-card">
              <div className="contact-label">Email</div>
              <a className="contact-link" href="mailto:Ibrahimlukman2003@yahoo.com">
                Ibrahimlukman2003@yahoo.com
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-label">GitHub</div>
              <a className="contact-link" href={githubUrl} target="_blank" rel="noreferrer">
                {githubUrl}
              </a>
            </div>
          </div>

          <footer className="footer">
            <span>© {new Date().getFullYear()} Lukman Ibrahim</span>
          </footer>
        </div>
      </section>
    </>
  );
}
