import React from "react";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import { formatCurrency } from "../../utils/format";

const SummaryCards = ({ income, expense, balance }) => {
  const isPositive = balance >= 0;

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 -mt-10 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
        <div className="bg-white border border-line rounded-sm p-5">
          <div className="flex items-center justify-between text-ink/50 text-xs uppercase tracking-widest mb-3">
            <span>Entradas</span>
            <FaArrowUp className="text-ledger-500" />
          </div>
          <p className="font-mono num text-2xl text-ledger-600">
            {formatCurrency(income)}
          </p>
        </div>

        <div className="bg-white border border-line rounded-sm p-5">
          <div className="flex items-center justify-between text-ink/50 text-xs uppercase tracking-widest mb-3">
            <span>Saídas</span>
            <FaArrowDown className="text-rust-500" />
          </div>
          <p className="font-mono num text-2xl text-rust-500">
            {formatCurrency(expense)}
          </p>
        </div>

        {/* Selo de saldo: o elemento de assinatura do layout, como um carimbo de banco */}
        <div className="bg-white border border-line rounded-sm p-5 flex items-center justify-between gap-4">
          <div>
            <div className="text-ink/50 text-xs uppercase tracking-widest mb-3">Saldo</div>
            <p
              className={`font-mono num text-2xl ${
                isPositive ? "text-ledger-600" : "text-rust-500"
              }`}
            >
              {formatCurrency(balance)}
            </p>
          </div>
          <div
            className={`shrink-0 w-16 h-16 rounded-full border-[3px] flex items-center justify-center rotate-[-8deg] ${
              isPositive
                ? "border-ledger-500 text-ledger-600"
                : "border-rust-500 text-rust-500"
            }`}
            style={{ borderStyle: "double" }}
            aria-hidden="true"
          >
            <span className="text-[10px] font-display font-semibold uppercase tracking-tight text-center leading-tight">
              {isPositive ? "em dia" : "atenção"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
