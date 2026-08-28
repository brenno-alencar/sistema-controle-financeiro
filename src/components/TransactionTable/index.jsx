import React from "react";
import { FaArrowUp, FaArrowDown, FaTrash } from "react-icons/fa";
import { formatCurrency, formatDate } from "../../utils/format";

const TransactionTable = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="bg-white border border-line rounded-sm p-10 text-center">
        <p className="font-display text-lg text-ink/70">Nenhum lançamento ainda</p>
        <p className="text-sm text-ink/50 mt-1">
          Use o formulário acima para registrar sua primeira entrada ou saída.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-line rounded-sm overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-ink/50 text-xs uppercase tracking-widest bg-paper/60">
            <th className="py-3 px-4 font-medium">Descrição</th>
            <th className="py-3 px-4 font-medium hidden sm:table-cell">Categoria</th>
            <th className="py-3 px-4 font-medium hidden sm:table-cell">Data</th>
            <th className="py-3 px-4 font-medium text-right">Valor</th>
            <th className="py-3 px-4 font-medium text-center">Tipo</th>
            <th className="py-3 px-4 font-medium w-10"></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((item) => (
            <tr key={item.id} className="border-t border-line hover:bg-paper/40 transition-colors">
              <td className="py-3 px-4">{item.desc}</td>
              <td className="py-3 px-4 hidden sm:table-cell text-ink/60">
                {item.category || "Outros"}
              </td>
              <td className="py-3 px-4 hidden sm:table-cell text-ink/60">
                {formatDate(item.createdAt)}
              </td>
              <td
                className={`py-3 px-4 text-right font-mono num ${
                  item.expense ? "text-rust-500" : "text-ledger-600"
                }`}
              >
                {item.expense ? "-" : "+"}
                {formatCurrency(item.amount)}
              </td>
              <td className="py-3 px-4 text-center">
                {item.expense ? (
                  <FaArrowDown className="inline text-rust-500" title="Saída" />
                ) : (
                  <FaArrowUp className="inline text-ledger-500" title="Entrada" />
                )}
              </td>
              <td className="py-3 px-4 text-center">
                <button
                  onClick={() => onDelete(item.id)}
                  className="text-ink/30 hover:text-rust-500 transition-colors"
                  aria-label={`Excluir lançamento ${item.desc}`}
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
