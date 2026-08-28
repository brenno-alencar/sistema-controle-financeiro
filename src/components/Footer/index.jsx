import React from "react";
import { FaGithub } from "react-icons/fa";

const Footer = () => (
  <footer className="bg-ink text-paper/70 mt-16">
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
      <p>
        Livro-Caixa © {new Date().getFullYear()} — seus dados ficam salvos apenas
        neste navegador.
      </p>
      <a
        href="https://github.com/brenno-alencar/sistema-controle-financeiro"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1.5 hover:text-paper transition-colors"
      >
        <FaGithub />
        Site criado por Brenno Alencar
      </a>
    </div>
  </footer>
);

export default Footer;
