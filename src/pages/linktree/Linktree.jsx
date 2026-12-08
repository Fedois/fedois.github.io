
export default function Linktree() {
  const links = [
    {
      title: "La mia tesi di laurea",
      description: "Il lavoro di ricerca e progettazione che ha segnato questo percorso",
      icon: "fa-solid fa-graduation-cap",
      url: "./tesi.pdf",
    },
    {
      title: "Scopri Hubiblio",
      description: "Prova il prototipo online sviluppato per la mia tesi",
      icon: "fa-solid fa-laptop-code",
      url: "https://hubiblio.netlify.app",
    },
    {
      title: "Il progetto su GitHub",
      description: "Esplora il codice sorgente e lo sviluppo del prototip",
      icon: "fa-brands fa-github",
      url: "https://github.com/Fedois/project-work",
    },
    { title: "Condividi i tuoi ricordi", 
      description: "Hai scattato qualche foto durante la laurea? Aggiungila all'album e rendi speciale questo ricordo!", 
      icon: "fa-solid fa-camera", 
      url: "https://photos.app.goo.gl/HuCqbxCi8TTykhss9" 
    },
  ];

  return (
    <main className="linktree-page min-vh-100 py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">

            {/* HEADER */}
            <header className="text-center">

              <div className="linktree-avatar mx-auto mb-4">
                <img src="/img/profile_garda.jpg" style={{ width: "100%", height: "100%" }} alt="Avatar" className="rounded-circle" />
              </div>

              <h1 className="linktree-title mb-3">
                Grazie per essere qui!
              </h1>

              <p className="linktree-description mx-auto">
                Un piccolo spazio digitale per raccogliere tutto ciò che mi ha portato fin qui.
              </p>

            </header>

            {/* LINKS */}
            <section className="d-flex flex-column gap-2 p-0">

              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  className="linktree-card d-flex align-items-center gap-3 p-3 text-decoration-none"
                  target={link.url.startsWith("http") ? "_blank" : undefined}
                  rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <div className="linktree-icon d-flex align-items-center justify-content-center flex-shrink-0">
                    <i className={link.icon}></i>
                  </div>

                  <div className="flex-grow-1">
                    <h2 className="linktree-card-title mb-1">
                      {link.title}
                    </h2>
                    <p className="linktree-card-description mb-0">
                      {link.description}
                    </p>
                  </div>

                  <i className="fa-solid fa-arrow-up-right-from-square linktree-arrow"></i>
                </a>
              ))}

            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
