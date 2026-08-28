import React, { useEffect } from "react";
import { FaExclamationTriangle } from "react-icons/fa";

// Modal de confirmação com o mesmo padrão visual do restante do site
// (cartão em papel, bordas finas, tipografia serifada), no lugar do
// window.confirm padrão do navegador.
const ConfirmDialog = ({
  open,
  title,
  message,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  danger = false,
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-ink/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="w-full max-w-sm bg-white border border-line rounded-sm shadow-[0_1px_0_#E4DCC8,0_16px_40px_-12px_rgba(18,63,48,0.45)] p-6 sm:p-7">
        <div
          className={`w-11 h-11 rounded-full flex items-center justify-center mb-4 ${
            danger ? "bg-rust-500/10 text-rust-500" : "bg-ledger-50 text-ledger-600"
          }`}
        >
          <FaExclamationTriangle />
        </div>

        <h2 id="confirm-dialog-title" className="font-display text-xl text-ink leading-snug">
          {title}
        </h2>
        {message && <p className="mt-2 text-sm text-ink/60 leading-relaxed">{message}</p>}

        <div className="mt-7 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-ink/60 hover:text-ink transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            autoFocus
            className={`px-4 py-2 rounded-sm text-sm font-medium text-paper transition-colors ${
              danger
                ? "bg-rust-500 hover:bg-rust-600"
                : "bg-ledger-600 hover:bg-ledger-700"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
