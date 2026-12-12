import { useEffect, useState } from "react";

const questions = [
  {
    question: "In che giorno compie gli anni Fede?",
    answers: ["15 maggio", "14 maggio", "13 maggio", "16 maggio"],
    correct: 1,
  },
  {
    question: "Qual è il mio colore preferito?",
    answers: ["Rosso", "Verde", "Giallo", "Blu"],
    correct: 1,
  },
  {
    question: "Qual è il soprannome con cui ultimamente mi chiamano più spesso?",
    answers: ["fuà", "Fois", "Fedois", "Feddy"],
    correct: 2,
  },
  {
    question: "Qual è il mio personal best nei 100 metri stile libero in vasca corta?",
    answers: ["51.36", "51.72", "51.73", "52.41"],
    correct: 0,
  },
  {
    question: "Qual è stato il primo linguaggio di programmazione che ho imparato per lavorare?",
    answers: ["JavaScript", "PHP", "Ruby", "Python"],
    correct: 2,
  },
  {
    question: "Dove ho lavorato per la prima volta come developer?",
    answers: ["Wide Group", "Engim", "Webranking", "Iubenda"],
    correct: 1,
  },
  {
    question: "Se un giorno mio figlio o mia figlia dovesse mangiare troppo, cosa farei al frigorifero?",
    answers: [
      "Staccherei la maniglia",
      "Toglierei tutto il cibo",
      "Lo riempirei di verdure",
      "Lo chiuderei con un lucchetto",
    ],
    correct: 3,
  },
  {
    question: "Qual è il voto più basso che abbia mai preso a scuola?",
    answers: ["1", "2", "3", "Inclassificabile"],
    correct: 3,
  },
  {
    question: "Cosa ho fatto a scuola per farmi rincorrere dal professore di religione per tutto il cortile?",
    answers: [
      "Gli ho risposto male",
      "Ho scritto il numero del diavolo sulla lavagna",
      "Gli ho lanciato un aeroplanino di carta",
      "Ho fatto a botte con qualcuno",
    ],
    correct: 1,
  },
  {
    question: "Quanto sono alto?",
    answers: ["1,84 m", "1,85 m", "1,86 m", "1,87 m"],
    correct: 3,
  },
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [lastScore, setLastScore] = useState(0)
  const [finished, setFinished] = useState(false);

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  useEffect(() => {
    setLastScore(localStorage.getItem('quizScore') || 0)
  }, [])

  const nextQuestion = () => {
    let newScore = score
    if (selectedAnswer === question.correct) {
      newScore += 1
      setScore(newScore);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setFinished(true);
      localStorage.setItem('quizScore', newScore)
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
    setLastScore(localStorage.getItem('quizScore'))
  };

  const getResult = () => {
    const percentage = (score / questions.length) * 100;

    if (percentage === 100) return "Incredibile! Mi conosci alla perfezione!";
    if (percentage >= 75) return "Ottimo! Mi conosci davvero bene!";
    if (percentage >= 50) return "Non male! Ma c'è ancora qualcosa da scoprire!";
    if (percentage >= 25) return "Dai, puoi fare di meglio!";
    return "Mi sa che dobbiamo conoscerci meglio!";
  };

  return (
    <div
      className="quiz-container rounded-4 p-3 p-md-4"
      style={{
        background: "linear-gradient(145deg, #ffffff, #f8f7fc)",
        color: "#29243a",
        border: "1px solid #e9e5f2",
        boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
        maxHeight: "85vh",
        overflowY: "auto",
      }}
    >
      {/* HEADER */}
      {finished && (
        <div className="text-center">
          <div
            className="mb-3"
            style={{ fontSize: "55px", color: "#285d40" }}
          >
            <i className="fa-solid fa-trophy"></i>
          </div>

          <h3 className="fw-bold mb-2">
              Quiz completato!
          </h3>

          <p style={{ color: "#77718a" }}>
              Ecco come te la sei cavata:
          </p>
        </div>
      )}

      {!finished ? (
        <>
          {/* PROGRESSO */}
          <div className="d-flex justify-content-between align-items-center mb-2">
            <small style={{ color: "#888197" }}>
              DOMANDA {currentQuestion + 1} DI {questions.length} (ultimo score: {lastScore}/{questions.length})
            </small>
          </div>

          <div
            className="progress mb-4"
            style={{
              height: "7px",
              background: "#eeeaf5",
            }}
          >
            <div
              className="progress-bar"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #285d40, #6b987c)",
                transition: "width 0.3s ease",
              }}
            />
          </div>

          {/* DOMANDA */}
          <div className="mb-4">
            <h5 className="fw-semibold lh-base">
              {question.question}
            </h5>
          </div>

          {/* RISPOSTE */}
          <div className="d-flex flex-column gap-2">
            {question.answers.map((answer, index) => {
              const answered = selectedAnswer !== null;

              let background = "#ffffff";
              let border = "1px solid #e5e0ed";

              if (selectedAnswer === index) {
                background = "#e8f8ee";
                border = "1px solid #22c55e";
              }

              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedAnswer(index)}
                  className="text-start rounded-3 p-3"
                  style={{
                    background,
                    border,
                    color: "#29243a",
                    cursor: answered ? "default" : "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  <span
                    className="d-inline-flex align-items-center justify-content-center rounded-circle me-3"
                    style={{
                      width: "28px",
                      height: "28px",
                      background: "#eaf1ec",
                      color: "#285d40",
                      fontSize: "13px",
                    }}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>

                  {answer}
                </button>
              );
            })}
          </div>

          {/* FEEDBACK E PROSSIMA DOMANDA */}
          <div className="mt-4">
            <button
              type="button"
              onClick={nextQuestion}
              className="btn w-100 rounded-3 fw-semibold py-2 text-white"
              disabled={selectedAnswer === null}
              style={{
                background: "linear-gradient(90deg, #285d40, #477b5c)",
                border: "none",
              }}
            >
              {currentQuestion + 1 === questions.length
                ? "Scopri il risultato"
                : "Prossima domanda"}
              <i className="fa-solid fa-arrow-right ms-2"></i>
            </button>
          </div>
        </>
      ) : (
        /* RISULTATO FINALE */
        <div className="text-center py-3">
          <div
            className="rounded-4 p-4"
            style={{
              background: "#edf3ee",
              border: "1px solid #d5e4d9",
            }}
          >
            <div
              className="fw-bold mb-2"
              style={{ fontSize: "48px", color: "#285d40" }}
            >
              {score}/{questions.length}
            </div>

            <p className="fw-semibold mb-0">
              {getResult()}
            </p>
          </div>

          {score < 10 ? (
            <button
              type="button"
              onClick={restartQuiz}
              className="btn w-100 rounded-3 fw-semibold py-2 text-white mt-4"
              style={{
                background: "linear-gradient(90deg, #285d40, #477b5c)",
                border: "none",
              }}
            >
              <i className="fa-solid fa-rotate-right me-2"></i>
              Riprova
            </button>
          ) : (
            <p className="fw-semibold mt-3 mb-0" style={{ color: "#285d40" }}>
              <i className="fa-solid fa-camera me-2"></i>
              Complimenti! Hai vinto un premio! Fai uno screenshot di questo risultato e mostralo a Fede per ritirarlo! 🎁
            </p>
          )}
        </div>
      )}
    </div>
  );
}