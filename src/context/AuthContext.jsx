import React, { createContext, useContext, useEffect, useState } from "react";
import { slugify } from "../utils/format";

const AuthContext = createContext(null);

const USERS_KEY = "livro-caixa:usuarios";
const SESSION_KEY = "livro-caixa:sessao";

// Lê a lista de usuários já cadastrados neste navegador.
const loadUsers = () => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(loadUsers);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [currentUser]);

  // Entra com um nome. Se o nome (slug) já existe, reabre a conta existente;
  // caso contrário, cria uma conta nova na hora.
  const enter = (name) => {
    const cleanName = name.trim();
    if (!cleanName) return;

    const id = slugify(cleanName);
    const existing = users.find((u) => u.id === id);

    if (existing) {
      setCurrentUser(existing);
      return;
    }

    const newUser = { id, name: cleanName, createdAt: new Date().toISOString() };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
  };

  // Sai por completo: encerra a sessão e volta para a tela de login.
  const logout = () => setCurrentUser(null);

  // Troca de usuário: mesma ação de encerrar a sessão atual, mas usada
  // quando a intenção é entrar com outra conta (a tela de login já
  // mostra as contas salvas para reentrar com um clique).
  const switchUser = () => setCurrentUser(null);

  // Remove uma conta salva neste navegador, junto com os lançamentos
  // dela. Se a conta removida for a que está logada, encerra a sessão.
  const removeUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    localStorage.removeItem(`livro-caixa:lancamentos:${id}`);
    setCurrentUser((prev) => (prev && prev.id === id ? null : prev));
  };

  return (
    <AuthContext.Provider
      value={{ currentUser, users, enter, logout, switchUser, removeUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth precisa estar dentro de um AuthProvider");
  return ctx;
};
