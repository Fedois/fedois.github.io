
export default function Linktree() {
  const links = [
    {
      title: "La mia tesi di laurea",
      description: "Scopri il progetto, le idee e il lavoro che hanno dato forma a questo percorso",
      icon: "fa-solid fa-graduation-cap",
      url: "./tesi.pdf",
    },
    {
      title: "Scopri Hubiblio",
      description: "Esplora il prototipo funzionante realizzato per la mia tesi",
      icon: "fa-solid fa-laptop",
      url: "https://hubiblio.netlify.app",
    },
    {
      title: "Il progetto su GitHub",
      description: "Dai uno sguardo al codice sorgente e a come è stato sviluppato il progetto",
      icon: "fa-brands fa-github",
      url: "https://github.com/Fedois/project-work",
    },
    { 
      title: "Condividi i tuoi ricordi", //quando laurea finirà: "I ricordi della laurea"
      description: "Hai scattato qualche foto durante la laurea? Aggiungila all'album e rendi speciale questo ricordo!", // quando laurea finirà: "Rivivi i momenti più belli di questa giornata attraverso gli scatti condivisi"
      icon: "fa-solid fa-camera", 
      url: "https://photos.app.goo.gl/HuCqbxCi8TTykhss9" 
    },
  ];

  return (
    <main className="linktree-page py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">

            {/* HEADER */}
            <header className="text-center">

              <div className="linktree-avatar mx-auto mb-1">
                <img src="/img/profile.png" alt="Avatar" />
              </div>

              <h1 className="linktree-title mb-1">
                Grazie per essere qui!
              </h1>

              <p className="linktree-description mx-auto">
                Un piccolo spazio digitale per celebrare questo traguardo e custodire i ricordi di una giornata speciale.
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
