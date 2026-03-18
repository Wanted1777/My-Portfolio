function Projects() {
  const scrollToContact = () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="projects" className="section">
      <h2>My Projects</h2>

      <div className="project-card">
        <h3>Student Record Management</h3>
        <p>Record management website using React.</p>
      </div>

      {/* Button to scroll to Contact */}
      <button onClick={scrollToContact} className="btn" style={{ marginTop: "20px" }}>
        Get In Touch
      </button>
    </section>
  );
}

export default Projects;