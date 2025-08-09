"use client"
import { createContext, useContext, useState, ReactNode } from "react"
export type Pregunta = {
  id: number
  descripcion: string
  opcionRespuesta1: boolean
  opcionRespuesta2: boolean
  respuestaCorrecta: boolean
  puntajePregunta: number
}

type TriviaContextType = {
  puntaje: number
  preguntasRespondidas: number
  incrementarPuntaje: () => void
}

const TriviaContext = createContext<TriviaContextType | undefined>(undefined)
export const TriviaProvider = ({ children }: { children: ReactNode }) => {
  const [puntaje, setPuntaje] = useState(0)
  const [preguntasRespondidas, setPreguntasRespondidas] = useState(0)

  const incrementarPuntaje = () => {setPuntaje((prev) => prev + 1) 
    setPreguntasRespondidas((prev) => prev + 1) }

  return (
    <TriviaContext.Provider value={{puntaje,preguntasRespondidas, incrementarPuntaje}}>
  {children}
    </TriviaContext.Provider>
  )
}

export const useTrivia = () => {
  const context = useContext(TriviaContext)
  if (!context) throw new Error("useTrivia debe usarse dentro de TriviaProvider")
  return context
}