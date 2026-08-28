import React, { useState } from "react";
import { formatAmountInput, parseAmountInput } from "../../utils/format";

export const CATEGORIES = [
  "Alimentação",
  "Transporte",
  "Moradia",
  "Lazer",
  "Saúde",
  "Educação",
  "Salário",
  "Outros",
];

const TransactionForm = ({ onAdd }) => {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [expense, setExpense] = useState(true);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!desc.trim() || !amount) {
      setError("Preencha a descrição e o valor.");
      return;
    }
    if (parseAmountInput(amount) <= 0) {
      setError("O valor precisa ser maior que zero.");
      return;
    }

    onAdd({ desc: desc.trim(), amount: parseAmountInput(amount), category, expense });

    setDesc("");
    setAmount("");
    setError("");
  };

  return (
    <div className="bg-white border border-line rounded-sm p-5 sm:p-6">
      <h2 className="font-display text-lg text-ink mb-5">Novo lançamento</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
        <div className="sm:col-span-4">
          <label className="block text-xs uppercase tracking-widest text-ink/50 mb-1.5">
            Descrição
          </label>
          <input
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Ex: Supermercado"
            className="w-full border-0 border-b border-line focus:border-ledger-500 outline-none py-1.5 bg-transparent transition-colors"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs uppercase tracking-widest text-ink/50 mb-1.5">
            Valor (R$)
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={amount}
            onChange={(e) => setAmount(formatAmountInput(e.target.value))}
            placeholder="0,00"
            className="w-full border-0 border-b border-line focus:border-ledger-500 outline-none py-1.5 bg-transparent font-mono transition-colors"
          />
        </div>

        <div className="sm:col-span-3">
          <label className="block text-xs uppercase tracking-widest text-ink/50 mb-1.5">
            Categoria
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border-0 border-b border-line focus:border-ledger-500 outline-none py-1.5 bg-transparent transition-colors"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs uppercase tracking-widest text-ink/50 mb-1.5">
            Tipo
          </label>
          <div className="flex border border-line rounded-sm overflow-hidden text-sm">
            <button
              type="button"
              onClick={() => setExpense(false)}
              className={`flex-1 py-1.5 transition-colors ${
                !expense ? "bg-ledger-600 text-paper" : "bg-transparent text-ink/60"
              }`}
            >
              Entrada
            </button>
            <button
              type="button"
              onClick={() => setExpense(true)}
              className={`flex-1 py-1.5 transition-colors ${
                expense ? "bg-rust-500 text-paper" : "bg-transparent text-ink/60"
              }`}
            >
              Saída
            </button>
          </div>
        </div>

        <div className="sm:col-span-1">
          <button
            type="submit"
            className="w-full bg-ledger-600 hover:bg-ledger-700 text-paper py-2 rounded-sm text-sm font-medium transition-colors"
          >
            Add
          </button>
        </div>
      </form>

      {error && <p className="text-rust-500 text-xs mt-3">{error}</p>}
    </div>
  );
};

export default TransactionForm;
