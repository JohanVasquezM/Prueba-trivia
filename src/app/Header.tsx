"use client"
import { useTrivia } from "./context/TriviaContext";

export default function Header() {
  const { puntaje } = useTrivia();
  return (
    <header>
      <h1>Juego de Trivia</h1>
      <p>Puntaje actual: {puntaje}</p>
    </header>
  );
}