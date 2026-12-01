function Skills() {
  const categories = [
    { title: "Langages", items: ["HTML", "CSS", "JavaScript", "PHP"] },
    { title: "Frameworks", items: ["ReactJS","MySQL"] },
  ];

  return (
    <section className="section">
      <h1>Mes Compétences</h1>
      <p className="subtitle">Voici les technologies et outils que je connais.</p>

      {categories.map((cat) => (
        <div key={cat.title} className="skills-category">
          <h2>{cat.title}</h2>
          <div className="skills-container">
            {cat.items.map((skill) => (
              <div key={skill} className="skill-card">{skill}</div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Skills;