import React from "react";

// Marca própria do Livro-Caixa: uma pena estilizada, mesma linha do favicon.
// Usa currentColor para herdar a cor de texto de onde for colocada, então
// funciona tanto em fundo claro (tela de login) quanto no cabeçalho verde.
const LogoMark = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 64 64"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M44 14c-11 0-22 9-24 22-0.6 3.6 1.9 6.5 5.5 5.9C38.4 39.9 47 29 47 18c0-1.5-0.1-2.9-0.4-4"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M42 16 22 36" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
    <path d="M20 38 15 50" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
  </svg>
);

export default LogoMark;
