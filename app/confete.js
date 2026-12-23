"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function atualizarTamanho() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizarTamanho();
    window.addEventListener("resize", atualizarTamanho);
    return () => window.removeEventListener("resize", atualizarTamanho);
  }, [terminou]);

  // O tamanho da janela só existe no navegador, depois da montagem.
  // Ao terminar, o canvas de tela cheia é removido para liberar memória.
  if (!tamanho || terminou) return null;

  return (
    <ReactConfetti
      {...tamanho}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed" }}
    />
  );
}
