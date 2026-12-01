function Projects() {
  const projects = [
    {
      title: 'Boutique de Cosmétiques',
      description:
        'Une application web pour présenter et gérer des produits cosmétiques pour femmes.',
      technologies: 'ReactJS, CSS, JavaScript',
      image: '/project1.jpg'
    },
    {
      title: 'LocaCar',
      description:
        'Une application de gestion de location de voitures et des clients.',
      technologies: 'HTML, CSS, PHP, MySQL',
      image: '/project2.jpg'
    },
    {
      title: 'Gestion des Étudiants',
      description:
        'Une application permettant de gérer les informations des étudiants.',
      technologies: 'ReactJS, JavaScript, CSS',
      image: '/project3.jpg'
    }
  ]

  return (
    <section className="section">
      <h1>Mes Projets</h1>

      <p className="subtitle">
        Découvrez quelques projets réalisés durant ma formation.
      </p>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} alt={project.title} />

            <div className="project-info">
              <h2>{project.title}</h2>

              <p>{project.description}</p>

              <p>
                <strong>Technologies :</strong>
                {' '}{project.technologies}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects;