
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function Linktree() {
  const [dedications, setDedications] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const links = [
    {
      title: "La mia tesi di laurea",
      description:
        "Scopri il progetto, le idee e il lavoro che hanno dato forma a questo percorso",
      icon: "fa-solid fa-graduation-cap",
      url: "./tesi.pdf",
    },
    {
      title: "Scopri Hubiblio",
      description:
        "Esplora il prototipo funzionante realizzato per la mia tesi",
      icon: "fa-solid fa-laptop",
      url: "https://hubiblio.netlify.app",
    },
    {
      title: "Il progetto su GitHub",
      description:
        "Dai uno sguardo al codice sorgente e a come è stato sviluppato il progetto",
      icon: "fa-brands fa-github",
      url: "https://github.com/Fedois/project-work",
    },
    {
      title: "Condividi i tuoi ricordi",
      description:
        "Hai scattato qualche foto durante la laurea? Aggiungila all'album e rendi speciale questo ricordo!",
      icon: "fa-solid fa-camera",
      url: "https://photos.app.goo.gl/HuCqbxCi8TTykhss9",
    },
  ];

  useEffect(() => {
    getDedications();
  }, []);

  useEffect(() => {
    if (currentIndex >= dedications.length) {
      setCurrentIndex(Math.max(0, dedications.length - 1));
    }
  }, [dedications.length, currentIndex]);

  const getDedications = async () => {
    const { data, error } = await supabase.from("dedication").select("*").order("created_at", { ascending: false });

    if (error) {
      console.error("Errore nel recupero delle dediche:", error);
      return;
    }

    setDedications(data ?? []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    setErrorMessage("");

    const cleanName = name.trim();
    const cleanComment = comment.trim();

    if (!cleanName || !cleanComment) {
      setErrorMessage("Inserisci il tuo nome e una dedica ❤️");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("dedication").insert([
      {
        name: cleanName,
        comment: cleanComment,
      },
    ]);

    if (error) {
      console.error("Errore durante l'invio:", error);
      setErrorMessage("Ops! Non è stato possibile inviare la dedica. Riprova.");
      setLoading(false);
      return;
    }

    setName("");
    setComment("");
    setSuccess("La tua dedica è stata aggiunta! Grazie di cuore ❤️");

    await getDedications();
    setCurrentIndex(0);

    setLoading(false);
  };

  const currentDedication = dedications[currentIndex];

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
                Un piccolo spazio digitale per celebrare questo traguardo e
                custodire i ricordi di una giornata speciale.
              </p>
            </header>

            {/* LINKS */}
            <section className="d-flex flex-column gap-2 p-0">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  className="linktree-card d-flex align-items-center gap-3 p-3 text-decoration-none"
                  target={
                    link.url.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    link.url.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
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

            {/* DEDICATION FORM */}
            <section className="dedication-section mt-5">
              <div className="dedication-heading text-center">
                <div className="dedication-heading-icon">
                  <i className="fa-solid fa-heart"></i>
                </div>

                <span className="dedication-eyebrow">
                  Un ricordo da custodire
                </span>

                <h2>Lascia una dedica</h2>

                <p>
                  Ogni percorso è più bello grazie alle persone che ne fanno
                  parte. Lascia un pensiero, un augurio o un ricordo da
                  conservare nel tempo.
                </p>
              </div>

              <form className="dedication-form" onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="dedication-name" className="form-label">
                    Il tuo nome
                  </label>

                  <div className="dedication-input-wrapper">
                    <i className="fa-regular fa-user"></i>
                    <input
                      id="dedication-name"
                      type="text"
                      className="form-control"
                      placeholder="Come ti chiami?"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={60}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="dedication-comment" className="form-label">
                    La tua dedica
                  </label>

                  <textarea
                    id="dedication-comment"
                    className="form-control dedication-textarea"
                    placeholder="Scrivi qui il tuo messaggio, un augurio o un ricordo speciale..."
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    maxLength={500}
                    required
                  />

                  <div className="dedication-counter">
                    {comment.length}/500
                  </div>
                </div>

                {errorMessage && (
                  <div className="dedication-feedback error">
                    <i className="fa-solid fa-circle-exclamation"></i>
                    {errorMessage}
                  </div>
                )}

                {success && (
                  <div className="dedication-feedback success">
                    <i className="fa-solid fa-circle-check"></i>
                    {success}
                  </div>
                )}

                <button
                  type="submit"
                  className="dedication-submit"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm"></span>
                      Invio in corso...
                    </>
                  ) : (
                    <>
                      Lascia la tua dedica
                      <i className="fa-solid fa-heart"></i>
                    </>
                  )}
                </button>
              </form>
            </section>

            {/* DEDICATIONS CAROUSEL */}
            <section className="dedications-wall mt-5">
              <div className="text-center mb-4">
                <span className="dedication-eyebrow">
                  Parole che restano
                </span>

                <h2 className="dedications-wall-title">
                  Un pensiero speciale ❤️
                </h2>

                <p className="dedications-wall-description">
                  I messaggi di chi ha condiviso questo percorso.
                </p>
              </div>

              {dedications.length > 0 ? (
                <div className="dedication-carousel">
                  <div className="dedication-quote-icon">
                    <i className="fa-solid fa-quote-left"></i>
                  </div>

                  <div className="dedication-carousel-content" key={currentDedication.id}>
                    <p className="dedication-quote">
                      {currentDedication.comment}
                    </p>

                    <div className="dedication-author">
                      <div className="dedication-author-avatar">
                        {currentDedication.name?.charAt(0).toUpperCase()}
                      </div>

                      <span>{currentDedication.name}</span>
                    </div>
                  </div>

                  {dedications.length > 1 && (
                    <div className="dedication-carousel-controls">
                      <button
                        type="button"
                        onClick={() => setCurrentIndex((prev) => (prev - 1 + dedications.length) % dedications.length)}
                        aria-label="Dedica precedente"
                      >
                        <i className="fa-solid fa-chevron-left"></i>
                      </button>

                      <span>
                        {currentIndex + 1} / {dedications.length}
                      </span>

                      <button
                        type="button"
                        onClick={() => setCurrentIndex((prev) => (prev + 1) % dedications.length)}
                        aria-label="Dedica successiva"
                      >
                        <i className="fa-solid fa-chevron-right"></i>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="dedication-empty">
                  <i className="fa-regular fa-envelope-open"></i>
                  <h3>La prima dedica potrebbe essere la tua!</h3>
                  <p>
                    Lascia un pensiero speciale e inaugura questo piccolo
                    spazio di ricordi.
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
