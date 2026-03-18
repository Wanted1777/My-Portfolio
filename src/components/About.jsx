function About() {
  const scrollToSkills = () => {
    document.getElementById("skills").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="section">
      <h2>About Me</h2>
      <p>
        I am a passionate React developer skilled in building responsive
        and interactive web applications.
      </p>
      {/* This button scrolls to the next page (Skills) */}
      <button onClick={scrollToSkills} className="btn">
        See My Skills
      </button>
    </section>
  );
}

export default About;