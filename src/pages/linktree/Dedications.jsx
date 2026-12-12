
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function Dedications(){
    const [dedications, setDedications] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    const [name, setName] = useState("");
    const [comment, setComment] = useState("");

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        getDedications();
    }, []);

    useEffect(() => {
        if (currentIndex >= dedications.length) {
        setCurrentIndex(Math.max(0, dedications.length - 1));
        }
    }, [dedications.length, currentIndex]);

    const getDedications = async () => { //mettere paginazione
        const { data, error } = await supabase
        .from("Dedication")
        .select("*")
        .order("created_at", { ascending: false });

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

        if (dedications.find((d) => d.name === cleanName)) {
            setErrorMessage("Esiste già una dedica con questo nome.");
            return;
        }

        setLoading(true);

        const { error } = await supabase.from("Dedication").insert([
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

    const prevDedication = () => {
        setCurrentIndex((prev) => (prev - 1 + dedications.length) % dedications.length)
    }

    const nextDedication = () => {
        const nextIdx = currentIndex + 1
        setCurrentIndex((prev) => (prev + 1) % dedications.length)

        if (nextIdx > 50){
        // qua dire di richiamare getDedications passandoli come parametro le dediche da 51 fino a 100 (inizilamente da 0 a 50)
        }
    }

    const currentDedication = dedications[currentIndex];
    
    return (
    <>
        {/* DEDICATION FORM (togliere/commentare forse quando laurea finirà)*/}
        <section className="dedication-section mt-5">
            <div className="dedication-heading text-center">
            <div className="dedication-heading-icon">
                <i className="fa-solid fa-heart"></i>
            </div>

            <h2>Lascia una dedica</h2>

            <p>
                Un piccolo pensiero può diventare un ricordo prezioso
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
            <h1 className="linktree-title fs-2">
                Le vostre dediche <i className="fa-solid fa-heart"></i>
            </h1>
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
                    onClick={prevDedication}
                    aria-label="Dedica precedente"
                    >
                    <i className="fa-solid fa-chevron-left"></i>
                    </button>

                    <span>
                    {currentIndex + 1} / {dedications.length}
                    </span>

                    <button
                    type="button"
                    onClick={nextDedication}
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
                Qualcuno dovrà pur rompere il ghiaccio… perché non proprio tu?
                </p>
            </div>
            )}
        </section>
    </>
  )
}