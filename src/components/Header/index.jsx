import React, { useState } from "react";
import { FaSignOutAlt, FaExchangeAlt } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import ConfirmDialog from "../ConfirmDialog";
import LogoMark from "../LogoMark";

const todayLabel = new Date().toLocaleDateString("pt-BR", {
  weekday: "long",
  day: "2-digit",
  month: "long",
  year: "numeric",
});

const Header = () => {
  const { currentUser, logout, switchUser } = useAuth();
  const [confirmLogout, setConfirmLogout] = useState(false);

  const handleLogout = () => setConfirmLogout(true);

  return (
    <header className="bg-ledger-700 text-paper">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-8 pb-16 sm:pb-14 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-ledger-100/80 text-xs uppercase tracking-[0.2em] mb-3">
            <LogoMark className="w-3.5 h-3.5" />
            <span>Controle financeiro pessoal</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl">
            Livro de {currentUser.name.split(" ")[0]}
          </h1>
          <p className="text-ledger-100/70 text-sm mt-1 capitalize">{todayLabel}</p>
        </div>

        <div className="shrink-0 flex items-center gap-2">
          <button
            onClick={switchUser}
            title="Entrar com outra conta"
            aria-label="Trocar de usuário"
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-ledger-100/80 hover:text-paper border border-ledger-100/30 hover:border-paper/60 rounded-sm px-3 py-2 transition-colors"
          >
            <FaExchangeAlt />
            <span className="hidden sm:inline">Trocar de usuário</span>
          </button>

          <button
            onClick={handleLogout}
            title="Encerrar a sessão"
            aria-label="Sair"
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-ledger-100/80 hover:text-paper border border-ledger-100/30 hover:border-paper/60 rounded-sm px-3 py-2 transition-colors"
          >
            <FaSignOutAlt />
            <span className="hidden sm:inline">Sair</span>
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmLogout}
        title="Sair do seu livro-caixa?"
        message="Você pode entrar novamente a qualquer momento com o mesmo nome."
        confirmLabel="Sair"
        cancelLabel="Cancelar"
        onConfirm={() => {
          setConfirmLogout(false);
          logout();
        }}
        onCancel={() => setConfirmLogout(false)}
      />
    </header>
  );
};

export default Header;
