"use client"
import { useState } from "react"
import { preguntas } from "./preguntas"
import { useTrivia } from "./context/TriviaContext"

export default function PaginaPrincipal() {
  const [indiceActual, setIndiceActual] = useState(0)
  const [seleccion, setSeleccion] = useState<boolean | null>(null)
  const [respuestaMostrada, setRespuestaMostrada] = useState(false)
  const { puntaje, incrementarPuntaje } = useTrivia()
  const pregunta = preguntas[indiceActual]


   const siguientePregunta = () => {
    setIndiceActual((prev) => prev + 1)
    setSeleccion(null)
    setRespuestaMostrada(false)
  }


  const manejarRespuesta = (opcion: boolean) => {
    setSeleccion(opcion)
    setRespuestaMostrada(true)
    if (opcion === pregunta.respuestaCorrecta) {
      incrementarPuntaje()
    }
  }

  return (
  <div>
    <style>{`
      .btn {
        background: #59ff93ff;
        color: black;
      }
      .btn-secondary {
        background: #ff6562ff;
      }
    `}</style>

    <h2>Pregunta {pregunta.id}</h2>
    <p>{pregunta.descripcion}</p>
    <button
      className="btn"
      disabled={respuestaMostrada}
      onClick={() => manejarRespuesta(true)}
    >
      Verdadero
    </button>
    <button
      className="btn btn-secondary"
      disabled={respuestaMostrada}
      onClick={() => manejarRespuesta(false)}
    >
      Falso
    </button>
    {respuestaMostrada && (
      <div>
        <p>
          {seleccion === pregunta.respuestaCorrecta
            ? "Correcto"
            : "Incorrecto"}
        </p>
        {indiceActual < preguntas.length - 1 ? (
          <button className="btn" onClick={siguientePregunta}>
            Siguiente pregunta
          </button>
        ) : (
          <a className="btn btn-link" href="/">
            Trivia terminada
          </a>
        )}
      </div>
    )}
    <p>Tu puntaje actual es: {puntaje}</p>
  </div>
  )
}