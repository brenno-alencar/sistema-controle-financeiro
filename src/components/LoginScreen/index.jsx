import React, { useState } from "react";
import { FaUserCircle, FaTrashAlt } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import ConfirmDialog from "../ConfirmDialog";
import LogoMark from "../LogoMark";

const LoginScreen = () => {
  const { enter, users, removeUser } = useAuth();
  const [name, setName] = useState("");
  const [touched, setTouched] = useState(false);
  const [userToRemove, setUserToRemove] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!name.trim()) return;
    enter(name);
  };

  const handleRemove = (e, user) => {
    e.stopPropagation();
    e.preventDefault();
    setUserToRemove(user);
  };

  // Mostra as contas mais recentes primeiro, para reentrar com um clique.
  const recentUsers = [...users].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
    <div className="min-h-screen paper-texture flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 justify-center mb-6 text-ledger-700">
          <LogoMark className="w-5 h-5" />
          <span className="uppercase tracking-[0.2em] text-xs font-semibold text-ledger-700">
            Livro-Caixa
          </span>
        </div>

        <div className="bg-white border border-line rounded-sm shadow-[0_1px_0_#E4DCC8,0_8px_24px_-12px_rgba(18,63,48,0.35)] p-8 sm:p-10">
          <h1 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
            Abra o seu livro-caixa
          </h1>
          <p className="mt-2 text-sm text-ink/60">
            Digite seu nome para começar a registrar entradas e saídas.
            Se já tiver uma conta neste navegador, use o mesmo nome para continuar
            de onde parou.
          </p>

          {recentUsers.length > 0 && (
            <div className="mt-7">
              <p className="text-xs uppercase tracking-widest text-ink/50 mb-3">
                Continuar como
              </p>
              <ul className="flex flex-col gap-2">
                {recentUsers.map((u) => (
                  <li
                    key={u.id}
                    className="w-full flex items-center gap-3 border border-line hover:border-ledger-500 rounded-sm px-3 py-2.5 text-left transition-colors group"
                  >
                    <button
                      type="button"
                      onClick={() => enter(u.name)}
                      className="flex-1 flex items-center gap-3 min-w-0"
                    >
                      <span className="shrink-0 w-9 h-9 rounded-full bg-ledger-50 text-ledger-600 flex items-center justify-center font-display font-semibold uppercase">
                        {u.name.trim().charAt(0)}
                      </span>
                      <span className="flex-1 min-w-0 truncate font-medium text-ink group-hover:text-ledger-700 transition-colors">
                        {u.name}
                      </span>
                      <FaUserCircle className="shrink-0 text-ink/20 group-hover:text-ledger-500 transition-colors" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleRemove(e, u)}
                      title="Excluir conta"
                      aria-label={`Excluir conta de ${u.name}`}
                      className="shrink-0 text-ink/30 hover:text-rust-500 p-2 -m-2 transition-colors"
                    >
                      <FaTrashAlt />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3 my-6">
                <span className="flex-1 h-px bg-line" />
                <span className="text-xs uppercase tracking-widest text-ink/40">
                  ou entre com outro nome
                </span>
                <span className="flex-1 h-px bg-line" />
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className={recentUsers.length > 0 ? "" : "mt-8"}>
            <label
              htmlFor="name"
              className="block text-xs uppercase tracking-widest text-ink/50 mb-2"
            >
              Nome
            </label>
            <input
              id="name"
              autoFocus={recentUsers.length === 0}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Ana Paula"
              className="w-full bg-transparent border-0 border-b-2 border-line focus:border-ledger-500 outline-none py-2 text-lg font-display placeholder:text-ink/30 transition-colors"
            />
            {touched && !name.trim() && (
              <p className="text-rust-500 text-xs mt-2">Informe um nome para continuar.</p>
            )}

            <button
              type="submit"
              className="mt-8 w-full bg-ledger-600 hover:bg-ledger-700 text-paper font-medium tracking-wide py-3 rounded-sm transition-colors"
            >
              {recentUsers.length > 0 ? "Criar novo livro-caixa" : "Entrar no meu livro-caixa"}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-ink/40 mt-6">
          {users.length > 0
            ? `${users.length} conta${users.length > 1 ? "s" : ""} já guardada${
                users.length > 1 ? "s" : ""
              } neste navegador.`
            : "Seus dados ficam salvos apenas neste navegador, ninguém mais tem acesso."}
        </p>
      </div>

      <ConfirmDialog
        open={!!userToRemove}
        title={`Excluir a conta "${userToRemove?.name ?? ""}"?`}
        message="Todos os lançamentos dela serão apagados deste navegador. Essa ação não pode ser desfeita."
        confirmLabel="Excluir"
        cancelLabel="Cancelar"
        danger
        onConfirm={() => {
          removeUser(userToRemove.id);
          setUserToRemove(null);
        }}
        onCancel={() => setUserToRemove(null)}
      />
    </div>
  );
};

export default LoginScreen;
