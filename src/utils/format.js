export const formatCurrency = (value) =>
  Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

export const formatDate = (isoDate) => {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

// Formata uma string de dígitos (centavos) como moeda BRL para exibição
// no input, ex: "150050" -> "1.500,50".
export const formatAmountInput = (digits) => {
  const clean = digits.replace(/\D/g, "");
  if (!clean) return "";
  const cents = parseInt(clean, 10);
  return (cents / 100).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

// Converte o valor mascarado (ex: "1.500,50") de volta para número (1500.5).
export const parseAmountInput = (masked) => {
  const clean = masked.replace(/\D/g, "");
  if (!clean) return 0;
  return parseInt(clean, 10) / 100;
};

// Gera um slug simples para usar como chave de armazenamento por usuário.
// Ex: "Ana Paula" -> "ana-paula"
export const slugify = (text) =>
  text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
