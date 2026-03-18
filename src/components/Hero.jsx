function Hero() {
  const scrollToAbout = () => {
    document.getElementById("about").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero">
      <h1>Welcome to my first portfolio </h1>
      <p>Frontend Developer | React Developer</p>
      {/* Clicking this button scrolls to the About section */}
      <button onClick={scrollToAbout} className="btn">Start Exploring</button>
    </section>
  );
}

export default Hero;