
function Contact() {

  function handleSubmit(e) {
    e.preventDefault()

    alert('Votre message a été envoyé !')
  }

  return (
    <section className="section">
      <h1>Contactez-moi</h1>

      <p className="subtitle">
        Vous pouvez me contacter en remplissant ce formulaire.
      </p>

      <form className="form" onSubmit={handleSubmit}>

        <label>Nom</label>
        <input
          type="text"
          placeholder="votre nom"
          defaultValue=""
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Votre adresse email"
          required
        />

        <label>Message</label>
        <textarea
          placeholder="Votre message ..."
          rows="5"
          required
        ></textarea>

        <button type="submit" className="btn">
          Envoyer
        </button>

      </form>
    </section>
  )
}

export default Contact;
