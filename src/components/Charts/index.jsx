import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { formatCurrency } from "../../utils/format";

const PIE_COLORS = ["#1F6F54", "#B4432D"];
const BAR_COLOR = "#C9A227";

const CardShell = ({ title, subtitle, children }) => (
  <div className="bg-white border border-line rounded-sm p-5 sm:p-6">
    <div className="mb-4">
      <span className="text-xs uppercase tracking-widest text-ink/50">{subtitle}</span>
      <h3 className="font-display text-lg text-ink mt-0.5">{title}</h3>
    </div>
    {children}
  </div>
);

const CurrencyTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0];
  return (
    <div className="bg-ink text-paper text-xs px-3 py-2 rounded-sm font-mono">
      {item.name}: {formatCurrency(item.value)}
    </div>
  );
};

const Charts = ({ income, expense, byCategory }) => {
  const pieData = [
    { name: "Entradas", value: income },
    { name: "Saídas", value: expense },
  ];

  const hasPieData = income > 0 || expense > 0;
  const hasBarData = byCategory.length > 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <CardShell subtitle="Resumo do período" title="Entradas x Saídas">
        {hasPieData ? (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={2}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CurrencyTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <EmptyChart text="Registre lançamentos para ver o comparativo." />
        )}
        <Legend />
      </CardShell>

      <CardShell subtitle="Para onde vai o dinheiro" title="Gastos por categoria">
        {hasBarData ? (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byCategory} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid horizontal={false} stroke="#E4DCC8" />
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="category"
                  width={90}
                  tick={{ fontSize: 12, fill: "#1C1B18AA" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CurrencyTooltip />} cursor={{ fill: "#FBF7EE" }} />
                <Bar dataKey="value" fill={BAR_COLOR} radius={[0, 3, 3, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <EmptyChart text="Registre uma saída para ver os gastos por categoria." />
        )}
      </CardShell>
    </div>
  );
};

const Legend = () => (
  <div className="flex items-center gap-4 justify-center mt-2 text-xs text-ink/60">
    <span className="flex items-center gap-1.5">
      <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: PIE_COLORS[0] }} />
      Entradas
    </span>
    <span className="flex items-center gap-1.5">
      <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: PIE_COLORS[1] }} />
      Saídas
    </span>
  </div>
);

const EmptyChart = ({ text }) => (
  <div className="h-64 flex items-center justify-center text-center text-sm text-ink/40 px-6">
    {text}
  </div>
);

export default Charts;
