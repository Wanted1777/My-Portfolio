function Skills() {
  const scrollToProjects = () => {
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="skills" className="section">
      <h2>My Skills</h2>
      <div className="skills">
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
        <span>React</span>
        <span>Node.js</span>
      </div>
      {/* Button to scroll to Projects */}
      <button onClick={scrollToProjects} className="btn" style={{ marginTop: "30px" }}>
        View My Projects
      </button>
    </section>
  );
}

export default Skills;