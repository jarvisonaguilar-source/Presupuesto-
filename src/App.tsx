import React, { useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { Transaction } from "./types";
import { DashboardCards } from "./components/DashboardCards";
import { TransactionForm } from "./components/TransactionForm";
import { TransactionList } from "./components/TransactionList";
import { ExpenseChart } from "./components/ExpenseChart";
import { Recommendations } from "./components/Recommendations";
import { FinancialConcepts } from "./components/FinancialConcepts";
import { WalletMinimal, Home, List, PlusCircle, GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type Tab = "home" | "history" | "add" | "learn";

export default function App() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(
    "budget-transactions",
    []
  );
  const [activeTab, setActiveTab] = useState<Tab>("home");

  const addTransaction = (transaction: Transaction) => {
    setTransactions([transaction, ...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    setActiveTab("home");
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expense;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex justify-center">
      <div className="w-full max-w-md bg-slate-50 min-h-screen flex flex-col relative shadow-2xl overflow-hidden">
        
        {/* Top Navbar */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <WalletMinimal className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-800 leading-tight">
                FinanciaFlow
              </h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Presupuesto Fácil</p>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto pb-24 px-6 pt-6">
          <AnimatePresence mode="wait">
            {activeTab === "home" && (
              <motion.div 
                key="home"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <DashboardCards balance={balance} income={income} expense={expense} />
                <Recommendations balance={balance} income={income} expense={expense} />
                
                <div className="mt-8">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-slate-800">Recientes</h3>
                    <button onClick={() => setActiveTab("history")} className="text-sm font-bold text-indigo-600">Ver todas</button>
                  </div>
                  <TransactionList
                    transactions={transactions.slice(0, 3)}
                    onDeleteTransaction={deleteTransaction}
                  />
                </div>
              </motion.div>
            )}

            {activeTab === "history" && (
              <motion.div 
                key="history"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <ExpenseChart transactions={transactions} />
                <TransactionList
                  transactions={transactions}
                  onDeleteTransaction={deleteTransaction}
                />
              </motion.div>
            )}

            {activeTab === "add" && (
              <motion.div 
                key="add"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.2 }}
              >
                <TransactionForm onAddTransaction={addTransaction} />
              </motion.div>
            )}

            {activeTab === "learn" && (
              <motion.div 
                key="learn"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <FinancialConcepts />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Bottom Navigation */}
        <nav className="bg-white border-t border-slate-200 absolute bottom-0 w-full px-6 py-3 flex justify-between items-center z-20 pb-safe">
          <button 
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${activeTab === "home" ? "text-indigo-600" : "text-slate-400"}`}
          >
            <Home className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-bold">Inicio</span>
          </button>
          <button 
            onClick={() => setActiveTab("history")}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${activeTab === "history" ? "text-indigo-600" : "text-slate-400"}`}
          >
            <List className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-bold">Historial</span>
          </button>
          
          <button 
            onClick={() => setActiveTab("add")}
            className="w-14 h-14 bg-indigo-600 text-white rounded-full shadow-lg flex flex-col items-center justify-center -translate-y-4 hover:bg-indigo-700 transition-colors"
          >
            <PlusCircle className="w-6 h-6" />
          </button>

          <button 
            onClick={() => setActiveTab("learn")}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${activeTab === "learn" ? "text-indigo-600" : "text-slate-400"}`}
          >
            <GraduationCap className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-bold">Aprender</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
