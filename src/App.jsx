import React from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { useTransactions } from "./hooks/useTransactions";
import LoginScreen from "./components/LoginScreen";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SummaryCards from "./components/SummaryCards";
import TransactionForm from "./components/TransactionForm";
import TransactionTable from "./components/TransactionTable";
import Charts from "./components/Charts";

const Dashboard = () => {
  const { currentUser } = useAuth();
  const { transactions, addTransaction, removeTransaction, totals, byCategory } =
    useTransactions(currentUser.id);

  return (
    <div className="min-h-screen flex flex-col paper-texture">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto w-full px-5 sm:px-8 pb-16">
        <SummaryCards income={totals.income} expense={totals.expense} balance={totals.balance} />

        <div className="mt-10 space-y-6">
          <TransactionForm onAdd={addTransaction} />
          <Charts income={totals.income} expense={totals.expense} byCategory={byCategory} />
          <TransactionTable transactions={transactions} onDelete={removeTransaction} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

const Root = () => {
  const { currentUser } = useAuth();
  return currentUser ? <Dashboard /> : <LoginScreen />;
};

const App = () => (
  <AuthProvider>
    <Root />
  </AuthProvider>
);

export default App;
