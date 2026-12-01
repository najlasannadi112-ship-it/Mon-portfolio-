
import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="home">

      <div className="home-content">

        <p className="welcome">
          BIENVENUE SUR MON PORTFOLIO
        </p>

        <h1>
          Bonjour, je suis <span>Najla Sannadi</span>
        </h1>

        <h2>Développeuse Web</h2>

        <p>
          Je suis étudiante en deuxième année de
          Développement Digital.
          Je suis passionnée par la programmation,
          la création des sites web et des applications.
          Mon objectif est de devenir une développeuse
          web professionnelle.
        </p>

        <Link to="/projects" className="btn">
          Voir mes projets
        </Link>

      </div>

      <div className="profile">
      <img src="/profile.jpg" alt="Profile Najla" className="avatar" />
      </div>

    </section>
  )
}

export default Home;
