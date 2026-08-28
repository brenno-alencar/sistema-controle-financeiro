import { useEffect, useMemo, useState } from "react";

const storageKey = (userId) => `livro-caixa:lancamentos:${userId}`;

const loadTransactions = (userId) => {
  try {
    const raw = localStorage.getItem(storageKey(userId));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const useTransactions = (userId) => {
  const [transactions, setTransactions] = useState(() => loadTransactions(userId));

  // Troca de usuário (login/logout) recarrega o histórico daquela pessoa.
  useEffect(() => {
    setTransactions(loadTransactions(userId));
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    localStorage.setItem(storageKey(userId), JSON.stringify(transactions));
  }, [transactions, userId]);

  const addTransaction = (transaction) => {
    const record = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      ...transaction,
    };
    setTransactions((prev) => [record, ...prev]);
  };

  const removeTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => !t.expense)
      .reduce((acc, t) => acc + Number(t.amount), 0);

    const expense = transactions
      .filter((t) => t.expense)
      .reduce((acc, t) => acc + Number(t.amount), 0);

    return { income, expense, balance: income - expense };
  }, [transactions]);

  const byCategory = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.expense)
      .forEach((t) => {
        const key = t.category || "Outros";
        map[key] = (map[key] || 0) + Number(t.amount);
      });
    return Object.entries(map).map(([category, value]) => ({ category, value }));
  }, [transactions]);

  return { transactions, addTransaction, removeTransaction, totals, byCategory };
};
